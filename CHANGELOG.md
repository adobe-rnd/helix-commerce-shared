## [1.22.4](https://github.com/adobe-rnd/helix-commerce-shared/compare/v1.22.3...v1.22.4) (2026-12-18)


### Bug Fixes

* **deps:** update dependency @adobe/helix-shared-utils to v3.2.1 ([#111](https://github.com/adobe-rnd/helix-commerce-shared/issues/111)) ([e7e1ec5](https://github.com/adobe-rnd/helix-commerce-shared/commit/e7e1ec5af40e98309c5b3a5376085c7dceef5c69))

## [1.22.3](https://github.com/adobe-rnd/helix-commerce-shared/compare/v1.22.2...v1.22.3) (2026-12-17)


### Bug Fixes

* **deps:** update dependency @adobe/helix-shared-utils to v3.2.0 ([#110](https://github.com/adobe-rnd/helix-commerce-shared/issues/110)) ([1e90267](https://github.com/adobe-rnd/helix-commerce-shared/commit/1e90267e68d99b8551724a57233ad2efcae676fa))

## [1.22.2](https://github.com/adobe-rnd/helix-commerce-shared/compare/v1.22.1...v1.22.2) (2026-12-15)


### Bug Fixes

* share the index storage key builder so the root index never gets a // key ([9b38624](https://github.com/adobe-rnd/helix-commerce-shared/commit/9b3862443bcccc8e225272c7aa935f7f0e476e18)), closes [#108](https://github.com/adobe-rnd/helix-commerce-shared/issues/108)

## [1.22.1](https://github.com/adobe-rnd/helix-commerce-shared/compare/v1.22.0...v1.22.1) (2026-12-15)


### Bug Fixes

* **types:** sync public types from helix-commerce-api[#709](https://github.com/adobe-rnd/helix-commerce-shared/issues/709) ([67d526e](https://github.com/adobe-rnd/helix-commerce-shared/commit/67d526ec6d609c088b980acdc92931f2489bf937))

# [1.22.0](https://github.com/adobe-rnd/helix-commerce-shared/compare/v1.21.2...v1.22.0) (2026-12-15)


### Bug Fixes

* fail closed on non-string paths in checkDeliveryPath ([c00c82e](https://github.com/adobe-rnd/helix-commerce-shared/commit/c00c82ebbec8e37746971c26bb803e3e2da02e87))
* return boolean from path validators instead of a type predicate ([11adcda](https://github.com/adobe-rnd/helix-commerce-shared/commit/11adcda4943c36748662b6dc808d34531d04a612))


### Features

* shared product and directory path validation ([674af5d](https://github.com/adobe-rnd/helix-commerce-shared/commit/674af5dafdfe0e4140399dc0bae8bc9038687498)), closes [#105](https://github.com/adobe-rnd/helix-commerce-shared/issues/105)

## [1.21.2](https://github.com/adobe-rnd/helix-commerce-shared/compare/v1.21.1...v1.21.2) (2026-12-15)


### Bug Fixes

* **deps:** update dependency @cloudflare/workers-types to v4.20260702.1 ([#103](https://github.com/adobe-rnd/helix-commerce-shared/issues/103)) ([9646f5b](https://github.com/adobe-rnd/helix-commerce-shared/commit/9646f5bb10824083bad3bf26a72d41b213cb8505))

## [1.21.1](https://github.com/adobe-rnd/helix-commerce-shared/compare/v1.21.0...v1.21.1) (2026-12-10)


### Bug Fixes

* publish as @adobe/helix-commerce-shared ([20cfe20](https://github.com/adobe-rnd/helix-commerce-shared/commit/20cfe2055f7108903fc17925478f208172413402))
* publish as @adobe/helix-product-shared ([1d578c1](https://github.com/adobe-rnd/helix-commerce-shared/commit/1d578c1657a84bbb9b015a044d8dda10e5a5c0d8))

# [1.21.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.20.0...v1.21.0) (2026-12-07)


### Bug Fixes

* **crypto:** reject lone surrogates, compare keys concurrently, document security rationale ([a41ce06](https://github.com/adobe-rnd/helix-product-shared/commit/a41ce06a11651fc77b706493a34d53026a9f1edb))


### Features

* **crypto:** add constant-time secret and multi-key verification helpers ([2f8948a](https://github.com/adobe-rnd/helix-product-shared/commit/2f8948a82d622114a4c34ed79cbf284467b0c657))

# [1.20.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.19.1...v1.20.0) (2026-12-01)


### Bug Fixes

* **cache:** purge merchant feeds by exact path ([13c6e40](https://github.com/adobe-rnd/helix-product-shared/commit/13c6e40cbdb4c78a5175441564db55b921b7046e))


### Features

* **cache:** add resource-neutral path key export ([8c71705](https://github.com/adobe-rnd/helix-product-shared/commit/8c71705c1b354c05c66257fcb220b27ef3061f64))
* **cache:** separate response keys from purge selection ([26daca3](https://github.com/adobe-rnd/helix-product-shared/commit/26daca395ce8609fcf6825dc737d99638221cf0c)), closes [#92](https://github.com/adobe-rnd/helix-product-shared/issues/92)

## [1.19.1](https://github.com/adobe-rnd/helix-product-shared/compare/v1.19.0...v1.19.1) (2026-10-30)


### Bug Fixes

* fetch images once with a user agent and report failures ([1f43744](https://github.com/adobe-rnd/helix-product-shared/commit/1f43744cb8c250a003c3ef03c2c811496d7716d7))
* route lookup failures through the image failure path ([4bfe576](https://github.com/adobe-rnd/helix-product-shared/commit/4bfe576715bab7e9118a512abbf166b93582b5fb))

# [1.19.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.18.2...v1.19.0) (2026-09-29)


### Bug Fixes

* **types:** include metaImage in generated ProductBusEntry ([de4071e](https://github.com/adobe-rnd/helix-product-shared/commit/de4071e41b60fab054fb78efc4078267458223e0))


### Features

* **media:** support product metaImage collection ([0027f10](https://github.com/adobe-rnd/helix-product-shared/commit/0027f10c958e30cf0be41bcc09049e8f2b3770fc))

## [1.18.2](https://github.com/adobe-rnd/helix-product-shared/compare/v1.18.1...v1.18.2) (2026-09-28)


### Bug Fixes

* **indexing:** evict from the path fallback based on the prior tags' indices ([f1ded8c](https://github.com/adobe-rnd/helix-product-shared/commit/f1ded8ced025e1fa3d8a0997db6ef74aec8dd2d0))

## [1.18.1](https://github.com/adobe-rnd/helix-product-shared/compare/v1.18.0...v1.18.1) (2026-09-24)


### Bug Fixes

* **types:** sync public types from helix-commerce-api[#554](https://github.com/adobe-rnd/helix-product-shared/issues/554) ([910f994](https://github.com/adobe-rnd/helix-product-shared/commit/910f994343cdee2cad158d1f69cb9b5727a71efe))

# [1.18.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.17.5...v1.18.0) (2026-09-24)


### Bug Fixes

* **storage:** detect precondition failures on conditional index registry saves ([6a58682](https://github.com/adobe-rnd/helix-product-shared/commit/6a5868202bba38b7de9f4a7bbfc51af0a093c6d4))


### Features

* **indexing:** shared index resolver and tag helpers ([e0ef1d8](https://github.com/adobe-rnd/helix-product-shared/commit/e0ef1d8f5da173322628723d835e17fa05662c86))
* **types:** index registry entry types and IndexingJobProduct.rootPath ([e709d92](https://github.com/adobe-rnd/helix-product-shared/commit/e709d924cf49ac3a4c83052e559d7f2e39b8e242))

## [1.17.5](https://github.com/adobe-rnd/helix-product-shared/compare/v1.17.4...v1.17.5) (2026-09-04)


### Bug Fixes

* **types:** sync public types from helix-commerce-api[#530](https://github.com/adobe-rnd/helix-product-shared/issues/530) ([#78](https://github.com/adobe-rnd/helix-product-shared/issues/78)) ([1e4a75e](https://github.com/adobe-rnd/helix-product-shared/commit/1e4a75e29d1e31f945486e2ae8ba2dfe164d94fe))

## [1.17.4](https://github.com/adobe-rnd/helix-product-shared/compare/v1.17.3...v1.17.4) (2026-09-02)


### Bug Fixes

* **types:** sync public types from helix-commerce-api[#526](https://github.com/adobe-rnd/helix-product-shared/issues/526) ([#77](https://github.com/adobe-rnd/helix-product-shared/issues/77)) ([b330154](https://github.com/adobe-rnd/helix-product-shared/commit/b3301549fef9f1e5f56eac936b65df5ad6844014))

## [1.17.3](https://github.com/adobe-rnd/helix-product-shared/compare/v1.17.2...v1.17.3) (2026-08-21)


### Bug Fixes

* **types:** sync public types from helix-commerce-api[#517](https://github.com/adobe-rnd/helix-product-shared/issues/517) ([b43a88f](https://github.com/adobe-rnd/helix-product-shared/commit/b43a88fd0e2cd6c3857534e3869fe935d955ac4e))

## [1.17.2](https://github.com/adobe-rnd/helix-product-shared/compare/v1.17.1...v1.17.2) (2026-08-10)


### Bug Fixes

* **types:** sync public types from helix-commerce-api[#504](https://github.com/adobe-rnd/helix-product-shared/issues/504) ([30768d4](https://github.com/adobe-rnd/helix-product-shared/commit/30768d4fa516598c4700120ccae743c1ad12c4f0))

## [1.17.1](https://github.com/adobe-rnd/helix-product-shared/compare/v1.17.0...v1.17.1) (2026-08-07)


### Bug Fixes

* **types:** sync public types from helix-commerce-api[#499](https://github.com/adobe-rnd/helix-product-shared/issues/499) ([09091b1](https://github.com/adobe-rnd/helix-product-shared/commit/09091b153bb8ba8d39a0b4f7ff9a85fb902a4ff6))

# [1.17.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.16.5...v1.17.0) (2026-07-31)


### Features

* **cache:** add product path variants ([6a1b87a](https://github.com/adobe-rnd/helix-product-shared/commit/6a1b87a14ca1e54c136c26c6ad8ea26ca00b767c))

## [1.16.5](https://github.com/adobe-rnd/helix-product-shared/compare/v1.16.4...v1.16.5) (2026-07-22)


### Bug Fixes

* **types:** sync public types from helix-commerce-api[#481](https://github.com/adobe-rnd/helix-product-shared/issues/481) ([#71](https://github.com/adobe-rnd/helix-product-shared/issues/71)) ([0dd7617](https://github.com/adobe-rnd/helix-product-shared/commit/0dd76175778125ceb5fbe9e16f7d31baaf6bf4db))

## [1.16.4](https://github.com/adobe-rnd/helix-product-shared/compare/v1.16.3...v1.16.4) (2026-07-06)


### Bug Fixes

* **types:** sync public types from helix-commerce-api[#442](https://github.com/adobe-rnd/helix-product-shared/issues/442) ([82fa8f4](https://github.com/adobe-rnd/helix-product-shared/commit/82fa8f40029ade64445905a26c270f04660ad030))

## [1.16.3](https://github.com/adobe-rnd/helix-product-shared/compare/v1.16.2...v1.16.3) (2026-06-23)


### Bug Fixes

* **types:** sync public types from helix-commerce-api[#435](https://github.com/adobe-rnd/helix-product-shared/issues/435) ([9f0d114](https://github.com/adobe-rnd/helix-product-shared/commit/9f0d114656c98ae4033062a22399221e30243afd))

## [1.16.2](https://github.com/adobe-rnd/helix-product-shared/compare/v1.16.1...v1.16.2) (2026-06-23)


### Bug Fixes

* **types:** sync public types from helix-commerce-api[#433](https://github.com/adobe-rnd/helix-product-shared/issues/433) ([#66](https://github.com/adobe-rnd/helix-product-shared/issues/66)) ([1c175df](https://github.com/adobe-rnd/helix-product-shared/commit/1c175dfa7b0d0ab2ad40bbfb67f4a373a8ea160e))

## [1.16.1](https://github.com/adobe-rnd/helix-product-shared/compare/v1.16.0...v1.16.1) (2026-06-23)


### Bug Fixes

* add types-sync markers, remove public types ([#64](https://github.com/adobe-rnd/helix-product-shared/issues/64)) ([790bc42](https://github.com/adobe-rnd/helix-product-shared/commit/790bc42e5f545ec1f8894bc108e85dae5e42148e))

# [1.16.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.15.0...v1.16.0) (2026-06-21)


### Features

* **types:** document order request and error response schemas ([2e9c30f](https://github.com/adobe-rnd/helix-product-shared/commit/2e9c30f3cef455c64fb67a5473e980c836091cc3))

# [1.15.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.14.0...v1.15.0) (2026-06-19)


### Features

* **types:** add JSDoc descriptions to public product types ([bb68bb4](https://github.com/adobe-rnd/helix-product-shared/commit/bb68bb45d5162856ee2c3c6c9de9a65199b40a3e))
* **types:** add missing availabilityDate and feeds to ProductBusEntry ([c398fe3](https://github.com/adobe-rnd/helix-product-shared/commit/c398fe3aa5cc14d570cecc2871fcb68ef6e5dd54))

# [1.14.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.13.0...v1.14.0) (2026-06-18)


### Features

* **types:** add customer timezone to orders ([a4a93a4](https://github.com/adobe-rnd/helix-product-shared/commit/a4a93a49c7c055cee1a75d243d5864007ab7ed5d))

# [1.13.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.12.0...v1.13.0) (2026-06-15)


### Features

* **types:** add address validation state ([0169dff](https://github.com/adobe-rnd/helix-product-shared/commit/0169dff1f9f3add4f4734b2c87c9de58a0703c37))

# [1.12.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.11.0...v1.12.0) (2026-05-28)


### Features

* add `ProductBusWeight` and rework `ShippingDimensions` schema ([ad93368](https://github.com/adobe-rnd/helix-product-shared/commit/ad9336821aec421c7e9fc88e614193d021efb4e6))

# [1.11.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.10.2...v1.11.0) (2026-05-25)


### Features

* optional `taxCode` and `taxData` on `BundleItemSimple` and `BundleItemVariant` ([3f2dd41](https://github.com/adobe-rnd/helix-product-shared/commit/3f2dd414e0b054e80dd72ae772861414808b2076))

## [1.10.2](https://github.com/adobe-rnd/helix-product-shared/compare/v1.10.1...v1.10.2) (2026-05-22)


### Bug Fixes

* add friendlyId prefix option ([#55](https://github.com/adobe-rnd/helix-product-shared/issues/55)) ([5bc527d](https://github.com/adobe-rnd/helix-product-shared/commit/5bc527d3f22ba9d7b826c2494ed3fb18c0dd7265))

## [1.10.1](https://github.com/adobe-rnd/helix-product-shared/compare/v1.10.0...v1.10.1) (2026-05-21)


### Bug Fixes

* release ([0a7905e](https://github.com/adobe-rnd/helix-product-shared/commit/0a7905e9f5e01201229d0cb91013ed928d028eba))

# [1.10.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.9.6...v1.10.0) (2026-05-21)


### Features

* add `OrderItem.bundleItems` for resolved bundle components ([2f3ddc2](https://github.com/adobe-rnd/helix-product-shared/commit/2f3ddc2747b4df86a252940021c8f43c23822e74))

## [1.9.6](https://github.com/adobe-rnd/helix-product-shared/compare/v1.9.5...v1.9.6) (2026-05-21)


### Bug Fixes

* add friendlyId config types ([#52](https://github.com/adobe-rnd/helix-product-shared/issues/52)) ([9f161ba](https://github.com/adobe-rnd/helix-product-shared/commit/9f161ba6af6a835e788cdc4024f281ef1438d929))

## [1.9.5](https://github.com/adobe-rnd/helix-product-shared/compare/v1.9.4...v1.9.5) (2026-05-21)


### Bug Fixes

* types for bundle support ([64df0e8](https://github.com/adobe-rnd/helix-product-shared/commit/64df0e8a69a25eb17b8ae483b64c60d3d1a625b2))

## [1.9.4](https://github.com/adobe-rnd/helix-product-shared/compare/v1.9.3...v1.9.4) (2026-05-16)


### Bug Fixes

* add types of product conditions on price-rules ([#50](https://github.com/adobe-rnd/helix-product-shared/issues/50)) ([d2a1740](https://github.com/adobe-rnd/helix-product-shared/commit/d2a1740299ff36a8f9e1efdb3249c8f104a5f836))

## [1.9.3](https://github.com/adobe-rnd/helix-product-shared/compare/v1.9.2...v1.9.3) (2026-05-16)


### Bug Fixes

* update pricerule types ([#49](https://github.com/adobe-rnd/helix-product-shared/issues/49)) ([468b7a9](https://github.com/adobe-rnd/helix-product-shared/commit/468b7a9fcfb6d4aa17b6ac04c8699621faf472eb))

## [1.9.2](https://github.com/adobe-rnd/helix-product-shared/compare/v1.9.1...v1.9.2) (2026-05-14)


### Bug Fixes

* add giftMessage to order type ([5e00bb5](https://github.com/adobe-rnd/helix-product-shared/commit/5e00bb5e406f46da7c5e173083cc8b7c00dd2bce))
* add limit ([bcbce5e](https://github.com/adobe-rnd/helix-product-shared/commit/bcbce5e4c2d7822cc6620bd80f6ebc0405b1523f))

## [1.9.1](https://github.com/adobe-rnd/helix-product-shared/compare/v1.9.0...v1.9.1) (2026-05-11)


### Bug Fixes

* add country and locale to productbusentry ([#47](https://github.com/adobe-rnd/helix-product-shared/issues/47)) ([d0bb7b9](https://github.com/adobe-rnd/helix-product-shared/commit/d0bb7b916455d861461f30ca41da021d387ab81e))

# [1.9.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.8.4...v1.9.0) (2026-05-08)


### Features

* add `taxCode` and `taxData` fields to `ProductBusEntry` ([d8096ed](https://github.com/adobe-rnd/helix-product-shared/commit/d8096ed76c5ee76a60dde1d5a44b1b457cb830b5))

## [1.8.4](https://github.com/adobe-rnd/helix-product-shared/compare/v1.8.3...v1.8.4) (2026-05-08)


### Bug Fixes

* price rule types ([#45](https://github.com/adobe-rnd/helix-product-shared/issues/45)) ([848f1e0](https://github.com/adobe-rnd/helix-product-shared/commit/848f1e0bb0b363d1facb472a72b8fcd812b190e0))

## [1.8.3](https://github.com/adobe-rnd/helix-product-shared/compare/v1.8.2...v1.8.3) (2026-04-15)


### Bug Fixes

* add cache type exports ([#44](https://github.com/adobe-rnd/helix-product-shared/issues/44)) ([5b3761d](https://github.com/adobe-rnd/helix-product-shared/commit/5b3761d2551fccdc7beb3084fa87858474f2d568))

## [1.8.2](https://github.com/adobe-rnd/helix-product-shared/compare/v1.8.1...v1.8.2) (2026-04-15)


### Bug Fixes

* add index/sitemap purge key methods ([#43](https://github.com/adobe-rnd/helix-product-shared/issues/43)) ([a539c51](https://github.com/adobe-rnd/helix-product-shared/commit/a539c51be88df243ec3dfbb03adea1c5cb5db026))

## [1.8.1](https://github.com/adobe-rnd/helix-product-shared/compare/v1.8.0...v1.8.1) (2026-04-14)


### Bug Fixes

* add order.custom ([#42](https://github.com/adobe-rnd/helix-product-shared/issues/42)) ([e1e6c91](https://github.com/adobe-rnd/helix-product-shared/commit/e1e6c919bae8d0e2baab9c2a13f6a5588e2297c5))

# [1.8.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.7.3...v1.8.0) (2026-04-13)


### Features

* add imageUrl and productUrl optional fields to OrderItem interface ([db9822d](https://github.com/adobe-rnd/helix-product-shared/commit/db9822dcbc250e12e070efe6f25dc655a5af0125))

## [1.7.3](https://github.com/adobe-rnd/helix-product-shared/compare/v1.7.2...v1.7.3) (2026-04-03)


### Bug Fixes

* parallel image failure bug ([#40](https://github.com/adobe-rnd/helix-product-shared/issues/40)) ([6f64d75](https://github.com/adobe-rnd/helix-product-shared/commit/6f64d75b37e1589120b06b02a95a78eea62e92e8))

## [1.7.2](https://github.com/adobe-rnd/helix-product-shared/compare/v1.7.1...v1.7.2) (2026-04-02)


### Bug Fixes

* add estimateToken to order ([#39](https://github.com/adobe-rnd/helix-product-shared/issues/39)) ([3078c9b](https://github.com/adobe-rnd/helix-product-shared/commit/3078c9b3fbada90f05cfeec7710e84371e433934))

## [1.7.1](https://github.com/adobe-rnd/helix-product-shared/compare/v1.7.0...v1.7.1) (2026-04-02)


### Bug Fixes

* add journal types ([#38](https://github.com/adobe-rnd/helix-product-shared/issues/38)) ([f9bf377](https://github.com/adobe-rnd/helix-product-shared/commit/f9bf37758da643e8fa396ce20af1a0c58c1d3ee3))

# [1.7.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.6.3...v1.7.0) (2026-03-25)


### Features

* add jsonldExtensions to ProductBusEntry and ProductBusVariant type ([#37](https://github.com/adobe-rnd/helix-product-shared/issues/37)) ([d2ab646](https://github.com/adobe-rnd/helix-product-shared/commit/d2ab6464cbf859fe56c2132c0cd504a4793cd88c))

## [1.6.3](https://github.com/adobe-rnd/helix-product-shared/compare/v1.6.2...v1.6.3) (2026-03-18)


### Bug Fixes

* add billing address ([b57d500](https://github.com/adobe-rnd/helix-product-shared/commit/b57d5000d3e2c665b4597b42ae0f459f762a00c2))

## [1.6.2](https://github.com/adobe-rnd/helix-product-shared/compare/v1.6.1...v1.6.2) (2026-03-14)


### Bug Fixes

* add types ([#34](https://github.com/adobe-rnd/helix-product-shared/issues/34)) ([bc64f84](https://github.com/adobe-rnd/helix-product-shared/commit/bc64f84b4914173e7e2ffaee6384af8bd800bb7d))

## [1.6.1](https://github.com/adobe-rnd/helix-product-shared/compare/v1.6.0...v1.6.1) (2026-03-10)


### Bug Fixes

* always add images to internal ([#33](https://github.com/adobe-rnd/helix-product-shared/issues/33)) ([2c30803](https://github.com/adobe-rnd/helix-product-shared/commit/2c30803412418d79feb69ad6f1d7f70f24066e5c))

# [1.6.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.5.6...v1.6.0) (2026-03-06)


### Features

* support optional image filename metadata ([#32](https://github.com/adobe-rnd/helix-product-shared/issues/32)) ([fe4227d](https://github.com/adobe-rnd/helix-product-shared/commit/fe4227d2fc5ea34fc662f2f8d1ee565eda89851b))

## [1.5.6](https://github.com/adobe-rnd/helix-product-shared/compare/v1.5.5...v1.5.6) (2026-02-20)


### Bug Fixes

* add webp to mime lookup ([#31](https://github.com/adobe-rnd/helix-product-shared/issues/31)) ([b4740cb](https://github.com/adobe-rnd/helix-product-shared/commit/b4740cb7522c9ba9bc1e081791986592f639387f))

## [1.5.5](https://github.com/adobe-rnd/helix-product-shared/compare/v1.5.4...v1.5.5) (2026-02-17)


### Bug Fixes

* for extensionless get extension from content-type ([6ea43b0](https://github.com/adobe-rnd/helix-product-shared/commit/6ea43b0cfcad09975dd5517d6f15226fef9358f9))

## [1.5.4](https://github.com/adobe-rnd/helix-product-shared/compare/v1.5.3...v1.5.4) (2026-02-17)


### Bug Fixes

* extractExtension bug ([a0a577b](https://github.com/adobe-rnd/helix-product-shared/commit/a0a577b8a11d19564bd6b3104b1d6c59a92e90b2))

## [1.5.3](https://github.com/adobe-rnd/helix-product-shared/compare/v1.5.2...v1.5.3) (2026-02-12)


### Bug Fixes

* image lookup changes ([#27](https://github.com/adobe-rnd/helix-product-shared/issues/27)) ([c2577a4](https://github.com/adobe-rnd/helix-product-shared/commit/c2577a45786dc1ad4990acf2606369c52126c5af))

## [1.5.2](https://github.com/adobe-rnd/helix-product-shared/compare/v1.5.1...v1.5.2) (2026-02-03)


### Bug Fixes

* remove slugger ([53f1058](https://github.com/adobe-rnd/helix-product-shared/commit/53f105893c2bb7d4df01413a29d729c8672bcbc7))
* update computeProductKeys and add metadata cache keys ([ea026dc](https://github.com/adobe-rnd/helix-product-shared/commit/ea026dc496f674b231f9f7046ad77d8391a1dac6))

## [1.5.1](https://github.com/adobe-rnd/helix-product-shared/compare/v1.5.0...v1.5.1) (2026-01-22)


### Bug Fixes

* Image lookup ([#25](https://github.com/adobe-rnd/helix-product-shared/issues/25)) ([0d4cd5c](https://github.com/adobe-rnd/helix-product-shared/commit/0d4cd5c40d7c1821b58ac2e84ef4d71881475d90))

# [1.5.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.4.1...v1.5.0) (2026-01-08)


### Features

* index registry methods ([#24](https://github.com/adobe-rnd/helix-product-shared/issues/24)) ([c41de48](https://github.com/adobe-rnd/helix-product-shared/commit/c41de48c6aecd67ec34461ce007ce3c5ac8f301e))

## [1.4.1](https://github.com/adobe-rnd/helix-product-shared/compare/v1.4.0...v1.4.1) (2025-12-18)


### Bug Fixes

* add head/delete methods ([#23](https://github.com/adobe-rnd/helix-product-shared/issues/23)) ([4e2ac7f](https://github.com/adobe-rnd/helix-product-shared/commit/4e2ac7f1c4c9a5972223b3eeafd7a24e5f2b2516))

# [1.4.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.3.4...v1.4.0) (2025-12-16)


### Features

* media, error utils ([#22](https://github.com/adobe-rnd/helix-product-shared/issues/22)) ([8a879ab](https://github.com/adobe-rnd/helix-product-shared/commit/8a879ab9d1922e260e4b28fe26f6c9f114c92e39))

## [1.3.4](https://github.com/adobe-rnd/helix-product-shared/compare/v1.3.3...v1.3.4) (2025-12-15)


### Bug Fixes

* force deploy ([#21](https://github.com/adobe-rnd/helix-product-shared/issues/21)) ([a1d542b](https://github.com/adobe-rnd/helix-product-shared/commit/a1d542b86062f5c66c92882737fe3435ff7ec914))

## [1.3.3](https://github.com/adobe-rnd/helix-product-shared/compare/v1.3.2...v1.3.3) (2025-12-15)


### Bug Fixes

* add examples to types ([183e0ee](https://github.com/adobe-rnd/helix-product-shared/commit/183e0ee96e530d47538657249194737158a71e5e))
* add index/feed byPath methods ([15e2169](https://github.com/adobe-rnd/helix-product-shared/commit/15e2169a215c517763c8b823ecd1162bc9461785))
* add product byPath methods ([0dfadea](https://github.com/adobe-rnd/helix-product-shared/commit/0dfadea67859992517ed5c6266fcf97453370138))
* change index key name, add comment ([0dd9d18](https://github.com/adobe-rnd/helix-product-shared/commit/0dd9d181886a3aa715c75e0a2bed229febaac9b3))

## [1.3.2](https://github.com/adobe-rnd/helix-product-shared/compare/v1.3.1...v1.3.2) (2025-12-09)


### Bug Fixes

* update job typings ([211b3f5](https://github.com/adobe-rnd/helix-product-shared/commit/211b3f5adc6cebffdac9f47e8e8d4cf9d528afea))

## [1.3.1](https://github.com/adobe-rnd/helix-product-shared/compare/v1.3.0...v1.3.1) (2025-12-09)


### Bug Fixes

* add computeProductPathKey type ([209cf1b](https://github.com/adobe-rnd/helix-product-shared/commit/209cf1b1c1f09e0196cd928c76f9eee62fcc9c89))

# [1.3.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.2.5...v1.3.0) (2025-12-09)


### Features

* add computeProductPathKey ([27deec7](https://github.com/adobe-rnd/helix-product-shared/commit/27deec7a8fa7e28368b96ac117b7084eca7d4da1))

## [1.2.5](https://github.com/adobe-rnd/helix-product-shared/compare/v1.2.4...v1.2.5) (2025-11-12)


### Bug Fixes

* putTo bucket method ([8442b3e](https://github.com/adobe-rnd/helix-product-shared/commit/8442b3effe1348da42d2de058d99c5f37b2911d8))

## [1.2.4](https://github.com/adobe-rnd/helix-product-shared/compare/v1.2.3...v1.2.4) (2025-10-31)


### Bug Fixes

* add authored content key helper ([d54a7f3](https://github.com/adobe-rnd/helix-product-shared/commit/d54a7f3ec100ab646fc1c3138c64157d3c52948f))

## [1.2.3](https://github.com/adobe-rnd/helix-product-shared/compare/v1.2.2...v1.2.3) (2025-10-29)


### Bug Fixes

* feed type changes ([38a2314](https://github.com/adobe-rnd/helix-product-shared/commit/38a2314cdbf0bdb0b6628a03ecb13ab102f23dd8))

## [1.2.2](https://github.com/adobe-rnd/helix-product-shared/compare/v1.2.1...v1.2.2) (2025-10-22)


### Bug Fixes

* add media cache keys ([a1b991c](https://github.com/adobe-rnd/helix-product-shared/commit/a1b991c522197e8ffdcb36c30856619a6ba0d95c))
* tweaks ([c1e6dc0](https://github.com/adobe-rnd/helix-product-shared/commit/c1e6dc0daffdbcef3de6368d5d90ff4d9387de62))

## [1.2.1](https://github.com/adobe-rnd/helix-product-shared/compare/v1.2.0...v1.2.1) (2025-10-02)


### Bug Fixes

* don't compute site key ([afe5db4](https://github.com/adobe-rnd/helix-product-shared/commit/afe5db46a825c17e83971c9d9d783ee174681862))
* tests ([5f6383a](https://github.com/adobe-rnd/helix-product-shared/commit/5f6383a37f6af6354f25bc940d0d97da9415e829))
* use mocha ([b1169c7](https://github.com/adobe-rnd/helix-product-shared/commit/b1169c700f093898ed2160402a074c126e4e7511))

# [1.2.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.1.2...v1.2.0) (2025-10-02)


### Bug Fixes

* add cache.js to export ([ebee4ef](https://github.com/adobe-rnd/helix-product-shared/commit/ebee4ef1a3b756b513b4c7a12850591a4d187b3c))
* add compute404Key ([bed7777](https://github.com/adobe-rnd/helix-product-shared/commit/bed7777b8bf0556f84df650524f6407b9da01bdd))


### Features

* add cache key utils ([bbef8c6](https://github.com/adobe-rnd/helix-product-shared/commit/bbef8c675cc52b98b62f3de1e6fc131f9e084f42))

## [1.1.2](https://github.com/adobe-rnd/helix-product-shared/compare/v1.1.1...v1.1.2) (2025-09-24)


### Bug Fixes

* tweaks ([90192a2](https://github.com/adobe-rnd/helix-product-shared/commit/90192a2d57a82899b57f74b68c91e2aa8e83ba60))

## [1.1.1](https://github.com/adobe-rnd/helix-product-shared/compare/v1.1.0...v1.1.1) (2025-09-23)


### Bug Fixes

* tweak type ([22a59e5](https://github.com/adobe-rnd/helix-product-shared/commit/22a59e5825801aae55025ebbf10d08258ae2f7de))

# [1.1.0](https://github.com/adobe-rnd/helix-product-shared/compare/v1.0.4...v1.1.0) (2025-09-23)


### Bug Fixes

* exports ([0846388](https://github.com/adobe-rnd/helix-product-shared/commit/0846388edfb32de780fbc37b28efa77bbb0db184))


### Features

* add storageclient ([6bbf70d](https://github.com/adobe-rnd/helix-product-shared/commit/6bbf70d34149de01155c41f90d38b93d55f2e69f))

## [1.0.4](https://github.com/adobe-rnd/helix-product-shared/compare/v1.0.3...v1.0.4) (2025-09-22)


### Bug Fixes

* more types ([e0ffd12](https://github.com/adobe-rnd/helix-product-shared/commit/e0ffd1279f466bc9526aa2f0993d77035356db49))

## [1.0.3](https://github.com/adobe-rnd/helix-product-shared/compare/v1.0.2...v1.0.3) (2025-09-22)


### Bug Fixes

* separate public types ([56f1ddc](https://github.com/adobe-rnd/helix-product-shared/commit/56f1ddc477f7b2a55c89fcd6b7a01b7cff9854d5))

## [1.0.2](https://github.com/adobe-rnd/helix-product-shared/compare/v1.0.1...v1.0.2) (2025-09-19)


### Bug Fixes

* add shared types ([3b2ab37](https://github.com/adobe-rnd/helix-product-shared/commit/3b2ab37c8e85414bb614a6abb0c759ee1087551c))

## [1.0.1](https://github.com/adobe-rnd/helix-product-shared/compare/v1.0.0...v1.0.1) (2025-08-27)


### Bug Fixes

* export from src ([edbd5d8](https://github.com/adobe-rnd/helix-product-shared/commit/edbd5d871cb27aa3c6c9c1caee949afda51e3468))

# 1.0.0 (2025-08-26)


### Bug Fixes

* add husky ([7e44b62](https://github.com/adobe-rnd/helix-product-shared/commit/7e44b62bf9e8f9bd0d98951375a5acc564bc62e2))
* setup plus slugger ([031683c](https://github.com/adobe-rnd/helix-product-shared/commit/031683c0b84d0f9f14e10119afa294bfabbe7ce0))
* update lock file ([0ce6f1e](https://github.com/adobe-rnd/helix-product-shared/commit/0ce6f1e08813809a21a6d98c4e3ac3fce741d3e3))
