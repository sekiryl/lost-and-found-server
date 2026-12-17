#!/usr/bin/env node
// Downloads self-hosted font files from Google Fonts into assets/fonts/.
// Run once after cloning: npm run fonts:download

import { mkdir, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT  = join(ROOT, 'assets', 'fonts');

const UA = 'Mozilla/5.0 (Linux; Android 12; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36';

const FILES = [
  // Google Sans Flex — latin subset (covers all UI text)
  {
    url: 'https://fonts.gstatic.com/s/googlesansflex/v28/t5svIQcYNIWbFgDgAAzZ34auoVyXkJCOvoOmPWNbN5hF8Ju1x5Vwd0N3l9sIcwowNJwGpVd4AZzz0v6lJ4qFXNZhGjLvDSkV4W6GGn9Q3I8i.woff2',
    file: 'google-sans-flex-latin.woff2',
  },
  // Google Sans Flex — latin-ext subset
  {
    url: 'https://fonts.gstatic.com/s/googlesansflex/v28/t5svIQcYNIWbFgDgAAzZ34auoVyXkJCOvoOmPWNbN5hF8Ju1x5Vwd0N3l9sIcwowNJwGpVd4AZzz0v6lJ4qFXNZhGjLvDSkV4W6IGn9Q3I8ipFY.woff2',
    file: 'google-sans-flex-latin-ext.woff2',
  },
  // Material Symbols Outlined variable font
  {
    url: 'https://fonts.gstatic.com/s/materialsymbolsoutlined/v391/kJEhBvYX7BgnkSrUwT8OhrdQw4oELdPIeeII9v6oFsLjBuVY.woff2',
    file: 'material-symbols-outlined.woff2',
  },
];

await mkdir(OUT, { recursive: true });

for (const { url, file } of FILES) {
  process.stdout.write(`Downloading ${file}... `);
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const buf = await res.arrayBuffer();
  await writeFile(join(OUT, file), Buffer.from(buf));
  console.log(`${(buf.byteLength / 1024).toFixed(0)} KB`);
}

console.log('Done. Run npm run build:static next.');
