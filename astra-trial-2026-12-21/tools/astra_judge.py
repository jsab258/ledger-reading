#!/usr/bin/env python3
"""Astra judges one clip: uploads the MP4 (Files API, purpose user_data), asks gpt-6.3-astra with the hosted
video_read tool and the trial's prompt, saves the answer and the usage. The key is attached by the cloud's proxy;
this script never sees it. Usage: astra_judge.py CLIP.mp4 PROMPT.txt OUT.json"""
import json, sys, time, uuid, urllib.request
clip, prompt_file, out = sys.argv[1:4]
API = 'https://api.openai.com/v1'
import urllib.error
def post(url, body, ctype):
    req = urllib.request.Request(url, data=body, headers={'Content-Type': ctype}, method='POST')
    try:
        with urllib.request.urlopen(req, timeout=900) as r: return json.loads(r.read())
    except urllib.error.HTTPError as e:
        sys.exit(f'HTTP {e.code} from {url}: {e.read().decode(errors="replace")[:1500]}')
b = uuid.uuid4().hex
data = open(clip, 'rb').read()
parts = [f'--{b}\r\nContent-Disposition: form-data; name="purpose"\r\n\r\nuser_data\r\n'.encode(),
         f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="clip.mp4"\r\nContent-Type: video/mp4\r\n\r\n'.encode() + data + b'\r\n',
         f'--{b}--\r\n'.encode()]
f = post(API + '/files', b''.join(parts), f'multipart/form-data; boundary={b}')
t0 = time.time()
body = {'model': 'gpt-6.3-astra', 'tools': [{'type': 'video_read', 'execution': 'server'}],
        'input': [{'role': 'user', 'content': [{'type': 'input_video_reference', 'execution': 'server', 'file_id': f['id']},
                                               {'type': 'input_text', 'text': open(prompt_file).read()}]}]}
r = post(API + '/responses', json.dumps(body).encode(), 'application/json')
text = r.get('output_text') or ''.join(c.get('text', '') for o in r.get('output', []) if o.get('type') == 'message' for c in o.get('content', []))
reads = [o for o in r.get('output', []) if 'video' in o.get('type', '')]
json.dump({'clip': clip, 'file_id': f['id'], 'seconds': round(time.time() - t0, 1), 'usage': r.get('usage'), 'video_reads': len(reads), 'answer': text}, open(out, 'w'), indent=1)
print(json.dumps({'out': out, 'usage': r.get('usage'), 'reads': len(reads)}))
