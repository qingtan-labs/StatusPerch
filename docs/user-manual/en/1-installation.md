# Installation

## Requirements

- macOS 13 Ventura or later.
- Apple silicon (`arm64`) or Intel (`x86_64`) Mac.
- No account, network connection, Screen Recording, or Accessibility permission is required to use the app.

## Download

Download the DMG from the public GitHub Releases page. For 1.0.2, the file is:

`StatusPerch-1.0.2-Universal.dmg`

Verify SHA-256 in Terminal if desired:

```bash
shasum -a 256 ~/Downloads/StatusPerch-1.0.2-Universal.dmg
```

Expected checksum:

`68109fb23f613b42a23090fee13cd01ffec0b3012d16fcf0610f0266d5aa816d`

## Install

1. Open the DMG.
2. Drag StatusPerch to Applications.
3. Eject the StatusPerch disk image.
4. Open Applications.

## First launch

This build is ad-hoc signed and has not been notarized by Apple. First try opening it from Applications. Launch at Login is optional and unchecked on a new install.

- **macOS 15 or later** · Control-click cannot override Gatekeeper. If macOS cannot verify the developer, confirm the official source and compare the checksum above. Only if you trust the verified file, review the StatusPerch entry under System Settings → Privacy & Security and choose Open Anyway.
- **macOS 13 and 14** · After verifying the source and checksum, you can Control-click StatusPerch in Applications and choose Open.

If the checksum differs or macOS warns about damage or malware, stop. Keep Gatekeeper enabled. See [Apple’s guidance](https://support.apple.com/102445).

## Upgrade

Right-click the chevron and quit the old version before replacing StatusPerch in Applications. Version 1.0.2 keeps the preferences and menu-bar position identifiers used by 1.0.1. If an upgrade from an older release leaves icons out of order, hold Command and drag them back into place.

## Uninstall

1. Turn off Launch at Login.
2. Right-click the chevron and choose Quit StatusPerch.
3. Move `/Applications/StatusPerch.app` to Trash.
4. If a compatibility login item remains, remove `~/Library/LaunchAgents/com.yestar.menu-organizer.plist`.

Preferences and a small diagnostic log may remain for future reinstall compatibility.
