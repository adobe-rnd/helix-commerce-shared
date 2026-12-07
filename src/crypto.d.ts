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
 * Compares two strings without leaking the expected value through timing
 * (double HMAC-SHA256 under a random per-isolate key; length is only hidden at
 * 64-byte block granularity).
 * Returns `false` if either value is not a non-empty, well-formed string.
 * Rejects if Web Crypto fails; callers should treat a rejection as unauthenticated.
 */
export declare function timingSafeEqual(a: unknown, b: unknown): Promise<boolean>;

/**
 * Parses a secret configuration into a list of non-empty, trimmed secrets.
 * Strings are split on `,`; arrays keep their string entries; anything else yields `[]`.
 */
export declare function parseSecretList(secretConfig: unknown): string[];

/**
 * Checks a candidate against one or more configured secrets, comparing every
 * configured secret (no short-circuit), so the matching secret is not revealed.
 * The number of configured secrets is observable through timing.
 * Rejects if Web Crypto fails; callers should treat a rejection as unauthenticated.
 */
export declare function verifySharedSecret(
  candidate: unknown,
  secretConfig: unknown,
): Promise<boolean>;
