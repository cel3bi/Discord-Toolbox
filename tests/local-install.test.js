import test from 'node:test';
import assert from 'node:assert/strict';
import { buildStamp, localHeader } from '../scripts/build-local-install.mjs';

const script = [
  '// ==UserScript==',
  '// @name         Discord Toolbox',
  '// @version      1.0.0',
  '// @downloadURL  https://github.com/cel3bi/Discord-Toolbox/releases/latest/download/discord-toolbox.user.js',
  '// @updateURL    https://github.com/cel3bi/Discord-Toolbox/releases/latest/download/discord-toolbox.user.js',
  '// ==/UserScript==',
  '(() => {})();',
].join('\n');

test('the local install stamps the version and points updates at the local server', () => {
  const local = localHeader(script, '202612181530');
  assert.match(local, /^\/\/ @version {6}1\.0\.0\.202612181530$/m);
  assert.match(local, /^\/\/ @updateURL {4}http:\/\/127\.0\.0\.1:4317\/dist\/local\/discord-toolbox\.user\.js$/m);
  assert.match(local, /^\/\/ @downloadURL {2}http:\/\/127\.0\.0\.1:4317\/dist\/local\/discord-toolbox\.user\.js$/m);
  assert.ok(!local.includes('github.com/cel3bi/Discord-Toolbox/releases'), 'no release URL is left');
  assert.ok(local.endsWith('(() => {})();'), 'the body is untouched');
  assert.throws(() => localHeader('// no header', '1'));
});

test('build stamps grow with time', () => {
  assert.equal(buildStamp(new Date('2026-12-18T09:05:00Z')), '202612180905');
  assert.ok(Number(buildStamp(new Date('2026-12-18T09:06:00Z'))) > Number(buildStamp(new Date('2026-12-18T09:05:00Z'))));
});
