---
status: published
author: Alik Khilazhev
publishedAt: 2026-12-10
slug: custom-menu-bar-icon
description: "Show the current ISO week number in your Mac menu bar with one line of Bash. Choose a custom icon, change the label, and check the week at New Year."
---

# How to add a custom Mac menu bar icon that shows the week number

If the on-call schedule has your name next to week 51, it helps to know at a glance whether that’s this week or next. You can add the current ISO week to your Mac menu bar with one line of Bash.

![A calendar icon followed by W50 in the Mac menu bar.](/images/guides/custom-menu-bar-icon/week-menu-bar.png)

*It’s week 50. Click the calendar icon to see `ISO week 2026-W50`.*

## If you only need the number in Calendar

Open Calendar → Settings → Advanced and select [Show week numbers](https://support.apple.com/guide/calendar/icl26670/mac). Switch to Month view to look up the week for any date.

![Show week numbers in the Advanced tab of Calendar settings.](/images/guides/custom-menu-bar-icon/calendar-week-option.png)

*Select Show week numbers to see them inside Calendar.*

To keep the number visible even when Calendar is closed, run a shell script in our free app, [HyperTray](/). The script reads the date from your Mac. It runs offline and needs no access to your calendar events.

## Use the plugin instead

In HyperTray 1.3 or later, open **Community Plugins** in the sidebar and select [ISO week number](/plugins/#week). It shows the same calendar icon and week number. Use the script below to customize the label. Review the files, then choose **I trust these scripts** and **Install & Run**.

## Write the script

In your code editor, create a file called `week.sh` in your home folder. Or open Terminal and run `nano "$HOME/week.sh"`.

Paste this one line and save the file. In nano, press Control-O, Return, then Control-X.

```bash
/bin/date '+{"icon":"calendar","text":"W%V","menu":{"text":"ISO week %G-W%V"}}'
```

Try it in Terminal.

```bash
/bin/bash "$HOME/week.sh"
```

On December 8, 2026, the output looks like this.

```json
{"icon":"calendar","text":"W50","menu":{"text":"ISO week 2026-W50"}}
```

The Mac’s built-in `date` command fills in the week number wherever it sees `%V`. The rest of the line tells HyperTray what to draw. The `icon` and `text` fields go in the menu bar. The longer message in `menu.text` appears when you click.

## Put it in the menu bar

1. Install [HyperTray 1.1.0 or later](https://github.com/HyperTray/hypertray/releases/latest) on an Apple silicon Mac running macOS 13 or later. Open the app and choose Custom Script.
2. Name the monitor `Week number`. Next to Script path, click Choose. Press Shift-Command-H to open your home folder and select `week.sh`.
3. Set Run every to `300` seconds, leave Enabled on and click Save.

![HyperTray’s Week number monitor shows W50 and runs week.sh every 300 seconds.](/images/guides/custom-menu-bar-icon/week-settings.png)

*Choose the copy of week.sh you saved. The screenshot uses an example account.*

Leave HyperTray running. The number changes on Monday, within five minutes of midnight if your Mac is awake. You can close Terminal. HyperTray runs the script with Bash, so you don’t need to make the file executable.

## Pick your own icon and label

Edit the same file and save it. HyperTray reads it again on the next run.

To change the symbol, replace `calendar` with `calendar-days` or `hash`. Use a supported [Lucide icon name](https://lucide.dev/icons/), spelled as it appears in the library. An image path won’t work here.

If your team writes calendar weeks as `CW 50`, change `W%V` in the first `text` field to `CW %V`. For a crowded menu bar, you can also drop the icon and keep just the two digits. Replace the whole line with this version.

```bash
/bin/date '+{"text":"%V","menu":{"text":"ISO week %G-W%V"}}'
```

HyperTray displays up to ten characters beside the icon. If you prefer the full week label in the bar, `%G-W%V` fits in eight. The [Script API](/docs/scripts/) covers colors and output limits.

## Why January 1 can be in week 53

ISO weeks start on Monday. Week 1 is the week containing January 4. That puts Friday, January 1, 2027 in the last week of 2026. The following Monday starts week 1 of 2027.

That’s why the script pairs `%V` with `%G`, the ISO week year. Using the ordinary calendar year, `%Y`, would give you the wrong label that Friday.

You can check both dates in Terminal. The `-j` flag leaves your Mac’s clock alone.

```bash
/bin/date -j -f '%Y%m%d' 20270101 '+%G-W%V'
/bin/date -j -f '%Y%m%d' 20270104 '+%G-W%V'
```

You should get `2026-W53` and `2027-W01`. If your team numbers weeks from the start of its fiscal year, the numbers on that schedule can differ from the ISO week shown here.

To change the weekday or date beside the built-in clock, open [Clock Options](/guides/mac-menu-bar-clock/). To remove just the week number, open Week number in HyperTray, turn off Enabled and save.
