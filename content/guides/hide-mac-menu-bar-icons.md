---
status: published
author: Alik Khilazhev
publishedAt: 2026-12-08
slug: hide-mac-menu-bar-icons
description: "Hide individual Mac menu bar icons while keeping apps running. Move Bluetooth into Control Center, hide a third-party icon, or tuck several away for later."
---

# How to hide individual Mac menu bar icons

Hold Command (⌘), drag the Bluetooth icon down onto the desktop, then let go. The icon disappears. Your headphones stay connected. If Bluetooth is in Control Center, you can still switch devices there.

That shortcut works for many of [Apple’s status menus](https://support.apple.com/guide/mac-help/mchlp1446/mac). If an icon snaps back into place, the next step depends on how you use it.

| What you want | Where to start |
| --- | --- |
| Keep a setting handy without giving it a permanent spot | Control Center |
| Leave an app running in the background and hide its icon | Menu Bar settings or the app’s own preferences |
| Open the icon’s menu a few times a day | A menu bar manager with a hidden section |

If you’re trying to recover an icon that vanished on its own, see [how to find missing icons on a MacBook with a notch](/guides/macbook-notch-missing-icons/).

## Leave Bluetooth in Control Center

Open Control Center first and check that Bluetooth is there. On a Mac with a customizable Control Center, click Edit Controls to add it if needed. Then remove the separate icon using the drag shortcut above or the setting for your version of macOS.

On macOS Golden Gate 27, open Apple menu → System Settings → [Menu Bar](https://support.apple.com/guide/mac-help/mchlad96d366/mac). Under Menu Bar Controls, clear the checkbox for Bluetooth. The same path works on macOS 26.

On macOS Ventura 13 through Sequoia 15, open System Settings → Control Center. Find Bluetooth under Control Center Modules and choose Don’t Show in Menu Bar.

![The Bluetooth checkbox is clear in Menu Bar Controls.](/images/guides/hide-mac-menu-bar-icons/bluetooth-menu-bar-settings.png)

*On macOS Golden Gate, this checkbox controls the separate Bluetooth icon.*

Click Control Center and open Bluetooth. You should see your devices there. To put the icon back, select the checkbox again or choose Show in Menu Bar on the older versions.

You can leave Wi-Fi and Sound in Control Center too. For the assistant icon, see [how to hide Siri and keep using it](/guides/remove-siri-menu-bar/).

## Hide a third-party icon without quitting the app

Take a file sync app, for example. Click its icon once before you hide it. If that menu is your only way into the app’s settings, work out how to get back in first. Try opening the app from Spotlight with Command-Space. Some utilities open a settings window. Others just point you back to the icon.

On macOS 27 or 26, open System Settings → Menu Bar and scroll to Allow in the Menu Bar. If the app appears there, turn off its switch. You can restore it from the same list. This setting applies to the app, so check what happens to any other icons it adds.

![ArtCraft Launcher is switched off under Allow in the Menu Bar.](/images/guides/hide-mac-menu-bar-icons/allow-app-in-menu-bar.png)

*Each app has its own switch. Here, ArtCraft Launcher can no longer put an icon in the menu bar.*

If your Mac has no such list, or the app is missing from it, open the app’s settings. Look under General or Appearance for wording like “Show menu bar icon.” Leave the login setting alone if you want the app to start next time you sign in.

To check that syncing still works, put a small test file in the shared folder and see whether it arrives on another device. If hiding the icon also cuts off your only way to pause a transfer, put it back and try a collapsible section instead.

## Keep a group of icons one click away

A menu bar manager makes sense when you still use the menus. You can keep your VPN status in sight, for example, and tuck the backup and sync menus away until you need them.

[Thaw](https://github.com/thaw-app/Thaw/releases) is one option. Check the release notes for your macOS version and review the permissions requested during setup. Leave the apps you want to manage enabled in macOS. Thaw needs their icons to be available.

Open Thaw’s settings and choose Layout. If you use Thaw 3 and see a single page with no sidebar, turn off Simple Mode to reveal Layout. Drag one icon from Visible to Hidden. Click the Thaw icon in the menu bar to bring it back into view, then try opening its menu. To keep it visible again, drag it back to Visible in Layout.

![Thaw’s Layout pane groups menu bar icons into Visible, Hidden, and Always-Hidden rows.](/images/guides/hide-mac-menu-bar-icons/thaw-layout.jpg)

*Start with the middle row, Hidden. [Screenshot by the Thaw project](https://github.com/thaw-app/Thaw/blob/15ab5915cb8f75b018f7998cc1fff87317d9bea0/docs/images/readme-hero-dark.jpeg), [GPL 3.0](/images/guides/hide-mac-menu-bar-icons/thaw-GPL-3.0.txt) with the [project exception](/images/guides/hide-mac-menu-bar-icons/thaw-exception.txt).*

If the icons still don’t fit when you reveal them, open Thaw Bar in settings and choose to show hidden items in that separate panel. You can try both layouts in [Thaw’s browser demo](https://www.getthaw.app/#try) before installing anything.
