#!/usr/bin/env python3
"""Shows GPT-6.3 Astra one film of a walking man and eight spoken clips, blind. The environment's proxy attaches the key; this script never sees one.
It never opens key.json. Stops before the money cap. Again after a break: it skips what is done."""
import base64, json, os, re, sys, time, uuid, urllib.error, urllib.request
os.chdir(os.path.dirname(os.path.abspath(__file__)))
API, CAP, IN, OUT = 'https://api.openai.com/v1', 0.40, 8.0, 40.0      # one film of 48 seconds, three voice questions; the owner's word of 31 December, 16:19
ONLY = sys.argv[1:]          # python3 ask.py m09 m10 ... asks these, in this order
S = 'answers/spent%s.json' % ('-' + ONLY[0] if ONLY else ''); spent = json.load(open(S))['usd'] if os.path.exists(S) else 0.0
def call(url, body=None, ctype='application/json', method='POST'):
    q = urllib.request.Request(API + url, body, {'Content-Type': ctype}, method=method)
    try:
        with urllib.request.urlopen(q, timeout=900) as r: return json.loads(r.read())
    except urllib.error.HTTPError as e: sys.exit(f'HTTP {e.code} from {url}: {e.read().decode(errors="replace")[:900]}')
def answer(body):
    # as a stream, so that the line stays alive while it thinks for longer than five minutes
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
ALL = json.load(open('items.json', encoding='utf-8'))
for it in ([next(x for x in ALL if x['id'] == i) for i in ONLY] if ONLY else ALL):
    out = f"answers/{it['id']}.json"
    if os.path.exists(out): continue
    if spent > CAP - (0.5 if 'film' in it else 0.1): sys.exit(f"stopped at the cap: US${spent:.3f}; {it['id']} and what follows not asked")
    ask = it['ask']
    f = None; t = time.time()
    if 'film' in it:
        b = uuid.uuid4().hex; data = open('films/' + it['film'], 'rb').read()
        form = f'--{b}\r\nContent-Disposition: form-data; name="purpose"\r\n\r\nuser_data\r\n--{b}\r\nContent-Disposition: form-data; name="file"; filename="clip.mp4"\r\nContent-Type: video/mp4\r\n\r\n'.encode() + data + f'\r\n--{b}--\r\n'.encode()
        f = call('/files', form, f'multipart/form-data; boundary={b}'); t = time.time()
        body = {'model': 'gpt-6.3-astra', 'reasoning': {'effort': 'high'}, 'tools': [{'type': 'video_read', 'execution': 'server'}],
            'input': [{'role': 'user', 'content': [{'type': 'input_video_reference', 'execution': 'server', 'file_id': f['id']}, {'type': 'input_text', 'text': ask}]}]}
    else:
        c = [{'type': 'input_text', 'text': ask}]
        for k, m in enumerate(it['clips']):
            c += [{'type': 'input_text', 'text': f'Clip {"ABCDEFGH"[k]}:'}, {'type': 'input_audio', 'audio_url': 'data:audio/mpeg;base64,' + base64.b64encode(open('clips/' + m, 'rb').read()).decode()}]
        body = {'model': 'gpt-6.3-astra', 'reasoning': {'effort': 'high'}, 'input': [{'role': 'user', 'content': c}]}
    r = answer(body)
    u = r.get('usage') or {}; spent += u.get('input_tokens', 0) * IN / 1e6 + u.get('output_tokens', 0) * OUT / 1e6; json.dump({'usd': round(spent, 4), 'cap': CAP}, open(S, 'w'))
    text = ''.join(c.get('text', '') for o in r.get('output', []) if o.get('type') == 'message' for c in o.get('content', [])); m = re.search(r'\{.*\}', text, re.S)
    try: a = json.loads(m[0])
    except Exception: a = {'raw': text[:800]}
    reads = [{k: o.get(k) for k in ('start_seconds', 'end_seconds', 'modalities', 'frames') if o.get(k) is not None} for o in r.get('output', []) if 'video_read' in o.get('type', '')]
    json.dump({'id': it['id'], 'answer': a, 'reads': reads, 'usage': u, 'seconds': round(time.time() - t, 1), 'model': r.get('model')}, open(out, 'w'), indent=1, ensure_ascii=False)
    if f: call('/files/' + f['id'], None, method='DELETE')
    print(it['id'], json.dumps(a)[:300], f'US${spent:.3f}', flush=True)
print(f'all asked, US${spent:.3f}')
