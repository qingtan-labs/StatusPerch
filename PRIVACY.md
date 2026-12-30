# Privacy Statement

Effective date: 2026-12-30

StatusPerch is designed to operate locally on your Mac.

## Data handling

- No account or sign-in is required.
- No analytics, advertising SDK, or tracking code is included.
- StatusPerch does not upload menu-bar contents, screen data, usage data, or personal information.
- Core functionality does not require Screen Recording or Accessibility permission.
- StatusPerch stores preferences on your Mac, including language, auto-hide delay, weekly checks, automatic installation, skipped versions and setup choices.
- Menu-bar organization makes no network request. When weekly automatic checks are enabled, or when the user checks manually, StatusPerch requests public release metadata from GitHub over HTTPS. The request does not contain menu-bar contents, screen data, hardware identifiers, user files, or usage analytics.
- Automatic checks are on by default and run at most once every seven days. Choosing **Not Now** records the version on your Mac and skips automatic prompts and installation for that release.
- By default, StatusPerch downloads the DMG from GitHub over HTTPS only when you choose **Update Now**. If you opt in to **Install Updates Automatically**, scheduled checks can download, install and restart the app without another prompt. Manual checks always ask. Turning off weekly checks also disables automatic installation.
- Before replacing the app, the updater verifies the DMG against GitHub’s SHA-256 digest and checks the independent release signature on your Mac.
- A small local diagnostic log may be written to `~/Library/Logs/MenuOrganizer/diagnostic.log` to help troubleshoot behavior. It is not transmitted automatically.
- Enabling Launch at Login may create a local compatibility file at `~/Library/LaunchAgents/com.yestar.menu-organizer.plist` in the current 1.0.3 build.

StatusPerch does not control the privacy practices of other menu-bar applications.

## Security reports

Do not include personal information in a public issue. Follow [SECURITY.md](SECURITY.md) for security-sensitive reports.

---

## 简体中文

生效日期：2026-12-30

StatusPerch 在你的 Mac 上整理菜单栏。

- 不需要账号或登录。
- 不包含统计、广告 SDK 或跟踪代码。
- 不上传菜单栏内容、屏幕数据、使用数据或个人信息。
- 核心功能不需要“屏幕录制”或“辅助功能”权限。
- 语言、自动收起时间、每周检查、自动安装、跳过的版本和首次设置选项等信息保存在 Mac 本地。
- 菜单栏收纳不会联网。自动或手动检查更新时，StatusPerch 会通过 HTTPS 向 GitHub 获取公开的版本信息。请求不包含菜单栏内容、屏幕数据、硬件标识、用户文件或使用统计。
- 自动检查默认开启，最多每 7 天一次。选择“暂不升级”后，应用会在本机记录该版本，跳过该版本的自动提醒和自动安装。
- 默认需点“立即更新”才会通过 HTTPS 从 GitHub 下载安装包。主动开启“自动安装更新”后，每周检查发现新版时会自动下载、安装并重启应用。手动检查仍需确认。关闭每周检查会一并关闭自动安装。
- 替换应用前，更新程序会在本机核验 GitHub 提供的 SHA-256 摘要和独立发布签名。
- 为排查问题，应用可能在 `~/Library/Logs/MenuOrganizer/diagnostic.log` 写入少量本地诊断日志；不会自动发送。
- 当前 1.0.3 版本启用“登录时自动启动”后，可能创建本地兼容文件 `~/Library/LaunchAgents/com.yestar.menu-organizer.plist`。

StatusPerch 不控制其他菜单栏应用自身的隐私行为。
