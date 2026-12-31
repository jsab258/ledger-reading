import asyncio,re,os
from playwright.async_api import async_playwright
O='/tmp/claude-0/-home-claude/a86be163-abbc-5a28-a1a1-eb2e87deef58/scratchpad/'
async def m():
    t=open('/home/claude/picpage/ledger-pictures.html').read()
    used=set(re.findall(r'\["((?:water|trees|man|coat|cloth|mandy|rita|bodies|day|walk|film|street|game|want|gemini|shop|car|see)-[a-z0-9-]+)"',t))|set(re.findall(r'"((?:water|trees|man|coat|cloth|mandy|rita|bodies|day|walk|street|game|want|gemini|see)-[a-z0-9-]+)"',t))
    miss=[u for u in used if not os.path.exists(f'/home/claude/picpage/pics/{u}.jpg') and u not in('film-2',) and u not in('game-clothes','game-street')]; print('missing',miss)
    have={f[:-4] for f in os.listdir('/home/claude/picpage/pics') if f.endswith('.jpg')}; print('unused',sorted(have-used))
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for w,h,n in((1280,860,'d'),(400,850,'p')):
            pg=await b.new_page(viewport={'width':w,'height':h}); errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('requestfailed',lambda r:errs.append(r.url) if 'pics' in r.url else None)
            for s in('all','docker','docker-clothes','rita','mandy','game-clothes','quay-street','game-street','your-look','tries','water'):
                await pg.goto('file:///home/claude/picpage/ledger-pictures.html#'+s); await pg.wait_for_timeout(300); await pg.evaluate("document.querySelectorAll('img').forEach(i=>i.loading='eager')"); await pg.wait_for_timeout(700)
                sw=await pg.evaluate("document.documentElement.scrollWidth"); 
                if sw>w: print(n,s,'wide',sw)
                await pg.screenshot(path=O+f'pg-{n}-{s}.png',full_page=True)
            await pg.goto('file:///home/claude/picpage/ledger-pictures.html#docker'); await pg.wait_for_timeout(400)
            await pg.click('.flip button[data-f="0"]'); print(await pg.evaluate("document.querySelector('.flip img.on').src.split('/').pop()"))
            await pg.click('button[data-n="0"]'); await pg.click('#next'); print(await pg.inner_text('#bigcap')); await pg.click('#bigimg'); await pg.wait_for_timeout(300); await pg.screenshot(path=O+f'pg-{n}-zoom.png'); await pg.click('#shut'); print(n,errs)
        await b.close()
asyncio.run(m())
