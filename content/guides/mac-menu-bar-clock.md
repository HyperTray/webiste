---
status: published
author: Alik Khilazhev
publishedAt: 2026-12-09
slug: mac-menu-bar-clock
description: "Show seconds, the weekday, and the date in your Mac menu bar. Find Clock Options on your version of macOS and switch between 12-hour and 24-hour time."
---

# How to show seconds, the date, and the day in your Mac menu bar

Clicking the time on a Mac opens Notification Center. To change what the clock shows, open System Settings and look for **Clock Options**. The screenshots here show macOS Golden Gate 27.2.1.

## Turn on seconds

1. Open the Apple menu and choose System Settings.
2. On macOS 27 or 26, click Menu Bar in the sidebar. On macOS 13 through 15, click Control Center instead.
3. Scroll to Clock and click Clock Options.
4. Under Time, set Style to Digital. Turn on “Display the time with seconds” and click Done if prompted.

Look at the top right of your screen. A time like `9:41` should now read `9:41:07`, with the last two digits counting up.

![Clock Options with Digital selected and Display the time with seconds turned on.](/images/guides/mac-menu-bar-clock/clock-seconds.png)

*The seconds switch sits just below Flash the time separators.*

If the seconds switch is gray, check the clock style. Choosing Analog disables the digital time options. If the colon blinks but you still see only hours and minutes, check “Flash the time separators.” You can turn that off and keep the seconds.

## Show the date, the weekday, or just the time

Open Clock Options again. On the Mac running Golden Gate shown above, Date has two switches. Turn on “Show date” for the month and day. Turn on “Show the day of the week” for a label such as Mon. Your region determines the order and spelling.

To make the clock as short as possible, switch both off and leave seconds off too.

![Show date and Show the day of the week are both off.](/images/guides/mac-menu-bar-clock/clock-date.png)

*These settings leave just the time in the menu bar.*

Some versions of Clock Options give you a menu beside Show date. If yours does, choose Always to keep the date visible, Never to hide it, or When Space Allows to let macOS drop the date when the bar fills up.

## Switch between 12-hour and 24-hour time

Apple puts the [24-hour time switch](https://support.apple.com/guide/mac-help/mchlp1124/mac) in System Settings → General → Date & Time. Turn it on to show `15:08` in the afternoon. Leave the time zone and automatic time settings alone.

For `3:08 PM`, turn off 24-hour time, then enable Show AM/PM in Clock Options if your Mac offers it. If you still see a clock face, select Digital first.

![Date & Time shows 22:33 with 24-hour time turned on.](/images/guides/mac-menu-bar-clock/clock-24-hour.png)

*The 24-hour switch is in General → Date & Time.*

If you use the clock to match a timestamp in a log or a recording, turn the date and seconds on together. When you’re done, you can turn off just the seconds in [Clock Options](https://support.apple.com/guide/mac-help/mchlb3236e90/mac).

For a label like `W50` beside the clock, you can [add the current week number with a short shell script](/guides/custom-menu-bar-icon/).
