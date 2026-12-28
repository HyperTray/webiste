---
status: published
author: Alik Khilazhev
publishedAt: 2027-01-10
slug: show-vpn-status-mac
description: "Show VPN status next to the Mac clock. Use the built-in VPN menu for connection controls or display the state of one specific VPN profile by name."
---

# Show VPN status in the Mac menu bar

If you want to connect or disconnect from the menu bar, macOS already has a VPN control. If you have several profiles and need to know whether the work one is on, you can give that profile a separate label.

## Use the built-in VPN menu

On macOS Golden Gate 27 and Tahoe 26, open System Settings → Menu Bar and select VPN. On macOS Ventura 13 through Sequoia 15, look under System Settings → Control Center for VPN and choose Show in Menu Bar.

Click the VPN icon and choose the connection you want. Select **Show Time Connected** in the menu to see how long the session has been up. If the VPN control is missing, check whether you have a VPN service configured in System Settings. Some providers put their connection controls in their own app. [Apple’s VPN menu guide](https://support.apple.com/en-me/guide/mac-help/mchl7f06ab80/mac)

## Give one VPN profile its own label

For example, you might have a work profile for an internal site and another for home. A short label dedicated to the work profile saves you from opening the VPN list each time.

In HyperTray 1.3 or later, open **Community Plugins** in the sidebar and select [VPN status](/plugins/#vpn). Run `scutil --nc list` and paste your profile’s UUID into **Service UUID**. The plugin checks once a minute. Review the files, then choose **I trust these scripts** and **Install & Run**.

**Manual setup**

1. In Terminal, run `scutil --nc list`. Find the row for your profile and copy the UUID, the long identifier with hyphens before the service type and name. If your provider’s connection is absent, use its own status menu.
2. Save the [VPN status script](/images/guides/show-vpn-status-mac/vpn-state.sh) into a folder you own. In a code editor, replace `PASTE-UUID-HERE` with that ID, keeping the quotes.
3. In HyperTray, create a Custom Script monitor named `VPN status`. Choose the saved file under Script path, set Run every to `30` seconds and click Save.

![HyperTray shows Disconnected for the selected VPN profile.](/images/guides/show-vpn-status-mac/menu.png)

*The example shows one disconnected profile. Other profiles can be connected at the same time.*

The menu bar label changes from `VPN off` to `VPN on` when the selected service reports Connected. It can briefly show Joining or Leaving if a scheduled check catches a transition. A question mark means the script couldn’t read the profile. If you replaced your VPN configuration, copy its new UUID from the list.

If the label says `VPN on` but an internal site won’t load, tell your support team which hostname failed and that the profile showed Connected. They can check the route and DNS settings for that host.
