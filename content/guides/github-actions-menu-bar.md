---
status: published
author: Alik Khilazhev
publishedAt: 2027-01-05
slug: github-actions-menu-bar
description: "Watch a GitHub Actions workflow from the Mac menu bar. See which branch failed and open its run log even after a newer build passes."
---

# Check GitHub Actions builds from the Mac menu bar

A green build on `main` can arrive while you’re looking into a failed pull request. This monitor keeps the newest result beside the clock and the previous three runs one click away. The button opens the most recent failure for that workflow, even after it drops off the list.

![The HyperTray build menu shows run 23 passed on main, run 22 failed on a Dependabot branch, and a button to open the latest failed run.](/images/guides/github-actions-menu-bar/menu.png)

*These are runs from HyperTray’s public Build workflow. Run 22 failed on a dependency update. Run 23 passed on main.*

## Choose the workflow

Install GitHub CLI if you need it. In Terminal, run `gh auth login` if you haven’t signed in. Your account needs access to the repository’s Actions runs. [Get GitHub CLI](https://cli.github.com/)

In HyperTray 1.3 or later, open **Community Plugins** in the sidebar and select [GitHub Actions](/plugins/#ci). Enter the repository and workflow filename. The plugin checks every five minutes and includes buttons to open the latest failure and copy the newest run’s URL. Review the files, then choose **I trust these scripts** and **Install & Run**.

**Manual setup**

Download the two files into one folder and keep their names. HyperTray runs them with Bash. The first fetches the runs on a timer. The second runs when you click the button. [ci.sh](/images/guides/github-actions-menu-bar/ci.sh) and [open-failure.sh](/images/guides/github-actions-menu-bar/open-failure.sh)

As supplied, they watch `build.yml` in `HyperTray/hypertray`. To follow your project, open `ci.sh` in a code editor. Set `repo` to your repository and `workflow` to a workflow filename from its `.github/workflows/` directory. A numeric workflow ID works too. To find it, substitute your repository in this command.

```bash
gh workflow list -R OWNER/REPO
```

## Put the result in HyperTray

In HyperTray 1.2 or later, choose Custom Script, select `ci.sh` for Script path and set Run every to 120 seconds. Under Menu actions, enter the ID `failed`, click Choose script and select `open-failure.sh`. Save the monitor.

Click its menu bar item. Each row gives the run number, branch and start time. **Open latest failed run** asks GitHub again when clicked. If another run has failed since the menu refreshed, the browser opens that newer failure. On a workflow with no recorded failures, the button reports that instead.

If the menu stays empty, run `gh run list -R OWNER/REPO -w WORKFLOW --limit 4` in Terminal with the same repository and workflow you put in the script. Its message will distinguish a misspelled workflow from an account that can’t read the runs. [GitHub CLI’s run filters](https://cli.github.com/manual/gh_run_list)
