# Lists every line a video puts on screen, from its spec, in time order: titles and cards, section labels, shot notes,
# the notes on every shot (disclaimer, atlas credit) and the captions. For reviewers who cannot watch the cut (the cell's
# medical-education reviewer). Made by cl-8.services.visualisation-3@dinis for F-0039.
#   python3 -I onscreen.py <out.md> <spec.json>...
import json, os, sys

out, specs = sys.argv[1], sys.argv[2:]
mmss = lambda x: f'{int(x // 60)}:{x % 60:04.1f}'
lines = ['# F-0039: every line on screen, per video', '',
         'Generated from the specs by src/onscreen.py. Times are the rough cuts\' (captions timed by word count until the voice exists).',
         'Captures of the site also show the site\'s own text; those pages are listed by address, not transcribed.', '']
for path in specs:
    s = json.load(open(path, encoding='utf-8'))
    lines += [f'## {os.path.basename(path)[:-5].upper()}', '',
              f'On every shot: "{s.get("disclaimer", "")}" and "{s.get("credit", "")}".', '', '| from | to | on screen |', '|---|---|---|']
    rows = []
    for sh in s['shots']:
        bits = []
        if sh.get('title'): bits.append('card: ' + ' / '.join(x.replace('\n', ' ') for x in sh['title']))
        if sh.get('lower'): bits.append('label: ' + sh['lower'])
        if sh.get('note'): bits.append('note: ' + sh['note'])
        if sh.get('timeline'): bits.append('timeline: ' + '; '.join(f"{i['label']}, {i['text']}" for i in sh['timeline']['items']))
        if sh.get('cap'): bits.append('capture: ' + sh['cap'].get('address', ''))
        if sh['kind'] == 'hero': bits.append('the 3D knee')
        rows.append((sh['from'], sh['to'], '; '.join(bits)))
    rows += [(c['from'], c['to'], 'caption: ' + c['text']) for c in s.get('captions', [])]
    for a, b, t in sorted(rows, key=lambda r: (r[0], not r[2].startswith('caption'))):
        lines.append(f'| {mmss(a)} | {mmss(b)} | {t.replace("|", "/")} |')
    lines.append('')
open(out, 'w', encoding='utf-8').write('\n'.join(lines))
print(out)
