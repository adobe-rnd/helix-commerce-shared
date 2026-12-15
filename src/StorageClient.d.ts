import { R2Bucket } from "@cloudflare/workers-types";
import * as SharedTypes from './types';
import type { Context } from "./types/context";
import type { MediaData } from "./types/media.js";

export declare class StorageClient {
  constructor(ctx: Context);
  static fromContext(ctx: Context): StorageClient;
  ctx: Context;

  bucket: R2Bucket;

  /**
   * Put data into storage.
   * 
   * @param {string}key 
   * @param {Parameters<R2Bucket['put']>[1]} data 
   * @param {Parameters<R2Bucket['put']>[2]} options 
   * @returns {Promise<ReturnType<R2Bucket['put']>>}
   */
  put(key: string, data: Parameters<R2Bucket['put']>[1], options?: Parameters<R2Bucket['put']>[2]): Promise<ReturnType<R2Bucket['put']>>;

  /**
   * Put data into storage.
   * 
   * @param {R2Bucket} bucket
   * @param {string} key 
   * @param {Parameters<R2Bucket['put']>[1]} data 
   * @param {Parameters<R2Bucket['put']>[2]} options 
   * @returns {Promise<ReturnType<R2Bucket['put']>>}
   */
  putTo(bucket: R2Bucket, key: string, data: Parameters<R2Bucket['put']>[1], options?: Parameters<R2Bucket['put']>[2]): Promise<ReturnType<R2Bucket['put']>>;

  /**
   * Save image for a site.
   * Uses org/site instead of catalogKey since media resources are shared between stores/views.
   *
   * @param {Context} ctx
   * @param {string} org
   * @param {string} site
   * @param {MediaData} image
   * @returns {Promise<string>} new filename
   */
  saveImage(ctx: Context, org: string, site: string, image: SharedTypes.MediaData): Promise<string>;

  /**
   * Save image location for a site.
   * 
   * @param {Context} ctx
   * @param {string} org
   * @param {string} site
   * @param {string} url
   * @param {string} location eg. "./media_hash.jpg"
   */
  saveImageLocation(ctx: Context, org: string, site: string, url: string, location: string): Promise<void>;

  /**
   * Lookup image location for a previously processed image.
   * Returns either the image filename or null if the image has not been processed yet.
   * 
   * @param {Context} ctx
   * @param {string} org
   * @param {string} site
   * @param {string} url
   * @returns {Promise<string>} location, eg. "./media_hash.jpg"
   */
  lookupImageLocation(ctx: Context, org: string, site: string, url: string): Promise<string | null>;

  /**
   * Load stored index for a site.
   * If it doesn't exist, return empty object.
   *
   * @param {string} catalogKey `org/site/storeCode/storeViewCode`
   * @returns {Promise<SharedTypes.StoredIndex>}
   */
  fetchQueryIndex(catalogKey: string): Promise<SharedTypes.StoredIndex | null>;

  /**
   * Save index for a site.
   *
   * @param {string} catalogKey `org/site/storeCode/storeViewCode`
   * @param {SharedTypes.StoredIndex} data
   */
  saveQueryIndex(catalogKey: string, data: SharedTypes.StoredIndex): Promise<void>;

  /**
   * Load stored merchant feed for a site.
   * If it doesn't exist, return empty object.
   *
   * @param {string} catalogKey `org/site/storeCode/storeViewCode`
   * @returns {Promise<SharedTypes.StoredMerchantFeed>}
   */
  fetchMerchantFeed(catalogKey: string): Promise<SharedTypes.StoredMerchantFeed | null>;

  /**
   * Save merchant feed for a site.
   *
   * @param {string} catalogKey `org/site/storeCode/storeViewCode`
   * @param {SharedTypes.StoredMerchantFeed} data
   */
  saveMerchantFeed(catalogKey: string, data: SharedTypes.StoredMerchantFeed): Promise<void>;

  /**
   * Load stored index for a site.
   * If it doesn't exist, return empty object.
   *
   * @param {string} org
   * @param {string} site
   * @param {string} rootPath index root path, `/` or `''` for the root index (key: `indexStoreKey`)
   * @returns {Promise<SharedTypes.StoredIndex>}
   */
  fetchQueryIndexByPath(org: string, site: string, rootPath: string): Promise<SharedTypes.StoredIndex | null>;

  /**
   * Save index for a site.
   *
   * @param {string} org
   * @param {string} site
   * @param {string} rootPath index root path, `/` or `''` for the root index (key: `indexStoreKey`)
   * @param {SharedTypes.StoredIndex} data
   */
  saveQueryIndexByPath(org: string, site: string, rootPath: string, data: SharedTypes.StoredIndex): Promise<void>;

  /**
   * Check if index exists for a site/rootPath.
   *
   * @param {string} org
   * @param {string} site
   * @param {string} rootPath index root path, `/` or `''` for the root index (key: `indexStoreKey`)
   * @returns {Promise<boolean>}
   */
  queryIndexExists(org: string, site: string, rootPath: string): Promise<boolean>;

