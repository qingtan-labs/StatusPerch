# 安装指南

## 系统要求

- macOS 13 Ventura 或更高版本。
- Apple 芯片（`arm64`）或 Intel（`x86_64`）Mac。
- 菜单栏收纳可离线使用，无需账号、屏幕录制或辅助功能权限。

## 下载

请从 [1.0.3 官方发布页](https://github.com/qingtan-labs/StatusPerch/releases/tag/v1.0.3) 下载通用安装包。

`StatusPerch-1.0.3-Universal.dmg`

在终端运行下方命令，计算安装包的 SHA-256 摘要。

```bash
shasum -a 256 ~/Downloads/StatusPerch-1.0.3-Universal.dmg
```

计算结果应与下方校验值一致。

`1f26afa2264d809dd0c5716bfd2a52c1ad0971efaa1a7f2735e72234ee8c4322`

## 安装

1. 如果正在运行 1.0.2 或更早版本，请先右键点菜单栏箭头，退出 StatusPerch。
2. 打开 DMG，把 StatusPerch 拖入“应用程序”。如果已有旧版，选择“替换”。
3. 推出 StatusPerch 磁盘映像。
4. 从“应用程序”打开 StatusPerch，原有设置会保留。

## 首次打开

本版使用临时签名，尚未经过 Apple 公证。先从“应用程序”尝试打开。首次设置可以勾选“登录时自动启动”，默认不勾选。

- **macOS 15 及以上**　Control 点按无法放行未公证应用。如果系统提示无法验证开发者，请先确认来自本项目的正式下载页，并对照上面的校验值。确认文件可信后，打开“系统设置 → 隐私与安全性”，查看 StatusPerch 的“仍要打开”选项。
- **macOS 13 和 14**　核对来源与校验值后，可以在“应用程序”里按住 Control 点按 StatusPerch，再选择“打开”。

如系统提示文件已损坏、会损害电脑或校验不符，请停止安装。不要关闭 Gatekeeper。参见 [Apple 的安全打开说明](https://support.apple.com/zh-cn/102445)。

## 升级

**从 1.0.2 或更早版本升级**　这次仍需按上面的步骤手动安装 1.0.3。如果 macOS 调整了图标顺序，可以按住 ⌘ 拖回原位。

**安装 1.0.3 以后**　请把应用放在有写入权限的 `/Applications/StatusPerch.app` 或 `~/Applications/StatusPerch.app`。更新时只使用当前用户的权限。从 DMG 直接运行无法在应用内更新。

应用默认每周检查一次。发现新版时，点“立即更新”即可下载、校验、安装并重启应用。也可以[开启自动安装或手动检查](3-settings.md#软件更新)。

## 卸载

1. 先关闭“登录时自动启动”。
2. 右键点箭头，选择“退出 StatusPerch”。
3. 将安装目录里的 `StatusPerch.app` 移到废纸篓。
4. 如果兼容登录项仍存在，可删除 `~/Library/LaunchAgents/com.yestar.menu-organizer.plist`。
