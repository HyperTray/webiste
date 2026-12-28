---
status: published
author: Alik Khilazhev
publishedAt: 2026-12-16
slug: second-time-zone
description: "Keep local time on your Mac and add UTC or another city to the menu bar. A short shell script shows the date when you click the second clock."
---

# How to show UTC or a second time zone in the Mac menu bar

At 00:40 on Tuesday in Madrid, a server log says `23:40 UTC`. Which day’s log should you open? In this case, Monday’s. You can keep both clocks in the Mac menu bar and click the UTC one to see the date.

![The UTC clock reads 23:40 while the Mac clock reads Tue Dec 8, 00:40.](/images/guides/second-time-zone/two-clocks.png)

*Both clocks at the same moment. I cropped out the icons between them.*

## Check another city with the built-in Clock app

If you only need to know whether a colleague is awake, open Clock → World Clock. Click + at the top right, search for their city and select it. Look below the dial to see whether it’s already tomorrow there.

![World Clock shows Yesterday under both Cupertino and New York.](/images/guides/second-time-zone/world-clock.png)

*In New York it’s still Monday evening. The six-hour difference is relative to this Mac in Madrid.*

For quicker access, click the date in the menu bar, scroll down and choose Edit Widgets. Add a [Clock widget](https://support.apple.com/guide/clock-mac/check-the-time-apdw7dec11e7/1.1/mac/27). Control-click the widget and choose Edit Widget to pick the city. You can now check the time by clicking the date.

## Keep UTC visible beside local time

In HyperTray 1.3 or later, open **Community Plugins** in the sidebar and select [World clock](/plugins/#clock). Leave both settings at `UTC`, or enter `America/New_York` as the time zone and `NYC` as the label. Review the files, then choose **I trust these scripts** and **Install & Run**.

**Manual setup**

For the extra clock in the first screenshot, I used a Custom Script in [HyperTray](/). The script asks the Mac for UTC once per run. It works offline. Both the short label and the date in the menu come from that same reading, so they agree even at midnight.

Save the following line as `utc.sh` in your home folder using a code editor. In Terminal, you can open the file with `nano "$HOME/utc.sh"` and save with Control-O, Return, Control-X.

```bash
TZ=UTC LC_ALL=C /bin/date '+{"icon":"clock","text":"%H:%M UTC","menu":{"text":"%A, %d %b %Y at %H:%M UTC"}}'
```

1. Open HyperTray and choose Custom Script. Name it `UTC`.
2. Click Choose next to Script path. Press Shift-Command-H to open your home folder and select `utc.sh`.
3. Set Run every to 30 seconds, leave Enabled on and click Save.

![HyperTray’s Custom Script editor with utc.sh selected and Run every set to 30 seconds.](/images/guides/second-time-zone/utc-settings.png)

*Your path will point to your home folder. The screenshot uses an example account.*

Click the UTC clock to see the day and date. In the example above, the menu reads “Monday, 07 Dec 2026 at 23:40 UTC.” To move it closer to the Mac clock, [hold Command and drag the icon](/guides/rearrange-mac-menu-bar-icons/).

The two clocks can disagree by a minute just after the minute changes. HyperTray picks up the new time on its next run. For a ticking seconds display, use the [built-in menu bar clock](/guides/mac-menu-bar-clock/).

## Use a city that observes daylight saving time

For New York, replace the line in the file with this one and save it.

```bash
TZ=America/New_York LC_ALL=C /bin/date '+{"icon":"clock","text":"%H:%M NYC","menu":{"text":"New York, %A, %d %b %Y at %H:%M %Z"}}'
```

Click the NYC label to see EST or EDT. The Mac looks up the offset for New York on that date, which matters during the weeks when the US and Europe change clocks on different Sundays.

For Madrid, use `Europe/Madrid`, change `NYC` to `MAD` and replace `New York` in the menu text with `Madrid`. The new city appears on the next refresh. If you choose a different label, keep it short. HyperTray displays the first [ten characters](/docs/scripts/) of the text field.

To go back to one clock, open the extra monitor in HyperTray, turn off Enabled and save. Your Mac keeps its original time zone throughout.
