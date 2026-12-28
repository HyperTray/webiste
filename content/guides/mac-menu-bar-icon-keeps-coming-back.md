---
status: published
author: Alik Khilazhev
publishedAt: 2027-01-01
slug: mac-menu-bar-icon-keeps-coming-back
description: "Stop a Mac menu bar icon from returning. Find the right setting for an icon that snaps back, appears when an app opens, or returns after you sign in."
---

# Why a Mac menu bar icon keeps coming back

If the speaker shows up every time a video plays, macOS may be set to show Sound only while it’s active. If a cloud icon returns when your sync app opens, the app is putting it there. When you don’t recognize an icon, click it first. An About, Settings, or Quit menu item often gives you the app’s name.

## The icon snaps back or appears during playback

Some icons stay in the bar when you Command-drag them onto the desktop. For a built-in control such as Sound, open System Settings → Menu Bar on macOS 26 or 27, find the control, and clear its checkbox. A checked control set to **Show When Active** can disappear after use and come back the next time it’s needed.

![Sound and Now Playing are both checked and set to Show When Active in Menu Bar settings.](/images/guides/mac-menu-bar-icon-keeps-coming-back/sound-when-active.png)

*The checkbox beside Sound controls whether the speaker can appear. The menu on the right controls when.*

On macOS 13 through 15, look under System Settings → Control Center and choose “Don’t Show in Menu Bar” if the control offers it. [How to hide individual menu bar icons](/guides/hide-mac-menu-bar-icons/)

## The icon comes back every time you open an app

Open the app’s settings and look for “Show in menu bar” or “Show menu bar icon.” Turn it off if you want to keep using the app without the icon. Choosing Quit instead ends the current session. A sync app, for example, may pause transfers until you open it again.

If the app has no setting for its icon, macOS 26 and 27 offer another way. In System Settings → Menu Bar, look under Allow in the Menu Bar. If the app is listed, turn off its switch. You can restore its menu from the same list. [Apple’s Menu Bar settings](https://support.apple.com/guide/mac-help/mchlad96d366/mac)

## The icon returns after you sign in

If the app should open only when you need it, turn off “Launch at login” or “Start at login” in its settings. You can also open System Settings → General → Login Items & Extensions. Under **Open at Login**, select the app and click the minus button. The plus button adds it back. [Apple’s login items guide](https://support.apple.com/guide/mac-help/mh15189/mac)

![HyperTray selected in the Open at Login list, with the plus and minus buttons underneath.](/images/guides/mac-menu-bar-icon-keeps-coming-back/open-at-login.png)

*The minus button removes HyperTray from Open at Login. You can still open the app yourself.*

If the app isn’t listed and it was open when you signed out, macOS may be restoring that session. Quit the app before your next logout, or clear “Reopen windows when logging back in” in the logout dialog if you want to start fresh across all apps. [Apple’s guide to reopening apps](https://support.apple.com/en-us/102318)

Background App Activity is a separate list for work such as syncing and checking for updates. If you already deleted the app and its icon still appears, check the developer’s uninstall instructions. Some apps come with an uninstaller that also removes their helpers. [Apple’s uninstall guide](https://support.apple.com/en-us/102610)
