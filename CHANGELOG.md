# Changelog

Generated from [Conventional Commits](https://www.conventionalcommits.org) by
[git-cliff](https://git-cliff.org). Do not edit by hand.

## [0.4.5](https://github.com/sorinirimies/pi-squeeze/releases/tag/v0.4.5) — 2026-12-23


### 🐛 Fixes

- **ci:** Reject stale dependency update artifacts ([`4a1851a`](https://github.com/sorinirimies/pi-squeeze/commit/4a1851aa7513a34dc418519c1b1244f944ee9d4c))
## [0.4.4](https://github.com/sorinirimies/pi-squeeze/releases/tag/v0.4.4) — 2026-12-22


### 🔧 Build & CI

- **deps:** Bump actions/setup-node from 7.1.0 to 7.2.0 (#9) ([`7dbfee0`](https://github.com/sorinirimies/pi-squeeze/commit/7dbfee0ec83a4359d8de9b77303220cd9b93d52f))
## [0.4.3](https://github.com/sorinirimies/pi-squeeze/releases/tag/v0.4.3) — 2026-12-22


### ✨ Features

- Add RTK-first routing mode ([`17ab119`](https://github.com/sorinirimies/pi-squeeze/commit/17ab11943a0c55de5fe53a1b8cb8df55e880ced9))
- Prefer RTK automatically when installed ([`c71fb5b`](https://github.com/sorinirimies/pi-squeeze/commit/c71fb5b6667fb0d5ef8a1117762e6805aaf66462))

### 🐛 Fixes

- Update semver to address ReDoS advisory ([`a6461ef`](https://github.com/sorinirimies/pi-squeeze/commit/a6461ef35ec9dabb3ec2f5bd633eaf046e9eb589))

### 🔧 Build & CI

- Add gitea-microlab remote to justfile and remotes script ([`586a0d1`](https://github.com/sorinirimies/pi-squeeze/commit/586a0d1f4ca1f63905948d1d476ce65319439107))
- Cancel superseded runs (concurrency group) ([`5d1d623`](https://github.com/sorinirimies/pi-squeeze/commit/5d1d623f664cf748e3652ba7b22cda85492325ff))
- Run macOS nightly in macos.yml, not on every push ([`a04a43f`](https://github.com/sorinirimies/pi-squeeze/commit/a04a43f23108ae40ce15be9eae29f2bcaccec8f9))
- Mirror the default branch and tags to Codeberg ([`6f9da99`](https://github.com/sorinirimies/pi-squeeze/commit/6f9da999daf4fe83d2c0ba51c4c57c780080f371))
- **deps:** Bump Gitea workflow actions ([`928c314`](https://github.com/sorinirimies/pi-squeeze/commit/928c314586dcee01659438b0b17ae97f7370ab05))
- Move Codeberg mirror push into a tested nu script ([`dc815ba`](https://github.com/sorinirimies/pi-squeeze/commit/dc815baec68896867360cce342ad54dc39e18a33))
- **deps:** Bump taiki-e/install-action from 2.90.11 to 2.90.17 (#10) ([`87fdedc`](https://github.com/sorinirimies/pi-squeeze/commit/87fdedcc432968f86e1e13b29b6f7956ede353d9))
- **deps:** Bump taiki-e/install-action from 2.90.17 to 2.90.19 (#11) ([`3169814`](https://github.com/sorinirimies/pi-squeeze/commit/3169814b08fd22455fa54160c279d9616af9663b))
- **deps:** Bump Gitea workflow actions ([`4104b37`](https://github.com/sorinirimies/pi-squeeze/commit/4104b37cce47ad0cc4caec67b86c53f1645f48e9))
- **deps:** Bump taiki-e/install-action from 2.90.19 to 2.91.3 (#12) ([`8b26d45`](https://github.com/sorinirimies/pi-squeeze/commit/8b26d45a29be516e6a43daf6ba806c929411be7c))
- **deps:** Bump Gitea workflow actions ([`4fac4e3`](https://github.com/sorinirimies/pi-squeeze/commit/4fac4e35d653c74c55ed03fdc8dbf1b833782485))

### 🧹 Chores

- Restore .codegraph/.gitignore (removed by mistake in the previous commit) ([`5466725`](https://github.com/sorinirimies/pi-squeeze/commit/54667250df8509aed7b0070e962633656fa55287))
- **license:** Dual license under MIT OR Apache-2.0 ([`ffce13b`](https://github.com/sorinirimies/pi-squeeze/commit/ffce13bf4c3c9b7014e35da860deab6418fd3e8e))
## [0.4.2](https://github.com/sorinirimies/pi-squeeze/releases/tag/v0.4.2) — 2026-12-04


### 🐛 Fixes

- **ci:** Override vulnerable transitive deps for security audit ([`53bb2f4`](https://github.com/sorinirimies/pi-squeeze/commit/53bb2f49a67cc36b2685ef43d026f84f3bdc2995))

### 🔧 Build & CI

- **deps:** Bump taiki-e/install-action from 2.88.1 to 2.90.3 (#4) ([`cd123d6`](https://github.com/sorinirimies/pi-squeeze/commit/cd123d61ebcb5b37c08422bdd741051bfb59ba93))
- **deps:** Bump Gitea workflow actions ([`9f4e4da`](https://github.com/sorinirimies/pi-squeeze/commit/9f4e4da95dd889f5fff26985b820ba1b3d80742d))
- **deps:** Bump taiki-e/install-action from 2.90.3 to 2.90.6 (#6) ([`15b21d3`](https://github.com/sorinirimies/pi-squeeze/commit/15b21d340563d052da29f86b7f3dd390e7c881bb))
- **deps:** Bump hustcer/setup-nu from 3.29 to 3.30 (#5) ([`b95d565`](https://github.com/sorinirimies/pi-squeeze/commit/b95d5654c6f2cc27ff309cdcffbbefdee27b38d7))
- **deps:** Bump Gitea workflow actions ([`ee05c44`](https://github.com/sorinirimies/pi-squeeze/commit/ee05c44f1996ac8b01054769fdfa3659fbb060e9))
- **deps:** Open an issue when the nightly fails; fix header comment ([`6fa054c`](https://github.com/sorinirimies/pi-squeeze/commit/6fa054c1aa3e351be765e7f194b576fa6dc13d0d))
- **deps:** Move the nightly failure notice into scripts/ci/notify_failure.nu ([`db75d83`](https://github.com/sorinirimies/pi-squeeze/commit/db75d83525805c2070f806c784b4ffe3d332a86a))
- **deps:** Bump taiki-e/install-action from 2.90.6 to 2.90.11 (#8) ([`f2287c3`](https://github.com/sorinirimies/pi-squeeze/commit/f2287c30459ad413835ac7693531ae1490f78663))
- **deps:** Bump Gitea workflow actions ([`ae50b59`](https://github.com/sorinirimies/pi-squeeze/commit/ae50b598047f3a813d267e73731282329f50dd1c))

### 🧹 Chores

- Nightly dev-tooling lockfile update 2026-11-12 (not released) ([`7d5ed46`](https://github.com/sorinirimies/pi-squeeze/commit/7d5ed464e67ead8e90983da530ae01d2f3002e83))
- Nightly dev-tooling lockfile update 2026-11-13 (not released) ([`51c5e13`](https://github.com/sorinirimies/pi-squeeze/commit/51c5e1385e14a192a5bfdfcd14ad729e4fb01f80))
- Nightly dev-tooling lockfile update 2026-11-17 (not released) ([`5c6baf6`](https://github.com/sorinirimies/pi-squeeze/commit/5c6baf638ff8aed8ee6db6115ddfb5b7da523d57))
- Nightly dev-tooling lockfile update 2026-11-18 (not released) ([`505792a`](https://github.com/sorinirimies/pi-squeeze/commit/505792a85e0e8a127dee0193871a2c63c03cbb56))
- Nightly dev-tooling lockfile update 2026-11-20 (not released) ([`4b49c0f`](https://github.com/sorinirimies/pi-squeeze/commit/4b49c0fc4092c337b5a76c95ec214a2a1b5567e7))
- Nightly dev-tooling lockfile update 2026-11-21 (not released) ([`a75c4ef`](https://github.com/sorinirimies/pi-squeeze/commit/a75c4eff7a309a30476bbf0e2ae99fa8f9fe6aa4))
- Nightly dev-tooling lockfile update 2026-11-22 (not released) ([`8b69a4f`](https://github.com/sorinirimies/pi-squeeze/commit/8b69a4fc800a873a952b50a58363e147a4e138f1))
- Nightly dev-tooling lockfile update 2026-11-24 (not released) ([`7a24a52`](https://github.com/sorinirimies/pi-squeeze/commit/7a24a52785a8a146253f0fe871d1aa550b4f4d0a))
## [0.4.1](https://github.com/sorinirimies/pi-squeeze/releases/tag/v0.4.1) — 2026-11-11


### 🐛 Fixes

- Missed log lists only commands no compactor handles ([`f015879`](https://github.com/sorinirimies/pi-squeeze/commit/f015879a9a4c45b858090b1833a327eb9f5f6086))
## [0.4.0](https://github.com/sorinirimies/pi-squeeze/releases/tag/v0.4.0) — 2026-11-11


### ✨ Features

- Run rtk-wrapped commands plain when a native compactor handles them; strip a leading cd dir; ([`fe404cc`](https://github.com/sorinirimies/pi-squeeze/commit/fe404cca863734727019a9a6725149c74cc70258))
- Log command heads and missed outputs, all-time report in /squeeze status, configurable maxRatio ([`4ea6ab4`](https://github.com/sorinirimies/pi-squeeze/commit/4ea6ab4987d58b3909308524511c0c1a5e644e22))

### 🐛 Fixes

- **ci:** Quality gate reads npm 12 pack --json output ([`bdde367`](https://github.com/sorinirimies/pi-squeeze/commit/bdde36780e1d53784fdae348971902c085825a2d))

### 🔧 Build & CI

- **deps:** Bump Gitea workflow actions ([`6698a07`](https://github.com/sorinirimies/pi-squeeze/commit/6698a07c9e875b9b5317556aafc912ae4f9f13db))

### 🧹 Chores

- Nightly dev-tooling lockfile update 2026-11-10 (not released) ([`619bff6`](https://github.com/sorinirimies/pi-squeeze/commit/619bff6cbf936e6cb27d3dba57e4744d8340863f))
- Nightly dev-tooling lockfile update 2026-11-11 (not released) ([`18b875c`](https://github.com/sorinirimies/pi-squeeze/commit/18b875c852267d38230ded63d442d28ac5d8b12c))
## [0.3.1](https://github.com/sorinirimies/pi-squeeze/releases/tag/v0.3.1) — 2026-11-09


### 🐛 Fixes

- **ci:** Nightly commit step accepts bool arg from nu ([`4989726`](https://github.com/sorinirimies/pi-squeeze/commit/49897267d1ab2a66123b2e9da43c8a5f75f4e6ce))

### 🔧 Build & CI

- Dependency policy (licenses, sources, bans) in the gate and security workflow ([`cd8c8b8`](https://github.com/sorinirimies/pi-squeeze/commit/cd8c8b836ec1ab970526450dc5760eb6b382d754))
- Scan the git history for secrets with gitleaks ([`4aa0eb1`](https://github.com/sorinirimies/pi-squeeze/commit/4aa0eb18a9d7593f6f8aeb833ce961d05b02760a))

### 🧹 Chores

- Nightly dev-tooling lockfile update 2026-11-09 (not released) ([`7d29f00`](https://github.com/sorinirimies/pi-squeeze/commit/7d29f0071f56b96d60a0d04b9ebe16f6e0bfd43e))
## [0.3.0](https://github.com/sorinirimies/pi-squeeze/releases/tag/v0.3.0) — 2026-11-02


### ✨ Features

- Log what each compaction saved to squeeze-savings.jsonl for usage trackers ([`ef56560`](https://github.com/sorinirimies/pi-squeeze/commit/ef565602ec0c41bba965819056a8572b2eb6453e))

### 🔧 Build & CI

- **deps:** Bump Gitea workflow actions ([`c268e69`](https://github.com/sorinirimies/pi-squeeze/commit/c268e697c6c99ae456ff2a31b91ae3f186aeec07))
## [0.2.1](https://github.com/sorinirimies/pi-squeeze/releases/tag/v0.2.1) — 2026-11-02


### 🐛 Fixes

- **ci:** A 409 from the other host publishing the same version first is not a failure; add release-gitea-starscream and pull-gitea-starscream recipes ([`941241e`](https://github.com/sorinirimies/pi-squeeze/commit/941241eb355186241df1c7fb6a457ba00d9811f5))

### 📚 Docs

- This repo's agent rules as a project skill in .agents/skills ([`132a476`](https://github.com/sorinirimies/pi-squeeze/commit/132a4760c2c386cf720e89810dd8453aae77c3c0))
- Drop the per-repo agent rules skill; the shared skills cover it ([`2d834a7`](https://github.com/sorinirimies/pi-squeeze/commit/2d834a726a1d2b395e2889a4a1471c97dc3f5bf5))

### 🔧 Build & CI

- **deps:** Bump taiki-e/install-action from 2.88.0 to 2.88.1 (#2) ([`0b2b07a`](https://github.com/sorinirimies/pi-squeeze/commit/0b2b07aeebd97370c6cbb5fb03c03b9786a764b7))
## [0.2.0](https://github.com/sorinirimies/pi-squeeze/releases/tag/v0.2.0) — 2026-11-02


### ✨ Features

- Compactors for package installs, pytest, jest/vitest, linters, logs, docker build, xcodebuild/swift and Android (gradle, adb); look through a trailing | tail / | head ([`3a1d262`](https://github.com/sorinirimies/pi-squeeze/commit/3a1d2626f37f632e5df19cafdd244aa63c1497f7))
- Android, Maven and JVM compactors: Android Lint, detekt, Kotlin/KSP warnings, R8, AAPT, gradle tasks/projects/insight reports, mvn, javac, stack traces, adb uiautomator/getprop/ps/top/dumpsys; compact pi-truncated output from its full log ([`9d11dff`](https://github.com/sorinirimies/pi-squeeze/commit/9d11dffe61c9aa1c431a025d67cd03fc0b354661))

### 🧪 Tests

- Anonymise the remaining fixtures ([`0b303d1`](https://github.com/sorinirimies/pi-squeeze/commit/0b303d1a5f8919f4e3fb7cdfa309939fa5ea640f))
## [0.1.0](https://github.com/sorinirimies/pi-squeeze/releases/tag/v0.1.0) — 2026-11-02


### ✨ Features

- Initial project scaffold ([`a3c3ae0`](https://github.com/sorinirimies/pi-squeeze/commit/a3c3ae074afe90539386bea1f38214674a229fd0))
- Compact rg, fd/find and lsd output ([`937f8c3`](https://github.com/sorinirimies/pi-squeeze/commit/937f8c3847ea03bd518d9ff751572d95a1d08628))
- Persisted settings, per-compactor switches, status line and README test ([`2bb0850`](https://github.com/sorinirimies/pi-squeeze/commit/2bb08506f0b4b2e767b950698d9dcbf14b3b512f))
- Optional rtk layer rewrites git, cargo, docker and friends through rtk ([`0f4a9be`](https://github.com/sorinirimies/pi-squeeze/commit/0f4a9bef2088ab7f5f1da0b87bdf2537ead6168a))
- Compact git diff and cargo test output, also for failed test runs ([`b575b33`](https://github.com/sorinirimies/pi-squeeze/commit/b575b336ecd39014e2e6a6f888f6fd2c34cbf917))
- Compact git status, log, show, blame, file lists, dust and generic noise ([`833457a`](https://github.com/sorinirimies/pi-squeeze/commit/833457a52a97709cac8e7565ae881c8148531e00))
- Compact cargo build/clippy/audit/tree, tsc, gradle, bun test, go test and tree output; recognise build and test output by content; compact failed builds ([`11ff42d`](https://github.com/sorinirimies/pi-squeeze/commit/11ff42d2ea9790a2c42fb9e4c2895c59bca148e1))
- Compact ls -l and eza -l listings; see through git -C/--no-pager, --color=never and cargo +toolchain ([`8533405`](https://github.com/sorinirimies/pi-squeeze/commit/8533405306f48b8b5b6f7567932a4f6ab2c23ce2))
- Group rg and grep -r output without line numbers when every path is a real file ([`cc6b18f`](https://github.com/sorinirimies/pi-squeeze/commit/cc6b18fbd745518dde6828aec5bb908dace3de3e))

### 🐛 Fixes

- **ci:** Quote the --json field list so gh gets one argument ([`8a8a5d5`](https://github.com/sorinirimies/pi-squeeze/commit/8a8a5d56c424284cd096603d8b848d2a3addef21))

### 📚 Docs

- **changelog:** Generate ([`acbb069`](https://github.com/sorinirimies/pi-squeeze/commit/acbb069a884e0dd58bbea5c5450758ff604950cb))
- **readme:** Add the Audit and Fuzz badges ([`57e031d`](https://github.com/sorinirimies/pi-squeeze/commit/57e031dfca063df67870d49e59bf9434d220f81a))
- **readme:** Keep every documented command valid ([`01a1cb8`](https://github.com/sorinirimies/pi-squeeze/commit/01a1cb8e2f34d090429f0295522b729919329790))
- Describe what pi-squeeze does in package.json and README ([`5ddd50e`](https://github.com/sorinirimies/pi-squeeze/commit/5ddd50ede5c7e2cd98e322c945ce526ed59f0b60))

### 🔧 Build & CI

- **deps:** Bump taiki-e/install-action from 2.87.32 to 2.88.0 (#1) ([`5f532f7`](https://github.com/sorinirimies/pi-squeeze/commit/5f532f747210109886ff6a3ba6d517cd3a0e8fca))
- Cut a release from the Release workflow (bump, changelog, tag, push, publish) ([`6715110`](https://github.com/sorinirimies/pi-squeeze/commit/6715110abf4afed025a36fa015af17ff15a02dec))

### 🧹 Chores

- Ignore .codegraph index ([`17f93a4`](https://github.com/sorinirimies/pi-squeeze/commit/17f93a4952891d09bfba69f11f9950cf218245ca))

### Style

- Keep package.json formatting ([`523f8d6`](https://github.com/sorinirimies/pi-squeeze/commit/523f8d6eb71c1f20360620e5d7ddfbe42ebc6a00))

