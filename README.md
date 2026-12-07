# helix-product-shared

## Cache keys

Response-key builders select the keys attached as tags to cached responses. They
include group and dependency keys so intentional broader purges remain possible.
Purge-key selection uses the same individual key generators, but selects only the
keys affected by a change.

| Response-key builder | Deprecated alias |
| --- | --- |
| `computeProductResponseKeys` | `computeProductKeys` |
| `computeIndexResponseKeys` | `computeIndexKeys` |
| `computeSitemapResponseKeys` | `computeSitemapKeys` |
| `computeMediaResponseKeys` | `computeMediaKeys` |

The deprecated exports are aliases to the same functions. Existing arguments,
return values, and key ordering are unchanged.

Use `computePurgeKeys(org, site, path, { contentBusId } = {})` to select keys for:

| Changed resource | Purge keys |
| --- | --- |
| Product path, extensionless or `.json` | Both product path variants, plus the supplied path's authored-content key when `contentBusId` is configured |
| Path ending in `/index.json`, `/sitemap.xml`, or `/merchant-center-feed.xml` | The exact resource-path key only |
| `/_pricerules` | The price-rules group key |

The purge helper never includes the site-wide key. It does not support media or
other resource types and does not validate inputs. Unrecognized paths are treated
as product paths, not rejected. Callers must supply supported paths. It only
computes keys. Batching, deduplication, and CDN requests belong to the caller.

Individual generators such as `computeResourcePathKey`, `computeAuthoredContentKey`,
`computeSiteKey`, `compute404Key`, and `computePriceRulesKey` remain available for
both response tagging and explicit purge operations.

`computeProductPathKey` remains a deprecated alias of `computeResourcePathKey`,
with the same arguments and generated keys. Existing imports continue to work.

## Shared secrets

Runtime-neutral helpers (standard Web Crypto only; Cloudflare Workers and Node.js 20+)
for checking shared secrets such as API keys:

- `timingSafeEqual(a, b)`: resolves `true` if both are equal non-empty strings. Values are
  compared as HMAC-SHA256 tags under a random per-isolate key, so neither content nor
  length of the expected value leaks through timing.
- `parseSecretList(config)`: a comma-separated string or a string array becomes a list of
  trimmed, non-empty secrets; anything else becomes `[]`.
- `verifySharedSecret(candidate, config)`: resolves `true` if `candidate` equals any secret
  in `config`. Every secret is compared, so `"new-key, old-key"` supports key rotation
  without revealing which key matched. Empty or missing config never matches.
