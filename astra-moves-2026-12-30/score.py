#!/usr/bin/env python3
"""Compares answers/ with the owner's own words (key.json). Marks fixed before the first question: README.md. Faults are read by eye: the table shows both."""
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__))); key = json.load(open('key.json', encoding='utf-8')); v = n = 0; P = {}; rows = []
for i, k in key.items():
    f = f'answers/{i}.json'
    if not os.path.exists(f): continue
    a = json.load(open(f, encoding='utf-8'))['answer']; faults = '; '.join(f"{x.get('start')} to {x.get('end')} s {x.get('body_part')}: {x.get('what')}" for x in a.get('faults') or [])
    if 'ways' in k:
        try: got = k['ways'][int(a['keep']) - 1]
        except Exception: got = '?'
        P.setdefault(k['name'][:2], []).append(got in k['his']); his = ' or '.join(k['his'])
    else:
        got = a.get('verdict'); his = k['his'] or '(only the fault)'
        if k['his']: n += 1; v += got == k['his']
    rows.append(f"| {i} {k['name']} | {his} | {got} | {k['fault'] or ''} | {faults} |")
p = sum(sum(x) / len(x) for x in P.values()); sp = json.load(open('answers/spent.json'))['usd']
open('RESULT.md', 'w', encoding='utf-8').write(f"""# Does Astra judge movement like the owner?

| | measured | mark fixed before |
|---|---|---|
| ok or bad like him | {v} of {n} | 9 or more of 12 |
| keeps the way he kept | {p:g} of {len(P)} | 4 or more of 5 |
| names the fault he named | read below | 3 or more of 5 |
| cost | US${sp:.2f} | 1.95 |

| film | he | Astra | his fault | Astra's faults |
|---|---|---|---|---|
""" + '\n'.join(rows) + '\n'); print(open('RESULT.md', encoding='utf-8').read())
