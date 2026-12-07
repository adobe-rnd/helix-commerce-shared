/*
 * Copyright 2026 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */

import assert from 'node:assert/strict';
import * as shared from '../src/index.js';
import {
  timingSafeEqual,
  parseSecretList,
  verifySharedSecret,
} from '../src/crypto.js';

const NON_STRINGS = [undefined, null, 0, 42, true, {}, [], ['secret'], () => 'secret'];

/**
 * Temporarily wraps a crypto.subtle method, counting calls.
 * @param {string} name
 * @param {Function} [impl]
 */
function spySubtle(name, impl) {
  const original = crypto.subtle[name];
  const spy = {
    calls: 0,
    restore() {
      crypto.subtle[name] = original;
    },
  };
  crypto.subtle[name] = function wrapped(...args) {
    spy.calls += 1;
    return impl ? impl(...args) : original.apply(crypto.subtle, args);
  };
  return spy;
}

describe('crypto exports', () => {
  it('re-exports the helpers from the package index', () => {
    assert.strictEqual(shared.timingSafeEqual, timingSafeEqual);
    assert.strictEqual(shared.parseSecretList, parseSecretList);
    assert.strictEqual(shared.verifySharedSecret, verifySharedSecret);
  });
});

describe('timingSafeEqual', () => {
  it('returns true for identical strings', async () => {
    assert.equal(await timingSafeEqual('secret-value', 'secret-value'), true);
  });

  it('returns false for different strings of the same length', async () => {
    assert.equal(await timingSafeEqual('secret-value', 'secret-valuX'), false);
    assert.equal(await timingSafeEqual('aaaa', 'aaab'), false);
  });

  it('returns false for strings of different lengths', async () => {
    assert.equal(await timingSafeEqual('secret', 'secret-value'), false);
    assert.equal(await timingSafeEqual('secret-value', 'secret'), false);
    assert.equal(await timingSafeEqual('a', 'a'.repeat(1000)), false);
  });

  it('signs and verifies even when lengths differ (no length shortcut)', async () => {
    await timingSafeEqual('warm', 'warm'); // ensure the key is cached
    const sign = spySubtle('sign');
    const verify = spySubtle('verify');
    try {
      for (const [a, b] of [['secret', 'secret-value'], ['secret-value', 'secret'], ['a', 'a'.repeat(1000)]]) {
        sign.calls = 0;
        verify.calls = 0;
        // eslint-disable-next-line no-await-in-loop
        assert.equal(await timingSafeEqual(a, b), false);
        assert.equal(sign.calls, 1);
        assert.equal(verify.calls, 1);
      }
    } finally {
      verify.restore();
      sign.restore();
    }
  });

  it('handles multibyte UTF-8 strings', async () => {
    assert.equal(await timingSafeEqual('clé-🔑-秘密', 'clé-🔑-秘密'), true);
    assert.equal(await timingSafeEqual('clé-🔑-秘密', 'cle-🔑-秘密'), false);
    // same UTF-16 length, different bytes
    assert.equal(await timingSafeEqual('é', 'e'), false);
  });

  it('returns false for strings with lone surrogates', async () => {
    // TextEncoder maps lone surrogates to U+FFFD, which would make these compare equal
    assert.equal(await timingSafeEqual('\uD800', '\uDC00'), false);
    assert.equal(await timingSafeEqual('\uD800', '\uD800'), false);
    assert.equal(await timingSafeEqual('x\uD83D', 'x\uFFFD'), false);
    assert.equal(await timingSafeEqual('x\uFFFD', 'x\uD83D'), false);
  });

  it('is case sensitive and does not trim', async () => {
    assert.equal(await timingSafeEqual('Secret', 'secret'), false);
    assert.equal(await timingSafeEqual(' secret', 'secret'), false);
  });

  it('returns false for empty strings', async () => {
    assert.equal(await timingSafeEqual('', ''), false);
    assert.equal(await timingSafeEqual('', 'secret'), false);
    assert.equal(await timingSafeEqual('secret', ''), false);
  });

  it('compares whitespace-only strings literally', async () => {
    assert.equal(await timingSafeEqual(' ', ' '), true);
    assert.equal(await timingSafeEqual(' ', '  '), false);
  });

  for (const value of NON_STRINGS) {
    it(`returns false for non-string input: ${JSON.stringify(value) ?? String(value)}`, async () => {
      assert.equal(await timingSafeEqual(value, 'secret'), false);
      assert.equal(await timingSafeEqual('secret', value), false);
      assert.equal(await timingSafeEqual(value, value), false);
    });
  }

  it('does not call crypto for invalid input', async () => {
    const spy = spySubtle('sign');
    try {
      assert.equal(await timingSafeEqual('', 'secret'), false);
      assert.equal(spy.calls, 0);
    } finally {
      spy.restore();
    }
  });

  it('reuses a single cached HMAC key', async () => {
    await timingSafeEqual('warm', 'warm');
    const spy = spySubtle('generateKey');
    try {
      await timingSafeEqual('a', 'a');
      await timingSafeEqual('b', 'c');
      assert.equal(spy.calls, 0);
    } finally {
      spy.restore();
    }
  });

  it('retries key generation after a failure', async () => {
    // fresh module instance, so the key cache is empty
    // eslint-disable-next-line import/no-unresolved
    const fresh = await import('../src/crypto.js?retry');
    const failing = spySubtle('generateKey', () => Promise.reject(new Error('boom')));
    try {
      await assert.rejects(fresh.timingSafeEqual('a', 'a'), /boom/);
    } finally {
      failing.restore();
    }
    const spy = spySubtle('generateKey');
    try {
      assert.equal(await fresh.timingSafeEqual('a', 'a'), true);
      assert.equal(spy.calls, 1);
    } finally {
      spy.restore();
    }
  });

  it('generates a single key for concurrent comparisons on a cold cache', async () => {
    // fresh module instance, so the key cache is empty
    // eslint-disable-next-line import/no-unresolved
    const fresh = await import('../src/crypto.js?cold');
    const original = crypto.subtle.generateKey.bind(crypto.subtle);
    let release;
    const gate = new Promise((resolve) => {
      release = resolve;
    });
    const spy = spySubtle('generateKey', async (...args) => {
      await gate;
      return original(...args);
    });
    try {
      const pending = Promise.all([
        fresh.timingSafeEqual('a', 'a'),
        fresh.timingSafeEqual('a', 'b'),
        fresh.verifySharedSecret('key2', 'key1, key2, key3'),
        fresh.verifySharedSecret('nope', ['key1', 'key2']),
      ]);
      // let every comparison reach the key lookup while generation is pending
      await new Promise((resolve) => {
        setImmediate(resolve);
      });
      assert.equal(spy.calls, 1);
      release();
      assert.deepEqual(await pending, [true, false, true, false]);
      assert.equal(spy.calls, 1);
    } finally {
      spy.restore();
    }
  });
});

