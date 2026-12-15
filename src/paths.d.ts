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

/*
 * Product and directory path rules. They mirror Edge Delivery (AEM): a path accepted here is
 * one Edge Delivery can publish and serve as a page, and a path rejected here is one it
 * rejects, rewrites, or treats as a resource with an extension rather than a page.
 *
 * - Folder segment: `[A-Za-z0-9_.]+` runs joined by single `-` (no leading, trailing or
 *   repeated `-`), not `.` alone and without `..`. Uppercase, `.` and `_` are allowed
 *   anywhere. Equivalent to `(?!\.$)(?!.*\.\.)[A-Za-z0-9_.]+(?:-[A-Za-z0-9_.]+)*`.
 * - Last segment of a product path: `[a-z0-9]+(?:-[a-z0-9]+)*`, the only extensionless
 *   (page) names the Edge Delivery admin API publishes (it rewrites others, e.g. `Test_Path`
 *   → `test-path`; a name with a `.`, such as `b.c`, is kept as a resource, not a page).
 * - At most {@link MAX_PATH_LENGTH} characters.
 *
 * Examples: `/products/_p/_q/s_t/test-path-0-1797280652` and `/products/V1.2/item` are valid
 * product paths; `/products/_p/test-path_0-1`, `/products/a--b/x` and `/products/a..b/x` are
 * not. `/products/_p/_q/s_t` is a valid directory path.
 */

/**
 * Maximum length of a request path (950), as enforced by Edge Delivery. Storage keys are
 * limited to 1024 bytes, which also hold a prefix.
 */
export const MAX_PATH_LENGTH: 950;

/**
 * Product path: `/`, zero or more folder segments each followed by `/`, then a last segment.
 * No flags, so `.source` can be used as a JSON schema `pattern`. Does not check the length.
 */
export const PRODUCT_PATH_PATTERN: RegExp;

/** {@link PRODUCT_PATH_PATTERN} with an optional `.json` extension. */
export const PRODUCT_PATH_WITH_JSON_PATTERN: RegExp;

/**
 * Directory path: one or more folder segments, each preceded by `/`, no trailing `/`.
 * Does not match the root `/`. No flags. Does not check the length.
 */
export const DIRECTORY_PATH_PATTERN: RegExp;

/** Status and message of a failed {@link checkDeliveryPath}. */
export interface DeliveryPathError {
  status: number;
  message: string;
}

/**
 * Edge Delivery's checks for every request path, in its order and with its exact responses:
 * 1. characters other than `[/a-zA-Z0-9._-]`: 404 `Unsupported characters in path`
 * 2. `//`, `..` or `/./`: 400 `Illegal path`
 * 3. longer than {@link MAX_PATH_LENGTH}: 400 `Path too long (max length: 950)`
 *
 * Non-strings fail closed with the 404.
 *
 * @param pathname URL pathname (not decoded)
 * @returns `null` if the path passes, else the error status and message
 */
export function checkDeliveryPath(pathname: unknown): DeliveryPathError | null;

/**
 * Whether `path` is a valid product path: matches {@link PRODUCT_PATH_PATTERN} (or
 * {@link PRODUCT_PATH_WITH_JSON_PATTERN} with `allowJson`) and has at most
 * {@link MAX_PATH_LENGTH} characters, not counting a `.json` suffix. `false` for non-strings.
 *
 * With `allowJson`, a product path of 946 to 950 characters is valid, but its `.json` URL is
 * longer than {@link MAX_PATH_LENGTH}, so {@link checkDeliveryPath} rejects it with 400
 * `Path too long`. Edge Delivery behaves the same for a page's `.plain.html`.
 */
export function isValidProductPath(
  path: unknown,
  opts?: { allowJson?: boolean },
): path is string;

/**
 * Whether `path` is a valid directory path: matches {@link DIRECTORY_PATH_PATTERN} and has at
 * most {@link MAX_PATH_LENGTH} characters. The root `/` is valid only with `allowRoot`.
 * `false` for non-strings.
 */
export function isValidDirectoryPath(
  path: unknown,
  opts?: { allowRoot?: boolean },
): path is string;
