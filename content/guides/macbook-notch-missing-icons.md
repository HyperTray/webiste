---
status: published
author: Alik Khilazhev
publishedAt: 2026-12-11
slug: macbook-notch-missing-icons
description: "Recover menu bar icons that disappear near the MacBook notch. Try a quick space test, move a favorite icon, or scale an affected app below the camera."
---

# How to find menu bar icons hidden behind the MacBook notch

If an icon disappears when you unplug your external display, leave the app running. On the MacBook screen, click the desktop to switch to Finder. Look just to the right of the camera, where the row of status icons begins.

If the icon comes back in Finder, you’ve probably run out of room. The menus on the left change with the active app. A long set of menus can squeeze an icon on the right out of sight altogether.

![Close-up of the black camera cutout extending into the top of a 16-inch MacBook Pro display.](/images/guides/macbook-notch-missing-icons/macbook-pro-notch.jpg)

*The camera takes up part of the menu bar even when a dark wallpaper makes the cutout hard to see. [Photo by KKPCW](https://commons.wikimedia.org/wiki/File:Notch_of_Macbook_Pro_16_inti_model_-_2.jpg), cropped and resized under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).*

## Make room for one icon

Switch back to the app you were using when the icon went missing. Keep it in front while you free up space.

1. Pick a control you can reach elsewhere, such as Bluetooth. Check that you can open it in Control Center.
2. Hold Command (⌘) and drag the Bluetooth icon down out of the menu bar. Release it over the desktop. This removes the shortcut and leaves Bluetooth on.
3. Check the left end of the remaining status icons. If the one you need is still missing, temporarily remove another optional control. You can also [shorten the date beside the clock](/guides/mac-menu-bar-clock/).
4. Once the missing icon appears, hold Command and drag it farther right, toward the clock. Release it while the pointer is still inside the bar. Some items have a fixed position.

Now open the menu you needed. Switch away and back, then restore the other icons one at a time. Moving an icon changes which items fit at the crowded end. If another one disappears, you’ll need to leave something out or make more space.

![With the date and weekday hidden, Control Center moves right and two more icons fit in the same crop.](/images/guides/macbook-notch-missing-icons/clock-space.png)

*Both strips show the same width at the right edge of the menu bar. Hiding the date and weekday frees up space for icons. This example was captured on a Mac mini.*

To restore Bluetooth, open System Settings → Menu Bar on macOS Golden Gate 27 or macOS 26 and select Bluetooth. On Ventura through Sequoia, go to System Settings → Control Center and set Bluetooth to Show in Menu Bar. The [guide to hiding individual icons](/guides/hide-mac-menu-bar-icons/) covers third-party apps too.

## If the icon never comes back

Check whether the app is running. Open it from Applications, then look in its settings for an option to show a menu bar icon. On Macs with System Settings → Menu Bar, check Allow in the Menu Bar as well. If you already use an icon manager, open its hidden section.

If you have a wider display, look for the icon there with the same app in front. If it’s missing there too, start with the app’s settings before changing your display resolution.

If the *whole* row disappears, including the clock and Apple menu, move the pointer to the top edge. If everything slides back into view, search System Settings for “Automatically hide and show the menu bar” and choose Never to keep it visible.

## Fit more across the screen or add a second row

Open System Settings → Displays and select the built-in display. Note the current setting, then try one step toward More Space if available. Apple’s [display resolution guide](https://support.apple.com/guide/mac-help/mchl86d72b76/mac) explains the choices. Check a paragraph of text at your usual reading distance. Changing the scale makes text smaller across the desktop, and you can switch back to the original setting in Displays.

If you’d rather keep the text size, a menu bar manager with a separate panel can put occasional items below the camera. For example, [Thaw](https://github.com/thaw-app/Thaw/releases) calls this panel the Thaw Bar. In [Thaw’s interactive demo](https://www.getthaw.app/#try), open the Thaw Bar settings, turn the panel on, then click the dot in the menu bar. You can see how the hidden icons open in their own row before you decide whether to install it.

## When one app’s own menus run into the camera

There’s a separate fix for an app whose menus or window controls get cut off. Apple provides a [per-app setting to move the usable screen area below the camera](https://support.apple.com/en-us/102125).

Quit the affected app. In Finder, open Applications, select the app and press Command-I. If you see “Scale to fit below built-in camera,” select it and reopen the app. Apps that already account for the camera may omit this checkbox.

When scaling kicks in, the menu bar sits lower, so you give up some vertical space. Other windows in the same desktop space can shift down too. Quit the scaled app to get that space back. To keep it from switching again on launch, clear the checkbox in Get Info.
