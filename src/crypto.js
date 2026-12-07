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

/**
 * Runtime-neutral helpers for comparing secrets in constant time.
 *
 * Only standard Web Crypto APIs (`globalThis.crypto.subtle`) are used, so the
 * helpers behave the same in Cloudflare Workers and Node.js (20+). The
 * non-standard `crypto.subtle.timingSafeEqual` is intentionally not used.
 */

const encoder = new TextEncoder();

/** @type {Promise<CryptoKey> | null} */
let hmacKeyPromise = null;

/**
 * Returns a lazily generated, non-extractable HMAC-SHA256 key, cached per isolate.
 * If key generation fails, the cache is cleared so the next call can retry.
 * @returns {Promise<CryptoKey>}
 */
function getHmacKey() {
  if (!hmacKeyPromise) {
    hmacKeyPromise = /** @type {Promise<CryptoKey>} */ (crypto.subtle.generateKey(
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign', 'verify'],
    )).catch((e) => {
      hmacKeyPromise = null;
      throw e;
    });
  }
  return hmacKeyPromise;
}

/**
 * Compares two strings without leaking the expected value through timing.
 *
 * `b` is signed with HMAC-SHA256 under a random, secret, per-isolate key and
 * `a` is checked against that tag with `crypto.subtle.verify` (double HMAC).
 * The guarantee comes from the random secret key, not from the tag
 * comparison: Node.js compares HMAC tags with plain `memcmp`, so an early exit
 * can only reveal a prefix of tags the caller can neither predict nor steer.
 * Do not replace the key with a fixed or derived key, or the HMAC with a plain
 * digest.
 *
 * Content is not leaked. Length is only hidden at SHA-256 block granularity
 * (64 bytes): signing a longer secret takes measurably more work.
 *
 * Returns `false` if either value is not a non-empty, well-formed string
 * (lone surrogates would otherwise be encoded as U+FFFD and could compare equal).
 * Rejects if Web Crypto fails (e.g. key generation); treat that as unauthenticated.
 *
 * @param {unknown} a - candidate value (e.g. from a request)
 * @param {unknown} b - expected value (e.g. a configured secret)
 * @returns {Promise<boolean>}
 */
export async function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length === 0 || b.length === 0) {
    return false;
  }
  if (!a.isWellFormed() || !b.isWellFormed()) {
    return false;
  }
  const key = await getHmacKey();
  const tagB = await crypto.subtle.sign('HMAC', key, encoder.encode(b));
  return crypto.subtle.verify('HMAC', key, tagB, encoder.encode(a));
}

/**
 * Parses a secret configuration into a list of non-empty, trimmed secrets.
 *
 * - a string is split on `,` (e.g. `"new-key, old-key"` for key rotation)
 * - an array keeps only its string entries
 * - anything else yields an empty list
 *
 * @param {unknown} secretConfig
 * @returns {string[]}
 */
export function parseSecretList(secretConfig) {
  let entries;
  if (typeof secretConfig === 'string') {
    entries = secretConfig.split(',');
  } else if (Array.isArray(secretConfig)) {
    entries = secretConfig.filter((s) => typeof s === 'string');
  } else {
    return [];
  }
  return entries.map((s) => s.trim()).filter((s) => s.length > 0);
}

/**
 * Checks a candidate against one or more configured secrets in constant time.
 *
 * Every configured secret is compared (no short-circuit on the first match),
 * so the response time does not reveal which secret matched. The time is
 * proportional to the number of configured secrets, so their count is observable.
 * Rejects if Web Crypto fails; treat that as unauthenticated.
 *
 * @param {unknown} candidate - value to verify (e.g. from a request header)
 * @param {unknown} secretConfig - a secret, a comma-separated list of secrets,
 *   or an array of secrets
 * @returns {Promise<boolean>} `true` if the candidate equals any configured secret
 */
export async function verifySharedSecret(candidate, secretConfig) {
  if (typeof candidate !== 'string' || candidate.length === 0) {
    return false;
  }
  const keys = parseSecretList(secretConfig);
  if (keys.length === 0) {
    return false;
  }
  const results = await Promise.all(keys.map((key) => timingSafeEqual(candidate, key)));
  return results.includes(true);
}
