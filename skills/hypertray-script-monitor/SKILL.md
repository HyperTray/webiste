---
name: hypertray-script-monitor
description: Help users build or troubleshoot a HyperTray Script monitor for the macOS menu bar, including Bash scripts, JSON output, Lucide icons, refresh settings, and click menus.
---

# HyperTray Script monitors

Read the [Script API](https://hypertray.app/docs/scripts/index.md) for the current contract and examples. Use the [public search index](https://hypertray.app/search-index.json) to locate a tutorial by title or content. Cite the canonical HTML URL from the result when sending readers to the site.

## Build a monitor

Use a local Bash file at an absolute path. Choose a refresh interval of at least 30 seconds. Each invocation has five seconds to finish and runs with the user's permissions. For slow commands, read a cached result maintained by a separate process.

Emit exactly one JSON object on stdout, with at least one nonempty `text` or `icon`. Keep `text` within 10 characters and use a Lucide kebab-case name for `icon`. Put diagnostics on stderr. When interpolating values from commands or files, use a JSON encoder so quotes and newlines remain valid.

In HyperTray 1.1.0 or later, include `menu.text` or `menu.items` for click details. Each item needs a title. The app displays up to 30 rows in order. Check the Script API for the full field list and timestamp format.

## Diagnose output

Run the same file with `/bin/bash /absolute/path/to/script.sh`. Verify that stdout decodes as one JSON object and that the command finishes within five seconds. If it only works in an interactive shell, check the script's PATH and file permissions. When a script reports estimated costs or local usage counts, label them as such.
