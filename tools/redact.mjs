// Adds redacted text to the denylist that tools/check.mjs reads, as hashes only (never the text).
// Usage, from the repository root:  node tools/redact.mjs "<why, with source>" <file-with-the-redacted-text> [...]
// Each file's text is cut into overlapping 10-word windows (lower case, punctuation dropped); the SHA-256 of
// each window (first 16 hex characters) is appended to team/site/redacted-phrases.txt. The text is not printed,
// stored or committed: keep the files outside the repository and delete them after.
import fs from 'node:fs';
import { createHash } from 'node:crypto';
export const WINDOW = 10;
export const words = t => t.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
export const hashes = t => { const w = words(t); const out = new Set(); for (let i = 0; i + WINDOW <= w.length; i++) out.add(createHash('sha256').update(w.slice(i, i + WINDOW).join(' ')).digest('hex').slice(0, 16)); return out; };
if (process.argv[1] && process.argv[1].endsWith('redact.mjs')) {
  const [why, ...files] = process.argv.slice(2);
  if (!why || !files.length) { console.error('usage: node tools/redact.mjs "<why, with source>" <file> [...]'); process.exit(2); }
  const list = 'team/site/redacted-phrases.txt';
  const have = new Set(fs.existsSync(list) ? fs.readFileSync(list, 'utf8').split('\n').filter(l => /^[0-9a-f]{16}$/.test(l)) : []);
  const add = new Set(); for (const f of files) for (const h of hashes(fs.readFileSync(f, 'utf8'))) if (!have.has(h)) add.add(h);
  const date = new Date().toISOString().slice(0, 16) + 'Z';
  fs.appendFileSync(list, `# ${date} ${why.replace(/\n/g, ' ')}: ${add.size} windows\n${[...add].join('\n')}${add.size ? '\n' : ''}`);
  console.log(`added ${add.size} hashes to ${list}`);
}
