// Counts the Factory's daily signals from this repository only: requests/F-NNNN/request.json and status.json,
// and the files in requests/F-NNNN/delivery/. Nothing is estimated: a signal with no record counts zero.
// Usage, from the repository root:  node tools/signals.mjs
// Writes team/outreach/signals.json and team/outreach/signals.md. No dependencies. Kept by cl-8.services.outreach@dinis.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const REQ = path.join(ROOT, 'requests');
const OUT = path.join(ROOT, 'team', 'outreach');

const readJson = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
const walk = d => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(e => {
  const p = path.join(d, e.name);
  return e.isDirectory() ? walk(p) : [p];
}) : [];
const day = t => (typeof t === 'string' && /^\d{4}-\d{2}-\d{2}/.test(t)) ? t.slice(0, 10) : null;
const inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; return o; };
const asList = v => Array.isArray(v) ? v : [];

// The definitions. Each signal says exactly what it counts and from which field.
const DEFINITIONS = {
  people_experienced: 'THE FIRST SIGNAL (Dinis Cruz, 17:23:07Z, event f299f4a3: "we should measure our success by how many people we actually have that actually experience this"). People who experienced a delivery, counted only from entries in status.json "experienced": a list of {person, how, at, source}. "how" is one of "opened" (the person opened the PDF, page or video, as they or Dinis said), "vault_fetched" (a vault fetch recorded by the vault service, for example SG/Send), or "named_by_dinis" (Dinis named the person as having seen it). "person" is a stable reference that names no private person without consent (for example "P-0001"); the same reference across deliveries counts once in people, and once per delivery in experiences. Only a reference of the form "P-NNNN" is matched across entries; an entry with a role, "anonymised" or no "person" counts as one person. Sent but not known to be opened is "distributed", not this. Field defined in requests/README.md (5bd40bf). The site has no tracking, so page views are never counted. Zero otherwise.',
  requests_by_day_and_service: 'Requests asked, by the UTC day of request.json "asked" and by request.json "service". Every folder requests/F-NNNN/ with a request.json counts once.',
  deliveries_by_day: 'Requests whose status.json "state" is "delivered", by the UTC day of the "delivered" entry in status.json "history" (or status.json "updated" if there is no history). A delivery awaiting Dinis\'s sign-off still counts here; signed_off counts the ones he has signed off.',
  signed_off: 'Delivered requests whose status.json "sign_off" is the record {signed_by: "Dinis Cruz", signed_at, words, source, commit} written by the conductor from his words read at source (requests/README.md). "awaiting Dinis" does not count.',
  pdfs_delivered: 'Delivered requests with at least one .pdf file inside requests/F-NNNN/delivery/. Counted once per request, by delivery day. Files are counted separately in pdf_files.',
  pdfs_distributed: 'Entries in status.json "distributed" (a list of {channel, at, by, source}), each recorded only from Dinis\'s own word that he sent or posted that delivery. By day of "at" and by "channel". The Factory sends nothing itself.',
  sites_made: 'Delivered requests whose request.json "service" is "website creation", by delivery day.',
  topics: 'Distinct topics: request.json "topic" if present, otherwise request.json "title". Counted as topics asked (all requests) and topics delivered (delivered requests).',
  repeat_asks: 'Requests whose request.json "repeat_of" names an earlier request (F-NNNN, lower than this one) and whose asker received that earlier delivery: the "can I have another one?" signal. Recorded only with the asker\'s words and a source in request.json "words" and "source".',
  use_cases_sent_back: 'Requests whose request.json "use_case_from" names an earlier request (F-NNNN, lower than this one) whose delivery prompted it ("can you look at this?"), with the asker\'s words and source. A use_case_from with no F-NNNN reference is not counted.',
  shares: 'Entries in status.json "shares" (a list of {where, at, source}), each a public post by someone other than the Factory that shares or talks about the delivery, with its link. Recorded only when seen at source.',
  askers: 'Requests by request.json "asker", and by request.json "asker_kind" ("dinis", "agent" or "outside", as requests/README.md sets; missing means not recorded).'
};

