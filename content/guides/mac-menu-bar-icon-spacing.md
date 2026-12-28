---
status: published
author: Alik Khilazhev
publishedAt: 2026-12-28
slug: mac-menu-bar-icon-spacing
description: "Bring Mac menu bar icons closer together with Thaw’s spacing slider, restore the default, or make room for one more icon by shortening the clock."
---

# How to reduce the space between Mac menu bar icons

If the gaps between Wi-Fi, Sound, and your other menu bar icons look too wide, Thaw has a slider that brings them closer together. If you’re just trying to fit one more icon, shortening the clock can free up enough room using only System Settings.

## Bring the icons closer together with Thaw

Install and open Thaw 3 if you’re on macOS Golden Gate 27. For earlier macOS releases, the developer lists compatible versions separately. [Thaw downloads by macOS version](https://www.getthaw.app/docs/thaw/versions)

1. Right-click Thaw’s menu bar icon and choose Settings. Open Displays → Spacing. If more than one display is listed, select the one with the active menu bar.
2. Under “When spacing changes,” choose “Wait until the apps restart.” Each app will pick up the new spacing the next time it opens.
3. Move “Menu bar item spacing” one step left from Default to −2, then click Apply.

![Thaw’s Spacing settings with Wait until the apps restart selected and Menu bar item spacing set to minus two. The reset arrow is beside the slider label.](/images/guides/mac-menu-bar-icon-spacing/thaw-spacing.png)

*−2 is the first step to the left of Default. An app can still leave extra padding around its own icon.*

To see the change immediately for one icon, save your work in the app that owns it, then quit and reopen that app. Other icons can keep their old gaps until their apps reopen.

![The same bell and paper-plane menu bar icons at two spacing settings. Their centers were 32 points apart at Default and 30 points apart at minus two.](/images/guides/mac-menu-bar-icon-spacing/menu-bar-gaps.png)

*These are two test icons on the same Mac. One step moved their centers two points closer together.*

## Restore the default spacing

If two icons are too close to click comfortably, go back to Displays → Spacing. Click the circular arrow next to “Menu bar item spacing” to restore Default. With “Wait until the apps restart” selected, the original gaps return as each app reopens.

## Fit another icon without changing the gaps

On macOS 27 or 26, open System Settings → Menu Bar → Clock Options. On macOS 13 through 15, look under Control Center. Turn off “Show the day of the week” or hide the date. You can keep the time and drop just the part you don’t read. [More clock options](/guides/mac-menu-bar-clock/)

![Two equal-width menu bar screenshots with a longer date above and two more icons visible beside the shorter clock below.](/images/guides/macbook-notch-missing-icons/clock-space.png)

*Hiding the weekday and date leaves room for two more icons in this crop. The gaps between them stay the same.*

If an icon disappears only when you switch to an app with long menus, the menus may be claiming the space it needed. On a MacBook, the [camera notch can also get in the way](/guides/macbook-notch-missing-icons/).
