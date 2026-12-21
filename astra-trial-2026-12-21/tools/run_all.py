#!/usr/bin/env python3
"""Sends every clip in videos/ to Astra (tools/astra_judge.py) with PROMPT.txt, one at a time, writing astra/clipNN.json.
Skips clips already judged. Stops once the trial has used 1,000,000 tokens in all. Prints a line per clip."""
import json, os, subprocess, sys, glob
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(here)
total = 0
for f in sorted(glob.glob('astra/clip*.json')):
    u = (json.load(open(f)).get('usage') or {}); total += u.get('total_tokens', 0) or 0
for v in sorted(glob.glob('videos/clip*.mp4')):
    name = os.path.basename(v)[:-4]; out = f'astra/{name}.json'
    if os.path.exists(out): continue
    if total > 1_000_000: print('stopped: token cap reached'); break
    r = subprocess.run([sys.executable, 'tools/astra_judge.py', v, 'PROMPT.txt', out], capture_output=True, text=True)
    if r.returncode != 0:
        print(f'{name} failed: {r.stderr.strip()[-800:]}'); sys.exit(1)
    u = (json.load(open(out)).get('usage') or {}); total += u.get('total_tokens', 0) or 0
    print(f'{name} judged; tokens so far {total}')
print(f'done; total tokens {total}')
