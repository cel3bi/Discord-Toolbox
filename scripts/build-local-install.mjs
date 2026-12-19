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
