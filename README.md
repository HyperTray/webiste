# HyperTray website

The HyperTray landing page, Script API reference, and guide to showing Claude Code and Codex usage in the macOS menu bar.

## Local development

Use Node.js 24.

```sh
npm ci
npm run dev
```

Run `npm run build` to prerender the pages into `dist/client/`. The build defaults to `https://hypertray.app/`. Set `SITE_URL` to the full deployment URL, including any path prefix, to build for another address.

## GitHub Pages

Select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**, then run **Publish website** from the **Actions** tab. The workflow also rebuilds every six hours to update the prerendered version and direct ZIP link from the latest stable HyperTray release. Visitors with JavaScript get a fresh release check when opening the site.

The workflow uses the GitHub Pages URL for asset paths and canonical links and publishes `dist/client/`.

## Publish a guide

The editorial plan uses the public URL pattern `/guides/<slug>/`. Keep working drafts in the editorial workspace. After review, copy a Markdown file into `content/guides/` with YAML front matter and an H1 as the first heading.

```markdown
---
status: published
slug: custom-menu-bar-icon
description: Add a Mac menu bar icon with a short Bash script.
author: Alik Khilazhev
publishedAt: 2027-01-03
---

# How to add a custom Mac menu bar icon with a shell script

Start with a working example and show the expected output.
```

Add `updatedAt` in YYYY-MM-DD format after substantive edits. Use the same slug as in the content plan. Put screenshots in `public/images/guides/` and link to them from Markdown with descriptive alt text. The build renders articles and adds them to the guide index and sitemap. Files marked `status: draft` are excluded from the build. Restart the dev server after changing guide files.
