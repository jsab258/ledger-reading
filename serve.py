#!/usr/bin/env python3
"""Cloud side. Answers every question in ask/ that has no answer yet, one turn for each place a clip can stand in.
Never sees, reads or prints a key: the environment's proxy attaches it. Runs about nine minutes, then ends; start it again until it says DONE."""
import base64, json, os, re, statistics as st, subprocess, sys, time, urllib.error, urllib.request
os.chdir(os.path.dirname(os.path.abspath(__file__)))
CAP, IN, OUT, MODEL = 3.00, 8.0, 40.0, 'gpt-6.3-astra'          # US$; the cap is the advisor's, nobody raises it here
T0 = time.time(); L = 'ABCDEF'
sh = lambda *a: subprocess.run(a, capture_output=True, text=True)
spent = lambda: json.load(open('spent.json'))['usd'] if os.path.exists('spent.json') else 0.0

def pull():
    sh('git', 'fetch', '-q', 'origin', 'ears'); sh('git', 'rebase', '-q', 'FETCH_HEAD')
def push(msg):
    sh('git', 'add', '-A', 'answer', 'spent.json'); sh('git', 'commit', '-qm', msg)
    for _ in range(5):
        if sh('git', 'push', '-q', 'origin', 'HEAD:ears').returncode == 0: return
        pull(); time.sleep(3)
    sys.exit('PUSH FAILED')

HEAD = "You hear lines spoken for a video game set in a British port town in 1990. The character: {who}. The words: {words}\nListen to the sound itself: age, weight, breath, melody, timing, whether a living person could have said it so. Nobody tells you how the clips were made. The bar is a paid actor in a big game."
ASK = {
 'order': 'Which one is this person? Pick one clip, or "none" if none of them is. Then put all clips in order, best first, give the age you hear in each, and say what is still wrong with the best one, so that a sound engineer can mend it. Answer with JSON only: {{"pick": "A", "order": [{o}], "years": {{{y}}}, "best_is": "Right" or "Still not right", "wrong_with_best": "at most 25 words"}}',
 'pair': 'The same words by two voices. One of them, both or neither may be a living actor. Which one sounds more like a living actor playing this person? Answer with JSON only: {{"pick": "A", "order": [{o}], "sure": 1 to 5, "gives_away": "what gives the other one away, at most 25 words"}}',
 'room': 'Different people of one game. Forget who speaks and how well. Were these recorded in the same room, with the same microphone, at the same distance, and finished by the same engineer? Name every clip that falls out. Answer with JSON only: {{"same": true, "falls_out": [], "order": [{o}], "why": "at most 25 words"}} (order: the most usual sound first)',
}
def astra(q, clips):
    c = [{'type': 'input_text', 'text': HEAD.format(who=q['who'], words=q['words'])}]
    for k, f in enumerate(clips):
        c += [{'type': 'input_text', 'text': f'Clip {L[k]}:'}, {'type': 'input_audio', 'audio_url': 'data:audio/mpeg;base64,' + base64.b64encode(open(f'ask/{f}', 'rb').read()).decode()}]
    n = len(clips); c.append({'type': 'input_text', 'text': ASK[q['kind']].format(o=', '.join(f'"{L[i]}"' for i in range(n)), y=', '.join(f'"{L[i]}": 30' for i in range(n)))})
    body = {'model': MODEL, 'reasoning': {'effort': 'high'}, 'max_output_tokens': 4000, 'input': [{'role': 'user', 'content': c}]}
    r = urllib.request.Request('https://api.openai.com/v1/responses', json.dumps(body).encode(), {'Content-Type': 'application/json'})
    with urllib.request.urlopen(r, timeout=300) as x: r = json.loads(x.read())
    u = r['usage']; json.dump({'usd': round(spent() + u['input_tokens'] * IN / 1e6 + u['output_tokens'] * OUT / 1e6, 5), 'cap': CAP}, open('spent.json', 'w'))
    text = ''.join(p.get('text', '') for o in r['output'] if o.get('type') == 'message' for p in o.get('content', []))
    a = json.loads(re.search(r'\{.*\}', text, re.S)[0]); name = lambda v: clips[L.index(v)] if isinstance(v, str) and len(v) == 1 and v in L[:n] else v
    return {k: [name(x) for x in v] if isinstance(v, list) else {name(x): y for x, y in v.items()} if isinstance(v, dict) else name(v) for k, v in a.items()}

def one(name):
    q = json.load(open(f'ask/{name}.json', encoding='utf-8')); C = q['clips']; before = spent(); turns = []
    for t in range(len(C) if q['kind'] != 'room' else min(2, len(C))):
        if spent() > CAP - 0.10: turns.append({'stopped': 'the cap'}); break
        try: turns.append(astra(q, C[t:] + C[:t]))
        except urllib.error.HTTPError as e:
            turns.append({'refused': f'HTTP {e.code}: ' + e.read().decode(errors='replace')[:400]})
            if e.code in (401, 429): break
        except Exception as e: turns.append({'broken': repr(e)[:300]})
    good = [a for a in turns if a.get('order')]; s = {}
    if good:
        s = {f: {'mean_place': round(st.mean(a['order'].index(f) + 1 if f in a['order'] else len(C) for a in good), 2), 'picked': sum(a.get('pick') == f for a in good),
                 **({'years': st.median(a['years'][f] for a in good if f in a.get('years', {}))} if any(f in a.get('years', {}) for a in good) else {})} for f in C}
    json.dump({'name': name, 'kind': q['kind'], 'summary': s, 'turns': turns, 'usd': round(spent() - before, 4), 'usd_all': round(spent(), 3), 'cap': CAP}, open(f'answer/{name}.json', 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    push(f'answer {name}'); print(name, json.dumps(s), f'US${spent():.3f}', flush=True)

while time.time() - T0 < 540:
    pull()
    open_ = sorted(f[:-5] for f in os.listdir('ask') if f.endswith('.json') and not os.path.exists(f'answer/{f}'))
    if open_: one(open_[0]); continue
    if os.path.exists('STOP'): print('DONE'); sys.exit()
    time.sleep(20)
print(f'nothing more for now, US${spent():.3f} of {CAP}. Start me again.')
