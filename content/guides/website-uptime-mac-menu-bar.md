---
status: published
author: Alik Khilazhev
publishedAt: 2027-01-02
slug: website-uptime-mac-menu-bar
description: "Watch a website or health endpoint from your Mac menu bar with HyperTray. See which URL failed, what counts as up, and how the 24-hour percentage works."
---

# How to monitor website uptime from your Mac menu bar

Your homepage can load while the service behind it is down. In HyperTray you can give the homepage and the service’s health check their own rows under one menu bar icon. Click the icon to see which address your Mac can reach.

## Add a website to HyperTray

1. Open [HyperTray](/) and choose Uptime Monitor. Give the monitor a name you’ll recognize, such as `Website Status`.
2. Under Websites, click Add Site and enter the full URL. Start with your homepage. If your service has a health check, add its URL in a second row. Each monitor holds up to six addresses.
3. Leave Enabled on and click Save. A new monitor checks its addresses every 30 seconds.

![HyperTray’s Websites settings with https://example.com/ entered, an Add Site button, and a 100% Up result below.](/images/guides/website-uptime-mac-menu-bar/add-site.png)

*To watch a second page on the same site, click Add Site and paste the address with its full path.*

## Read the dots and percentages

An orange menu bar icon means some checks passed and others failed. Click it to find the affected address. Each dot shows the latest result for that row. The percentage beside it counts successful checks over the past 24 hours.

![HyperTray shows one of two URLs up. The homepage has a green dot and 100.0%. The health endpoint has a red dot and 90.0%.](/images/guides/website-uptime-mac-menu-bar/failed-check.png)

*On this local test site, the homepage returned HTTP 200 on all ten checks. The health endpoint returned 404 on its tenth check.*

When the health endpoint returned 200 again, its dot turned green. Its history still included the failed check, so the percentage rose to 90.9% (ten successful checks out of eleven).

![Both URLs now have green dots. The health endpoint’s availability has risen to 90.9%.](/images/guides/website-uptime-mac-menu-bar/recovered-check.png)

Checks run while your Mac is awake and HyperTray is open. Sleep leaves a gap, and quitting the app clears the history. If you need alerts overnight while the Mac is asleep, run a monitor on an always-on server. [Uptime Kuma](https://github.com/louislam/uptime-kuma)

## What counts as up?

HyperTray sends an HTTP GET, follows redirects and reads the response headers. A final status from 200 through 399 counts as up. A 404, a 503 or a request that times out after about eight seconds counts as down. [HyperTray’s website check](https://github.com/HyperTray/hypertray/blob/main/Sources/HyperTray/SiteProbe.swift)

Choose a URL that works without signing in. A dashboard that redirects to a login page returning 200 can stay green during an outage. A private endpoint that correctly returns 401 will show as down.

To see why a URL shows as down, put its address in this Terminal command. It prints the final HTTP status after redirects.

```bash
curl -LsS --max-time 8 -o /dev/null -w '%{http_code}\n' https://example.com/
```

A result like `404` points to the specific path you checked. If curl reports a connection error and prints `000`, it didn’t receive an HTTP status.
