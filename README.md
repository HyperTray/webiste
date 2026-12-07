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
