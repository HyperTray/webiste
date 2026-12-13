---
status: published
author: Alik Khilazhev
publishedAt: 2026-12-18
slug: bartender-alternatives
description: "Compare Thaw, Ice and the Mac’s own menu bar controls with Bartender 7. Check macOS compatibility, keyboard search and which permissions you can skip."
---

# Bartender alternatives for a crowded Mac menu bar

If you only open Bluetooth to switch headphones, move it to Control Center. That frees up one spot without installing anything. Your backup app is a trickier case. You might want its icon out of sight all week, then need its menu in a hurry to pause a backup.

Thaw can keep that backup menu one keystroke away for free. It has a stable release for Tahoe. On Golden Gate, the Thaw build in this comparison is a release candidate.

## Which one runs on your Mac?

If you’re unsure which release to download, Apple menu → About This Mac shows your macOS version. Golden Gate is macOS 27 and Tahoe is macOS 26.

| App and version | How to reach a hidden icon |
| --- | --- |
| macOS 26 or 27, included | Open Control Center for system controls. Each app decides how else you can open its menu. |
| Thaw, free (GPLv3). [2.1.0 for Tahoe](https://github.com/thaw-app/Thaw/releases/tag/2.1.0) or [3.0.0-rc.2 for Golden Gate](https://github.com/thaw-app/Thaw/releases/tag/3.0.0-rc.2). | Open the Thaw Bar, search by name or assign a shortcut to one menu. |
| Ice, free (GPLv3). [0.11.12 stable](https://github.com/jordanbaird/Ice/releases/tag/0.11.12) predates Tahoe. The [development build](https://github.com/jordanbaird/Ice/releases/tag/0.11.13-dev.2) addresses Tahoe issues. | Open the Ice Bar or search for a menu bar item. |
| Bartender, paid. [7.3.0](https://www.macbartender.com/Bartender7/release_notes/) supports Tahoe and Golden Gate. | Open the Bartender Bar or type the name in Command Bar. |

The table follows the developers’ manuals and release notes as of December 8, 2026. I haven’t tested all three side by side on a MacBook.

I’d skip Ice for a new Golden Gate setup. Its published releases don’t document support for macOS 27. On an older Mac where Ice already works, its [search panel](https://www.icemenubar.app/) can find a hidden menu by name.

If you want a stable release with a second row on Golden Gate, Bartender 7 has a four-week trial. Its [pricing page](https://www.macbartender.com/#pricing) lists a one-time license for version 7 and a yearly Pro option. The regular license includes the Bartender Bar.

## Make room without a menu bar manager

Open System Settings → Menu Bar. Clear Bluetooth after checking that it’s available in Control Center. Leave your backup app enabled under Allow in the Menu Bar if you still need to click its icon. Switching it off there can also take it out of reach of a menu bar manager.

![The Bluetooth checkbox is clear in Menu Bar Controls on macOS Golden Gate.](/images/guides/hide-mac-menu-bar-icons/bluetooth-menu-bar-settings.png)

*You can still switch headphones in Control Center with this box unchecked.*

You can also [move the icons you use most](/guides/rearrange-mac-menu-bar-icons/) toward the clock. Neither change requires granting another app access to your Mac.

## When the hidden icons won’t fit

![Ice expands a short row of menu bar icons when the user clicks the three dots.](/images/guides/bartender-alternatives/ice-expanded.png)

*Clicking the dots in Ice brings the hidden icons back into the same row. Frames from [Jordan Baird’s Ice demo](https://github.com/jordanbaird/Ice/blob/0.11.12/Resources/rearranging.gif), cropped under [GPLv3](/images/guides/rearrange-mac-menu-bar-icons/ice-license.txt).*

Expanding the row works as long as there’s room for the icons. On a narrow display, the first icon can [disappear near the camera cutout](/guides/macbook-notch-missing-icons/) just when you need it. A separate panel opens below the menu bar, where there’s room to click.

In Thaw, open Settings → Layout. If Layout is missing, turn off Simple Mode to see it. Drag your backup app from Visible to Hidden. Enable the panel in Thaw Bar settings. The next time you need to pause a backup, click Thaw’s icon and choose the backup app from the panel.

![Thaw’s Layout settings with icons in Visible, Hidden and Always-Hidden rows.](/images/guides/hide-mac-menu-bar-icons/thaw-layout.jpg)

*Drag an icon back to Visible to keep it on screen. [Screenshot by the Thaw project](https://github.com/thaw-app/Thaw/blob/15ab5915cb8f75b018f7998cc1fff87317d9bea0/docs/images/readme-hero-dark.jpeg), [GPL 3.0](/images/guides/hide-mac-menu-bar-icons/thaw-GPL-3.0.txt) with the [project exception](/images/guides/hide-mac-menu-bar-icons/thaw-exception.txt).*

For keyboard access, assign a shortcut to [Search menu bar items](https://www.getthaw.app/docs/thaw/shortcuts). You’ll find it under Shortcuts in Thaw 3 or Hotkeys in Thaw 2.

Bartender 7 has an option to open its second row only when icons overflow. That keeps the panel out of the way on a wide desk monitor and makes it available on a smaller laptop screen.

## What happens if you decline Screen Recording?

A backup icon might change while a transfer runs. If the manager shows the same app logo all day, you’ll have to open the menu to check progress. If the icon itself tells you when a backup finishes, keep it visible in the original row.

- [Thaw 2.1 and 3](https://www.getthaw.app/docs/thaw/permissions) can show app icons without Screen Recording. Thaw uses Accessibility to move items. On Golden Gate, Thaw 3 also asks you to select the file where macOS stores the menu bar order. The file picker grants access to that file.
- [Ice 0.11.12](https://github.com/jordanbaird/Ice/blob/0.11.12/Ice/Permissions/Permission.swift) requires Accessibility to arrange items. Choose Continue in Limited Mode to skip Screen Recording. Ice uses that permission for individual icon images and changes to the bar’s appearance.
- [Bartender 7](https://www.macbartender.com/) can substitute app icons when Screen Recording is off. Open its Privacy settings to review what it uses Accessibility and other permissions for.

## Switch managers or go back to macOS

Move the icons you want to keep into the old manager’s visible section. Turn off its launch-at-login option and quit it before opening a replacement, so two apps don’t try to rearrange the same icons.

To go back to macOS alone, [restore any icons you hid in System Settings](/guides/hide-mac-menu-bar-icons/). You can revoke the old manager’s permissions under System Settings → Privacy & Security.
