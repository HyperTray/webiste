---
status: published
author: Alik Khilazhev
publishedAt: 2027-01-06
slug: focus-timer-menu-bar
description: "Start a 25-minute timer from your Mac menu bar. See the minutes left beside the clock and hear your Mac say when it’s time for a break."
---

# Put a 25-minute focus timer in your Mac menu bar

Click **Start 25 minutes** before you sit down to work. A countdown appears beside the clock. When the session ends, your Mac says “Time for a break” and sends a notification that reads “Your 25 minutes are up.” You can leave the timer menu closed.

## Set up the timer in HyperTray

In HyperTray 1.3 or later, open **Community Plugins** in the sidebar and select [Focus timer](/plugins/#focus). Both timer buttons are included. Skip ahead to **Start a session** after installing. Review the files, then choose **I trust these scripts** and **Install & Run**.

**Manual setup**

Download these three Bash scripts to a folder such as `~/HyperTrayScripts/focus`.

| Download | What it does |
| --- | --- |
| [status.sh](/images/guides/focus-timer-menu-bar/status.sh) | Shows the time left and gives the end-of-session alert. |
| [start.sh](/images/guides/focus-timer-menu-bar/start.sh) | Sets the deadline to 25 minutes from now. |
| [cancel.sh](/images/guides/focus-timer-menu-bar/cancel.sh) | Stops the timer and cancels its alert. |

1. In HyperTray 1.2 or later, create a Custom Script monitor called `Focus timer`. Choose `status.sh` under Script path and set Run every to 30 seconds.
2. Under Menu actions, enter the ID `start` and choose `start.sh`. Add a second action with the ID `cancel` and choose `cancel.sh`. Click Save.

## Start a session

Click **Focus** in the menu bar and choose **Start 25 minutes**. The button confirms the start. At the next check, the label changes to `25m`. Open the timer to see the finish time or choose Cancel session if you’re done early.

![HyperTray’s focus timer menu shows the scheduled finish time and a Cancel session button.](/images/guides/focus-timer-menu-bar/menu.png)

## When time is up

The first check after the deadline changes the label to **Done** and gives the alert once. With the Mac awake and HyperTray running, that’s usually within 30 seconds. If the Mac sleeps or you quit HyperTray, the alert waits until the next check after you wake the Mac or reopen the app.

If your Mac is muted, you can still see **Done** beside the clock. Whether a banner also appears depends on your notification settings and any active Focus mode. Click the timer to start another session.
