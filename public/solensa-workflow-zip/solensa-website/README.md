# Solensa Enterprise — website package

Static site. No build step, no server code, no third-party requests.

## Deploy
Upload the **contents** of this folder to your web host (root `public_html/`, or a subfolder such as `/solensa/`).
All paths are relative, so it works in either place. Open `index.html` to confirm.

## One thing to personalize
Social networks need absolute URLs. In `index.html`, find the commented block in `<head>`
and uncomment it after replacing `YOUR-DOMAIN` (canonical link, `og:url`, `og:image`).
`assets/img/og-image.png` (1200×630) is already made for the share preview.

## Add it inside an existing page (instead of a standalone page)
Host this folder at e.g. `/solensa/` and embed it:

    <iframe src="/solensa/" title="Solensa Enterprise" loading="lazy"
            style="width:100%;height:820px;border:0"></iframe>

## What's inside
    index.html                  page (SEO tags, icons, h1 for screen readers)
    assets/css/orbital.min.css  styles (Tailwind base compiled in, Inter font-face)
    assets/js/orbital.min.js    animation + interactions
    assets/img/                 logo (WebP + PNG fallback), icons, social image
    assets/fonts/               Inter 400/500/600, self-hosted
    favicon.ico, apple-touch-icon.png, site.webmanifest

Readable, un-minified CSS/JS: `source/orbital.src.css` and `source/orbital.src.js`
(edit these, then re-minify, or edit the .min files directly for small tweaks).

## Optional hosting tip
Ask your host to cache `/assets/` for a long time (e.g. 1 year) and enable gzip/brotli.
If you change an asset later, rename it or add `?v=2` to its URL in `index.html`.
