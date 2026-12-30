#!/usr/bin/env node
// Download the latest signed Lumen APK from the GitHub release into
// public/downloads/lumen-latest.apk so the static site serves it directly.
//
// Usage:
//   node scripts/fetch-apk.mjs            fetch GitHub "latest" release
//   node scripts/fetch-apk.mjs --offline  reuse the already-downloaded APK
//   LUMEN_VERSION=1.0.1 node scripts/fetch-apk.mjs
//
// The downloaded file is git-ignored; it is fetched again on every build.

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = 'GlobalTechInfo/Lumen';
const OUT_DIR = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  'public',
  'downloads',
);
const OUT_FILE = path.join(OUT_DIR, 'lumen-latest.apk');
const OFFLINE = process.argv.includes('--offline');

function sha256Hex(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

function fail(message) {
  console.error(`fetch-apk: ${message}`);
  process.exit(1);
}

if (OFFLINE) {
  if (!existsSync(OUT_FILE)) {
    fail('lumen-latest.apk not found; run without --offline to download it first');
  }
  const bytes = readFileSync(OUT_FILE);
  console.log(
    `fetch-apk: offline, reusing ${OUT_FILE} (${bytes.length} bytes, sha256 ${sha256Hex(bytes)})`,
  );
  process.exit(0);
}

const version = process.env.LUMEN_VERSION?.trim();
const endpoint =
  version !== undefined && version.length > 0
    ? `https://api.github.com/repos/${REPO}/releases/tags/v${version.replace(/^v/, '')}`
    : `https://api.github.com/repos/${REPO}/releases/latest`;

let release;
try {
  const res = await fetch(endpoint, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'lumen-web-fetch-apk',
    },
  });
  if (!res.ok) fail(`release lookup failed: HTTP ${res.status} from ${endpoint}`);
  release = await res.json();
} catch (error) {
  fail(`release lookup failed: ${error instanceof Error ? error.message : String(error)}`);
}

const asset = (release.assets ?? []).find(
  (candidate) => typeof candidate.name === 'string' && candidate.name.endsWith('.apk'),
);
if (asset === undefined) fail(`no .apk asset on release ${release.tag_name ?? 'unknown'}`);

const downloadRes = await fetch(asset.browser_download_url, {
  headers: { 'User-Agent': 'lumen-web-fetch-apk' },
});
if (!downloadRes.ok) fail(`APK download failed: HTTP ${downloadRes.status}`);
const bytes = Buffer.from(await downloadRes.arrayBuffer());

if (typeof asset.size === 'number' && bytes.length !== asset.size) {
  fail(`size mismatch: expected ${asset.size} bytes, got ${bytes.length}`);
}

const digest = sha256Hex(bytes);
const expectedDigest =
  typeof asset.digest === 'string' && asset.digest.startsWith('sha256:')
    ? asset.digest.slice('sha256:'.length)
    : null;
if (expectedDigest !== null && digest !== expectedDigest) {
  fail(`sha256 mismatch: expected ${expectedDigest}, got ${digest}`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, bytes);
console.log(
  `fetch-apk: ${release.tag_name} ${asset.name} -> ${OUT_FILE} (${bytes.length} bytes, sha256 ${digest})`,
);
