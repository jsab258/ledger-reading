#!/usr/bin/env python3
"""Shows GPT-6.3 Astra films of movements the owner has judged, blind. The environment's proxy attaches the key; this script never sees one.
It never opens key.json. Stops before the money cap. Again after a break: it skips what is done."""
import json, os, re, sys, time, uuid, urllib.error, urllib.request
os.chdir(os.path.dirname(os.path.abspath(__file__)))
API, CAP, IN, OUT = 'https://api.openai.com/v1', 3.26, 8.0, 40.0      # first part 1.76, second part at most 1.50 more (his word, 19:10)
ONLY = sys.argv[1:]          # python3 ask.py m09 m10 ... asks these, in this order
S = 'answers/spent.json'; spent = json.load(open(S))['usd'] if os.path.exists(S) else 0.0
def call(url, body=None, ctype='application/json', method='POST'):
    q = urllib.request.Request(API + url, body, {'Content-Type': ctype}, method=method)
    try:
        with urllib.request.urlopen(q, timeout=900) as r: return json.loads(r.read())
    except urllib.error.HTTPError as e: sys.exit(f'HTTP {e.code} from {url}: {e.read().decode(errors="replace")[:900]}')
LOOK = "Watch the whole clip in motion, at least eight pictures a second, and look again at a higher rate wherever something moves fast or two things touch. Judge ONLY how the bodies move: weight, balance, timing, where hands and feet go, whether touches really touch, whether a living person would do it so. Grey dolls, plain rooms, missing props, clothes, light and picture quality are not your subject."
WHO = "You stand in for the director of a third-person crime game who wants the movement of the best big games of 2026. He looks at rough early work and is strict, but he knows it is early: he says ok when the movement is right enough to build on, and bad when it looks wrong and has to be made anew."
FAULT = '"faults": [{"start": 0.0, "end": 1.0, "body_part": "...", "what": "at most 15 words"}]'
ALL = json.load(open('items.json', encoding='utf-8'))
for it in ([next(x for x in ALL if x['id'] == i) for i in ONLY] if ONLY else ALL):
    out = f"answers/{it['id']}.json"
    if os.path.exists(out): continue
    if spent > CAP - 0.30: sys.exit(f"stopped at the cap: US${spent:.3f}; {it['id']} and what follows not asked")
    if it['kind'] == 'verdict':
        ask = f"The movement: {it['what']}. {it['note']}\n{LOOK}\nWould he say ok or bad? Then name the faults he would notice, the worst first, at most three. Answer with JSON only: {{\"verdict\": \"ok\" or \"bad\", \"sure\": 1 to 5, {FAULT}}}"
    else:
        n = it['ways']; ask = f"The movement: {it['what']}. The same movement made {n} ways, side by side, numbered from the left.\n{LOOK}\nWhich one would he keep? Put them in order, best first. Then name the faults that are still left in the one he keeps, the worst first, at most three. Answer with JSON only: {{\"keep\": 1, \"order\": [{', '.join(str(i + 1) for i in range(n))}], \"why\": \"at most 20 words\", {FAULT}}}"
    b = uuid.uuid4().hex; data = open('films/' + it['film'], 'rb').read()
    form = f'--{b}\r\nContent-Disposition: form-data; name="purpose"\r\n\r\nuser_data\r\n--{b}\r\nContent-Disposition: form-data; name="file"; filename="clip.mp4"\r\nContent-Type: video/mp4\r\n\r\n'.encode() + data + f'\r\n--{b}--\r\n'.encode()
    f = call('/files', form, f'multipart/form-data; boundary={b}'); t = time.time()
    r = call('/responses', json.dumps({'model': 'gpt-6.3-astra', 'reasoning': {'effort': 'high'}, 'tools': [{'type': 'video_read', 'execution': 'server'}],
        'input': [{'role': 'user', 'content': [{'type': 'input_video_reference', 'execution': 'server', 'file_id': f['id']}, {'type': 'input_text', 'text': WHO + '\n' + ask}]}]}).encode())
    u = r.get('usage') or {}; spent += u.get('input_tokens', 0) * IN / 1e6 + u.get('output_tokens', 0) * OUT / 1e6; json.dump({'usd': round(spent, 4), 'cap': CAP}, open(S, 'w'))
    text = ''.join(c.get('text', '') for o in r.get('output', []) if o.get('type') == 'message' for c in o.get('content', [])); m = re.search(r'\{.*\}', text, re.S)
    try: a = json.loads(m[0])
    except Exception: a = {'raw': text[:800]}
    reads = [{k: o.get(k) for k in ('start_seconds', 'end_seconds', 'modalities', 'frames') if o.get(k) is not None} for o in r.get('output', []) if 'video_read' in o.get('type', '')]
    json.dump({'id': it['id'], 'answer': a, 'reads': reads, 'usage': u, 'seconds': round(time.time() - t, 1), 'model': r.get('model')}, open(out, 'w'), indent=1, ensure_ascii=False)
    call('/files/' + f['id'], None, method='DELETE'); print(it['id'], a.get('verdict') or a.get('keep'), f'US${spent:.3f}', flush=True)
print(f'all asked, US${spent:.3f}')
