// Builds userscripts/discord-toolbox.user.js from src/. With --check, fails
// when the committed file is stale instead of writing it.

import { readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bundleLocalModules } from './lib/bundle-local-modules.mjs';
import { markDataUri } from '../src/ui/icons.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUTPUT = path.join(root, 'userscripts', 'discord-toolbox.user.js');
const check = process.argv.includes('--check');

async function listModules(dir) {
  const out = [];
  for (const entry of await readdir(path.join(root, dir), { withFileTypes: true })) {
    const relative = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await listModules(relative));
    else if (entry.name.endsWith('.js')) out.push(relative);
  }
  return out;
}

const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
const license = (await readFile(path.join(root, 'LICENSE'), 'utf8')).trim();
const files = (await listModules('src')).filter((file) => !file.startsWith('src/fake/'));
const sources = {};
for (const file of files) sources[file] = (await readFile(path.join(root, file), 'utf8')).replace(/\r\n/g, '\n');
const bundle = bundleLocalModules(sources, ['src/main.js']);

if (/src\/fake\//.test(bundle)) throw new Error('The fake API must never be bundled.');
for (const required of ['createRunController', 'createDiscordClient', 'authorizeRun', 'createCheckpointStore']) {
  if (!bundle.includes(required)) throw new Error(`Bundle is missing ${required}.`);
}

const metadata = [
  '// ==UserScript==',
  '// @name         Discord Toolbox',
  '// @namespace    https://github.com/cel3bi/Discord-Toolbox',
  `// @version      ${pkg.version}`,
  '// @description  Clean up your own Discord DMs: delete your messages in the chats you pick, then close, unfriend, block, ignore or leave. Every run starts as a dry run.',
  '// @author       @cel3bi',
  '// @homepageURL  https://github.com/cel3bi/Discord-Toolbox',
  '// @supportURL   https://github.com/cel3bi/Discord-Toolbox/issues',
  '// @downloadURL  https://github.com/cel3bi/Discord-Toolbox/releases/latest/download/discord-toolbox.user.js',
  '// @updateURL    https://github.com/cel3bi/Discord-Toolbox/releases/latest/download/discord-toolbox.user.js',
  `// @icon         ${markDataUri()}`,
  '// @license      MIT',
  '// @match        https://discord.com/*',
  '// @match        https://ptb.discord.com/*',
  '// @match        https://canary.discord.com/*',
  '// @grant        GM.getValue',
  '// @grant        GM.setValue',
  '// @grant        GM.deleteValue',
  '// @grant        GM.notification',
  '// @grant        unsafeWindow',
  '// @sandbox      JavaScript',
  '// @run-at       document-idle',
  '// @noframes',
  '// ==/UserScript==',
].join('\n');

if (!/^\/\/ @version\s+\d+\.\d+\.\d+$/m.test(metadata)) throw new Error('Metadata needs a semver @version.');
if (/@require|@resource/.test(metadata)) throw new Error('No remote code in the metadata.');

const output = `${metadata}

// Generated file. Do not edit: run \`npm run build\` after changing src/.
/*
${license.split('\n').map((line) => ` * ${line}`.trimEnd()).join('\n')}
 */
(() => {
'use strict';
${bundle}
localModules['src/main.js'].main(globalThis);
})();
`.replace(/\r\n/g, '\n');

if (check) {
  let existing = '';
  try {
    existing = (await readFile(OUTPUT, 'utf8')).replace(/\r\n/g, '\n');
  } catch {
    existing = '';
  }
  if (existing !== output) {
    console.error('userscripts/discord-toolbox.user.js is stale; run npm run build.');
    process.exit(1);
  }
  console.log('Userscript is up to date.');
} else {
  await writeFile(OUTPUT, output);
  console.log(`Wrote ${path.relative(root, OUTPUT)} (${output.length.toLocaleString('en-US')} bytes).`);
}
