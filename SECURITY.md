# Security Policy

## Supported versions

Security fixes are provided for the latest published version when practical. Currently supported: **1.0.3**.

## Installing and updating

Download the DMG from [StatusPerch Releases](https://github.com/qingtan-labs/StatusPerch/releases). Follow the [installation guide](docs/user-manual/en/1-installation.md) to verify the checksum and review macOS prompts. Stop if the digest differs or macOS reports damage or malware. Keep Gatekeeper enabled.

Starting with 1.0.3, in-app updates require both GitHub’s SHA-256 digest and an independent StatusPerch release signature. The updater verifies the package before replacing the app and runs with your existing permissions. This release is ad-hoc signed and has not been notarized by Apple.

## 安装与更新

请从 [StatusPerch 发布页](https://github.com/qingtan-labs/StatusPerch/releases)下载 DMG，按[安装指南](docs/user-manual/zh-Hans/1-installation.md)核对校验值和系统提示。若校验不符，或 macOS 提示文件损坏、含恶意软件，请停止安装。请保持 Gatekeeper 开启。

从 1.0.3 起，应用内更新须同时通过 GitHub 提供的 SHA-256 校验和 StatusPerch 独立发布签名验证。应用只在当前用户权限下执行替换。本版使用临时签名，尚未经过 Apple 公证。

## Reporting a vulnerability

Please do not disclose exploitable details, personal information, or secrets in a public issue. Use GitHub's private vulnerability reporting feature if it is enabled for this repository. If that option is unavailable, open a minimal issue asking the maintainer for a private reporting channel without describing the vulnerability.

Include the affected version, macOS version, Mac architecture, reproduction conditions, and likely impact. qingtan-labs will acknowledge a complete report as soon as reasonably possible and coordinate disclosure after assessment.

For ordinary bugs without security impact, use the public bug report template.
