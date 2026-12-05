// Checks every HTML page in site/ before a push. Usage, from the repository root:  node tools/check.mjs
// Checks: doctype, lang, viewport, title, description, Open Graph and Twitter tags; internal links and
// assets resolve; no external scripts, stylesheets or fonts; no inline script; images have alt text;
// one h1 and headings in order; no em dashes; unsigned deliveries show an "awaiting sign-off" banner. Exits 1 on any failure. No dependencies.
import fs from 'node:fs';
import path from 'node:path';
import { hashes as redactedHashes } from './redact.mjs';

const SITE = path.join(process.cwd(), 'site');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => {
  const p = path.join(d, e.name);
  return e.isDirectory() ? walk(p) : [p];
});
const files = walk(SITE);
const pages = files.filter(f => f.endsWith('.html'));
const problems = [];
const bad = (f, m) => problems.push(`${path.relative(SITE, f)}: ${m}`);

const REQUIRED_META = ['description', 'og:type', 'og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt',
  'twitter:card', 'twitter:title', 'twitter:description', 'twitter:image', 'viewport'];

for (const f of pages) {
  const html = fs.readFileSync(f, 'utf8');
  if (!/^<!doctype html>/i.test(html)) bad(f, 'missing <!doctype html>');
  if (!/<html[^>]*\slang="[^"]+"/i.test(html)) bad(f, 'missing lang on <html>');
  if (!/<meta charset="utf-8">/i.test(html)) bad(f, 'missing charset');
  if (!/<title>[^<]+<\/title>/i.test(html)) bad(f, 'missing <title>');
  for (const m of REQUIRED_META) {
    const re = new RegExp(`<meta (?:name|property)="${m.replace(/[.:]/g, '\\$&')}" content="[^"]+"`, 'i');
    if (!re.test(html)) bad(f, `missing meta ${m}`);
  }
  // scripts, styles and fonts: nothing external, nothing inline
  for (const t of html.matchAll(/<script\b[^>]*>/gi)) bad(f, `script found: ${t[0]}`);
  for (const t of html.matchAll(/<link\b[^>]*>/gi)) {
    const href = (t[0].match(/href="([^"]*)"/) || [])[1] || '';
    if (/^(https?:)?\/\//i.test(href)) bad(f, `external link tag: ${href}`);
  }
  for (const t of html.matchAll(/<(?:img|iframe|source|video|audio)\b[^>]*\ssrc="(https?:)?\/\/[^"]*"/gi)) bad(f, `external resource: ${t[0]}`);
  if (/@import|@font-face|fonts\.googleapis/i.test(html)) bad(f, 'font or import in page');
  // images need alt
  for (const t of html.matchAll(/<img\b[^>]*>/gi)) if (!/\salt="[^"]*"/.test(t[0])) bad(f, `img without alt: ${t[0]}`);
  // headings: exactly one h1, no skipped levels
  const hs = [...html.matchAll(/<h([1-6])\b/gi)].map(m => +m[1]);
  if (hs.filter(h => h === 1).length !== 1) bad(f, `expected one h1, found ${hs.filter(h => h === 1).length}`);
  hs.reduce((prev, h) => { if (h > prev + 1) bad(f, `heading skips from h${prev} to h${h}`); return h; }, 0);
  // duplicate ids
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  for (const id of new Set(ids.filter((x, i) => ids.indexOf(x) !== i))) bad(f, `duplicate id ${id}`);
  // em dashes (house style)
  if (/\u2014|&mdash;/.test(html)) bad(f, 'em dash found');
  // internal links and assets resolve
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|#)/i.test(u)) continue;
    const clean = decodeURI(u.split('#')[0].split('?')[0]);
    let target = path.resolve(path.dirname(f), clean);
    if (clean === '' ) continue;
    if (clean.endsWith('/') || (fs.existsSync(target) && fs.statSync(target).isDirectory())) target = path.join(target, 'index.html');
    if (!target.startsWith(SITE)) bad(f, `link leaves the site: ${u}`);
    else if (!fs.existsSync(target)) bad(f, `broken link: ${u}`);
  }
  // in-page anchors resolve
  for (const m of html.matchAll(/\shref="#([^"]+)"/g)) if (!ids.includes(m[1])) bad(f, `missing anchor #${m[1]}`);
}

// CSS: no external fonts or imports
for (const f of files.filter(f => f.endsWith('.css'))) {
  const css = fs.readFileSync(f, 'utf8');
  if (/@import|url\(\s*["']?(https?:)?\/\//i.test(css)) bad(f, 'external resource in CSS');
}
// SVG: no scripts or external references
for (const f of files.filter(f => f.endsWith('.svg'))) {
  const svg = fs.readFileSync(f, 'utf8');
  if (/<script/i.test(svg)) bad(f, 'script in SVG');
  if (/(?:href|src)="(https?:)?\/\//i.test(svg)) bad(f, 'external reference in SVG');
}
// delivery pages: unless status.json records a signed sign-off, the page must show an "awaiting sign-off"
// banner (an element with class "wait") before its first h2. Signed: sign_off is {signed_by, signed_at}
// or a string starting "signed by" (same rule as tools/build.mjs).
const isSigned = so => (so && typeof so === 'object') ? Boolean(so.signed_by && so.signed_at)
  : typeof so === 'string' && /^signed by\b/i.test(so.trim());
for (const f of pages.filter(f => /^deliveries\/F-\d{4}\/index\.html$/.test(path.relative(SITE, f).split(path.sep).join('/')))) {
  const id = path.relative(SITE, f).split(path.sep)[1];
  const sf = path.join(process.cwd(), 'requests', id, 'status.json');
  const st = fs.existsSync(sf) ? JSON.parse(fs.readFileSync(sf, 'utf8')) : {};
  if (isSigned(st.sign_off)) continue;
  const top = fs.readFileSync(f, 'utf8').split(/<h2\b/i)[0];
  const ok = [...top.matchAll(/<(\w+)\b[^>]*class="[^"]*\bwait\b[^"]*"[^>]*>([\s\S]*?)<\/\1>/gi)]
    .some(m => /awaiting[\s\S]*sign-off/i.test(m[2].replace(/<[^>]+>/g, '')));
  if (!ok) bad(f, `no "awaiting sign-off" banner (class="wait") before the first h2, and requests/${id}/status.json has no signed sign_off`);
}

// Warnings (they do not fail the run): a delivery page that publishes media before sign-off without a publish_draft record (status.json or
// requests/F-NNNN/delivery.json). The owner decides; the conductor is told.
const warnings = [];
for (const f of pages.filter(f => /^deliveries\/F-\d{4}\/index\.html$/.test(path.relative(SITE, f).split(path.sep).join('/')))) {
  const id = path.relative(SITE, f).split(path.sep)[1]; const rd = path.join(process.cwd(), 'requests', id);
  const rj = n => { try { return JSON.parse(fs.readFileSync(path.join(rd, n), 'utf8')); } catch { return {}; } };
  const req = rj('request.json'), st = rj('status.json'), dj = rj('delivery.json');
  const text = fs.readFileSync(f, 'utf8').replace(/<[^>]+>/g, ' ').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/[\u201c\u201d]/g, '"').replace(/\s+/g, ' ');
  const draft = st.publish_draft || dj.publish_draft;
  if (!isSigned(st.sign_off) && !(draft && draft.by && draft.source)) {
    const media = walk(path.dirname(f)).filter(x => /\.(png|jpe?g|gif|webp|svg|mp4|webm|mov|mp3|wav|pdf)$/i.test(x) && !/(^|\/)card\.(png|svg)$/.test(x));
    if (media.length) warnings.push(`deliveries/${id}: ${media.length} media file(s) published before sign-off, with no publish_draft record`);
  }
}
// FAIL: no page anywhere under site/ may show a request's words (any request.json field named *words*, 40+
// characters, nested ones too; any 10 consecutive words of it, wherever the quote starts) unless that
// request.json sets "public_words": true. It has happened three times.
const norm = t => t.replace(/<[^>]+>/g, ' ').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/[\u201c\u201d]/g, '"').replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, ' ');
const pageHashes = pages.map(f => [f, redactedHashes(fs.readFileSync(f, 'utf8'))]);
const reqRoot = path.join(process.cwd(), 'requests');
for (const id of fs.existsSync(reqRoot) ? fs.readdirSync(reqRoot).filter(d => /^F-\d{4}$/.test(d)) : []) {
  let req; try { req = JSON.parse(fs.readFileSync(path.join(reqRoot, id, 'request.json'), 'utf8')); } catch { continue; }
  if (req.public_words === true) continue;
  const said = []; const walkW = (v, k = '') => { if (typeof v === 'string' && /words/i.test(k) && v.length >= 40) said.push([k, v]); else if (v && typeof v === 'object') for (const [kk, vv] of Object.entries(v)) walkW(vv, Array.isArray(v) ? k : kk); };
  walkW(req);
  // any 10-word window of the words, anywhere on a page (a quote can start mid-sentence)
  for (const [k, w] of said) {
    const hs = redactedHashes(w); if (!hs.size) continue;
    for (const [f, h] of pageHashes) { const n = [...hs].filter(x => h.has(x)).length; if (n) bad(f, `shows ${id} request.json "${k}" verbatim (${n} ten-word window${n === 1 ? '' : 's'}), but that request does not set "public_words": true`); }
  }
}

// FAIL: no page may contain a phrase on the redacted list (team/site/redacted-phrases.txt: hashes of 10-word
// windows of text that was redacted; see tools/redact.mjs). Catches a redacted quote copied anywhere.
const denyFile = path.join(process.cwd(), 'team', 'site', 'redacted-phrases.txt');
if (fs.existsSync(denyFile)) {
  const deny = new Set(fs.readFileSync(denyFile, 'utf8').split('\n').filter(l => /^[0-9a-f]{16}$/.test(l)));
  for (const f of pages) { const n = [...redactedHashes(fs.readFileSync(f, 'utf8'))].filter(h => deny.has(h)).length; if (n) bad(f, `contains ${n} phrase window(s) from redacted text (team/site/redacted-phrases.txt)`); }
}

if (warnings.length) console.warn(warnings.map(w => `warning: ${w}`).join('\n'));

// Contact: every mailto goes to agent@riskmandate.ai and reads "Contact us" (Dinis Cruz, 5 Dec 2026 ~11:48 UTC,
// recorded in Site__Agent__Maestro CLAUDE.md dc16661).
for (const f of pages) {
  const h = fs.readFileSync(f, 'utf8');
  for (const m of h.matchAll(/<a\b[^>]*href="mailto:([^"?]*)[^"]*"[^>]*>([\s\S]*?)<\/a>/gi)) {
    if (m[1].toLowerCase() !== 'agent@riskmandate.ai') bad(f, `contact link to ${m[1]}: use agent@riskmandate.ai`);
    else if (m[2].replace(/<[^>]+>/g, '').trim() !== 'Contact us') bad(f, `contact link reads "${m[2].replace(/<[^>]+>/g, '').trim()}": label it "Contact us"`);
  }
}

// Agent identifiers (name@team, e.g. cl-8.services.site@dinis) on public pages must be a keys/*.json agent or
// listed in team/site/known-agents.txt; a generation suffix (-2, -3) on the first part is accepted. Anything else may be
// a person's name. Real e-mail addresses are left to the contact rule above. (Conductor gen 4, 5 Dec 2026 12:42Z.)
{
  const known = new Set();
  const keysDir = path.join(process.cwd(), 'keys');
  if (fs.existsSync(keysDir)) for (const k of fs.readdirSync(keysDir).filter(f => f.endsWith('.json'))) { try { known.add(JSON.parse(fs.readFileSync(path.join(keysDir, k), 'utf8')).agent.toLowerCase()); } catch {} }
  const kf = path.join(process.cwd(), 'team', 'site', 'known-agents.txt');
  if (fs.existsSync(kf)) for (const l of fs.readFileSync(kf, 'utf8').split('\n')) if (l.trim() && !l.startsWith('#')) known.add(l.trim().toLowerCase());
  const base = id => id.replace(/^([^@]*?)-\d+(@|\.)/, '$1$2');
  const emailTld = /\.(ai|com|org|net|io|site|uk|pt|dev|app|co|eu|info)$/i;
  for (const f of pages) {
    const t = fs.readFileSync(f, 'utf8').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
    for (const m of t.matchAll(/(?<![\w.@\/-])([A-Za-z0-9][\w.-]*@[A-Za-z][\w-]*(?:\.[A-Za-z][\w-]*)*)/g)) {
      const id = m[1].replace(/\.$/, ''); if (emailTld.test(id)) continue;
      const lo = id.toLowerCase();
      if (!known.has(lo) && !known.has(base(lo))) bad(f, `agent identifier "${id}" is neither in keys/ nor in team/site/known-agents.txt: it may name a person`);
    }
  }
}

// nothing private in the public site
for (const f of files) if (/(^|\/)keys\//.test(path.relative(SITE, f))) bad(f, 'keys/ must not be in site/');

if (problems.length) { console.error(problems.join('\n')); console.error(`\n${problems.length} problem(s) in ${pages.length} pages`); process.exit(1); }
console.log(`ok: ${pages.length} pages, ${files.length} files checked`);
