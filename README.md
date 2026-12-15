# helix-commerce-shared

[![npm](https://img.shields.io/npm/v/@adobe/helix-commerce-shared)](https://www.npmjs.com/package/@adobe/helix-commerce-shared)
[![Build](https://github.com/adobe-rnd/helix-commerce-shared/actions/workflows/main.yaml/badge.svg)](https://github.com/adobe-rnd/helix-commerce-shared/actions/workflows/main.yaml)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE.txt)

Shared types and utilities for the Edge Commerce (Product Bus) services, including the Commerce API, product pipeline, indexers and image collector.

## Installation

```bash
npm install @adobe/helix-commerce-shared
```

## Usage

```js
import { computePurgeKeys, verifySharedSecret } from '@adobe/helix-commerce-shared';

const keys = await computePurgeKeys('my-org', 'my-site', '/products/blender-pro-500');

const authorized = await verifySharedSecret(request.headers.get('x-api-key'), env.API_KEYS);
```

Type definitions are available as type-only entry points:

```ts
import type * as SharedTypes from '@adobe/helix-commerce-shared/types';
import type { StoredOrderItem } from '@adobe/helix-commerce-shared/public-types';
```

## API

| Module | Exports |
| --- | --- |
| Storage | `StorageClient` for reading and writing products, images, query indexes, merchant feeds and index registries in the catalog bucket |
| Cache | Response-key builders, purge-key selection and individual cache key generators |
| Media | Image URL validation, image lookup and extraction, and media URL helpers |
| Errors | `ResponseError`, `errorResponse` and `errorWithResponse` |
| Indexing | Index tag validation, index path resolution and indexing job planning |
| Paths | `checkDeliveryPath`, product and directory path patterns and validators, matching Edge Delivery's rules |
| Crypto | `timingSafeEqual`, `parseSecretList` and `verifySharedSecret` for shared-secret checks |

Each module has a TypeScript declaration file in `src/` that documents its functions.

## Public types

The generated region of `src/types/public.d.ts` is maintained by [helix-commerce-api](https://github.com/adobe-rnd/helix-commerce-api), which opens pull requests here when its public types change. Do not edit that region by hand. Types below the generated region are maintained in this repository.

## Renovate preset

`default.json` is a shared [Renovate](https://docs.renovatebot.com/) preset for Edge Commerce repositories. To use it, add this to the repository's Renovate config:

```json
{
  "extends": ["github>adobe-rnd/helix-commerce-shared"]
}
```

## Development

Requires Node.js 22.

```bash
npm ci
npm test       # unit tests with coverage
npm run lint
```

A pre-commit hook runs ESLint on staged files.

## Releasing

Releases are automated with [semantic-release](https://semantic-release.gitbook.io/). Every push to `main` analyzes the [conventional commit](https://www.conventionalcommits.org/) messages, then publishes a new version to npm and creates a GitHub release when needed.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and the [code of conduct](CODE_OF_CONDUCT.md).

## License

Licensed under the [Apache License 2.0](LICENSE.txt).
