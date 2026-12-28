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

Select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**, then run **Publish website** from the **Actions** tab. The workflow also rebuilds every six hours to update the prerendered version and direct DMG link from the latest stable HyperTray release. Visitors with JavaScript get a fresh release check when opening the site.

The workflow uses the GitHub Pages URL for asset paths and canonical links and publishes `dist/client/`.

To preview unpublished plugin metadata, set `HYPERTRAY_PLUGIN_CATALOG=../hypertray-plugins/catalog.json` when running the dev server or build. Without this variable, the site reads the public catalog.

## Review guides locally

Run `npm run dev:guides` with Node.js 24 and open `/guides/` at the loopback address printed by Vite. This uses the normal site layout. Drafts and scheduled guides appear first, in planned publication order. Restart the server after editing Markdown or adding assets.

The default dev server and production builds include only published guides. Previewing a draft does not schedule a release. The sitemap omits drafts even in review mode.

## Prepare and publish a guide

Keep one Markdown source at `content/guides/<slug>.md`. Start with YAML front matter followed by an H1.

```markdown
---
status: draft
slug: custom-menu-bar-icon
description: Show the ISO week number in your Mac menu bar with a short Bash script.
author: Alik Khilazhev
publishedAt: 2027-01-03
---

# How to add a custom Mac menu bar icon that shows the week number

Article text goes here.
```

Place screenshots and license text files in `content/guides/<slug>/`. Link to them as `/images/guides/<slug>/<filename>` and give each image descriptive alt text. A separate italic paragraph immediately below the image serves as its caption. The build copies these files only for included articles. Files in `public/` always ship.

Use `/guides/<slug>/` for related articles. Links to guides that are still unavailable render as plain text until both guides are included.

After approval, set `status` to `published` and choose `publishedAt` in YYYY-MM-DD format. The first Pages build on or after that date in Europe/Madrid includes the article, its images and its sitemap entry. A draft stays off the built site regardless of its date. Anyone with repository access can read the source, including scheduled articles. Add `updatedAt` after substantive edits.

GitHub Actions runs at 00:23, 06:23, 12:23 and 18:23 UTC. Runs can start late. To publish sooner on the release date, run **Publish website** manually.

After deployment, the IndexNow job checks the live sitemap, verification key and article URLs over HTTPS. It submits new and updated guides plus the guide index. GitHub Actions caches the last accepted dates. Failed submissions retry on the next run. Cache eviction can cause a repeat submission. The public verification file lives at the site root. Google can discover the sitemap through robots.txt.

## Guide images

Keep the original files and link to their original names in Markdown. Use PNG for screenshots with text or transparency and JPEG for photos. The build compares each original with WebP and ships the smaller file. PNG converts losslessly, including alpha. JPEG converts at quality 90. Existing WebP and AVIF files pass through unchanged.

The article layout reserves the image dimensions and shows a tiny inline preview while the full image loads. Keep attribution and license links in the caption when using third-party images.

## Agent-readable content

`npm run build` generates `llms.txt`, `llms-full.txt`, and an `index.md` companion for every canonical HTML page in the sitemap. The Markdown contains the page's main content and links back to the HTML source. Publishing a guide adds it to all three artifacts through the same date and status rules that control the public sitemap.

The same build publishes the search index for `/search/` and two discovery manifests under `/.well-known/`. Edit the public HyperTray skill in `skills/hypertray-script-monitor/SKILL.md`. The build recalculates its digest.

## Plugin catalog

The homepage and /plugins/ read the schema 1 catalog from [HyperTray/plugins](https://github.com/HyperTray/plugins) at build time. The scheduled Pages build refreshes the list every six hours. Run Publish website to refresh sooner. Only metadata and setting labels are included. Invalid catalogs fail the build so the previous deployment stays live.
