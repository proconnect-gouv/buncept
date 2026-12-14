# Changelog

## [1.1.0](https://github.com/proconnect-gouv/buncept/compare/v1.0.2...v1.1.0) (2026-12-14)

### Ajouté

- ✨ add seeNumberOfVisibleElements ([#19](https://github.com/proconnect-gouv/buncept/issues/19)) ([6608db7](https://github.com/proconnect-gouv/buncept/commit/6608db75876825f7883451ebba12605181ec9654))
- ✨ save a screenshot when a step fails ([#16](https://github.com/proconnect-gouv/buncept/issues/16)) ([8ca046f](https://github.com/proconnect-gouv/buncept/commit/8ca046f471002ab94bfb995e8d6cc6eefc839a31))
- ✨ list the page's elements when a step fails ([#14](https://github.com/proconnect-gouv/buncept/issues/14)) ([c0340e0](https://github.com/proconnect-gouv/buncept/commit/c0340e099d22c4a006f014432b504378c0748f8f))
- ✨ ship an agent skill with the package ([#13](https://github.com/proconnect-gouv/buncept/issues/13)) ([dba90d9](https://github.com/proconnect-gouv/buncept/commit/dba90d98ff3ae48288bbaaf8214c0be220de3cd8))

### Corrigé

- 🐛 fail a step in one second and keep its report ([#18](https://github.com/proconnect-gouv/buncept/issues/18)) ([03e5b97](https://github.com/proconnect-gouv/buncept/commit/03e5b978d5a5417ab2afa50ce6ec02a29ef46f2c))

### Documentation

- 📝 point the agent skill at the failure report ([#17](https://github.com/proconnect-gouv/buncept/issues/17)) ([b1b1119](https://github.com/proconnect-gouv/buncept/commit/b1b11194c3f9d1e8a5606128fc866453a1638ef0))

## [1.0.2](https://github.com/proconnect-gouv/buncept/compare/v1.0.1...v1.0.2) (2026-12-10)

### Corrigé

- 🐛 declare the page contract in protocol so consumers never type-check src/page ([#11](https://github.com/proconnect-gouv/buncept/issues/11)) ([c708386](https://github.com/proconnect-gouv/buncept/commit/c7083863184b9d6ccf107963d3742c367996151a))

## [1.0.1](https://github.com/proconnect-gouv/buncept/compare/v1.0.0...v1.0.1) (2026-12-10)

### Modifié

- 💄 add badges to the README ([#9](https://github.com/proconnect-gouv/buncept/issues/9)) ([3523207](https://github.com/proconnect-gouv/buncept/commit/3523207c138844ed6430b9759259e964f601d2f6))
- 🔧 keep the Renovate config in .github/renovate.json5 ([49999fd](https://github.com/proconnect-gouv/buncept/commit/49999fd6f8c427a9705b1fa30e021acfb2a86ec4))

### Dépendances

- ⬆️ Lock file maintenance ([#8](https://github.com/proconnect-gouv/buncept/issues/8)) ([521fe62](https://github.com/proconnect-gouv/buncept/commit/521fe62b455d5e4430092b9a808db66645c7af7b))
- ⬆️ Bump actions/setup-node from v6.5.0 to v7.2.0 ([#6](https://github.com/proconnect-gouv/buncept/issues/6)) ([d1ce110](https://github.com/proconnect-gouv/buncept/commit/d1ce1103530039ec1868ea9aac66de0a2db9f389))
- ⬆️ Bump node from 24.24.0 to 26.14.0 ([#7](https://github.com/proconnect-gouv/buncept/issues/7)) ([4b11337](https://github.com/proconnect-gouv/buncept/commit/4b1133729a27d1c2e9c5aad5f08c2ceaab8f5ee3))
- ⬆️ Bump actions/setup-node from v6.1.0 to v6.5.0 ([#5](https://github.com/proconnect-gouv/buncept/issues/5)) ([ad42161](https://github.com/proconnect-gouv/buncept/commit/ad42161d943753a15cbf6c3381bb82bdd69b44c8))
- ⬆️ Bump @tsconfig/bun from 1.0.11 to 1.0.12 ([#4](https://github.com/proconnect-gouv/buncept/issues/4)) ([574b997](https://github.com/proconnect-gouv/buncept/commit/574b997eaaebb0321cdd2d1338ad562d3105b259))

### Documentation

- 📝 describe the package as a CodeceptJS like API over Bun.WebView ([#10](https://github.com/proconnect-gouv/buncept/issues/10)) ([c47082a](https://github.com/proconnect-gouv/buncept/commit/c47082a062e6d190190b7a44bd295566dbca102a))

### Divers

- Add renovate.json ([fa3dc32](https://github.com/proconnect-gouv/buncept/commit/fa3dc32bda9eac17d962a2b7ef0496a12f754339))

## 1.0.0 (2026-12-10)

### Ajouté

- ✨ Première version publiée de buncept, extraite de hyyypertool : `Scenario` et l'acteur `I` façon CodeceptJS sur `Bun.WebView`.
