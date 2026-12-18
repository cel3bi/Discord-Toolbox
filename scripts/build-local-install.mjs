// A local install of the current build that keeps itself up to date.
//
// It is the committed userscript with two header changes:
// - @version gains a build stamp (1.0.0.YYYYMMDDHHMM), so every local build
//   counts as newer than the last one;
// - @updateURL and @downloadURL point at the QA server on 127.0.0.1:4317.
//
// Install it once from http://127.0.0.1:4317/dist/local/discord-toolbox.user.js.
// After that, Tampermonkey's own update check picks up each new local build
// while `npm run serve` is running, with no reinstall. Release builds keep
// the GitHub address; this file is never committed (dist/ is ignored).

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LOCAL_URL = 'http://127.0.0.1:4317/dist/local/discord-toolbox.user.js';

export function localHeader(script, stamp) {
  const lines = script.split('\n');
  const end = lines.findIndex((line) => line.startsWith('// ==/UserScript=='));
  if (end < 0) throw new Error('No userscript header found.');
  let version = 0;
  let urls = 0;
  for (let index = 0; index < end; index += 1) {
    const line = lines[index];
    const match = /^\/\/ @version\s+(\d+\.\d+\.\d+)$/.exec(line);
    if (match) {
      lines[index] = `// @version      ${match[1]}.${stamp}`;
      version += 1;
    } else if (/^\/\/ @(updateURL|downloadURL)\s/.test(line)) {
      const key = line.includes('@updateURL') ? '@updateURL   ' : '@downloadURL ';
      lines[index] = `// ${key} ${LOCAL_URL}`;
      urls += 1;
    }
  }
  if (version !== 1 || urls !== 2) throw new Error('Expected one @version and both update URLs in the header.');
  return lines.join('\n');
}

export function buildStamp(date = new Date()) {
  const pad = (value) => String(value).padStart(2, '0');
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}`;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const script = await readFile(path.join(root, 'userscripts', 'discord-toolbox.user.js'), 'utf8');
  const out = path.join(root, 'dist', 'local', 'discord-toolbox.user.js');
  await mkdir(path.dirname(out), { recursive: true });
  const stamp = buildStamp();
  await writeFile(out, localHeader(script, stamp));
  console.log(`Wrote ${path.relative(root, out)} (local build ${stamp}). Install once from ${LOCAL_URL}`);
}
