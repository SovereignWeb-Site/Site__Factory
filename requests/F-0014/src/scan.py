import json,re,sys
team=[m for m in json.load(open('ws-full/data/team.json'))['members'] if m.get('kind')=='human']
s=open(sys.argv[1]).read(); bad=0
for m in team:
    for w in set([m['id'], (m.get('name') or '')]+(m.get('name') or '').split()):
        if w and w.lower() not in ('silvio','angelo') and len(w)>2:
            c=len(re.findall(r'(?<![A-Za-z])'+re.escape(w)+r'(?![A-Za-z])',s,flags=re.I))
            if c: print('LEFT',w,c); bad+=c
a=re.findall(r'[A-Za-z0-9.-]+@(?:web-summit|PrompTugal)\.[a-z0-9-]+',s,flags=re.I)
print('addresses', sorted(set(a))[:20]); print('bad',bad)
