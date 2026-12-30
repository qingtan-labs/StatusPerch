# Changelog

All notable public changes to StatusPerch are documented here.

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
