# Troubleshooting

## Nothing is collected after upgrading to macOS 27

Install StatusPerch 1.0.1 or later. macOS 27 changed its menu-bar layout and no longer accepts the single oversized boundary used by 1.0.0.

If the empty span feels too wide, use **Collection Range → Standard** or **Compact**. If a few icons remain visible, switch to **Extended**. When a newly connected wider display requires more prepared spacer items, StatusPerch offers to restart and preserves your settings.

If needed, hold Command and arrange the bar from left to right as `items to collect → divider → StatusPerch chevron → clock/frequent items`. Collected items move into macOS 27's system `«` overflow area while collapsed. The `«` control belongs to macOS, not StatusPerch.

The native `«` control and an empty span between it and the StatusPerch chevron are expected: bounded status items occupy that span to move the selected icons into macOS overflow without Screen Recording, Accessibility access, or private APIs. Put the clock, battery, Wi-Fi, and other always-visible items to the right of the StatusPerch chevron so they remain visible.

If you connect a much wider display and collection becomes incomplete, accept StatusPerch's restart prompt so it can allocate the correct number of bounded spacer items.

If Extended and Standard have the same effect on this display, switching between them will not make more room. Check which side of the divider each icon is on. A restart prompt appears only when extra space is needed and goes away when you disconnect the wider display.

## I see more than one StatusPerch in Spotlight

Spotlight indexes every `.app` copy, including copies inside build and release staging folders. Keep only `/Applications/StatusPerch.app`; archive installers as DMG files rather than leaving additional app bundles in indexed folders. Close and reopen Spotlight after removing duplicates.

## The chevron or divider is missing

- Quit other menu-bar organizers temporarily.
- Reduce always-visible menu-bar items.
- On a notched display, move StatusPerch controls away from the notch while holding Command.
- Relaunch StatusPerch.

## Clicking the chevron makes a control disappear

Hold Command and confirm the order is `divider → chevron` from left to right. Items to collect go left of the divider; the clock stays right of the chevron.

## Items do not fit when expanded

StatusPerch cannot create a second system menu-bar row. On small or notched displays, macOS may still omit items that exceed available width. Quit unused menu-bar apps or reduce always-visible items.

## Another organizer hides StatusPerch

Bartender, Ice, Hidden Bar, Dozer, and similar tools manage the same constrained area and can move or hide StatusPerch controls. Run only one organizer at a time.

## Launch at Login does not work

Move StatusPerch to Applications, then open its menu and toggle Launch at Login. Check System Settings → General → Login Items & Extensions. If the menu says Compatibility Mode, confirm `~/Library/LaunchAgents/com.yestar.menu-organizer.plist` points to `/Applications/StatusPerch.app/Contents/MacOS/MenuOrganizer`.

## An update did not install

- **Still running 1.0.2 or earlier?** [Install 1.0.3 manually](1-installation.md#install) first. In-app installation applies to future releases.
- **Asked to update from Applications?** Quit the app. Make sure you can write to the folder containing `/Applications/StatusPerch.app` or `~/Applications/StatusPerch.app`. Eject the disk image and open the installed copy. Check free disk space and try **Software Update → Check for Updates…**.
- **Verification failed?** If the GitHub SHA-256 digest or independent release signature cannot be verified, stop. Keep using the current version and check the [official release page](https://github.com/qingtan-labs/StatusPerch/releases) for updates.
- **The previous version reopened?** If the new app fails to start, StatusPerch tries to restore the previous version. After a rollback, automatic installation is turned off. Check manually when you’re ready to retry.

## Diagnostic log

The bounded local log is at `~/Library/Logs/MenuOrganizer/diagnostic.log`. Review it before sharing and remove any personal filesystem information from system error text.
