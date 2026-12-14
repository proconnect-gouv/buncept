# buncept

[![npm](https://img.shields.io/npm/v/buncept)](https://www.npmjs.com/package/buncept)
[![CI](https://github.com/proconnect-gouv/buncept/actions/workflows/ci.yml/badge.svg)](https://github.com/proconnect-gouv/buncept/actions/workflows/ci.yml)
[![Guide](https://github.com/proconnect-gouv/buncept/actions/workflows/pages.yml/badge.svg)](https://proconnect-gouv.github.io/buncept/)
[![License: MIT](https://img.shields.io/github/license/proconnect-gouv/buncept)](LICENSE)
[![Runtime: Bun](https://img.shields.io/badge/runtime-Bun-black?logo=bun)](https://bun.com/docs/runtime/webview)
[![API: CodeceptJS](https://img.shields.io/badge/API-CodeceptJS-6b4fbb)](https://codecept.io/)

🎭 Browser tests that read like sentences, on Bun's test runner.

Read the guide, where every example runs in this repo's test suite: https://proconnect-gouv.github.io/buncept/

## AI coding agents

The package ships an agent skill in `skills/buncept/`. Copy or symlink that folder into your coding agent's skills directory (`.claude/skills/` reaches Claude Code, omp and opencode).

## Credits

- [CodeceptJS](https://codecept.io/): buncept borrows its `Scenario` and `I` actor API, its step names and its locator rules.
- [Bun.WebView](https://bun.com/docs/runtime/webview): drives the real Chrome behind every step.

## License

© 2026 ProConnect, [MIT License](LICENSE).
