#!/usr/bin/env python3
"""Asks GPT-6.3 Astra the voice questions the owner has answered, blind, each in two orders, and saves every answer.
The key is attached by the environment's proxy; this script never sees, reads or prints one. It never opens key.json.
Stops before the money cap. Usage: python3 astra_ears.py   (again after a break: it skips what is done)"""
import base64, json, os, re, shutil, sys, time, urllib.error, urllib.request
os.chdir(os.path.dirname(os.path.abspath(__file__)))
CAP, IN, OUT = 0.95, 8.0, 40.0        # US$, and US$ a million tokens (audio 1,200 tokens a minute, inside input)
# Gemini thought on "High", so Astra shall too, if the money allows it: the first five questions are asked on high; if the whole
# at that price stays under the cap, all of it runs on high; if not, their answers go to probe-high/ and all 23 are asked on medium.
EFFORT = open('answers/effort.txt').read().strip() if os.path.exists('answers/effort.txt') else 'high'
PROBE = 5
SPENT = 'answers/spent.json'
spent = json.load(open(SPENT))['usd'] if os.path.exists(SPENT) else 0.0
items = json.load(open('items.json', encoding='utf-8'))

def ask(content):
    body = {'model': 'gpt-6.3-astra', 'reasoning': {'effort': EFFORT}, 'max_output_tokens': 4000 if EFFORT == 'high' else 1500, 'input': [{'role': 'user', 'content': content}]}
    q = urllib.request.Request('https://api.openai.com/v1/responses', json.dumps(body).encode(), {'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(q, timeout=300) as r: return json.loads(r.read())
    except urllib.error.HTTPError as e:
        sys.exit(f'HTTP {e.code}: {e.read().decode(errors="replace")[:700]}\n(401: the key is not attached in this environment)')

def run(turns, some):
    global spent
    for turn in turns:
        for it in some:
            out = f"answers/{it['id']}.{turn}.json"
            if os.path.exists(out): continue
            clips = it['clips'] if turn == 0 else it['clips'][::-1]
            if turn == 1 and len(clips) == 1: pass          # one clip: the second turn shows whether the answer is steady
            if spent > CAP - 0.05: sys.exit(f'stopped at the cap: US${spent:.3f}; {out} and what follows not asked')
            c = [{'type': 'input_text', 'text': f"You hear lines spoken for a video game set in a British port town in 1990. The character: {it['who']}. The words: {it['words']}\nListen to the sound itself: age, weight, breath, melody, timing, whether a living person could have said it so. Nobody tells you how the clips were made."}]
            for k, f in enumerate(clips):
                c += [{'type': 'input_text', 'text': f'Clip {"ABCDE"[k]}:'},
                      {'type': 'input_audio', 'audio_url': 'data:audio/mpeg;base64,' + base64.b64encode(open(f, 'rb').read()).decode()}]
            if it['kind'] == 'pick':
                c.append({'type': 'input_text', 'text': f"{it['question']} Pick one clip, or \"none\" if your answer is: {it['none']}. Then put all clips in order, best first. Answer with JSON only: {{\"pick\": \"A\", \"order\": [\"A\", \"B\"], \"why\": \"at most 15 words\"}}"})
            else:
                c.append({'type': 'input_text', 'text': f"{it['question']} Answer with exactly one of: {', '.join(it['options'])}. JSON only: {{\"pick\": \"...\", \"years\": 40, \"why\": \"at most 15 words\"}}"})
            t = time.time(); r = ask(c); u = r.get('usage') or {}
            usd = u.get('input_tokens', 0) * IN / 1e6 + u.get('output_tokens', 0) * OUT / 1e6
            spent += usd; json.dump({'usd': spent, 'cap': CAP}, open(SPENT, 'w'))
            text = ''.join(p.get('text', '') for o in r.get('output', []) if o.get('type') == 'message' for p in o.get('content', []))
            m = re.search(r'\{.*\}', text, re.S)
            try: a = json.loads(m[0])
            except Exception: a = {'pick': None, 'raw': text[:400]}
            name = lambda x: clips['ABCDE'.index(x)] if isinstance(x, str) and len(x) == 1 and x in 'ABCDE'[:len(clips)] else x
            if it['kind'] == 'pick':
                a['pick'] = name(a.get('pick')); a['order'] = [name(x) for x in a.get('order') or []]
            json.dump({'id': it['id'], 'turn': turn, 'shown': clips, 'answer': a, 'usage': u, 'seconds': round(time.time() - t, 1), 'model': r.get('model'), 'effort': EFFORT}, open(out, 'w'), indent=1, ensure_ascii=False)
            print(f"{it['id']} turn {turn}: {a.get('pick')}  US${spent:.3f}", flush=True)

if not os.path.exists('answers/effort.txt'):
    before = spent; run((0,), items[:PROBE])
    whole = (spent - before) / PROBE * 2 * len(items)
    print(f'on high the whole would cost US${whole:.2f}')
    if before + whole > CAP - 0.05:
        os.makedirs('probe-high', exist_ok=True)
        for it in items[:PROBE]: shutil.move(f"answers/{it['id']}.0.json", f"probe-high/{it['id']}.0.json")
        EFFORT = 'medium'
    open('answers/effort.txt', 'w').write(EFFORT)
run((0, 1), items)
print(f'all asked on {EFFORT}, US${spent:.3f}')
