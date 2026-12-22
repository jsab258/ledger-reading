#!/usr/bin/env python3
"""The six pictures OpenAI's image model makes from the same prompts Jafar gave Gemini, in the same order: picture 1 from
words; 2 and 3 with picture 1 beside the words (Gemini had it in the chat); then each one's fix. The cloud's proxy attaches
the key; this script never sees it. It stops before the total passes CAP dollars. Run again: pictures already made are kept.
  python3 make_images.py            (OPENAI_BASE: another address, for the test)"""
import base64, json, os, sys, time, urllib.error, urllib.request, uuid
H = os.path.dirname(os.path.abspath(__file__)); API = os.environ.get('OPENAI_BASE', 'https://api.openai.com/v1')
MODEL, SIZE, QUALITY, CAP = 'gpt-image-2.6-sunburst', '2560x1440', 'max', 3.0
P = json.load(open(os.path.join(H, 'prompts.json'), encoding='utf-8')); LOG = os.path.join(H, 'usage.json')
JOBS = [('1-v1', 'p1', None), ('2-v1', 'p2', '1-v1'), ('3-v1', 'p3', '1-v1'), ('1-v2', 'e1', '1-v1'), ('2-v2', 'e2', '2-v1'), ('3-v2', 'e3', '3-v1'),
        ('2-v3', 'f2', '2-v1'), ('3-v3', 'f3', '3-v2')]  # 22 Dec 08:35: the night from its first version, the ferry without real names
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
    except urllib.error.HTTPError as e: sys.exit(f'STOPPED: HTTP {e.code}: {e.read().decode(errors="replace")[:600]}')
for name, key, src in JOBS:
    out = os.path.join(H, name + '.jpg')
    if os.path.exists(out): print('kept', name); continue
    spent = sum(x['usd'] for x in log); worst = max([x['usd'] for x in log] or [0.6])
    if spent + worst > CAP: sys.exit(f'STOPPED: US${spent:.2f} spent, the next picture could pass US${CAP:.2f}')
    f = {'model': MODEL, 'prompt': P[key], 'size': SIZE, 'quality': QUALITY, 'output_format': 'jpeg', 'output_compression': 92}
    t = time.time(); r = call('/images/edits' if src else '/images/generations', f, os.path.join(H, src + '.jpg') if src else None)
    open(out, 'wb').write(base64.b64decode(r['data'][0]['b64_json']))
    u = r.get('usage') or {}; log.append({'picture': name, 'model': MODEL, 'size': SIZE, 'quality': QUALITY, 'seconds': round(time.time() - t), 'usage': u, 'usd': round(dollars(u), 4)})
    json.dump(log, open(LOG, 'w'), indent=1); print('made', name, f"US${log[-1]['usd']:.2f}", f"{log[-1]['seconds']} s", flush=True)
print(f"DONE: {len(JOBS)} pictures, US${sum(x['usd'] for x in log):.2f}")
