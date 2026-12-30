# Settings Reference

Open settings by right-clicking the chevron or clicking the divider.

## Hide / Show

The first menu command changes with current state. It performs the same action as clicking the chevron.

## Arrange Menu Bar Items

Expands collected items and shows the placement guide. Hold Command while dragging status items.

## Collection Range

On macOS 27, choose the amount of space used while items are hidden:

- **Compact** uses the shortest span for a small group of icons.
- **Standard** balances collection capacity with a smaller empty span.
- **Extended (Recommended)** uses the additional bounded spacer items prepared for wide displays and crowded menu bars.

The native macOS `«` overflow control can still appear while items are hidden.

Only Extended uses extra spacers. Disconnecting a wide display releases unused space and clears stale restart prompts. The menu indicates when Extended matches Standard.

## Auto-Hide After Expanding

- Off: items stay expanded until you click the chevron.
- 5 / 10 / 30 Seconds: collapse after the selected delay.

The timer waits while you are using a menu, reading a StatusPerch dialog, or keeping the pointer in the menu bar.

## Launch at Login

Opt in when you first launch from Applications. Existing settings carry over. If approval is pending, choose Open Login Items Settings or Cancel Request. Compatibility Mode uses a per-user LaunchAgent when the system service is unavailable.

## Language

- Follow System.
- English.
- 简体中文.

The menu, tooltips, alerts, and VoiceOver labels update immediately.

## Software Update

Right-click the chevron and choose **Software Update**. These controls apply to updates after you [install 1.0.3](1-installation.md#upgrade).

### Update with one click

**Check Automatically (Weekly)** is on by default. Your previous choice carries over when you upgrade. If a new stable release is available, choose **Update Now** to download, verify, install and restart StatusPerch. Your preferences stay in place.

Choose **Not Now** to skip automatic reminders and installation for that version. You can still choose **Check for Updates…** to see it again. A manual check always asks before installation and leaves the weekly schedule unchanged.

### Install automatically

Automatic installation is off by default. To opt in, leave weekly checks on, select **Install Updates Automatically** and confirm with **Enable Automatic Installation**. Starting with the next scheduled check, StatusPerch can download, verify and install new versions and restart itself without asking again.

Turn off **Install Updates Automatically** to go back to confirming each installation. Turning off weekly checks disables automatic installation as well. Turning checks back on leaves automatic installation off.

### Cancel an update

Use **Cancel This Update** during a check, download or preparation. Disabling either automatic option also stops an automatic download or preparation. Once replacement starts, it cannot be cancelled.

Weekly checks continue while StatusPerch stays open and catch up after sleep. If your Mac is offline, background checks stay quiet and menu-bar organization keeps working. See [troubleshooting](4-troubleshooting.md#an-update-did-not-install) if an update fails.

## Report an Issue

Choose **Report an Issue…** to open StatusPerch's public GitHub issue forms in your default browser. Select a bug report or feature request and review everything before submitting. StatusPerch does not attach logs, device details, or screenshots automatically.

## Appearance

There is no separate theme setting. StatusPerch uses macOS-native menus and template controls, automatically adapting to Light and Dark appearance.
