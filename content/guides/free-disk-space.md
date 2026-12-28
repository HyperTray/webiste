---
status: published
author: Alik Khilazhev
publishedAt: 2027-01-04
slug: free-disk-space
description: "Check how much space is available on your Mac’s home volume. Show the current reading in the menu bar with a short Bash script."
---

# Show free disk space in your Mac menu bar

Before you start a large download, you can check how much room is left by running `df -h "$HOME"` in Terminal. Look under **Avail**. To keep that number beside the clock, give HyperTray a short script that reads the same volume once a minute.

![A hard-drive icon and the amount of free disk space in the macOS menu bar.](/images/guides/free-disk-space/free-space-menu-bar.png)

## Put the reading beside the clock

In HyperTray 1.3 or later, open **Community Plugins** in the sidebar and select [Free disk space](/plugins/#disk). It checks your home volume once a minute. For an external drive, use the manual version below. Review the files, then choose **I trust these scripts** and **Install & Run**.

**Manual setup**

1. Download [free-space.sh](/images/guides/free-disk-space/free-space.sh), or copy the code below into a file with that name. Save it somewhere you’ll keep it, such as `~/HyperTrayScripts`.
2. In HyperTray, create a **Custom Script** monitor. Name it `Disk space` and choose `free-space.sh` under Script path.
3. Set **Run every** to `60` seconds and click Save. The number beside the drive icon updates once a minute while HyperTray is running.

```bash
#!/bin/bash
set -o pipefail
export LC_ALL=C

/bin/df -Pk "$HOME" | /usr/bin/awk 'NR == 2 {
    gib = $4 / 1048576
    label = gib < 1024 ? sprintf("%.1f GiB", gib) : sprintf("%.1f TiB", gib / 1024)
    printf "{\"icon\":\"hard-drive\",\"text\":\"%s\"}\n", label
}'
```

The script takes the available space in 1,024-byte blocks and converts it to GiB. If at least one TiB is free, the label switches to TiB.

## Check an external drive

If you’re exporting to an external drive, check the volume where the file will land. For a drive named Media, replace `"$HOME"` in the script with `"/Volumes/Media"` and save. Leave the quotes around the path, especially if the drive’s name contains spaces. The next reading will come from that drive while it’s connected.
