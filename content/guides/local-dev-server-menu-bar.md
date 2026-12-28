---
status: published
author: Alik Khilazhev
publishedAt: 2027-01-11
slug: local-dev-server-menu-bar
description: "See the HTTP status of a localhost development server beside the Mac clock and open the exact preview URL with a menu button."
---

# Is my local dev server running? Check from the Mac menu bar

You return to a project after lunch and the preview tab still shows yesterday’s page. A quick HTTP request tells you what the server is returning now. HyperTray can repeat that request in the background and put the response code beside the clock.

## Set the address once

In HyperTray 1.3 or later, open **Community Plugins** in the sidebar and select [Web preview](/plugins/#preview). Start your server and paste its local URL into **Preview URL**. The plugin requires Perl, checks the URL once a minute and includes the button to open it. Review the files, then choose **I trust these scripts** and **Install & Run**.

**Manual setup**

Start the project with its usual command and use the URL it prints. Save both Bash files below in one folder under their original names. Open `server.sh` in a code editor. [server.sh](/images/guides/local-dev-server-menu-bar/server.sh) and [open-preview.sh](/images/guides/local-dev-server-menu-bar/open-preview.sh)

The example checks this address. Change the port or path to match your project.

```bash
url="http://127.0.0.1:5173/"
```

Choose a local URL you normally visit in the browser. The monitor sends a GET request on each check and discards the page body. If you enter a route that redirects, you’ll see its initial status code.

In HyperTray 1.2 or later, choose Custom Script and select `server.sh`. Set Run every to 30 seconds. In Menu actions, enter `preview`, choose `open-preview.sh`, and save. Clicking **Open local preview** opens the same address in your default browser.

![The local preview menu shows a loopback URL, an HTTP 200 response and an Open local preview button.](/images/guides/local-dev-server-menu-bar/menu.png)

*This test server returned HTTP 200. Its port was assigned at startup. The full URL in the menu makes it easy to spot a port change.*

## Read the response

| Menu bar label | What to check |
| --- | --- |
| HTTP 200 | The page answered. Open the preview to see what the browser renders. |
| HTTP 404 | A server is listening on this port. Check the path and whether you’ve reached the right project. |
| HTTP 500 | The server received the request and reported an error. Read the development server’s terminal output. |
| No reply | The connection failed or the request didn’t finish within two seconds. Check whether the process stopped or restarted on another port. |

If your dev tool picked a new port because the old one was busy, change `url` in `server.sh` and save. The monitor and its button read the same file. For a deployed service where you want a percentage of successful checks, see [monitoring website uptime](/guides/website-uptime-mac-menu-bar/).