  /**
   * Delete index for a site/rootPath.
   *
   * @param {string} org
   * @param {string} site
   * @param {string} rootPath index root path, `/` or `''` for the root index (key: `indexStoreKey`)
   */
  deleteQueryIndex(org: string, site: string, rootPath: string): Promise<void>;

  /**
   * Load stored merchant feed for a site.
   * If it doesn't exist, return empty object.
   *
   * @param {string} org
   * @param {string} site
   * @param {string} rootPath index root path, `/` or `''` for the root index (key: `indexStoreKey`)
   * @returns {Promise<SharedTypes.StoredMerchantFeed>}
   */
  fetchMerchantFeedByPath(org: string, site: string, rootPath: string): Promise<SharedTypes.StoredMerchantFeed | null>;

  /**
   * Save merchant feed for a site.
   *
   * @param {string} org
   * @param {string} site
   * @param {string} rootPath index root path, `/` or `''` for the root index (key: `indexStoreKey`)
   * @param {SharedTypes.StoredMerchantFeed} data
   */
  saveMerchantFeedByPath(org: string, site: string, rootPath: string, data: SharedTypes.StoredMerchantFeed): Promise<void>;

  /**
   * Check if merchant feed exists for a site/rootPath.
   *
   * @param {string} org
   * @param {string} site
   * @param {string} rootPath index root path, `/` or `''` for the root index (key: `indexStoreKey`)
   * @returns {Promise<boolean>}
   */
  merchantFeedExists(org: string, site: string, rootPath: string): Promise<boolean>;

  /**
   * Delete merchant feed for a site/rootPath.
   *
   * @param {string} org
   * @param {string} site
   * @param {string} rootPath index root path, `/` or `''` for the root index (key: `indexStoreKey`)
   */
  deleteMerchantFeed(org: string, site: string, rootPath: string): Promise<void>;

  /**
   * Save product for a site.
   *
   * @param {string} catalogKey `org/site/storeCode/storeViewCode`
   * @param {string} sku
   * @returns {Promise<SharedTypes.ProductBusEntry | null>}
   */
  fetchProduct(catalogKey: string, sku: string): Promise<SharedTypes.ProductBusEntry | null>;

  /**
   * Fetch product by path for a site.
   *
   * @param {string} org
   * @param {string} site
   * @param {string} path
   * @returns {Promise<SharedTypes.ProductBusEntry | null>}
   */
  fetchProductByPath(org: string, site: string, path: string): Promise<SharedTypes.ProductBusEntry | null>;

  /**
   * Fetch product by path for a site with internal data.
   *
   * @param {string} org
   * @param {string} site
   * @param {string} path
   * @param {boolean} includeInternal - Whether to include internal data in the response
   * @returns {Promise<SharedTypes.ProductBusEntryInternal | null>}
   */
  fetchProductByPath(org: string, site: string, path: string, includeInternal: true): Promise<SharedTypes.ProductBusEntryInternal | null>;

  /**
   * Save product for a site.
   *
   * @param {string} catalogKey `org/site/storeCode/storeViewCode`
   * @param {string} sku
   * @param {SharedTypes.ProductBusEntry} product
   */
  saveProduct(catalogKey: string, sku: string, product: SharedTypes.ProductBusEntry): Promise<void>;

  /**
   * Save product by path for a site.
   *
   * @param {string} org
   * @param {string} site
   * @param {string} path
   * @param {SharedTypes.ProductBusEntry | SharedTypes.ProductBusEntryInternal} product
   * @param {Record<string, string>} [customMetadata] - Optional custom metadata to store
   */
  saveProductByPath(org: string, site: string, path: string, product: SharedTypes.ProductBusEntry | SharedTypes.ProductBusEntryInternal, customMetadata?: Record<string, string>): Promise<void>;

  /**
   * Fetch registry.
   *
   * @returns {Promise<SharedTypes.StoredRegistry>}
   */
  fetchRegistry(): Promise<SharedTypes.StoredRegistry>;

  /**
   * Save registry.
   *
   * @param {SharedTypes.StoredRegistry} registry
   */
  saveRegistry(registry: SharedTypes.StoredRegistry): Promise<void>;

  /**
   * Fetch the index registry for a site.
   * Returns an object mapping index paths to their metadata.
   *
   * @param {string} org
   * @param {string} site
   * @returns {Promise<{data: SharedTypes.IndexRegistry, etag: string | null}>}
   */
  fetchIndexRegistry(org: string, site: string): Promise<{ data: SharedTypes.IndexRegistry, etag: string | null }>;

  /**
   * Save the index registry for a site, conditionally on the etag it was read with:
   * a string etag writes only if the registry still has that etag; `null` (the
   * registry didn't exist when read) writes only if it still doesn't exist;
   * `undefined` writes unconditionally.
   *
   * @param {string} org
   * @param {string} site
   * @param {SharedTypes.IndexRegistry} registry
   * @param {string | null} [etag] - etag from `fetchIndexRegistry`
   * @returns {Promise<void>}
   * @throws {Error} with `code: 'PRECONDITION_FAILED'` if the condition is not met
   */
  saveIndexRegistry(org: string, site: string, registry: SharedTypes.IndexRegistry, etag?: string | null): Promise<void>;
}