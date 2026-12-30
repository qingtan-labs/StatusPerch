# Installation

## Requirements

- macOS 13 Ventura or later.
- Apple silicon (`arm64`) or Intel (`x86_64`) Mac.
- Menu-bar organization works offline without an account, Screen Recording or Accessibility access.

## Download

Download the Universal DMG from the [official 1.0.3 release](https://github.com/qingtan-labs/StatusPerch/releases/tag/v1.0.3).

`StatusPerch-1.0.3-Universal.dmg`

In Terminal, run the following command to check the DMG’s SHA-256 digest.

```bash
shasum -a 256 ~/Downloads/StatusPerch-1.0.3-Universal.dmg
```

The digest must match this value.

`1f26afa2264d809dd0c5716bfd2a52c1ad0971efaa1a7f2735e72234ee8c4322`

## Install

1. If you have 1.0.2 or earlier, right-click the chevron and quit StatusPerch first.
2. Open the DMG and drag StatusPerch to Applications. Choose Replace if prompted.
3. Eject the StatusPerch disk image.
4. Open StatusPerch from Applications. Your existing preferences carry over.

## First launch

This build is ad-hoc signed and has not been notarized by Apple. First try opening it from Applications. Launch at Login is optional and unchecked on a new install.

- **macOS 15 or later** · Control-click cannot override Gatekeeper. If macOS cannot verify the developer, confirm the official source and compare the checksum above. Only if you trust the verified file, review the StatusPerch entry under System Settings → Privacy & Security and choose Open Anyway.
- **macOS 13 and 14** · After verifying the source and checksum, you can Control-click StatusPerch in Applications and choose Open.

If the checksum differs or macOS warns about damage or malware, stop. Keep Gatekeeper enabled. See [Apple’s guidance](https://support.apple.com/102445).

## Upgrade

**From 1.0.2 or earlier** · Follow the manual installation steps above to get 1.0.3. If macOS changes an icon’s position, hold Command and drag it back into place.

**From 1.0.3 onward** · Keep the app at `/Applications/StatusPerch.app` or `~/Applications/StatusPerch.app` in a folder you can write to. The updater uses your existing permissions. A copy running from the DMG cannot update itself.

By default, StatusPerch checks for updates weekly. Choose **Update Now** when prompted to download, verify, install and restart the app. You can also [enable automatic installation or check manually](3-settings.md#software-update).

## Uninstall

1. Turn off Launch at Login.
2. Right-click the chevron and choose Quit StatusPerch.
3. Move `StatusPerch.app` from the Applications folder you used to Trash.
4. If a compatibility login item remains, remove `~/Library/LaunchAgents/com.yestar.menu-organizer.plist`.

Preferences and a small diagnostic log may remain for future reinstall compatibility.
