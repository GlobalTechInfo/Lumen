# Lumen website

Marketing site and documentation for [Lumen](../README.md), the offline-first Android
screen-time app. Built with Next.js as a **static export** — the same `out/` directory deploys
unchanged to Vercel, Netlify, and Surge.

**Download it and read the docs at [getlumen.surge.sh](https://getlumen.surge.sh).**

The download buttons serve the latest signed release APK **directly from this site**
(`/downloads/lumen-latest.apk`). The APK is fetched from the GitHub release at build time by
[`scripts/fetch-apk.mjs`](scripts/fetch-apk.mjs) and is git-ignored, so no binary lives in git.

## Quick start

```bash
npm install
npm run fetch:apk   # download the latest release APK into public/downloads/
npm run dev         # http://localhost:3000
```

## Quality gates (all must pass)

```bash
npm run check       # format:check + typecheck + type-coverage (>=99%) + lint + tests
npm audit           # must report 0 vulnerabilities
npm run build       # fetch APK + static export to out/
```

Strict TypeScript (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, …), zero lint
issues, and zero audit findings are hard requirements — the same bar as the Android app’s
zero-warning policy. Do not suppress rules to pass.

## How the download works

1. `npm run build` runs `scripts/fetch-apk.mjs` first.
2. The script queries `GlobalTechInfo/Lumen` releases (`latest`, or `LUMEN_VERSION=x.y.z` for a
   pinned version), downloads the `.apk` asset to `public/downloads/lumen-latest.apk`, and
   verifies size and SHA-256 against the release metadata.
3. Next.js static export copies it into `out/downloads/lumen-latest.apk`; every
   “Download APK” button links straight to that file with a `download` attribute.

`npm run build:offline` reuses an already-downloaded APK (no network).

### Publishing a new app release on this site

1. Tag/release the Android app as usual (`vX.Y.Z`).
2. Run `npm run fetch:apk` (or `LUMEN_VERSION=X.Y.Z npm run fetch:apk`) and read the printed
   size + SHA-256.
3. Update `APP_VERSION`, `APK_SIZE_BYTES`, and `APK_SHA256` in
   [`src/lib/site.ts`](src/lib/site.ts), bump `version` in `package.json`, and add the release
   to [`src/app/docs/changelog/page.tsx`](src/app/docs/changelog/page.tsx).
4. `npm run check && npm run build`, then redeploy.

The tests in `tests/site.test.ts` guard the constants’ shapes (semver, 64-hex SHA-256,
asset name deriving from the version).

## Deploy

All three targets serve the same static `out/` build. The build must run
`npm run build` (which fetches the APK) — a bare `next build` after `fetch:apk` also works.

### Vercel

- `vercel.json` is preconfigured (`buildCommand: npm run build`, `outputDirectory: out`,
  security headers). Import the `web/` directory in Vercel and deploy; no settings changes
  needed. Optionally set `NEXT_PUBLIC_SITE_URL` to your domain for canonical/OG URLs.

### Netlify

- `netlify.toml` is preconfigured (`command = "npm run build"`, `publish = "out"`, Node 22,
  security headers). Connect the repo with base directory `web/`, or run
  `netlify deploy --build --prod` from this folder.

### Surge

Surge serves static files only, which is exactly what this site is:

```bash
npm run deploy:surge   # builds (fetches APK), then: surge ./out getlumen.surge.sh
```

First run asks for Surge account details in the browser/terminal. Note: Surge ignores custom
response headers, so the CSP and other security headers in `vercel.json`/`netlify.toml` do not
apply on Surge — the site itself needs no server features, so nothing else changes.

## Structure

```
scripts/fetch-apk.mjs        build-time APK download + verification (zero dependencies)
src/lib/site.ts              site/release constants, docs registry, metadata helpers
src/components/              header, footer, icons, phone mockup, download button, docs nav
src/app/page.tsx             marketing home
src/app/download/            download page (version, checksum, install steps)
src/app/docs/                documentation guides (static MDX-free TSX pages)
tests/                       vitest suites for site constants and the docs registry
public/downloads/            fetched APK lands here (git-ignored)
```

## Security notes

- Security headers (CSP, `nosniff`, `DENY` framing, restricted permissions policy) are set in
  `vercel.json` and `netlify.toml` (Next.js ignores `headers()` under static export, and Surge
  serves files without custom headers). The CSP allows `'unsafe-inline'` for
  scripts/styles because a static Next.js export embeds inline flight scripts and a per-request
  nonce needs a server; all origins are still locked to `'self'`.
- The site sets no cookies and loads no third-party requests: fonts are self-hosted
  (Fontsource), there is no analytics or tracking.
- Release integrity: the served APK is verified against the GitHub release’s size/SHA-256 at
  fetch time, and the same SHA-256 is shown to users on the download page for verification.
