// Release promotion: checks that the CI-built userscript matches the tag, the
// package version and a fresh build of the same commit, then copies it into
// release/ with SHA256SUMS.txt. Run by .github/workflows/release.yml.

import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { appendFileSync, copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const fail = (message) => {
  console.error(message);
  process.exit(1);
};

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const tag = process.env.RELEASE_TAG ?? '';
if (tag !== `v${pkg.version}`) fail(`The tag ${tag} does not match package.json ${pkg.version}.`);

const incoming = readdirSync('incoming');
if (incoming.length !== 1 || incoming[0] !== 'discord-toolbox.user.js') fail(`Expected exactly discord-toolbox.user.js in incoming/, found: ${incoming.join(', ')}`);
const file = path.join('incoming', 'discord-toolbox.user.js');
if (!statSync(file).isFile() || statSync(file).size > 5 * 1024 * 1024) fail('The userscript is missing or too large.');

const script = readFileSync(file, 'utf8');
const versions = [...script.matchAll(/^\/\/ @version\s+(\S+)$/gm)].map((match) => match[1]);
if (versions.length !== 1 || versions[0] !== pkg.version) fail(`The userscript @version (${versions.join(', ')}) does not match ${pkg.version}.`);

// The promoted file must be byte-identical to a build of this commit.
execFileSync(process.execPath, ['scripts/build-userscript.mjs', '--check'], { stdio: 'inherit' });
const committed = readFileSync('userscripts/discord-toolbox.user.js');
if (!committed.equals(readFileSync(file))) fail('The CI artifact differs from the committed build of this commit.');

const notes = path.join('docs', 'releases', `${pkg.version}.md`);
if (!existsSync(notes) || readFileSync(notes, 'utf8').trim().length < 40) fail(`Release notes are missing at ${notes}.`);

mkdirSync('release');
copyFileSync(file, path.join('release', 'discord-toolbox.user.js'));
const sha = createHash('sha256').update(readFileSync(file)).digest('hex');
writeFileSync(path.join('release', 'SHA256SUMS.txt'), `${sha}  discord-toolbox.user.js\n`, { flag: 'wx' });

if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `version=${pkg.version}\nnotes_file=${notes}\n`);
}
console.log(`Ready to release ${pkg.version}: discord-toolbox.user.js ${sha}`);
