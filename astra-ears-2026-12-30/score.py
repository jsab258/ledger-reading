#!/usr/bin/env python3
"""Compares answers/ with the owner's own picks (key.json). The marks were fixed before the first question was asked (README.md)."""
import json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
items = {x['id']: x for x in json.load(open('items.json', encoding='utf-8'))}; key = json.load(open('key.json', encoding='utf-8'))
same = picks = steady = asked2 = top = many = 0.0; ages = agesame = 0.0; rows = []
for i, k in sorted(key.items()):
    a = [json.load(open(f'answers/{i}.{t}.json', encoding='utf-8'))['answer'] for t in (0, 1) if os.path.exists(f'answers/{i}.{t}.json')]
    if not a: continue
    p = [x.get('pick') for x in a]
    if len(p) == 2: asked2 += 1; steady += p[0] == p[1]
    w = k['what']; word = lambda f: w.get(f, f) if isinstance(w, dict) else f
    rows.append(f"| {i} | {word(k['his']) if k['his'] else 'no pick'} | {' / '.join(str(word(x)) for x in p)} | {a[0].get('why', '')} |")
    if k['his'] is None: continue
    s = sum(x == k['his'] for x in p) / len(p)
    if items[i]['kind'] == 'pick':
        picks += 1; same += s
        if len(items[i]['clips']) > 2 and k['his'] != 'none': many += 1; top += sum(k['his'] in (x.get('order') or [])[:2] for x in a) / len(a)
    else: ages += 1; agesame += s
sp = json.load(open('answers/spent.json'))['usd']
open('RESULT.md', 'w', encoding='utf-8').write(f"""# Does Astra hear like the owner?

| | measured | mark fixed before |
|---|---|---|
| picks like him | {same:g} of {picks:g} | 11 or more of 16 |
| his pick among its first two, where three or more were to choose from | {top:g} of {many:g} | 7 or more of 8 |
| the same answer when the order is turned round | {steady:g} of {asked2:g} | four fifths |
| age heard as he hears it | {agesame:g} of {ages:g} | 4 or more of 6 |
| cost | US${sp:.2f} | 0.95 |

| question | he | Astra, two orders | its reason |
|---|---|---|---|
""" + '\n'.join(rows) + '\n')
print(open('RESULT.md', encoding='utf-8').read())
