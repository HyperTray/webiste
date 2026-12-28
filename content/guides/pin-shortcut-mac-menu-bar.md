---
status: published
author: Alik Khilazhev
publishedAt: 2027-01-09
slug: pin-shortcut-mac-menu-bar
description: "Put an Apple shortcut beside the clock on a Mac. Find Run Shortcut in the controls gallery or add a named shortcut to a HyperTray script menu."
---

# How to pin an Apple shortcut to the Mac menu bar

On macOS Golden Gate 27 and Tahoe 26, you can put a shortcut beside the clock using the controls gallery. Pick a shortcut you already run often. For an example you can set up from scratch, open Shortcuts, click **+**, add the **Open App** action, choose Calendar, and name the shortcut `Open Calendar`.

## Pin one shortcut

1. Open System Settings → Menu Bar. Under Menu Bar Controls, click **Add Controls**.
2. Choose Shortcuts in the gallery and find **Run Shortcut**. Drag that control to a free spot in the menu bar. Choose your shortcut in the control’s shortcut picker.
3. Click Done. Click the new icon to run your shortcut. With the example above, Calendar opens.

![The Menu Bar Controls section in macOS System Settings, with its Add Controls button.](/images/guides/pin-shortcut-mac-menu-bar/add-controls.png)

*Add Controls opens the same gallery as Control Center → Edit Controls.* [Apple’s menu bar guide](https://support.apple.com/guide/mac-help/mchl4af84660/mac)

On an older Mac that offers **Pin in Menu Bar** in Shortcuts, double-click the shortcut, open Shortcut Details and select that checkbox. You’ll find the shortcut by name under the Shortcuts menu bar icon.

## Run the same shortcut from HyperTray

If you want a text label like `Calendar` in the bar, you can add a button for the shortcut to a Custom Script monitor. The button runs Apple’s command-line tool with a fixed shortcut name. [Apple’s command-line guide](https://support.apple.com/guide/shortcuts-mac/apd455c82f02/mac)

```bash
/usr/bin/shortcuts run "Open Calendar"
```

In HyperTray 1.3 or later, open **Community Plugins** in the sidebar and select [Run a shortcut](/plugins/#shortcut). Enter the exact name of a shortcut you trust and a short menu bar label. The plugin needs `jq`. Review the files, then choose **I trust these scripts** and **Install & Run**.

**Manual setup**

Save [status.sh](/images/guides/pin-shortcut-mac-menu-bar/status.sh) and [calendar.sh](/images/guides/pin-shortcut-mac-menu-bar/calendar.sh) together in a folder you own. The first file supplies the menu label. The second runs the command above when you click. If your shortcut has another name, edit the quoted name in `calendar.sh` and the labels in `status.sh`.

In HyperTray 1.2.0 or later, choose **Custom Script**, name the monitor `Calendar` and select `status.sh` as its script path. Under Menu actions, enter `calendar`, click Choose script and select `calendar.sh`. Save. Click **Calendar** in the menu bar and choose **Open Calendar**.

![A HyperTray menu with Apple Shortcuts as its summary and an Open Calendar action.](/images/guides/pin-shortcut-mac-menu-bar/menu.png)

A HyperTray action has five seconds to finish. Use the native Shortcuts control for a workflow that waits for you to pick a file, enter text or approve a dialog.
