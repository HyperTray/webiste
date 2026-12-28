# Week three editorial review

## Issues found

“The Wi-Fi icon tells you that your Mac has joined a wireless network” missed the disconnected state. “Look for packets received” left the reader to decide whether four replies out of five count. “Select the app before clicking minus” repeated the step beside the image in the login guide. The original plan also asked readers to sign out to test an icon, record a full-screen comparison, and count icons before changing spacing. Those steps were unnecessary for the fixes.

## Revised articles

The seven English guides live in the guide collection: [spacing](../../content/guides/mac-menu-bar-icon-spacing.md), [Wi-Fi](../../content/guides/mac-wifi-connected-no-internet.md), [calendar](../../content/guides/calendar.md), [second display](../../content/guides/menu-bar-second-monitor.md), [returning icons](../../content/guides/mac-menu-bar-icon-keeps-coming-back.md), [website uptime](../../content/guides/website-uptime-mac-menu-bar.md), and [camera and microphone indicators](../../content/guides/orange-green-dot-mac.md). Their publication dates run from December 28, 2026 through January 3, 2027, in the order listed.

## What changed

The Wi-Fi table takes the reader from a specific result to the next test. The login article uses the time an icon returns to choose the right setting. The only required logout in these articles comes after changing separate Spaces. The uptime example follows one failed check through recovery. The calendar article shows how to open the current month from the clock. The privacy article opens with the two indicators and names the control that identifies the app.

## Second pass and screenshot notes

- **Wi-Fi.** Explained what counts as a reply and when a VPN or Ethernet changes the test. The screenshot contains actual macOS ping output from the router and a public IP over Wi-Fi, rendered in a clean terminal.
- **Calendar.** The Month image comes from Apple’s Calendar widget in WidgetKit Simulator. The widget shows the current month without appointments.
- **Second display and returning icons.** The Mission Control, Sound, and Open at Login crops are original System Settings captures from Golden Gate 27.2.1. The capture Mac had one display. The multi-display behavior is sourced to Apple.
- **Uptime.** The site editor is an original HyperTray capture. The two status pictures render HyperTray’s own popover using results from its probe against a local test endpoint, including an actual 404 on check ten. Nine out of ten successes and ten out of eleven match the displayed percentages.
- **Camera and microphone.** The paired clock crops come from the same Mac. Sound’s input meter and Photo Booth’s preview produced the indicators. The open Mic Mode menu comes from Alik’s screenshot of Orca. The open camera menu is cropped from [Apple’s FaceTime example](https://support.apple.com/en-us/105117). Permission to republish that image has not been confirmed. The app permission is a real System Settings crop. The per-site switches come from Chrome’s own settings in a clean local profile. No meeting or recording was needed.
- **Spacing.** The slider was rendered from Thaw 3.0.0’s native settings code. Two original screenshots show the same AppKit status items at the default spacing and at −2. The distances between their centers measured 32 and 30 points. The demo set the two values for its own process. The clock comparison reuses our first-week capture.
