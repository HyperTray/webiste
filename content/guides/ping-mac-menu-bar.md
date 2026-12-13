---
status: published
author: Alik Khilazhev
publishedAt: 2026-12-19
slug: ping-mac-menu-bar
description: "Show ping in milliseconds in the Mac menu bar, check the last 15 minutes and switch to a color indicator. Learn what a dash means when Wi-Fi still works."
---

# How to show live ping in the Mac menu bar

A video call freezes for a few seconds. By the time you open Terminal, the connection looks fine. If you leave a ping monitor running in the menu bar, you can click it after the call and check the last 15 minutes.

![Two readings from the same ping monitor, a green pulse with 3 ms and a gray pulse with a dash.](/images/guides/ping-mac-menu-bar/ping-states.png)

*The same Mac a minute apart. The first check got a reply in 3 milliseconds. The second had no reading.*

## Pick an address to ping

If you suspect your Wi-Fi, start with your router. Look for Router in System Settings → Wi-Fi → Details → TCP/IP on the connected network. A ping to that address stays on your local network.

For a check that goes out over the internet, try [Cloudflare’s 1.1.1.1](https://developers.cloudflare.com/1.1.1.1/ip-addresses/). To follow a particular game server, use its hostname if it answers ping. Each number describes the round trip to the address you chose.

## Put the number in the menu bar

1. Open [HyperTray](/) and choose Ping / Latency. Give it a name that identifies the host, such as `Router` or `Cloudflare`.
2. Enter your chosen address in Host. The example uses `1.1.1.1`. For a hostname, enter just the name, such as `example.com`.
3. Choose Show ms under Mode, leave Enabled on and click Save.

After the first reply, the menu bar shows the round-trip time in milliseconds. Click the icon to see how that time has varied over the last 15 minutes. The same graph appears below the monitor’s settings.

![HyperTray monitoring 1.1.1.1 in Show ms mode. The graph shows a 13 ms peak and a current reading of 4 ms.](/images/guides/ping-mac-menu-bar/latency.png)

*The latest reply took 4 ms. Max still shows the earlier 13 ms peak. The empty space on the left is from before I started this monitor.*

In HyperTray 1.1.0 a new ping monitor checks every 15 seconds. A brief freeze can fall between checks. The graph keeps the last 15 minutes, and the summary uses the replies it received. If the bar shows a dash, Now can still show the last successful reading.

## Show an icon only

Open the monitor, switch Mode to Below threshold and enter a limit in milliseconds. HyperTray accepts whole milliseconds from 10 to 10,000. Click Save. The icon now uses the On color for replies at or below your limit.

![Below threshold selected with a 20 ms limit. The orange dotted line sits above the measured green line.](/images/guides/ping-mac-menu-bar/threshold.png)

*I picked 20 ms because the replies in this sample ranged from 3 to 13 ms. A more distant server might routinely take 80 ms.*

A slower reply or a missed check gives you the Off color. Switch back to Show ms if you prefer to see the number.

## Why do I see a dash when websites still load?

Some hosts and networks filter the ICMP packets that ping uses. A dash means HyperTray couldn’t get a measurement. If the dash persists, you can check whether the host replies outside HyperTray. For the Cloudflare example, run this in Terminal. For another host, replace `1.1.1.1` with the address from the monitor.

```bash
ping -c 5 1.1.1.1
```

A reply with `time=4.002 ms` puts the round trip at about four milliseconds. If you get replies here, check the Host field in HyperTray and choose Refresh Now from the icon’s right-click menu. If all five requests time out, Terminal couldn’t get a reply either.

If the question is whether a web page opens, use HyperTray’s Uptime Monitor with the full URL. A server can answer ping while its website returns an error.
