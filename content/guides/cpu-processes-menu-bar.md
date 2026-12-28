---
status: published
author: Alik Khilazhev
publishedAt: 2027-01-12
slug: cpu-processes-menu-bar
description: "Show CPU usage in the Mac menu bar. Click the percentage to see the five busiest processes, how much CPU each used, and its process ID."
---

# See which processes are using your Mac’s CPU from the menu bar

If your Mac slows down during a video export, a CPU percentage beside the clock gives you part of the answer. Click it to see which five processes used the most CPU. The encoder might be busy, or a browser helper could be taking more CPU time than the export.

## Put CPU usage beside the clock

In HyperTray 1.3 or later, open **Community Plugins** in the sidebar and select [CPU activity](/plugins/#cpu). It requires Perl and includes the **Open Activity Monitor** button. Review the files, then choose **I trust these scripts** and **Install & Run**.

**Manual setup**

1. Download [top-processes.sh](/images/guides/cpu-processes-menu-bar/top-processes.sh) and keep it in a folder such as `~/HyperTrayScripts`. In HyperTray 1.2 or later, add a Custom Script monitor, name it `CPU usage`, and choose the file under Script path.
2. Set Run every to `30` seconds and click Save. Each update samples CPU activity for about one second. Click the CPU icon to see the results.

![HyperTray shows 68% total CPU usage. ffmpeg leads the five processes at 117.6%, followed by kernel_task at 39.2%. Each row includes a process ID.](/images/guides/cpu-processes-menu-bar/menu.png)

## Read the percentages

In this screenshot, `ffmpeg` was encoding a test clip. It shows 117.6% because each process is measured in units of one logical CPU. The encoder used a little more than one CPU over that second. The 68% at the top is the share of the whole Mac’s CPU capacity that was busy.

If two rows have the same name, look at the process ID (PID) underneath each one. A browser can run several helpers at once, each with its own PID.

To follow a process between menu updates, open Activity Monitor, choose CPU, and sort by **% CPU**. For the manual setup, download [open-activity.sh](/images/guides/cpu-processes-menu-bar/open-activity.sh). Edit the HyperTray monitor, add `activity` under Menu actions, choose that file, and save. [Apple’s guide to CPU activity](https://support.apple.com/guide/activity-monitor/actmntr43452/mac)
