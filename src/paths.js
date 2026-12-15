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
 * Maximum length of a request path, as enforced by Edge Delivery
 * (storage keys are limited to 1024 bytes including a prefix).
 */
export const MAX_PATH_LENGTH = 950;

/**
 * Folder segment: `[A-Za-z0-9_.]` runs joined by single `-`, not `.` alone, no `..`.
 * The lookaheads are scoped to the segment so the source can be embedded in larger patterns.
 */
const FOLDER = String.raw`(?!\.(?:\/|$))(?![^/]*\.\.)[A-Za-z0-9_.]+(?:-[A-Za-z0-9_.]+)*`;

/** Last segment of a product path: lowercase alphanumeric runs joined by single `-`. */
const LAST = '[a-z0-9]+(?:-[a-z0-9]+)*';

/** Product path: `/` + zero or more folder segments + last segment. */
export const PRODUCT_PATH_PATTERN = new RegExp(`^\\/(?:${FOLDER}\\/)*${LAST}$`);

/** Product path with an optional `.json` extension. */
export const PRODUCT_PATH_WITH_JSON_PATTERN = new RegExp(`^\\/(?:${FOLDER}\\/)*${LAST}(?:\\.json)?$`);

/** Directory path: one or more folder segments, no trailing slash. */
export const DIRECTORY_PATH_PATTERN = new RegExp(`^\\/${FOLDER}(?:\\/${FOLDER})*$`);

/**
 * Edge Delivery's request path checks, in its order. Non-strings fail with the 404.
 * @param {unknown} pathname
 * @returns {{ status: number, message: string } | null}
 */
export function checkDeliveryPath(pathname) {
  if (typeof pathname !== 'string' || !/^[/a-zA-Z0-9._-]*$/.test(pathname)) {
    return { status: 404, message: 'Unsupported characters in path' };
  }
  if (/\/\/|\.\.|\/\.\//.test(pathname)) {
    return { status: 400, message: 'Illegal path' };
  }
  if (pathname.length > MAX_PATH_LENGTH) {
    return { status: 400, message: `Path too long (max length: ${MAX_PATH_LENGTH})` };
  }
  return null;
}

/**
 * @param {unknown} path
 * @param {{ allowJson?: boolean }} [opts]
 * @returns {path is string}
 */
export function isValidProductPath(path, { allowJson = false } = {}) {
  if (typeof path !== 'string') {
    return false;
  }
  const pattern = allowJson ? PRODUCT_PATH_WITH_JSON_PATTERN : PRODUCT_PATH_PATTERN;
  if (!pattern.test(path)) {
    return false;
  }
  const bare = allowJson && path.endsWith('.json') ? path.slice(0, -'.json'.length) : path;
  return bare.length <= MAX_PATH_LENGTH;
}

/**
 * @param {unknown} path
 * @param {{ allowRoot?: boolean }} [opts]
 * @returns {path is string}
 */
export function isValidDirectoryPath(path, { allowRoot = false } = {}) {
  if (typeof path !== 'string') {
    return false;
  }
  if (path === '/') {
    return allowRoot;
  }
  return path.length <= MAX_PATH_LENGTH && DIRECTORY_PATH_PATTERN.test(path);
}
