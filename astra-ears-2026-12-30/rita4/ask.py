#!/usr/bin/env python3
"""The clean check: Rita's round 4, asked before the owner has answered it. Same model, effort, form and money cap as astra_ears.py.
Four turns, every clip once in every place. Writes answers.json; nobody shows them to him before his own pick is in."""
import base64, json, os, re, sys, urllib.error, urllib.request
os.chdir(os.path.dirname(os.path.abspath(__file__)))
spent = json.load(open('../answers/spent.json'))['usd']; CAP = 0.95; mine = 0.0
C = ['a1_A.mp3', 'a1_B.mp3', 'a1_C.mp3', 'a1_D.mp3']; got = []
WHO = "Rita Welburn, a woman of 56, keeps a pawnshop. Dry, careful, not soft"
WORDS = "I've buried two. I opened because there were people wanted their coats back. / He owes everybody the same amount. He's fair that way. / He looked at everything and he never asked the price. I didn't mind him. / I've had your name. What I think is extra, Mr Nowak."
for t in range(4):
    if spent + mine > CAP - 0.05: sys.exit('stopped at the cap')
    clips = C[t:] + C[:t]
    c = [{'type': 'input_text', 'text': f"You hear lines spoken for a video game set in a British port town in 1990. The character: {WHO}. The words: {WORDS}\nListen to the sound itself: age, weight, breath, melody, timing, whether a living person could have said it so. Nobody tells you how the clips were made."}]
    for k, f in enumerate(clips):
        c += [{'type': 'input_text', 'text': f'Clip {"ABCD"[k]}:'}, {'type': 'input_audio', 'audio_url': 'data:audio/mpeg;base64,' + base64.b64encode(open('clips/' + f, 'rb').read()).decode()}]
    c.append({'type': 'input_text', 'text': 'Which one is a real woman of 56? Pick one clip, or "none" if your answer is: None of them. Then put all clips in order, best first, give the age you hear in each, and say of the best one whether she is "Right" or "Still not right" beside a paid actress in a big game. Answer with JSON only: {"pick": "A", "order": ["A", "B", "C", "D"], "years": {"A": 50, "B": 50, "C": 50, "D": 50}, "best_is": "Right", "wrong_with_best": "at most 15 words"}'})
    body = {'model': 'gpt-6.3-astra', 'reasoning': {'effort': 'high'}, 'max_output_tokens': 4000, 'input': [{'role': 'user', 'content': c}]}
    q = urllib.request.Request('https://api.openai.com/v1/responses', json.dumps(body).encode(), {'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(q, timeout=300) as r: r = json.loads(r.read())
    except urllib.error.HTTPError as e: sys.exit(f'HTTP {e.code}: {e.read().decode(errors="replace")[:700]}')
    u = r['usage']; mine += u['input_tokens'] * 8 / 1e6 + u['output_tokens'] * 40 / 1e6
    text = ''.join(p.get('text', '') for o in r['output'] if o.get('type') == 'message' for p in o.get('content', []))
    a = json.loads(re.search(r'\{.*\}', text, re.S)[0]); n = lambda x: clips['ABCD'.index(x)] if x in list('ABCD') else x
    got.append({'turn': t, 'pick': n(a['pick']), 'order': [n(x) for x in a['order']], 'years': {n(k): v for k, v in a['years'].items()}, 'best_is': a['best_is'], 'wrong': a['wrong_with_best']})
    json.dump({'usd': round(mine, 4), 'answers': got}, open('answers.json', 'w'), indent=1); print(got[-1], f'US${mine:.3f}', flush=True)
