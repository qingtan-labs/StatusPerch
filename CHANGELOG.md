# Changelog

All notable public changes to StatusPerch are documented here.

## [1.0.3] — 2026-12-30

- 新增一键更新。默认每周检查，点“立即更新”后下载、校验、安装并重启应用。自动安装需单独开启，仅对每周检查生效。手动检查仍会询问。
- 替换前验证 GitHub 提供的 SHA-256 和独立发布签名。新版启动失败时尝试恢复旧版。从 1.0.2 或更早版本升级仍需手动替换，设置保留。
- Future updates install and restart StatusPerch with one click. Weekly checks are on by default. Automatic installation is opt-in and only applies to scheduled checks. Manual checks always ask.
- In-app updates verify GitHub’s SHA-256 digest and an independent release signature before replacement. StatusPerch attempts to restore the previous version if the new app fails to start. Upgrading from 1.0.2 or earlier requires manual installation and keeps your settings.
- [中英文发行说明 / Release notes](docs/release-notes/v1.0.3.md)

## [1.0.2] — 2026-12-30

- 引导支持预览，首次登录启动由用户选择。修复关闭弹窗后无法继续自动收起、宽屏断开后残留占位与重启提示的问题。
- 修正更新提示中的当前版本，补齐常驻和唤醒后的每周检查。应用内下载须通过 SHA-256 校验。
- Updated the interactive guide, login choices, display handling and auto-collapse. Fixed version reporting, weekly checks and download verification.
- [中英文发行说明 / Release notes](docs/release-notes/v1.0.2.md)

## [1.0.1] — 2026-09-19

- Restored menu-bar collection on macOS 27 using bounded native status items compatible with the new layout.
- Added support for wide and mixed-display setups without Screen Recording, Accessibility access, or private APIs.
- Added a one-time bilingual upgrade guide for arranging the divider and chevron on macOS 27.
- Added Compact, Standard, and Extended collection ranges; Extended is the recommended default for complete collection, while the shorter ranges remain optional.
- Added a visual arrangement guide and a restart prompt for newly connected wider displays.
- Added switchable weekly update checks, immediate manual checks, direct verified downloads, and per-release “Not Now” suppression.
- Added a Report an Issue command that opens the public GitHub issue forms without automatically uploading device information.
- Kept the existing behavior unchanged on macOS 13–26.

See the [full 1.0.1 release notes](docs/release-notes/v1.0.1.md).

## [1.0.0] — 2026-08-30

- Initial public release.
- Native menu-bar collection boundary and hide/show control.
- Command-drag ordering and optional automatic hiding.
- Launch at login.
- English and Simplified Chinese interface.
- Automatic Light/Dark appearance.
- Universal 2 support for Apple silicon and Intel Macs.
- Fully local operation without Screen Recording or Accessibility permission.

See the [full 1.0.0 release notes](docs/release-notes/v1.0.0.md).
