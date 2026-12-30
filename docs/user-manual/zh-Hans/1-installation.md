# 安装指南

## 系统要求

- macOS 13 Ventura 或更高版本。
- Apple 芯片（`arm64`）或 Intel（`x86_64`）Mac。
- 使用过程不需要账号、网络、屏幕录制或辅助功能权限。

## 下载

从公共 GitHub Releases 页面下载：

`StatusPerch-1.0.2-Universal.dmg`

可在终端验证 SHA-256：

```bash
shasum -a 256 ~/Downloads/StatusPerch-1.0.2-Universal.dmg
```

正确结果：

`68109fb23f613b42a23090fee13cd01ffec0b3012d16fcf0610f0266d5aa816d`

## 安装

1. 打开 DMG。
2. 将 StatusPerch 拖入“应用程序”。
3. 推出 StatusPerch 磁盘映像。
4. 打开“应用程序”。

## 首次打开

本版使用临时签名，尚未经过 Apple 公证。先从“应用程序”尝试打开。首次设置可以勾选“登录时自动启动”，默认不勾选。

- **macOS 15 及以上**　Control 点按无法放行未公证应用。如果系统提示无法验证开发者，请先确认来自本项目的正式下载页，并对照上面的校验值。确认文件可信后，打开“系统设置 → 隐私与安全性”，查看 StatusPerch 的“仍要打开”选项。
- **macOS 13 和 14**　核对来源与校验值后，可以在“应用程序”里按住 Control 点按 StatusPerch，再选择“打开”。

如系统提示文件已损坏、会损害电脑或校验不符，请停止安装。不要关闭 Gatekeeper。参见 [Apple 的安全打开说明](https://support.apple.com/zh-cn/102445)。

## 升级

右键点箭头，退出旧版，再替换“应用程序”中的 StatusPerch。1.0.2 沿用 1.0.1 的设置和菜单栏位置标识。如果从更早版本升级后顺序异常，按住 ⌘ 拖动以调整位置。

## 卸载

1. 先关闭“登录时自动启动”。
2. 右键点箭头，选择“退出 StatusPerch”。
3. 将 `/Applications/StatusPerch.app` 移到废纸篓。
4. 如果兼容登录项仍存在，可删除 `~/Library/LaunchAgents/com.yestar.menu-organizer.plist`。
