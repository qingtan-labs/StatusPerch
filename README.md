# StatusPerch

**Language:** English · [简体中文](README.zh-Hans.md)

> English is the default language for this repository and its documentation entry page. StatusPerch itself can follow the macOS language or be switched explicitly between English and Simplified Chinese.

<p align="center">
  <img src="assets/statusperch-social-preview.png" width="1280" alt="StatusPerch — Make room in your Mac menu bar">
</p>

<p align="center"><strong>A quieter menu bar for macOS.</strong></p>

<p align="center">
  Local · Lightweight · No Screen Recording or Accessibility access · English & 简体中文
</p>

<p align="center">
  <a href="https://qingtan-labs.github.io/StatusPerch/"><strong>Product website</strong></a>
  ·
  <a href="https://github.com/qingtan-labs/StatusPerch/releases/latest"><strong>Download the latest release</strong></a>
  ·
  <a href="docs/user-manual/en/README.md">English manual</a>
  ·
  <a href="docs/user-manual/zh-Hans/README.md">简体中文手册</a>
</p>

StatusPerch is a compact native macOS utility that places a movable boundary in the menu bar. Put low-frequency status items to the left of the boundary, then hide or reveal them with one click.

> Setup order: occasional apps → divider → chevron → clock and always-visible controls.

![Animated StatusPerch menu bar collection demo](assets/statusperch-menu-bar-demo.gif)

![StatusPerch horizontal chevron workflow: arrange, hide, and reveal](assets/screenshots/usage-workflow-horizontal-v2.svg)

## Download

| Version | System | Architecture | Installer |
| --- | --- | --- | --- |
| 1.0.3 | macOS 13 Ventura or later | Apple silicon + Intel (Universal 2) | [StatusPerch-1.0.3-Universal.dmg](https://github.com/qingtan-labs/StatusPerch/releases/download/v1.0.3/StatusPerch-1.0.3-Universal.dmg) |

SHA-256: `1f26afa2264d809dd0c5716bfd2a52c1ad0971efaa1a7f2735e72234ee8c4322`

The checksum is also available in [SHA256SUMS](https://github.com/qingtan-labs/StatusPerch/releases/download/v1.0.3/SHA256SUMS).

**Upgrading from 1.0.2 or earlier?** Quit StatusPerch, open the DMG and drag the app to Applications to replace the old copy. Launch it from there. Your settings carry over.

**Future updates** · Right-click the chevron and choose [Software Update](docs/user-manual/en/3-settings.md#software-update). Weekly checks are on by default. Choose **Update Now** to download, verify, install and restart StatusPerch. **Install Updates Automatically** is off by default. It only applies to weekly checks. Manual checks always ask.

> **First launch** · 1.0.3 is ad-hoc signed and has not been notarized by Apple. If blocked, verify the download and see the [installation guide](docs/user-manual/en/1-installation.md). macOS 15 and later use Privacy & Security for review.

> **macOS 27** · Extended uses only the spacers needed by the current displays. A restart is suggested only when more are needed. The system « overflow may still appear.

## Highlights

- Hide and reveal low-frequency menu-bar items with one click.
- Reorder StatusPerch and other compatible status items using Command-drag.
- Choose Compact, Standard, or Extended collection range on macOS 27.
- Automatically hide after 5, 10, or 30 seconds.
- Launch at login with a compatibility fallback for the current build.
- Follow the system language or choose English / Simplified Chinese.
- Follow Light or Dark appearance automatically.
- Organize your menu bar locally without an account or analytics.
- Update with one click or opt in to automatic installation. You can turn off weekly checks and check manually.
- Native Universal 2 build for Apple silicon and Intel Macs.

## Quick start

1. Download and open the DMG.
2. Drag StatusPerch into Applications.
3. Launch from Applications. Choose whether to start at login and try the blue preview button.
4. Hold Command and drag the chevron and boundary to the desired positions.
5. Move items you want to collect to the left of the boundary.
6. Click the chevron to hide or reveal the collected area.

Right-click the chevron to configure collection range, auto-hide, Launch at Login, language, software updates, issue reporting, help, or quit.

![StatusPerch settings and language choices](assets/screenshots/language-settings.svg)

StatusPerch uses the ordering behavior provided by macOS. Some Apple system items and third-party apps may not support Command-drag. macOS does not provide a general public API for displaying arbitrary third-party status items in a true second row; StatusPerch therefore focuses on reliable native hiding rather than simulating one.

## Documentation

- [User manual language index](docs/user-manual/README.md)
- [English user manual](docs/user-manual/en/README.md)
- [简体中文用户手册](docs/user-manual/zh-Hans/README.md)
- [Privacy](PRIVACY.md)
- [Security policy](SECURITY.md)
- [Support](SUPPORT.md)
- [Changelog](CHANGELOG.md)
- [1.0.3 release notes](docs/release-notes/v1.0.3.md)

## Privacy

StatusPerch runs locally without an account, analytics, Screen Recording or Accessibility access. Software Update contacts GitHub to check for releases and download updates. You can disable scheduled checks. Read the [privacy statement](PRIVACY.md).

## About this repository

This public repository contains the website, user guides, release notes, brand artwork, checksums and binary releases. The application source code is private. Official installers are hosted on [GitHub Releases](https://github.com/qingtan-labs/StatusPerch/releases).

## License

The StatusPerch application and brand assets are proprietary freeware. You may download and use the official unmodified application at no charge under the terms in [LICENSE.md](LICENSE.md). Third-party notices are bundled inside the application.

---

## 中文简介

StatusPerch 是一款轻量、原生的 macOS 菜单栏收纳工具。把偶尔用的图标拖到竖线左侧，点一下箭头就能收起或展开。安装 1.0.3 后，默认每周检查，发现新版时点“立即更新”即可。也可以在[软件更新](docs/user-manual/zh-Hans/3-settings.md#软件更新)中选择自动安装。

- [下载最新版](https://github.com/qingtan-labs/StatusPerch/releases/latest)
- [简体中文用户手册](docs/user-manual/zh-Hans/README.md)
- [安全安装说明](docs/user-manual/zh-Hans/1-installation.md)
- [隐私说明](PRIVACY.md#简体中文)

从 1.0.2 或更早版本升级，请先退出旧版，再把应用拖入“应用程序”替换，原有设置会保留。1.0.3 使用临时签名，尚未经过 Apple 公证。首次打开遇到拦截时请先阅读[安装指南](docs/user-manual/zh-Hans/1-installation.md)。