const ids = fs.readdirSync(REQ).filter(n => /^F-\d{4}$/.test(n)).sort();
const rows = [];
// repeat_of and use_case_from count only when they name an earlier request (F-NNNN) whose delivery prompted this one.
// Free text with no such reference (for example an instruction to package something) is not a use case sent back.
const refersToEarlier = (v, id) => (String(v).match(/F-\d{4}/g) || []).some(r => r < id);
for (const id of ids) {
  const r = readJson(path.join(REQ, id, 'request.json'));
  if (!r) continue;
  const s = readJson(path.join(REQ, id, 'status.json')) || {};
  const state = s.state || r.status || 'unknown';
  const delivered = state === 'delivered';
  const hist = asList(s.history).find(h => h && h.state === 'delivered');
  const deliveredAt = delivered ? ((hist && hist.at) || s.updated || null) : null;
  const pdfs = walk(path.join(REQ, id, 'delivery')).filter(f => f.toLowerCase().endsWith('.pdf')).map(f => path.relative(ROOT, f));
  rows.push({
    id, service: r.service || 'unknown', title: r.title || '', topic: r.topic || r.title || '',
    asker: r.asker || 'unknown', asker_kind: r.asker_kind || 'not recorded',
    asked: r.asked || null, state, delivered_at: deliveredAt,
    sign_off: (s.sign_off && typeof s.sign_off === 'object') ? `signed by ${s.sign_off.signed_by} ${s.sign_off.signed_at || ''}`.trim() : (s.sign_off || null), signed_off: !!(s.sign_off && typeof s.sign_off === 'object' && s.sign_off.signed_by === 'Dinis Cruz' && s.sign_off.source),
    pdfs, repeat_of: r.repeat_of || null, use_case_from: r.use_case_from || null,
    distributed: asList(s.distributed), shares: asList(s.shares), experienced: asList(s.experienced)
  });
}

const sig = {
  people_experienced: { people: 0, experiences: 0, by_day: {}, by_how: {}, by_request: {} },
  requests: { total: rows.length, by_day: {}, by_service: {}, by_day_and_service: {} },
  states: {},
  deliveries: { total: 0, by_day: {} },
  signed_off: { total: 0 },
  pdfs_delivered: { total: 0, by_day: {}, pdf_files: 0 },
  pdfs_distributed: { total: 0, by_day: {}, by_channel: {} },
  sites_made: { total: 0, by_day: {} },
  topics: { asked: 0, delivered: 0, list_asked: [], list_delivered: [] },
  repeat_asks: { total: 0, by_day: {}, requests: [] },
  use_cases_sent_back: { total: 0, by_day: {}, requests: [] },
  shares: { total: 0, by_day: {} },
  askers: { by_asker: {}, by_kind: {} }
};
const topicsAsked = new Set(), topicsDelivered = new Set(), people = new Set();
let anonPeople = 0;
for (const x of rows) {
  const d = day(x.asked) || 'unknown';
  inc(sig.requests.by_day, d); inc(sig.requests.by_service, x.service);
  sig.requests.by_day_and_service[d] = inc(sig.requests.by_day_and_service[d] || {}, x.service);
  inc(sig.states, x.state);
  inc(sig.askers.by_asker, x.asker); inc(sig.askers.by_kind, x.asker_kind);
  topicsAsked.add(x.topic);
  if (x.repeat_of && refersToEarlier(x.repeat_of, x.id)) { sig.repeat_asks.total++; inc(sig.repeat_asks.by_day, d); sig.repeat_asks.requests.push(x.id); }
  if (x.use_case_from && refersToEarlier(x.use_case_from, x.id)) { sig.use_cases_sent_back.total++; inc(sig.use_cases_sent_back.by_day, d); sig.use_cases_sent_back.requests.push(x.id); }
  for (const e of x.distributed) { sig.pdfs_distributed.total++; inc(sig.pdfs_distributed.by_day, day(e.at) || 'unknown'); inc(sig.pdfs_distributed.by_channel, e.channel || 'unknown'); }
  for (const e of x.experienced) {
    const pe = sig.people_experienced;
    pe.experiences++; inc(pe.by_day, day(e.at) || 'unknown'); inc(pe.by_how, e.how || 'unknown'); inc(pe.by_request, x.id);
    if (typeof e.person === 'string' && /^P-\d+$/.test(e.person)) people.add(e.person); else anonPeople++; // roles and "anonymised" cannot be matched across entries, so each counts once
  }
  for (const e of x.shares) { sig.shares.total++; inc(sig.shares.by_day, day(e.at) || 'unknown'); }
  if (x.state !== 'delivered') continue;
  const dd = day(x.delivered_at) || 'unknown';
  sig.deliveries.total++; inc(sig.deliveries.by_day, dd);
  if (x.signed_off) sig.signed_off.total++;
  topicsDelivered.add(x.topic);
  if (x.pdfs.length) { sig.pdfs_delivered.total++; inc(sig.pdfs_delivered.by_day, dd); sig.pdfs_delivered.pdf_files += x.pdfs.length; }
  if (x.service === 'website creation') { sig.sites_made.total++; inc(sig.sites_made.by_day, dd); }
}
sig.people_experienced.people = people.size + anonPeople;
sig.topics.asked = topicsAsked.size; sig.topics.delivered = topicsDelivered.size;
sig.topics.list_asked = [...topicsAsked]; sig.topics.list_delivered = [...topicsDelivered];

const result = {
  made_by: 'tools/signals.mjs (cl-8.services.outreach@dinis)',
  source: 'this repository only: requests/F-NNNN/request.json, status.json and delivery/ files',
  rule: 'Counts are real or zero, never estimated. A signal with no record in this repository counts zero.',
  definitions: DEFINITIONS,
  signals: sig,
  requests: rows.map(({ id, service, topic, asker, asker_kind, asked, state, delivered_at, sign_off, pdfs, repeat_of, use_case_from }) =>
    ({ id, service, topic, asker, asker_kind, asked, state, delivered_at, sign_off, pdfs, repeat_of, use_case_from }))
};
// No run timestamp, so the output changes only when the requests change. The commit records when it was made.
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'signals.json'), JSON.stringify(result, null, 2) + '\n');

