---
status: published
author: Alik Khilazhev
publishedAt: 2026-12-29
slug: mac-wifi-connected-no-internet
description: "Your Mac has joined Wi-Fi, but pages won't open. Compare a ping to your router with one to a public IP address, then find out whether names resolve."
---

# Mac connected to Wi-Fi but nothing loads? Try these two addresses

Your Mac can show a checkmark next to a Wi-Fi network before it has internet access. On hotel or café Wi-Fi, you may still need to accept the terms on the network’s sign-in page. If macOS offers to open that page, sign in and try your website again.

If pages still won’t load, two short tests can narrow down where the connection fails. One sends packets to your router. The other sends them to a public IP address. Both work even if your Mac can’t look up website names.

## Ping your router and a public IP address

In System Settings, open Wi-Fi and click Details next to your connected network. Under TCP/IP, find the IPv4 address labeled Router. On this Mac it was `192.168.10.1`. [Apple’s TCP/IP settings guide](https://support.apple.com/guide/mac-help/mh14129/mac)

If your Mac also uses Ethernet or a VPN, the public ping can take that route. If you need to keep that connection for work, leave it on and read the results as a test of your current setup. To isolate Wi-Fi, disconnect the other connection first.

Open Terminal. In the first command, replace `192.168.10.1` with your router’s address. Run each line and wait for its summary. The second address belongs to Cloudflare. [Cloudflare’s public IP addresses](https://developers.cloudflare.com/1.1.1.1/ip-addresses/)

```bash
ping -q -c 5 192.168.10.1
ping -q -c 5 1.1.1.1
```

Look for “packets received” in each summary. Any reply counts as Yes in the table below.

![Two ping summaries. The router at 192.168.10.1 and the public address 1.1.1.1 each returned five of five packets.](/images/guides/mac-wifi-connected-no-internet/router-and-internet.png)

*Both addresses replied over Wi-Fi in this run. The public reply shows the Mac could reach a host beyond the router.*

## What to try next

| Router replies? | Public IP replies? | Next step |
| --- | --- | --- |
| Yes | Yes | Check whether the Mac can look up a website name, as shown below. |
| Yes | No | Try a website on another device using the same Wi-Fi. On a phone, turn off cellular data for the test. If neither device loads the site, check whether the router or provider reports an outage. |
| No | Yes | The Mac has a route to the internet. Double-check the router address. Some routers ignore ping even while forwarding traffic. |
| No | No | Try a website on the Mac using a phone hotspot. If the site opens there, focus on the original network. |

A network can filter ping. Even five unanswered requests don’t establish that a website is down.

## When both addresses reply but websites still fail

In Terminal, ask macOS for the address of a known domain.

```bash
dscacheutil -q host -a name example.com
```

An `ip_address` or `ipv6_address` line means the Mac has an address for that name. It may have come from the cache. Open [example.com](https://example.com/) in your browser. If it opens, the Mac can load an HTTPS page. Focus on the site that originally failed. If the browser can’t open either site despite the successful lookup, try the Mac on another network to see whether the browser error follows it.

If the command prints nothing, repeat it with the domain you originally wanted. Two empty lookups with a working public ping point toward a name lookup problem.

If the problem clears up before you can test it, you can leave [a ping monitor in the menu bar](/guides/ping-mac-menu-bar/) for each address and compare their recent readings after the next interruption.