describe('parseSecretList', () => {
  it('returns a single trimmed secret from a string', () => {
    assert.deepEqual(parseSecretList('key1'), ['key1']);
    assert.deepEqual(parseSecretList('  key1  '), ['key1']);
  });

  it('splits comma-separated strings', () => {
    assert.deepEqual(parseSecretList('new-key, old-key'), ['new-key', 'old-key']);
  });

  it('drops blank entries and extra whitespace', () => {
    assert.deepEqual(parseSecretList(' , key1 , , key2 , '), ['key1', 'key2']);
  });

  it('returns an empty list for empty or whitespace-only strings', () => {
    assert.deepEqual(parseSecretList(''), []);
    assert.deepEqual(parseSecretList('   '), []);
    assert.deepEqual(parseSecretList(' , ,, '), []);
  });

  it('accepts string arrays', () => {
    assert.deepEqual(parseSecretList(['key1', 'key2']), ['key1', 'key2']);
  });

  it('accepts an empty array', () => {
    assert.deepEqual(parseSecretList([]), []);
  });

  it('drops non-string and blank array entries', () => {
    assert.deepEqual(
      parseSecretList([' key1 ', '', '  ', null, undefined, 42, {}, ['key3'], 'key2']),
      ['key1', 'key2'],
    );
  });

  it('does not split array entries on commas', () => {
    assert.deepEqual(parseSecretList(['a,b']), ['a,b']);
  });

  for (const value of [undefined, null, 0, 42, true, {}, () => 'key']) {
    it(`returns an empty list for ${JSON.stringify(value) ?? String(value)}`, () => {
      assert.deepEqual(parseSecretList(value), []);
    });
  }
});