const kv = o => Object.keys(o).length ? Object.entries(o).sort().map(([k, v]) => `${k}: ${v}`).join('; ') : 'none';
const md = `# The Factory's signals

Made by \`node tools/signals.mjs\` from this repository only (requests/F-NNNN/request.json, status.json and delivery/). Do not edit by hand: change the requests, run the tool, commit both files. Counts are real or zero, never estimated.

Why these: Dinis Cruz, 4 Dec 2026, 13:02:05Z (cl-8.strategy gen 3's session, event fec4ff56): "the signal that we want to see is fundamentally the signal of how many of these can we do a day ... How many PDFs can I distribute? How many websites can I do? And how many topics and areas?" and "we know we have a product when somebody goes, oh, can I have another one?"

## Counts

**People who experienced a delivery: ${sig.people_experienced.people}** (${sig.people_experienced.experiences} experiences). This is the measure of success Dinis set at 17:23Z: "we should measure our success by how many people we actually have that actually experience this". By day: ${kv(sig.people_experienced.by_day)}. By how: ${kv(sig.people_experienced.by_how)}. By request: ${kv(sig.people_experienced.by_request)}.

| Signal | Total | By day |
|---|---|---|
| People who experienced a delivery | ${sig.people_experienced.people} | ${kv(sig.people_experienced.by_day)} |
| Requests asked | ${sig.requests.total} | ${kv(sig.requests.by_day)} |
| Deliveries made | ${sig.deliveries.total} | ${kv(sig.deliveries.by_day)} |
| Deliveries signed off by Dinis | ${sig.signed_off.total} | |
| PDFs delivered (requests) | ${sig.pdfs_delivered.total} (${sig.pdfs_delivered.pdf_files} files) | ${kv(sig.pdfs_delivered.by_day)} |
| PDFs distributed | ${sig.pdfs_distributed.total} | ${kv(sig.pdfs_distributed.by_day)} |
| Sites made | ${sig.sites_made.total} | ${kv(sig.sites_made.by_day)} |
| Topics asked | ${sig.topics.asked} | |
| Topics delivered | ${sig.topics.delivered} | |
| Repeat asks ("can I have another one?") | ${sig.repeat_asks.total} | ${kv(sig.repeat_asks.by_day)} |
| Use cases sent back ("can you look at this?") | ${sig.use_cases_sent_back.total} | ${kv(sig.use_cases_sent_back.by_day)} |
| Shares by others | ${sig.shares.total} | ${kv(sig.shares.by_day)} |

Requests by service: ${kv(sig.requests.by_service)}.
Requests by day and service: ${Object.keys(sig.requests.by_day_and_service).sort().map(d => `${d}: ${kv(sig.requests.by_day_and_service[d])}`).join(' | ') || 'none'}.
Requests by state: ${kv(sig.states)}.
Askers: ${kv(sig.askers.by_asker)}. Asker kind: ${kv(sig.askers.by_kind)}.
PDFs distributed by channel: ${kv(sig.pdfs_distributed.by_channel)}.

## Requests read

| Request | Service | State | Asked | Delivered | PDFs | Sign-off |
|---|---|---|---|---|---|---|
${rows.map(x => `| ${x.id} | ${x.service} | ${x.state} | ${x.asked || ''} | ${x.delivered_at || ''} | ${x.pdfs.length} | ${x.sign_off || ''} |`).join('\n')}

## Definitions

${Object.entries(DEFINITIONS).map(([k, v]) => `- **${k}**: ${v}`).join('\n')}

## Fields these signals read (set in requests/README.md, bf7d2a7)

- request.json: \`topic\` (short, for counting topics), \`asker_kind\` ("dinis", "agent" or "outside"), \`repeat_of\` (F-NNNN, only with the asker's words), \`use_case_from\` (F-NNNN, only with the asker's words).
- status.json: \`experienced\`: [{person, how, at, source}] (how: opened, vault_fetched or named_by_dinis; person a reference such as "P-0001", never a private name without consent), proposed by outreach at 17:25Z, for the conductor to add to requests/README.md; \`sign_off\` as the record {signed_by, signed_at, words, source, commit}; \`distributed\`: [{channel, at, by, source}] only from Dinis's word; \`shares\`: [{where, at, source}] only when seen at source.

Until these fields exist, the signals they feed count zero. That is the true count, not a gap to fill by guessing.
`;
fs.writeFileSync(path.join(OUT, 'signals.md'), md);
console.log(`signals: ${rows.length} requests, ${sig.deliveries.total} delivered, ${sig.pdfs_delivered.total} with PDFs; wrote team/outreach/signals.json and signals.md`);
