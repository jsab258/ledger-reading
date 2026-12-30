import json,os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
plan=json.load(open('plan.json')); key=json.load(open('../key.json')); R={}
for t in '01':
    if not os.path.exists(f'raw-{t}.json'): continue
    for f,a in json.load(open(f'raw-{t}.json')).items():
        p=plan[t][f]; nm=lambda n: p['clips'][n-1] if isinstance(n,int) else 'none'
        R.setdefault(p['id'],{})[t]=dict(pick=nm(a['pick']),order=[nm(x) for x in a['order']],why=a['why'],ages={p['clips'][i]:x for i,x in enumerate(a.get('ages') or [])})
same=n=top=many=st=both=0; rows=[]
for i in sorted(R):
    k=key[i]; w=k['what']; W=lambda f:w.get(f,f); a=R[i]; v=list(a.values())
    if len(v)==2: both+=1; st+=v[0]['pick']==v[1]['pick']
    rows.append(f"| {i} | {W(k['his']) if k['his'] else 'no pick'} | {' / '.join(W(x['pick']) for x in v)} | {v[0]['why']} |")
    if not k['his']: continue
    n+=1; same+=sum(x['pick']==k['his'] for x in v)/len(v)
    if len(w)>2 and k['his']!='none': many+=1; top+=sum(k['his'] in x['order'][:2] for x in v)/len(v)
AG={'a1':0,'a2':1,'a3':2,'a4':3,'a5':4}; items={x['id']:x for x in json.load(open('../items.json'))}; m={'much too young':'Much too young','a bit too young':'A bit too young','right':'Yes, 58','too old':'Too old'}; ag=agn=0; ar=[]
for i in ['r2.a1','r2.a2','r2.a3','r2.a4','r2.a5','r3.b1']:
    c=items[i]['clips'][0]; src='r3.a1' if i=='r3.b1' else 'r2.b1'; g=[m[x['ages'][c]] for x in R[src].values() if c in x['ages']]
    if g: agn+=1; ag+=sum(y==key[i]['his'] for y in g)/len(g); ar.append(f"| {i} ({key[i]['what']}) | {key[i]['his']} | {' / '.join(g)} | |")
out=f"""picks like him {same:g} of {n}; his pick among its first two {top:g} of {many}; same answer both orders {st} of {both}; ages like his {ag:g} of {agn}

| question | he | Gemini | its reason |
|---|---|---|---|
"""+'\n'.join(rows+ar)
open('RESULT.md','w').write('# Does Gemini (Helium, thinking high, in the app) hear like the owner? 30 December 2026\n\n'+out+'\n'); print(out)
