# StatusPerch

**语言：** [English](README.md) · 简体中文

> 仓库与文档入口默认显示英文，可通过顶部语言入口切换为简体中文。StatusPerch 应用界面支持“跟随系统、English、简体中文”三种模式。

<p align="center">
  <img src="assets/statusperch-social-preview.png" width="1280" alt="StatusPerch — 给 Mac 菜单栏留出更多空间">
</p>

<p align="center"><strong>让 macOS 菜单栏更安静。</strong></p>

<p align="center">
  本地优先 · 轻量原生 · 无需屏幕录制或辅助功能权限 · English &amp; 简体中文
</p>

<p align="center">
  <a href="https://qingtan-labs.github.io/StatusPerch/"><strong>产品主页</strong></a>
  ·
  <a href="https://github.com/qingtan-labs/StatusPerch/releases/latest"><strong>下载最新版</strong></a>
  ·
  <a href="docs/user-manual/zh-Hans/README.md">中文用户手册</a>
  ·
  <a href="docs/user-manual/en/README.md">English Manual</a>
</p>

StatusPerch 是一款轻量、原生的 macOS 菜单栏收纳工具。它在菜单栏中放置一个可移动边界：将低频图标移动到边界左侧，即可通过箭头一键收起或展开。

> 正确顺序：低频应用 → 小竖线 → 箭头 → 时钟与常驻图标。

![StatusPerch 菜单栏收纳动画演示](assets/statusperch-menu-bar-demo.gif)

![StatusPerch 左右箭头的排列、收起与展开示意图](assets/screenshots/usage-workflow-horizontal-v2.svg)

## 下载

| 版本 | 系统要求 | 架构 | 安装包 |
| --- | --- | --- | --- |
| 1.0.3 | macOS 13 Ventura 或更高版本 | Apple 芯片 + Intel（Universal 2） | [StatusPerch-1.0.3-Universal.dmg](https://github.com/qingtan-labs/StatusPerch/releases/download/v1.0.3/StatusPerch-1.0.3-Universal.dmg) |

SHA-256：`1f26afa2264d809dd0c5716bfd2a52c1ad0971efaa1a7f2735e72234ee8c4322`

也可下载独立的 [SHA256SUMS](https://github.com/qingtan-labs/StatusPerch/releases/download/v1.0.3/SHA256SUMS) 校验文件。

**从 1.0.2 或更早版本升级**　请先退出旧版。打开 DMG，把 StatusPerch 拖入“应用程序”替换，再从那里启动。原有设置会保留。

**以后怎么更新？** 右键点箭头，选择[软件更新](docs/user-manual/zh-Hans/3-settings.md#软件更新)。默认每周检查一次。发现新版后，点“立即更新”即可下载、校验、安装并重启应用。“自动安装更新”默认关闭，开启后仅每周检查发现的新版会自动安装。手动检查时仍会先询问。

> **首次打开**　1.0.3 使用临时签名，尚未经过 Apple 公证。若被拦截，请先核验文件，再按[安装指南](docs/user-manual/zh-Hans/1-installation.md)处理。macOS 15 及以上在“隐私与安全性”中查看提示。

> **macOS 27**　“扩展”会随当前显示器启用所需占位。只有容量不足时才提示重启。系统可能显示自己的 « 溢出按钮。

## 主要功能

- 一键收起与展开低频菜单栏图标。
- 按住 Command 拖动 StatusPerch 和其他兼容的状态栏图标进行排列。
- macOS 27 可选择“紧凑、标准、扩展”三档收纳范围。
- 支持展开后 5、10、30 秒自动收起。
- 支持登录时自动启动，并为当前版本提供兼容方案。
- 支持跟随系统、English、简体中文。
- 自动适配 macOS 亮色与暗色主题。
- 菜单栏收纳完全在本地运行，不包含统计，不需要账号、屏幕录制或辅助功能权限。
- 支持一键更新和可选的自动安装。也可以关闭每周检查，随时手动检查。
- Universal 2 原生支持 Apple 芯片和 Intel Mac。

## 快速上手

1. 下载并打开 DMG。
2. 将 StatusPerch 拖入“应用程序”。
3. 从“应用程序”启动，选择是否登录时启动，可以先点蓝色按钮试试收起和展开。
4. 按住 Command，将小竖线和箭头拖到合适位置。
5. 将需要收纳的低频图标移动到小竖线左侧。
6. 单击箭头收起或展开收纳区。

右键箭头可设置收纳范围、自动收起、登录启动、语言、软件更新、问题反馈、帮助或退出。

![StatusPerch 设置与语言切换示意图](assets/screenshots/language-settings.svg)

StatusPerch 使用 macOS 提供的原生状态栏排列机制。部分 Apple 系统图标或第三方应用可能不支持 Command 拖动。macOS 没有提供将任意第三方状态栏图标展示为真正第二行的通用公开接口，因此 StatusPerch 采用更可靠的原生隐藏方式，不模拟双行菜单栏。

## 文档

- [用户手册语言入口](docs/user-manual/README.md)
- [简体中文用户手册](docs/user-manual/zh-Hans/README.md)
- [English User Manual](docs/user-manual/en/README.md)
- [隐私说明](PRIVACY.md#简体中文)
- [安全政策](SECURITY.md)
- [支持说明](SUPPORT.md)
- [更新记录](CHANGELOG.md)
- [1.0.3 发布说明](docs/release-notes/v1.0.3.md)

## 隐私

StatusPerch 不需要账号，也不包含统计。菜单栏收纳始终在本地完成，无需“屏幕录制”或“辅助功能”权限。“软件更新”会访问 GitHub 检查版本和下载更新。你可以关闭每周检查。详见[隐私说明](PRIVACY.md#简体中文)。

## 关于本仓库

本公共仓库包含官网、用户文档、发布说明、品牌物料、校验值和二进制发行版。应用源码未公开，官方安装包由 [GitHub Releases](https://github.com/qingtan-labs/StatusPerch/releases) 提供。

## 许可

StatusPerch 应用和品牌素材属于专有免费软件。你可以根据 [LICENSE.md](LICENSE.md) 免费下载和使用官方未修改版本。第三方许可说明已包含在应用程序中。
