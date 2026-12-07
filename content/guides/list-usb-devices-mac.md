---
status: published
author: Alik Khilazhev
publishedAt: 2026-12-13
slug: list-usb-devices-mac
description: "List USB devices on a Mac in System Information or Terminal. Find a device behind a hub and get a detailed USB report on macOS Golden Gate or an older release."
---

# How to list connected USB devices on a Mac

Hold Option, open the Apple menu, and choose System Information. Under Hardware, select USB. If you already have Terminal open, run `ioreg -p IOUSB` for a quick list.

Finder shows mounted drives, but it leaves out most USB hardware. A webcam plugged into a dock, for example, can show up under the dock in the USB list even while your video app uses the laptop camera.

## Find a device behind a hub

In [System Information](https://support.apple.com/guide/system-information/welcome/mac), expand the USB buses and look under each hub. Select a device to see the details it reports. A webcam sold under a specific model name might show up simply as “USB Camera.”

If two entries look alike, unplug just the camera and press Command-R in System Information to refresh the report. See which row disappears, then reconnect the camera and refresh again. Keeping the hub connected makes it easier to spot the change.

A KVM switch can move an entire hub to another computer in one click. Before switching, eject any mounted drives attached to that hub. Watch what happens to the indentation in the report.

![The first USB bus contains a hub with a webcam, microphone, and earbuds. After switching the KVM, the same bus has no devices beneath it.](/images/guides/list-usb-devices-mac/usb-tree.png)

*The top screenshot shows the C920 under USB2.1 Hub on macOS Golden Gate 27.2.1. In the bottom screenshot, the whole branch has disappeared.*

If several devices vanish together, check which computer owns the hub before troubleshooting the camera. In this example, switching back brought the camera and microphone back together.

## List USB devices in Terminal

Open Terminal with Spotlight and run the built-in command below. You don’t need administrator access.

```sh
ioreg -p IOUSB
```

Read the indentation from left to right. For example, a camera plugged into a hub might look like this in an abbreviated listing.

```text
+-o USB Bus
  +-o USB Hub
    +-o USB Camera
```

The actual lines are longer and often include an address after `@`. Run the command again after changing ports. If the hub stays in the list and the camera disappears, try a different port on that hub before replacing the cable to the Mac.

### Get a detailed USB report on your version of macOS

On macOS Golden Gate 27, the USB report is called `SPUSBHostDataType`. Apple [changed the name in Tahoe](https://github.com/haimgel/display-switch/issues/198), so an older command may print nothing. To check which name your Mac accepts, run this in Terminal.

```sh
system_profiler -listDataTypes | grep -i usb
```

On the Mac in the screenshot, the result was one line.

```text
SPUSBHostDataType
```

Pass that name to `system_profiler` to get the report.

```sh
system_profiler SPUSBHostDataType
```

Here’s an excerpt from the start of the report on that Mac, with hardware IDs omitted. Each bus lists the devices attached to it.

```text
USB:

    USB 3.0 Bus:

      Connection Type: Built-in
      PCI Device Revision: 0x0010

        USB3.1 Hub:

          Connection Type: Removable
          Manufacturer: GenesysLogic
          Link Speed: 5 Gb/s
```

On a Mac that lists `SPUSBDataType`, use the older spelling.

```sh
system_profiler SPUSBDataType
```

The report can include the manufacturer, product ID, and serial number. If you’re posting a question about a device, copy just its section and remove the serial number.

## If the device is missing from the USB list

Try connecting it directly to the Mac with a cable you know carries data. A charging light only tells you the device has power. If it works directly, reconnect the hub, check its power supply, and try another port. On a display with a built-in USB hub, check that its USB connection goes to the same computer as the video input.

On a Mac laptop with Apple silicon, unlock the Mac and reconnect the accessory. If you recognize it, approve the [accessory connection prompt](https://support.apple.com/en-us/102282). A device can still charge after you decline the connection.

A USB-C plug can also carry Thunderbolt. For a Thunderbolt device, check the Thunderbolt/USB4 section of System Information too.

## The device is listed, but I still can’t use it

For a drive missing from Finder, open Disk Utility and choose [View → Show All Devices](https://support.apple.com/guide/disk-utility/view-all-devices-or-only-volumes-dskud6b39edb/mac). Expand the physical disk and check whether its volume is mounted. If you expect files on the disk, leave Erase and Initialize alone.

For a webcam, select it by name in your video app and check the preview. If you keep reopening the USB report every time you switch desks, you can [put the camera’s connection status in the menu bar](/guides/usb-webcam-menu-bar/).
