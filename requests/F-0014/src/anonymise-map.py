# Anonymise a local build of the map maker's command centre (people/<id>/app/*.json) before anything is drawn, for F-0014.
# Kept by name: no one. Counsel (via cl-8.decisions, Site__Agent__Counsel 013b641): until Dinis confirms each maker's own
# agreement, the makers are named by role only. Everyone "Person X", lettered by the order of data/team.json (the same letters as the Galaxy video),
# and every agent becomes "agent N" (numbered by person, then by commits; agents seen only in other files after them).
# One mapping for every JSON file in the folder, so the map, its playback and the other panels agree.
#   python3 -I anonymise-map.py <app-dir> <team.json>        (rewrites the JSON files in place; prints a summary)
import json, re, sys, glob, os
app, team_p = sys.argv[1], sys.argv[2]
KEEP = {}                                      # person id -> name shown; empty: everyone is lettered
# first names of people who left the roster but appear in older text: given privately, never written here
GONE = [w for w in os.environ.get('GONE_NAMES', '').split(',') if w]
humans = [m for m in json.load(open(team_p))['members'] if m.get('kind') == 'human']
L = 'ABCDEFGHIJKLMNOP'
pnew, pname, words = {}, {}, {}           # person id -> new id, new label; text -> replacement (global pass)
for i, m in enumerate(humans):
    pid, nm = m['id'], m.get('name') or m['id']
    if pid in KEEP:
        pnew[pid], pname[pid] = pid, KEEP[pid]
        if nm != KEEP[pid]: words[nm] = KEEP[pid]          # a full name becomes the first name
    else:
        pnew[pid], pname[pid] = 'person-' + L[i].lower(), 'Person ' + L[i]
        words[nm] = 'Person ' + L[i]; words[nm.split()[0]] = 'Person ' + L[i]; words[pid] = 'person-' + L[i].lower()
data_p = os.path.join(app, 'data.json')
d = json.load(open(data_p)); M = d['collab']['map']
pids = [h['id'] for h in humans]
amap = {}
agents = M['agents'] + (M.get('sessionless') or [])
order = sorted(agents, key=lambda a: (pids.index(a['person']) if a['person'] in pids else 99, -(a.get('commits') or 0)))
def newid(old, person, n):
    np = pnew.get(person, 'person-x')
    return f"pt:{np}:agent-{n}" if old.startswith('pt:') else f"agent-{n}@{np}"
for n, a in enumerate(order, 1):
    amap[a['id']] = newid(a['id'], a['person'], n)
    for nm in a.get('names') or []: amap.setdefault(nm, amap[a['id']])
for a in agents:
    old = a['id']; a['id'] = amap[old]; a['person'] = pnew.get(a['person'], 'person-x')
    a['short'] = 'agent ' + a['id'].split('agent-')[1].split('@')[0]; a['names'] = [a['id']]
    for k in ('runsAs', 'as'):
        if a.get(k): a[k] = amap.get(a[k], 'agent')
for p in M['people']:
    old = p['id']; p['id'] = pnew.get(old, 'person-x'); p['name'] = pname.get(old, 'Person').replace(' ', '\u00a0'); p['role'] = '' if old not in KEEP else p.get('role', '')   # a no-break space: the map labels a person by their first word
for l in M['links']:
    for k in ('from', 'to'): l[k] = amap.get(l[k]) or pnew.get(l[k]) or l[k]
for l in (M.get('work') or {}).get('links') or []: l['agent'] = amap.get(l['agent'], l['agent'])
lo = M.get('left_out') or {}
if lo.get('people'): lo['people'] = ['Person ' + L[pids.index(x.lower())] if x.lower() in pids else 'Person' for x in lo['people']]
json.dump(d, open(data_p, 'w'), ensure_ascii=False)
# the global pass, every JSON file (on its decoded strings and keys) and the app's HTML: agents' addresses and ids
# (known ones by the map, others numbered after them), then people's names and ids
ADDR = re.compile(r'(?<![A-Za-z0-9.-])[A-Za-z0-9.-]+@(?:web-summit|PrompTugal|promptugal)\.([a-z0-9-]+)\b|\bpt:([a-z0-9-]+):[a-z0-9.-]*[a-z0-9]', re.I)
files = sorted(glob.glob(os.path.join(app, '*.json'))) + sorted(glob.glob(os.path.join(app, '*.html')))
docs = {f: (json.load(open(f, encoding='utf8')) if f.endswith('.json') else open(f, encoding='utf8').read()) for f in files}
def strings(o):
    if isinstance(o, str): yield o
    elif isinstance(o, dict):
        for k, v in o.items(): yield k; yield from strings(v)
    elif isinstance(o, list):
        for v in o: yield from strings(v)
low = {k.lower(): v for k, v in amap.items()}
n = len(order)
for f in files:
    for t in strings(docs[f]):
        for m in ADDR.finditer(t):
            k = m.group(0).lower()
            if k in low or re.fullmatch(r'pt:[a-z-]+:agent-\d+', k): continue          # known, or already a new id
            person = (m.group(1) or m.group(2) or '').lower()
            n += 1; low[k] = newid(k, person if person in pids else 'x', n)
WORDS = [(re.compile(r'(?<![A-Za-z])' + re.escape(w) + r'(?![A-Za-z])', re.I), words[w]) for w in sorted(words, key=len, reverse=True)]
WORDS += [(re.compile(r'(?<![A-Za-z])' + w + r'(?![A-Za-z])', re.I), 'Person') for w in GONE] 
def clean(t):
    t = ADDR.sub(lambda m: low.get(m.group(0).lower(), m.group(0)), t)
    for r, v in WORDS: t = r.sub(v, t)
    return t
def walk(o):
    if isinstance(o, str): return clean(o)
    if isinstance(o, dict): return {clean(k): walk(v) for k, v in o.items()}
    if isinstance(o, list): return [walk(v) for v in o]
    return o
for f in files:
    out = walk(docs[f])
    open(f, 'w', encoding='utf8').write(json.dumps(out, ensure_ascii=False) if f.endswith('.json') else out)
print(f"people {len(M['people'])}, agents on the map {len(agents)}, agents numbered in all {n}, files {len(files)}, totals {M['totals']}")
