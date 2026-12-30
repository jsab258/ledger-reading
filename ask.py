#!/usr/bin/env python3
"""PC side. Puts one question to Astra and waits for the answer.
  python ask.py order NAME --who "Danny, 27, ..." --words "line / line" a.mp3 b.mp3 c.mp3 d.mp3     who of them is it, ages, what is wrong
  python ask.py pair  NAME --who ... --words "..." ours.mp3 actor.mp3                                the living actor, both orders
  python ask.py room  NAME --who "five people of the town" --words "-" ron.mp3 haigh.mp3 ...         one studio?
Names say nothing that helps the listener: it only ever sees A, B, C. Two to six clips. Costs about 1 to 3 US cents a turn; as many turns as clips."""
import argparse, json, os, shutil, subprocess, sys, time
P = argparse.ArgumentParser(); P.add_argument('kind', choices=['order', 'pair', 'room']); P.add_argument('name'); P.add_argument('--who', required=True); P.add_argument('--words', required=True)
P.add_argument('--no-wait', action='store_true'); P.add_argument('clips', nargs='+'); a = P.parse_args(); src = [os.path.abspath(c) for c in a.clips]
os.chdir(os.path.dirname(os.path.abspath(__file__)))
def git(*x, ok=True):
    r = subprocess.run(['git', *x], capture_output=True, text=True)
    if ok and r.returncode: sys.exit('git ' + ' '.join(x) + ': ' + r.stderr[-400:])
    return r
if not 2 <= len(src) <= 6: sys.exit('two to six clips')
if os.path.exists(f'ask/{a.name}.json'): sys.exit('this name is taken')
git('pull', '-q', '--rebase', 'origin', 'ears'); clips = []
for i, c in enumerate(src):
    if os.path.getsize(c) > 1_500_000: sys.exit(f'{c}: over 1.5 MB, make it shorter or 96 kbit/s mono')
    f = f'{a.name}.{i + 1}.mp3'; shutil.copy(c, f'ask/{f}'); clips.append(f)
json.dump({'kind': a.kind, 'who': a.who, 'words': a.words, 'clips': clips, 'came_from': [os.path.basename(c) for c in src]}, open(f'ask/{a.name}.json', 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
git('add', '-A', 'ask'); git('commit', '-qm', f'ask {a.name}')
for _ in range(5):
    if git('push', '-q', 'origin', 'HEAD:ears', ok=False).returncode == 0: break
    git('pull', '-q', '--rebase', 'origin', 'ears')
else: sys.exit('could not push')
if a.no_wait: sys.exit()
for _ in range(90):
    time.sleep(20); git('pull', '-q', '--rebase', 'origin', 'ears', ok=False)
    if os.path.exists(f'answer/{a.name}.json'):
        r = json.load(open(f'answer/{a.name}.json', encoding='utf-8')); print(json.dumps(r, indent=1, ensure_ascii=False)); print(dict(zip(clips, r and [os.path.basename(c) for c in src]))); sys.exit()
sys.exit('no answer in 30 minutes: the cloud side sleeps; go on without it and write the time into STAND.md')
