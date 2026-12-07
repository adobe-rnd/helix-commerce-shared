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
 * Compares two strings in constant time, without leaking content or length.
 * Returns `false` if either value is not a non-empty string.
 */
export declare function timingSafeEqual(a: unknown, b: unknown): Promise<boolean>;

/**
 * Parses a secret configuration into a list of non-empty, trimmed secrets.
 * Strings are split on `,`; arrays keep their string entries; anything else yields `[]`.
 */
export declare function parseSecretList(secretConfig: unknown): string[];

/**
 * Checks a candidate against one or more configured secrets in constant time,
 * comparing every configured secret (no short-circuit).
 */
export declare function verifySharedSecret(
  candidate: unknown,
  secretConfig: unknown,
): Promise<boolean>;