describe('verifySharedSecret', () => {
  it('matches a single configured secret', async () => {
    assert.equal(await verifySharedSecret('key1', 'key1'), true);
    assert.equal(await verifySharedSecret('key2', 'key1'), false);
  });

  it('matches either key of a rotation string', async () => {
    assert.equal(await verifySharedSecret('new-key', 'new-key, old-key'), true);
    assert.equal(await verifySharedSecret('old-key', 'new-key, old-key'), true);
    assert.equal(await verifySharedSecret('other-key', 'new-key, old-key'), false);
  });

  it('ignores blank entries and extra whitespace in rotation strings', async () => {
    const config = ' , key1 , , key2 , ';
    assert.equal(await verifySharedSecret('key1', config), true);
    assert.equal(await verifySharedSecret('key2', config), true);
    assert.equal(await verifySharedSecret('key3', config), false);
  });

  it('does not match a partial or combined secret', async () => {
    assert.equal(await verifySharedSecret('key', 'key1,key2'), false);
    assert.equal(await verifySharedSecret('key1,key2', 'key1,key2'), false);
  });

  it('does not trim the candidate', async () => {
    assert.equal(await verifySharedSecret(' key1', 'key1'), false);
    assert.equal(await verifySharedSecret('key1 ', 'key1'), false);
  });

  it('matches string arrays', async () => {
    assert.equal(await verifySharedSecret('key1', ['key1', 'key2']), true);
    assert.equal(await verifySharedSecret('key2', ['key1', 'key2']), true);
    assert.equal(await verifySharedSecret('key3', ['key1', 'key2']), false);
  });

  it('ignores non-string and blank array entries', async () => {
    const config = [null, '', '  ', 42, ' key1 '];
    assert.equal(await verifySharedSecret('key1', config), true);
    assert.equal(await verifySharedSecret('42', config), false);
    assert.equal(await verifySharedSecret('  ', config), false);
  });

  it('matches multibyte UTF-8 secrets', async () => {
    assert.equal(await verifySharedSecret('clé-🔑', 'other, clé-🔑'), true);
    assert.equal(await verifySharedSecret('cle-🔑', 'other, clé-🔑'), false);
  });

  it('does not match lone surrogates against U+FFFD', async () => {
    assert.equal(await verifySharedSecret('x\uD83D', 'x\uFFFD'), false);
    assert.equal(await verifySharedSecret('x\uFFFD', ['other', 'x\uD83D']), false);
  });

  it('returns false when no secrets are configured', async () => {
    for (const config of [undefined, null, '', '   ', ' , , ', [], ['', null], 42, {}]) {
      // eslint-disable-next-line no-await-in-loop
      assert.equal(await verifySharedSecret('key1', config), false);
    }
  });

  it('returns false for an empty or non-string candidate', async () => {
    for (const candidate of ['', ...NON_STRINGS]) {
      // eslint-disable-next-line no-await-in-loop
      assert.equal(await verifySharedSecret(candidate, 'key1, key2'), false);
    }
  });

  it('returns false for a whitespace-only candidate', async () => {
    assert.equal(await verifySharedSecret('   ', 'key1'), false);
  });

  describe('does not short-circuit', () => {
    const config = 'key1, key2, key3';
    const ctx = {};

    beforeEach(async () => {
      await timingSafeEqual('warm', 'warm'); // ensure the key is cached
      ctx.sign = spySubtle('sign');
      ctx.verify = spySubtle('verify');
    });

    afterEach(() => {
      ctx.verify.restore();
      ctx.sign.restore();
    });

    for (const [candidate, expected] of [
      ['key1', true],
      ['key2', true],
      ['key3', true],
      ['nope', false],
      ['k', false],
      ['key1-longer', false],
    ]) {
      it(`compares every key when candidate is ${candidate}`, async () => {
        assert.equal(await verifySharedSecret(candidate, config), expected);
        assert.equal(ctx.sign.calls, 3);
        assert.equal(ctx.verify.calls, 3);
      });
    }
  });
});
