---
status: published
author: Alik Khilazhev
publishedAt: 2026-12-14
slug: usb-webcam-menu-bar
description: "Show your USB webcam’s connection status in the Mac menu bar. Add a microphone to the same icon and see which device went missing after a dock or KVM switch."
---

# Is my USB webcam connected? Check the Mac menu bar

You switch your desk monitor from a work laptop to your Mac. The desktop appears, so you join a call. Everyone gets a close-up from the MacBook camera on the stand beside you.

Some displays let you switch the picture and the USB ports separately. A webcam plugged into the display can stay connected to the other computer. You can catch that before the call with a menu bar icon that changes color when your Mac sees the external camera.

For a one-time check, [look up the camera in System Information](/guides/list-usb-devices-mac/). To keep an eye on the connection, use our free app, [HyperTray](/), on an Apple silicon Mac running macOS 13 or later. It checks the USB device list without opening a video stream.

## Give the camera its own icon

Connect the webcam to your usual port. If you share peripherals through a KVM switch, eject any drives on the switch before changing computers. Then point its USB connection at the Mac. The camera needs to appear in the list once so you can select it.

1. Download the DMG from [HyperTray releases](https://github.com/HyperTray/hypertray/releases/latest), open it, and drag HyperTray to Applications. Open the app.
2. Under “Create a new automation,” choose USB Device Monitor. Name it “Call Setup.”
3. Click Choose icon and search for `webcam`. Pick an On color and an Off color you can tell apart against your menu bar. This example uses green and gray.
4. Scroll to Available USB Devices. Select the camera itself. If the list only shows the hub, wait a few seconds or click Scan USB Devices.
5. Check that the camera appears under Monitored Devices. Leave Enabled on and click Save.

![HD Pro Webcam C920 is checked in Available USB Devices and marked Connected under Monitored Devices. Both USB hubs are unchecked.](/images/guides/usb-webcam-menu-bar/webcam-device-picker.png)

*Select the camera itself. If you select its hub, the icon can stay green after you unplug the camera.*

Leave HyperTray running. Unplug just the camera and watch the icon turn gray. Plug it back into the same port and wait for green. The default USB check runs about every four seconds, so give it a moment after each change.

## Use one icon for the camera and microphone

If you also need a separate USB microphone for every call, click the icon, choose Open HyperTray, and select “Call Setup” in the sidebar. Check the microphone alongside the camera and save. Click the menu bar icon again to see both devices.

![The Call Setup menu shows 2 of 2 devices connected. HD Pro Webcam C920 and fifine Microphone both read on.](/images/guides/usb-webcam-menu-bar/webcam-mic-status.png)

*One menu lists both devices. You can check the microphone here even though the icon looks like a camera.*

## What the KVM switch changes

When the camera and microphone share a hub, a single press can disconnect both. Open Call Setup in HyperTray and look under Monitored Devices. The two names stay in the list even when the Mac loses the connection.

![HyperTray lists the C920 and fifine microphone as Connected in the first screenshot and Disconnected in the second.](/images/guides/usb-webcam-menu-bar/call-kvm.png)

*The same two devices before and after switching the hub away from the Mac.*

With the colors we picked, the menu bar icon goes gray when both devices disappear. Switch back and give the Mac a few seconds to recognize them. The icon turns green once both are back.

Orange means only some of the devices are connected. For example, if you unplug just the webcam, the microphone can stay on. Click the icon to find out which device is missing. Choose On and Off colors that you can distinguish from orange.

If you often use the laptop microphone, leave the external mic out of this check. Click the × beside it under Monitored Devices and save. The icon will track the camera alone.

## The camera is plugged in, but the icon says it’s missing

Did you move the cable to a different port? When a device supplies no serial number, HyperTray uses its USB location to help identify it. Moving it can leave the old entry marked Disconnected even while the same camera appears in Available USB Devices.

Open the monitor in HyperTray. Remove the old entry with the × beside its name, select the camera in its new location, and save. If the camera is missing from Available USB Devices, check which computer your switch has assigned the USB ports to.

## Check the picture before joining

In HyperTray, `on` means the Mac detected the device. The icon can stay green with the lens cover shut and every video app closed. It won’t tell you whether an app is recording.

Open your meeting preview and select the external camera by name. If the app can’t access it, check [System Settings → Privacy & Security → Camera](https://support.apple.com/guide/mac-help/mchlf6d108da/mac). For a browser call, check the site’s camera permission too.

If both cameras have similar names, cover the external lens for a second. When the preview goes dark, you’ve found the right one.
