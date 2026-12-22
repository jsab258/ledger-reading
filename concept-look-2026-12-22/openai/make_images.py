#!/usr/bin/env python3
"""Gemini's day and night pictures of Quay Street, relit by OpenAI's image model, both at once. The cloud's proxy attaches
the key; this script never sees it. Pictures already made are kept."""
import base64, json, os, sys, time, urllib.error, urllib.request, uuid
H = os.path.dirname(os.path.abspath(__file__)); API = os.environ.get('OPENAI_BASE', 'https://api.openai.com/v1')
MODEL, SIZE, QUALITY = 'gpt-image-2.6-sunburst', '2560x1440', 'max'
P = json.load(open(os.path.join(H, 'prompts.json'), encoding='utf-8')); LOG = os.path.join(H, 'usage.json')
JOBS = list(P)
log = json.load(open(LOG)) if os.path.exists(LOG) else []
def dollars(u):
    d = u.get('input_tokens_details') or {}
    img = d.get('image_tokens', 0); txt = d.get('text_tokens', u.get('input_tokens', 0) - img)
    return (txt * 5 + img * 8 + u.get('output_tokens', 0) * 30) / 1e6
def call(path, fields, image=None):
    if image is None: body, ct = json.dumps(fields).encode(), 'application/json'
    else:
        b = uuid.uuid4().hex
        parts = [f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode() for k, v in fields.items()]
        parts += [f'--{b}\r\nContent-Disposition: form-data; name="image[]"; filename="in.jpg"\r\nContent-Type: image/jpeg\r\n\r\n'.encode() + open(image, 'rb').read() + b'\r\n', f'--{b}--\r\n'.encode()]
        body, ct = b''.join(parts), f'multipart/form-data; boundary={b}'
    req = urllib.request.Request(API + path, data=body, headers={'Content-Type': ct}, method='POST')
    try:
        with urllib.request.urlopen(req, timeout=900) as r: return json.loads(r.read())
    except urllib.error.HTTPError as e: return f'HTTP {e.code}: {e.read().decode(errors="replace")[:600]}'
from concurrent.futures import ThreadPoolExecutor
def make(name):
    out = os.path.join(H, name + '.jpg')
    if os.path.exists(out): return f'kept {name}'
    t = time.time(); src, words = P[name]; r = call('/images/edits', {'model': MODEL, 'prompt': words, 'size': SIZE, 'quality': QUALITY, 'output_format': 'jpeg', 'output_compression': 92}, os.path.join(H, '..', src + '.jpg'))
    if isinstance(r, str): return f'STOPPED {name}: {r}'
    open(out, 'wb').write(base64.b64decode(r['data'][0]['b64_json'])); u = r.get('usage') or {}
    log.append({'picture': name, 'model': MODEL, 'size': SIZE, 'quality': QUALITY, 'seconds': round(time.time() - t), 'usage': u, 'usd': round(dollars(u), 4)})
    json.dump(log, open(LOG, 'w'), indent=1); return f"made {name} US${log[-1]['usd']:.2f} {log[-1]['seconds']} s"
with ThreadPoolExecutor(3) as ex:
    for line in ex.map(make, JOBS): print(line, flush=True)
print(f"DONE: US${sum(x['usd'] for x in log):.2f}")
