---
status: published
author: Alik Khilazhev
publishedAt: 2027-01-07
slug: local-ip-address
description: "Find the IPv4 address your Mac uses on Wi-Fi or Ethernet and copy it from the menu bar, including after switching between a dock and Wi-Fi."
---

# Find and copy your Mac’s local IP address from the menu bar

To open a development site on your Mac from a phone on the same Wi-Fi, you’ll need an address such as `192.168.1.24`. A website that reports your public IP usually gives you the address of your internet connection. Your phone needs the Mac’s address on the local network.

For a one-time lookup, open System Settings → Network, select the connected Wi-Fi or Ethernet service and click Details → TCP/IP. Read **IP address**. The address marked Router belongs to the gateway. [Apple’s TCP/IP settings](https://support.apple.com/guide/mac-help/mh14129/mac)

## Add a Copy IPv4 address button

In HyperTray 1.3 or later, open **Community Plugins** in the sidebar and select [Local IP](/plugins/#ip). The plugin adds the Copy button automatically. Use the script below if you want to pin a specific interface. Review the files, then choose **I trust these scripts** and **Install & Run**.

**Manual setup**

Save these two files in the same folder and keep their original names. The Copy button uses `local-ip.sh` to look up the address. HyperTray runs both files with Bash. [Address script](/images/guides/local-ip-address/local-ip.sh) · [Copy script](/images/guides/local-ip-address/copy-ip.sh)

1. In HyperTray 1.2 or later, choose Custom Script, name it `LAN IP` and select `local-ip.sh` beside Script path.
2. Under Menu actions, enter the ID `copy`, click Choose script and select `copy-ip.sh`. Save the monitor.
3. Click LAN IP in the menu bar. Click **Copy IPv4 address** to put the current address on the clipboard.

![HyperTray’s LAN IP menu showing the Copy IPv4 address button and 192.168.1.24 on en0.](/images/guides/local-ip-address/menu.png)

*The screenshot uses an example address. Copy reads the interface again, so a change from Wi-Fi to Ethernet can give you a newer address than the last scheduled reading.*

If the server listens on port 8000, paste the address into your phone’s browser as `http://192.168.1.24:8000`, substituting your own address. The server must accept connections on the LAN interface. A server bound only to `127.0.0.1` accepts connections from the Mac itself.

## When the menu says “No LAN IP”

The script asks macOS which interface carries the default IPv4 route. For a Wi-Fi or Ethernet interface such as `en0`, it reads the address with `ipconfig getifaddr`. A VPN can put a tunnel interface on the default route, and an IPv6-only network may have no IPv4 address.

To keep showing Wi-Fi while a VPN is connected, run `networksetup -listallhardwareports` in Terminal. Find **Hardware Port: Wi-Fi** and its Device line. In `local-ip.sh`, set `interface_override='en0'` using that device name. The monitor and its Copy button will now follow Wi-Fi even when you plug in Ethernet.
