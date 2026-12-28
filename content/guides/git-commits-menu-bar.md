---
status: published
author: Alik Khilazhev
publishedAt: 2027-01-08
slug: git-commits-menu-bar
description: "Compare your local Git history with the upstream branch from the Mac menu bar. See commit messages, short hashes and where each branch points."
---

# See local and remote Git commits in the Mac menu bar

You’ve fixed a CSV export on `main`. Meanwhile, a teammate has pushed new export examples to the same branch. After a fetch, you can see both changes in one menu. HyperTray shows the short hash of your checked-out commit beside the clock. Click it for up to eight recent commits from the two histories.

![The Atlas commits menu shows main at d482d7b and origin/main at ce09645. The CSV fix is local only, the examples are remote only, and the two earlier commits are on both branches.](/images/guides/git-commits-menu-bar/menu.png)

*In this example, `HEAD` points to “Quote commas in CSV output.” Your local `main` contains that fix. The last fetched `origin/main` points to “Update export examples.” Both branches already contain “Add CSV export.”*

## Add the commit list to HyperTray

In HyperTray 1.3 or later, open **Community Plugins** in the sidebar and select [Git commits](/plugins/#git). Enter the absolute path of your checkout, such as `/Users/sam/Projects/atlas`. You’ll need Git. Review the files, then choose **I trust these scripts** and **Install & Run**.

**Manual setup**

1. Download [commits.sh](/images/guides/git-commits-menu-bar/commits.sh) and open it in a code editor. Change `repo="$HOME/Projects/atlas"` to the path of your checkout. If you have several worktrees, choose the one you want to follow.
2. In HyperTray 1.1 or later, add a **Custom Script** monitor. Name it after the project, choose `commits.sh` for Script path and set Run every to 30 seconds. Save and click the commit hash in the menu bar.

The first two lines give the name and current commit of each branch. **Local only** means the commit belongs to your checked-out history and is missing from its upstream. **Remote only** means the reverse. If both branches point to the same commit, its row carries both `HEAD` and the upstream name.

## Pick up changes from the remote

The monitor reads your checkout. To see a teammate’s latest push, run `git fetch` in that project. Git updates the remote-tracking branch and leaves your working files alone. On its next check, HyperTray picks up the new commits. An editor that fetches in the background can update the same list. [Git’s fetch documentation](https://git-scm.com/docs/git-fetch)

A branch without an upstream still gets a commit list. So does a detached `HEAD`, for example when you check out a release tag. In a shallow clone, the script can show where each branch points, but leaves out the membership labels because part of the history is missing.
