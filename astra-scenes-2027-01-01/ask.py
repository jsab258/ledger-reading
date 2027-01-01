#!/usr/bin/env python3
"""Twelve separate readings by GPT-6.3 Astra: five short scenes each, which one did a machine write. Text only, every call new and without memory.
The environment's proxy attaches the key; this script never sees one. Stops before the money cap. Again after a break: it skips what is done."""
import json, os, sys, urllib.error, urllib.request
os.chdir(os.path.dirname(os.path.abspath(__file__)))
API, CAP, IN, OUT = 'https://api.openai.com/v1', 0.60, 8.0, 40.0
P = 'answers/spent.json'; spent = json.load(open(P))['usd'] if os.path.exists(P) else 0.0
def answer(body):
    q = urllib.request.Request(API + '/responses', json.dumps({**body, 'stream': True}).encode(), {'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(q, timeout=280) as r:
            for line in r:
                if not line.startswith(b'data: {'): continue
                e = json.loads(line[6:])
                if e.get('type') in ('response.completed', 'response.incomplete', 'response.failed'): return e['response']
                if e.get('type') == 'error': sys.exit('error in the stream: ' + json.dumps(e)[:600])
    except urllib.error.HTTPError as e: sys.exit(f'HTTP {e.code}: {e.read().decode(errors="replace")[:900]}')
    sys.exit('the stream ended without an answer')
for i in ('A01','B01','A02','B02','A03','B03','A04','B04','A05','B05','A06','B06','C01','C02','C03','C04','C05','C06'):
    out = f'answers/{i}.txt'
    if os.path.exists(out): continue
    if spent > CAP - 0.08: sys.exit(f'stopped at the cap: US${spent:.3f}; {i} and what follows not asked')
    r = answer({'model': 'gpt-6.3-astra', 'reasoning': {'effort': 'medium'}, 'store': False, 'input': [{'role': 'user', 'content': [{'type': 'input_text', 'text': open('ask.txt').read() + '\n' + open(f'scenes/{i}.txt').read()}]}]})
    u = r.get('usage') or {}; spent += u.get('input_tokens', 0) * IN / 1e6 + u.get('output_tokens', 0) * OUT / 1e6; json.dump({'usd': round(spent, 4), 'cap': CAP}, open(P, 'w'))
    text = ''.join(c.get('text', '') for o in r.get('output', []) if o.get('type') == 'message' for c in o.get('content', []))
    if not text.strip(): sys.exit(f'{i}: no text came back, status {r.get("status")}')
    open(out, 'w').write(text); print(i, text.split(chr(10))[0], f'US${spent:.3f}', flush=True)
print(f'all asked, US${spent:.3f}')
