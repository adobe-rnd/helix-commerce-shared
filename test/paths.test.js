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

import assert from 'node:assert';
import {
  MAX_PATH_LENGTH,
  PRODUCT_PATH_PATTERN,
  PRODUCT_PATH_WITH_JSON_PATTERN,
  DIRECTORY_PATH_PATTERN,
  checkDeliveryPath,
  isValidProductPath,
  isValidDirectoryPath,
} from '../src/index.js';

/** A path of exactly `length` characters: `/` + `a/` folders + a last segment of `x`. */
function pathOfLength(length) {
  const folders = '/a'.repeat(Math.floor((length - 2) / 2));
  return `${folders}/${'x'.repeat(length - folders.length - 1)}`;
}

/** A directory path of exactly `length` characters. */
function dirOfLength(length) {
  return `/${'a'.repeat(length - 1)}`;
}

describe('paths', () => {
  it('MAX_PATH_LENGTH is 950', () => {
    assert.strictEqual(MAX_PATH_LENGTH, 950);
  });

  it('patterns have no flags', () => {
    const patterns = [PRODUCT_PATH_PATTERN, PRODUCT_PATH_WITH_JSON_PATTERN, DIRECTORY_PATH_PATTERN];
    for (const p of patterns) {
      assert.strictEqual(p.flags, '');
      // usable as a string pattern (e.g. JSON schema)
      assert.strictEqual(new RegExp(p.source).source, p.source);
    }
  });

  describe('checkDeliveryPath', () => {
    const notFound = { status: 404, message: 'Unsupported characters in path' };
    const illegal = { status: 400, message: 'Illegal path' };
    const tooLong = { status: 400, message: 'Path too long (max length: 950)' };
    const cases = [
      ['/products/_p/_q/s_t/test-path-0-1797280652', null],
      ['/products/_p/_q/s_t/test-path_0-1797280652', null],
      ['/products/V1.2/item', null],
      ['/products/item.json', null],
      ['/', null],
      ['', null],
      ['/products/.hidden', null],
      ['/products/a b', notFound],
      ['/products/caf%C3%A9', notFound],
      ['/products/café', notFound],
      ['/products/a~b', notFound],
      ['/products//item', illegal],
      ['//', illegal],
      ['/products/../item', illegal],
      ['/products/a..b/item', illegal],
      ['/products/./item', illegal],
      ['/products/item..json', illegal],
      [pathOfLength(950), null],
      [pathOfLength(951), tooLong],
      // order: characters, then illegal sequences, then length
      [`/a b//${'x'.repeat(1000)}`, notFound],
      [`/a//${'x'.repeat(1000)}`, illegal],
      // non-strings fail closed
      [undefined, notFound],
      [null, notFound],
      [42, notFound],
      [['/a'], notFound],
    ];
    cases.forEach(([path, expected]) => {
      const name = typeof path === 'string' && path.length > 60
        ? `${path.slice(0, 20)}… (${path.length})`
        : JSON.stringify(path);
      it(`${name}`, () => {
        assert.deepStrictEqual(checkDeliveryPath(path), expected);
      });
    });
  });

  describe('isValidProductPath', () => {
    const cases = [
      // valid
      ['/products/_p/_q/s_t/test-path-0-1797280652', true],
      ['/products/V1.2/item', true],
      ['/products/V1.2/_x/item', true],
      ['/item', true],
      ['/a/b/c/d-e-f', true],
      ['/Products/item', true],
      ['/_/item', true],
      ['/__a__/item', true],
      ['/a_/item', true],
      ['/.a/item', true],
      ['/a./item', true],
      ['/a.b.c/item', true],
      ['/a-b_c.d/item', true],
      ['/123/456', true],
      // last segment
      ['/products/_p/_q/s_t/test-path_0-1797280652', false],
      ['/products/_p/test-path_0-1', false],
      ['/products/Item', false],
      ['/products/item.v2', false],
      ['/products/-item', false],
      ['/products/item-', false],
      ['/products/a--b', false],
      ['/products/_item', false],
      // folders
      ['/products/a--b/x', false],
      ['/products/a..b/x', false],
      ['/products/-a/x', false],
      ['/products/a-/x', false],
      ['/products/-/x', false],
      ['/products/./x', false],
      ['/products/../x', false],
      ['/products/.../x', false],
      ['/products/a b/x', false],
      ['/products/café/x', false],
      ['/products/a~b/x', false],
      // structure
      ['', false],
      ['/', false],
      ['products/item', false],
      ['/products//item', false],
      ['//item', false],
      ['/products/item/', false],
      // .json
      ['/products/item.json', false],
      // length
      [pathOfLength(950), true],
      [pathOfLength(951), false],
      // non-strings
      [undefined, false],
      [null, false],
      [42, false],
      [['/item'], false],
    ];
    cases.forEach(([path, expected]) => {
      it(`${typeof path === 'string' && path.length > 60 ? `length ${path.length}` : JSON.stringify(path)} → ${expected}`, () => {
        assert.strictEqual(isValidProductPath(path), expected);
        if (typeof path === 'string') {
          assert.strictEqual(PRODUCT_PATH_PATTERN.test(path), expected || path.length > 950);
        }
      });
    });

    describe('allowJson', () => {
      const jsonCases = [
        ['/products/item', true],
        ['/products/item.json', true],
        ['/products/V1.2/item.json', true],
        ['/products/Item.json', false],
        ['/products/item_x.json', false],
        ['/products/item.json.json', false],
        ['/products/item.JSON', false],
        ['/products/item.html', false],
        ['/.json', false],
        ['/products/.json', false],
        // length excludes the .json suffix
        [`${pathOfLength(950)}.json`, true],
        [`${pathOfLength(951)}.json`, false],
        [pathOfLength(951), false],
      ];
      jsonCases.forEach(([path, expected]) => {
        it(`${path.length > 60 ? `length ${path.length}` : JSON.stringify(path)} → ${expected}`, () => {
          assert.strictEqual(isValidProductPath(path, { allowJson: true }), expected);
        });
      });

      it('defaults to false', () => {
        assert.strictEqual(isValidProductPath('/products/item.json', {}), false);
        assert.strictEqual(isValidProductPath('/products/item.json', { allowJson: false }), false);
      });
    });
  });

  describe('isValidDirectoryPath', () => {
    const cases = [
      ['/products/_p/_q/s_t', true],
      ['/products', true],
      ['/products/V1.2', true],
      ['/products/V1.2/_x', true],
      ['/_p', true],
      ['/en_', true],
      ['/a__b', true],
      ['/a.b', true],
      ['/.a', true],
      ['/a.', true],
      ['/products/test-path-0-1797280652', true],
      ['/products/a-b-c', true],
      ['/products/a--b', false],
      ['/products/a..b', false],
      ['/products/-a', false],
      ['/products/a-', false],
      ['/products/.', false],
      ['/products/..', false],
      ['/./products', false],
      ['/products/a b', false],
      ['/products/café', false],
      ['/products/', false],
      ['/products//x', false],
      ['products', false],
      ['', false],
      ['/', false],
      [dirOfLength(950), true],
      [dirOfLength(951), false],
      [undefined, false],
      [null, false],
      [{}, false],
    ];
    cases.forEach(([path, expected]) => {
      it(`${typeof path === 'string' && path.length > 60 ? `length ${path.length}` : JSON.stringify(path)} → ${expected}`, () => {
        assert.strictEqual(isValidDirectoryPath(path), expected);
        if (typeof path === 'string') {
          assert.strictEqual(DIRECTORY_PATH_PATTERN.test(path), expected || path.length > 950);
        }
      });
    });

    it('root only with allowRoot', () => {
      assert.strictEqual(isValidDirectoryPath('/', { allowRoot: true }), true);
      assert.strictEqual(isValidDirectoryPath('/', { allowRoot: false }), false);
      assert.strictEqual(isValidDirectoryPath('/', {}), false);
      assert.strictEqual(isValidDirectoryPath('', { allowRoot: true }), false);
      assert.strictEqual(isValidDirectoryPath('/products', { allowRoot: true }), true);
    });
  });

  describe('matches Edge Delivery for short names', () => {
    // Edge Delivery admin API: folder names must be unchanged by this sanitizer
    // (compared case-insensitively); last segments are rewritten by `sanitizeName`.
    const sanitizeFolderName = (name) => name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9_.]+/g, '-')
      .replace(/^-|-$/g, '');
    const sanitizeName = (name) => name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const alphabet = ['a', '_', '-', '.', 'A', '0', 'é', ' '];
    const names = [];
    const build = (prefix, depth) => {
      if (prefix) {
        names.push(prefix);
      }
      if (depth === 0) {
        return;
      }
      alphabet.forEach((c) => build(prefix + c, depth - 1));
    };
    build('', 4);

    it('folder segments', () => {
      for (const name of names) {
        const path = `/x/${name}/item`;
        const eds = checkDeliveryPath(path) === null
          && sanitizeFolderName(name) === name.toLowerCase();
        assert.strictEqual(isValidProductPath(path), eds, path);
        assert.strictEqual(isValidDirectoryPath(`/x/${name}`), eds, name);
        assert.strictEqual(isValidDirectoryPath(`/${name}`), eds, name);
      }
    });

    it('last segments', () => {
      for (const name of names) {
        const path = `/x/${name}`;
        const eds = checkDeliveryPath(path) === null && sanitizeName(name) === name;
        assert.strictEqual(isValidProductPath(path), eds, path);
      }
    });

    it('multi-segment paths', () => {
      const paths = [];
      const buildPaths = (prefix, depth) => {
        if (prefix) {
          paths.push(`/${prefix}`);
        }
        if (depth > 0) {
          [...alphabet, '/'].forEach((c) => buildPaths(prefix + c, depth - 1));
        }
      };
      buildPaths('', 4);
      const isFolder = (s) => s !== '' && sanitizeFolderName(s) === s.toLowerCase();
      for (const path of paths) {
        const segments = path.slice(1).split('/');
        const last = segments.pop();
        const product = checkDeliveryPath(path) === null
          && segments.every(isFolder)
          && last !== '' && sanitizeName(last) === last;
        assert.strictEqual(isValidProductPath(path), product, path);
        const directory = checkDeliveryPath(`${path}/x`) === null
          && [...segments, last].every(isFolder);
        assert.strictEqual(isValidDirectoryPath(path), directory, path);
      }
    });
  });
});
