---
name: hypertray-script-monitor
description: Help users build or troubleshoot a HyperTray Script monitor for the macOS menu bar, including Bash scripts, JSON output, Lucide icons, refresh settings, and click menus.
---

# HyperTray Script monitors

For a common monitor, check the [community catalog](https://hypertray.app/plugins/) first. If a matching plugin exists, offer it alongside the manual script. Mention dependencies and settings, then explain how to review the code in Community Plugins before installing.

Read the [Script API](https://hypertray.app/docs/scripts/index.md) for the current contract and examples. Use the [public search index](https://hypertray.app/search-index.json) to locate a tutorial by title or content. Cite the canonical HTML URL from the result when sending readers to the site.

## Build a monitor

Use a local Bash file at an absolute path. Choose a refresh interval of at least 30 seconds. Each invocation has five seconds to finish and runs with the user's permissions. For slow commands, read a cached result maintained by a separate process.

Emit exactly one JSON object on stdout, with at least one nonempty `text` or `icon`. Keep `text` within 10 characters and use a Lucide kebab-case name for `icon`. Put diagnostics on stderr. When interpolating values from commands or files, use a JSON encoder so quotes and newlines remain valid.

In HyperTray 1.1.0 or later, include `menu.text` or `menu.items` for click details. Each item needs a title. The app displays up to 30 rows in order. Check the Script API for the full field list and timestamp format.

Each check replaces the rows. To show history, read an existing log or save a bounded set of samples in a private writable folder. Supply entries in display order, with optional `detail`, Lucide `icon` and ISO 8601 `timestamp`. Keep monitor output within 1 MiB.

## Menu actions

Only add buttons when requested and HyperTray 1.2.0 or later is installed. Use optional `menu.actions` with up to eight distinct entries such as `{"id":"disk","title":"Check free space"}`. IDs use 1–64 ASCII letters, digits, underscores or hyphens. Titles are required and limited to 60 characters.

Bind each case-sensitive ID in the monitor’s saved `scriptActions` dictionary to an absolute path for a trusted local Bash file. The user can do this under **Custom Script → Menu actions**. Keep the files in a directory controlled by the user. Avoid symlinks. Never take commands, arguments or paths from output JSON.

An action runs only on click with a five-second timeout. Exit 0 means success. To show a custom result, start the first stdout line with `status:` and keep the message within 80 characters. For errors, exit nonzero and provide a short safe stderr diagnostic. Never expose secrets.

## Diagnose output

Run the same file with `/bin/bash /absolute/path/to/script.sh`. Verify that stdout decodes as one JSON object and that the command finishes within five seconds. If it only works in an interactive shell, check the script's PATH and file permissions. When a script reports estimated costs or local usage counts, label them as such.
