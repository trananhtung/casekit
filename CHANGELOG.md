# Changelog

All notable changes to this project are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-06-22

### Added

- `words(input)` — acronym-aware, Unicode-aware word splitter.
- String case converters: `camelCase`, `pascalCase`, `snakeCase`, `kebabCase`,
  `constantCase`, `dotCase`, `pathCase`, `titleCase`, `sentenceCase`, `noCase`.
- Deep object-key transformers: `camelKeys`, `snakeKeys`, `kebabKeys`,
  `pascalKeys`, `constantKeys` — recurse through objects and arrays (toggle with
  `{ deep: false }`), immutable, and drop `__proto__`/`constructor`/`prototype`.
- ESM + CJS builds, types, and CI across Node 18 / 20 / 22.
