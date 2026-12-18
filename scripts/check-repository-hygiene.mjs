// Fails when tracked files contain things that must never be committed:
// AI attribution, local machine paths, token-shaped strings, or dynamic code.

import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const SELF = 'scripts/check-repository-hygiene.mjs';

const RULES = [
  { name: 'AI attribution', pattern: new RegExp(['Co-Authored-By:\\s*Cl', 'aude|Generated with \\[?Cl', 'aude|noreply@anth', 'ropic'].join(''), 'i') },
  { name: 'local Windows path', pattern: /\b[A-Z]:\\(?:Users|CodexProjects)\\/i },
  { name: 'local POSIX home path', pattern: /\/(?:c|d)\/(?:Users|CodexProjects)\//i },
  { name: 'Discord token shape', pattern: /\b[A-Za-z0-9_-]{24,28}\.[A-Za-z0-9_-]{6}\.[A-Za-z0-9_-]{27,40}\b/ },
];
const SOURCE_RULES = [
  { name: 'eval', pattern: /\beval\s*\(/ },
  { name: 'new Function', pattern: /\bnew\s+Function\s*\(/ },
  { name: 'document.cookie', pattern: /document\.cookie/ },
];

const files = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' })
  .split('\0')
  .filter(Boolean)
  .filter((file) => file !== SELF && !/\.(png|jpe?g|gif|ico|webp|zip)$/i.test(file));

const problems = [];
for (const file of files) {
  let text;
  try {
    text = readFileSync(file, 'utf8');
  } catch {
    continue;
  }
  const lines = text.split(/\r?\n/);
  const rules = file.startsWith('src/') ? [...RULES, ...SOURCE_RULES] : RULES;
  lines.forEach((line, index) => {
    for (const rule of rules) {
      if (rule.pattern.test(line)) problems.push(`${file}:${index + 1}: ${rule.name}`);
    }
  });
}

if (problems.length) {
  console.error(`Repository hygiene failed:\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`Repository hygiene passed (${files.length} files).`);
