// Builds the page around the stage (app.js): movements, time, the chart of touches, table, report, files.
import {Stage,readJson} from './app.js';

const $=id=>document.getElementById(id),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
/** an element out of a tag, its attributes and what is in it; text stays text */
const el=(tag,at={},...kids)=>{const e=document.createElement(tag);for(const[k,v]of Object.entries(at))if(v!=null&&v!==false){if(k==='class')e.className=v;else if(k==='style')e.style.cssText=v;else e.setAttribute(k,v===true?'':v)}e.append(...kids.flat(Infinity).filter(k=>k!=null&&k!==''));return e};
const num=(x,d=1)=>x==null||!isFinite(x)?'–':Math.abs(x)>=100?String(Math.round(x)):Number(x).toFixed(d).replace(/\.0$/,d===1&&Number.isInteger(x)?'':'.0');
const sec=x=>Number(x).toFixed(2).replace(/0$/,''),press=(box,v)=>box.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===String(v))));
const letter=w=>/^[A-Z]$/.test(w.id)?w.id:'';
/** the name of a way without its letter: the letter stands in front of it in bold */
const nameOf=w=>{let s=String(w.label||w.id).trim();if(letter(w)&&s[0]===w.id&&/^.\s/.test(s))s=s.slice(1).trim();return s.slice(0,1).toUpperCase()+s.slice(1)};
/** the words behind the yes or no. When they begin with the checker's own yes or no, that is left out where it is the same, and comes last where it is not */
const saying=w=>{let s=String(w.says||'').trim();const c=/^checker: (yes|no)\b[.,]?\s*/i.exec(s);if(c&&w.ok!=null){s=s.slice(c[0].length);if((c[1].toLowerCase()==='yes')!==!!w.ok)s=s.replace(/\.?$/,'.')+` Without the touch list the checker says ${c[1].toLowerCase()}.`}return s.replace(/(^|\. )([a-z])/g,(x,a,b)=>a+b.toUpperCase())};

// ---------- table, report, files: they work without 3D ----------
function table(T){
  const head=['Way','Machine, minutes','Eye, minutes','Touches kept','Widest gap, cm','Deepest, cm','The checker says'];
  $('table').replaceChildren(el('thead',{},el('tr',{},head.map((h,i)=>el('th',{class:i&&i<6?'n':null,scope:'col'},h)))),
    ...T.movements.map(m=>el('tbody',{},el('tr',{class:'m'},el('th',{colspan:7,scope:'rowgroup'},el('button',{type:'button','data-go':m.id},m.title),' ',el('span',{class:'soft'},m.seconds?`${Number(m.seconds).toFixed(1)} s`:''))),
      (m.ways||[]).map(w=>el('tr',{},el('td',{class:'w'},letter(w)?[el('b',{},w.id),'  ']:null,nameOf(w)),
        el('td',{class:'n','data-l':'Machine, min'},num(w.machine_min)),el('td',{class:'n','data-l':'Eye, min'},num(w.eye_min)),el('td',{class:'n','data-l':'Touches kept'},w.kept?`${w.kept[0]} of ${w.kept[1]}`:'–'),el('td',{class:'n','data-l':'Widest gap, cm'},num(w.gap_cm)),el('td',{class:'n','data-l':'Deepest, cm'},num(w.deep_cm)),
        el('td',{class:'s'},w.ok==null?null:el('b',{class:w.ok?null:'no'},w.ok?'Yes. ':'No. '),el('span',{class:'soft'},saying(w))))))));
}
/** a small reader for the report: headings, paragraphs, lists, tables, bold, code. Everything becomes text, never markup */
function report(md,box){
  const line=s=>s.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(https:\/\/[^)\s]+\))/).filter(Boolean).map(x=>{let m;if(m=/^\*\*(.+)\*\*$/.exec(x))return el('b',{},m[1]);if(m=/^`(.+)`$/.exec(x))return el('code',{},m[1]);if(m=/^\[(.+)\]\((https:.+)\)$/.exec(x))return el('a',{href:m[2]},m[1]);return x});
  const cells=s=>s.trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim()),out=[],L=md.replace(/\r/g,'').split('\n');
  for(let i=0;i<L.length;){
    const s=L[i];let m;
    if(!s.trim()){i++;continue}
    if(m=/^(#{1,6})\s+(.*)$/.exec(s)){out.push(el('h3',{},line(m[2])));i++;continue}
    if(/^\s*\|/.test(s)&&/^\s*\|?[\s:|-]+$/.test(L[i+1]||'')){const right=cells(L[i+1]).map(c=>/-:$/.test(c)),rows=[];const h=cells(s);i+=2;while(i<L.length&&/^\s*\|/.test(L[i]))rows.push(cells(L[i++]));const n=j=>right[j]?'n':null;out.push(el('div',{class:'scroll',tabindex:0,role:'region','aria-label':'Table'},el('table',{},el('thead',{},el('tr',{},h.map((c,j)=>el('th',{class:n(j)},line(c))))),el('tbody',{},rows.map(r=>el('tr',{},r.map((c,j)=>el('td',{class:n(j)},line(c)))))))));continue}
    if(/^\s*([-*_]\s*){3,}$/.test(s)){out.push(el('hr'));i++;continue}
    if(/^\s*([-*]|\d+\.)\s+/.test(s)){
      const o=/^\s*\d/.test(s),point=o?/^\s*\d+\.\s+/:/^\s*[-*]\s+/,items=[];
      while(i<L.length&&point.test(L[i])){let x=L[i++].replace(point,'');while(i<L.length&&/^\s{2,}\S/.test(L[i])&&!/^\s*([-*]|\d+\.)\s+/.test(L[i]))x+=' '+L[i++].trim();items.push(x)}
      out.push(el(o?'ol':'ul',{},items.map(x=>el('li',{},line(x)))));continue;
    }
    let p=s;i++;while(i<L.length&&L[i].trim()&&!/^(#|\s*\||\s*([-*]|\d+\.)\s)/.test(L[i]))p+=' '+L[i++].trim();out.push(el('p',{},line(p)));
  }
  box.replaceChildren(...out);
}
/** the files the table names, with their size in bytes */
const sizes=()=>new Map((T.files||[]).map(f=>[String(f[0]),f[1]]));
/** whether way C of a movement has a list of its own: true, false, or null when nobody has said so */
const ownList=m=>{const S=sizes();return m.own_list??([...S.keys()].some(k=>k.startsWith('data/'))?S.has(`data/${m.id}/C/touches.json`):null)};
function files(){
  const S=sizes(),size=b=>b>=1e6?(b/1e6).toFixed(1)+' MB':Math.max(1,Math.round(b/1e3))+' kB',but=(url,name,label)=>{const b=S.get(url);return el('button',{type:'button','data-save':url,'data-name':name},label,b?[' ',el('span',{class:'soft'},size(b))]:null)},row=(t,...b)=>el('tr',{},el('td',{class:'name'},t),el('td',{},b));
  $('files').replaceChildren(row('All movements',[...new Set([...S.keys(),'code.txt','REPORT.md'])].filter(k=>!k.startsWith('data/')).map(k=>but(k,k.split('/').pop(),k))),
    ...T.movements.map(m=>{const d=`data/${m.id}/`;return row(m.title,but(d+'touches.json',m.id+'-touches.json','touches.json'),own.has(m.id)||ownList(m)?but(d+'C/touches.json',m.id+'-C-touches.json','C touches.json'):null,(m.ways||[]).map(w=>but(`${d}${w.id}/move.json`,`${m.id}-${w.id}-move.json`,`${letter(w)||'other body'} move.json`)))}));
}
let saver=null;(async()=>{try{saver=await window.claude?.use?.('downloads')}catch(e){}})();
$('files').onclick=async e=>{
  const b=e.target.closest('[data-save]');if(!b)return;const say=x=>{$('said').textContent=x};
  if(!saver){say(`Saving is not possible in this view. The file lies beside this page as ${b.dataset.save}.`);return}
  try{const r=await fetch(b.dataset.save);if(!r.ok)throw 0;await saver.save({filename:b.dataset.name,data:await r.text()});say(`${b.dataset.name} saved.`)}catch(x){say(`${b.dataset.name} was not saved.`)}
};

// ---------- the state of the viewer ----------
let T={movements:[],files:[]},M=null,A=null,lists={},which='B',chosen=null,side=0,t=0,dur=1,rate=60,run=!calm,speed=1,before=null,stop=null,busy=true,wish=0;
const own=new Set(),rows=new Map(),list=()=>lists[which]||{touches:[],weight:[],eyes:[]};
const say=x=>{$('load').hidden=!x;$('load').textContent=x||''},label=()=>{$('play').textContent=run?'Pause':'Play'},setSpeed=v=>{speed=v;press($('speed'),v)};

// ---------- the chart of touches ----------
/** what a stretch says: its own words, or its target when that is a word and not a place */
const words=(x,field)=>String(x.words||(Array.isArray(x[field])?'a point':x[field])||'');
const thingsOf=L=>Array.isArray(L.things)?L.things.map(o=>typeof o==='string'?o:o.words?`${o.name}: ${o.words}`:o.name+(o.kg?`, ${o.kg} kg`:'')).filter(Boolean):Object.entries(L.things||{}).map(([k,v])=>`${k}: ${typeof v==='string'?v:JSON.stringify(v)}`);
function chart(){
  const L=list(),pc=x=>(100*clamp(x/dur,0,1)).toFixed(3)+'%',two=new Set([...L.touches,...(L.weight||[]),...(L.eyes||[])].map(x=>x.who)).size>1||(A?.ways[0]?.people.length>1);
  const names=A?.ways[0]?.people.map(p=>p.name)||[],who=n=>[two?el('i',{class:'who who'+(names.indexOf(n)===1?1:0),'aria-hidden':'true'}):null,n],now=()=>el('i',{class:'now'});
  const step=dur>14?5:dur>7?2:1,ticks=[];for(let s=0;s<=dur-.12*step||s===0;s+=step)ticks.push(el('i',{style:`left:${pc(s)}`},s?String(s):'0 s'));
  const pick=lists.C&&lists.B?el('div',{class:'set',id:'lists',role:'group','aria-label':'Which list of touches'},['B','C'].map(v=>el('button',{type:'button','data-v':v,'aria-pressed':String(v===which)},`List of ${v}`))):null;
  rows.clear();for(const x of L.touches)rows.set(x.id,x);
  const touch=x=>el('button',{type:'button',class:'row','data-touch':x.id,'aria-pressed':String(chosen?.id===x.id)},el('span',{class:'txt'},el('b',{},x.patch),` on ${x.on}`,el('span',{class:'soft'},who(x.who),`${x.does?', '+x.does:''}, ${sec(x.from)} to ${sec(x.to)} s`,el('em',{class:'again'}))),el('span',{class:'track'},el('i',{class:'bar',style:wide(x)}),now()));
  // touches the machine added by itself (every stand of a sole) share a row for each patch: one bar a touch
  const lone=[],many=new Map();for(const x of L.touches)if(x.by==='machine'){const k=[x.who,x.patch,x.on].join('|');many.set(k,[...(many.get(k)||[]),x])}else lone.push(x);
  const group=xs=>el('button',{type:'button',class:'row','data-many':xs.map(x=>x.id).join(' ')},el('span',{class:'txt'},el('b',{},xs[0].patch),` on ${xs[0].on}`,el('span',{class:'soft'},who(xs[0].who),`${xs[0].does?', '+xs[0].does:''}, ${xs.length>1?xs.length+' times':sec(xs[0].from)+' to '+sec(xs[0].to)+' s'}`,el('em',{class:'again'}))),el('span',{class:'track'},xs.map(x=>el('i',{class:'bar','data-of':x.id,style:wide(x)})),now()));
  const wide=x=>`left:${pc(x.from)};width:${(100*(clamp(x.to,0,dur)-clamp(x.from,0,dur))/dur).toFixed(3)}%`;
  const parts=(key,word,field,part)=>{const by=new Map();for(const x of L[key]||[])by.set(x.who,[...(by.get(x.who)||[]),x]);return[...by].map(([n,xs],i)=>{const id=`${key}-${i}`;rows.set(id,{id,who:n,part});return el('button',{type:'button',class:'row parts','data-touch':id,'aria-pressed':String(chosen?.id===id)},el('span',{class:'txt'},el('b',{},word),el('span',{class:'live'}),el('span',{class:'soft'},who(n),el('em',{class:'again'}))),el('span',{class:'track'},xs.map(x=>el('span',{class:'part','data-a':x.from,'data-b':x.to,title:words(x,field),style:wide(x)},words(x,field))),now()))})};
  $('chart').replaceChildren(...[el('div',{class:'head'},pick||el('div',{},'Touches'),el('div',{class:'track'},ticks)),...lone.map(touch),...[...many.values()].map(group),L.touches.length?null:el('p',{class:'soft none'},'The list of touches is not here yet.'),...parts('weight','Weight','on','feet'),...parts('eyes','Eyes','at','head')].filter(Boolean));
  $('chart').style.setProperty('--sec',(100*step/dur).toFixed(3)+'%');hint();tick(true);
}
let shown='';
function tick(force){
  const c=`${t.toFixed(2)} s`;if(c===shown&&!force)return;shown=c;$('clock').textContent=c;if(document.activeElement!==$('seek')||run||force)$('seek').value=t;$('chart').style.setProperty('--x',clamp(t/dur,0,1).toFixed(5));
  for(const r of document.querySelectorAll('.parts')){let on=null;for(const p of r.querySelectorAll('.part')){const here=t>=+p.dataset.a-1e-6&&t<+p.dataset.b;p.classList.toggle('on',here&&!on);if(here&&!on)on=p}const live=r.querySelector('.live'),x=on?': '+on.textContent:'';if(live.textContent!==x)live.textContent=x}
}
function hint(){
  for(const r of document.querySelectorAll('[data-touch],[data-many]')){const ids=(r.dataset.touch??r.dataset.many).split(' '),on=!!chosen&&ids.includes(chosen.id);r.setAttribute('aria-pressed',String(on));r.querySelector('.again').textContent=on&&A?'. Press again: other side':'';for(const b of r.querySelectorAll('.bar'))b.classList.toggle('on',on&&(b.dataset.of||chosen.id)===chosen.id)}
  $('near').textContent=!chosen?'':chosen.part?(chosen.part==='head'?`Eyes: ${chosen.who}`:`Near: ${chosen.part} of ${chosen.who}`):`Near: ${chosen.patch} on ${chosen.on}`;$('turn').hidden=$('whole').hidden=!chosen;for(const b of $('eye').querySelectorAll('[data-v]'))b.hidden=!!chosen;
}

// ---------- looking at a touch ----------
/** where the touch sits in a way: its own spot, else that of the same touch in the list the way was made with, else the same place on the body carried over from a way that has it */
function pathOf(x){
  const listOf=w=>w.id==='C'&&lists.C?'C':'B',same=(L,y)=>(L?.touches||[]).filter(z=>z.who===y.who&&z.patch===y.patch).sort((a,b)=>Math.abs(a.from-y.from)-Math.abs(b.from-y.from))[0];
  const idIn=w=>{if(listOf(w)===which)return w.spots[x.id]?x.id:null;const z=same(lists[listOf(w)],x);return z&&w.spots[z.id]?z.id:null};
  return w=>{
    const id=idIn(w);if(id)return w.spots[id];
    const o=A.ways.find(v=>listOf(v)===which&&v.spots[x.id])||A.ways.find(v=>v.spots[x.id]);if(!o)return w.paths.get('whole');
    const p=o.person(x.who),h=o.hold(p,x.from*rate,o.spot(x.id,x.from*rate));return w.carried(w.person(x.who),h.b,h.off);
  };
}
function look(x,s){
  const key=which+':'+x.id;A.sight(x.part==='head'?x.who:null);
  if(x.part){                                                                    // the feet from near; for the eyes the whole body, so that what they look at is in the picture
    const who=A.ways[0].person(x.who),head=x.part==='head',path=w=>{const p=w.person(x.who),S=w.trail(p,x.part);if(head)for(let i=0;i<w.frames;i++){const f=w.facing(p,i,['l_eye','r_eye'])*Math.PI/180;S[3*i]+=.32*Math.sin(f);S[3*i+1]-=.38;S[3*i+2]+=.32*Math.cos(f)}return S};
    A.near(key,{path,time:t,side:s,dist:head?3.1:1.5,flank:{who,by:head?['l_eye','r_eye']:undefined,el:head?8:14}},calm);return;
  }
  const big=!/hand|palm|finger|thumb|wrist|sole|heel|foot/.test(x.patch),when=x.key>=x.from&&x.key<=x.to?x.key:(x.from+Math.min(x.to,x.from+1))/2;
  A.near(key,{path:pathOf(x),time:clamp(when,0,dur),look:x.look||A.ways.map(w=>w.look[x.id]).find(Boolean)||null,side:s,dist:big?.8:.6,round:big?.14:.075},calm);
}
/** a row of the chart was pressed; at: the stretch of it that was hit */
function touch(id,at){
  const x=rows.get(id);if(!x)return;const go=at&&!(t>=at.from-.001&&t<at.to);                                   // a stretch at another time: go there first
  if(chosen?.id===id){if(!go)side=1-side}else{if(!chosen)before={speed,...(A?.what?A.state():{})};chosen=x;side=0}
  if(x.part&&go){t=clamp(at.from+.02,0,dur);stop=null}
  hint();address();if(!A||busy)return;look(x,side);
  if(!x.part){
    if(calm){t=clamp(x.from+.15,0,dur);run=false;stop=null}
    else{t=clamp(x.from-.4,0,dur);setSpeed(.25);run=true;stop=clamp(Math.min(x.from+1,x.to),0,dur)}
  }
  label();tick(true);const r=$('stage').getBoundingClientRect();if(r.top<-2||r.bottom>innerHeight+2)$('stage').scrollIntoView({behavior:calm?'auto':'smooth',block:r.top<0?'start':'nearest'});
}
/** which touch of a row that holds many: the one next to the time that was hit; else the one that is seen now, or the next one */
function oneOf(ids,at){
  const xs=ids.map(id=>rows.get(id)),off=(x,s)=>Math.max(x.from-s,s-x.to,0);if(at!=null)return xs.reduce((a,b)=>off(b,at)<off(a,at)?b:a).id;
  if(xs.includes(chosen)&&t>=chosen.from-.45&&t<=chosen.to+.01)return chosen.id;return(xs.find(x=>x.to>t)||xs[0]).id;
}
function other(){if(!chosen||!A)return;side=1-side;look(chosen,side)}
/** back to whole bodies: as they were seen before the touch, or from az, el */
function whole(az,el){const b=before;chosen=before=stop=null;side=0;hint();address();if(b)setSpeed(b.speed);A?.sight(null);if(A?.ways.length)A.view(az??b?.az??A.state().az,el??clamp(b?.el??10,4,80),calm)}
const address=()=>{try{history.replaceState(null,'','#'+M.id+(chosen?'--'+chosen.id:''))}catch(e){}};

// ---------- choosing a movement ----------
/** one column for each way where there is room; two by two, or below each other, where there is not */
function layout(){
  if(!A)return;const W=$('c').clientWidth,H=$('c').clientHeight,n=A.ways.length;if(!n||!W)return;
  const small=W<640,band=small?26:32,gap=3,cols=small?(n===1?1:2):n===4&&W<900?2:n,rows=Math.ceil(n/cols),h=(H-gap*(rows-1))/rows,cells=[];
  for(let i=0;i<n;i++){const r=Math.floor(i/cols),alone=i===n-1&&n%cols===1&&cols>1,w=alone?W:(W-gap*(cols-1))/cols,x=alone?0:(i%cols)*(w+gap),y=r*(h+gap);cells.push({x,y:y+band,w,h:h-band});const d=$('names').children[i];if(d)d.style.cssText=`left:${x}px;top:${y}px;width:${w}px`}
  A.fit(cells,A.room.R.getPixelRatio());
}
async function choose(id,touchId){
  const m=T.movements.find(x=>x.id===id);if(!m)return;const turn=++wish;M=m;busy=true;chosen=null;side=0;stop=null;if(before){setSpeed(before.speed);before=null}
  $('tabs').querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===id)));say('Loading the movement');address();
  const get=async u=>{try{return await readJson(u)}catch(e){return null}},ways=m.ways||[],d=`data/${encodeURIComponent(id)}/`;
  const[b,c]=await Promise.all([get(d+'touches.json'),ways.some(w=>w.id==='C')&&ownList(m)!==false?get(d+'C/touches.json'):null]);if(turn!==wish)return;
  const good=L=>L?{...L,touches:L.touches||[]}:null;lists={B:good(b),C:good(c)};which=lists.B?'B':lists.C?'C':'B';if(lists.C&&!own.has(id)){own.add(id);files()}
  dur=m.seconds||1;t=0;$('seek').max=dur;chart();const things=thingsOf(list()).map(x=>x[0].toUpperCase()+x.slice(1)+'.').join(' ');const hidden=(list()?.guessed||[]).map(g=>`Hidden in the film, so guessed: ${g.who}'s ${g.limb}, ${g.from} to ${g.to} s.`).join(' ');$('from').textContent=[m.source?`From ${m.source}.`:'',things,hidden].filter(Boolean).join(' ');
  if(!A){busy=false;say('The figures could not start: this browser shows no 3D here. The list of touches, the table and the files below still work.');return}
  let n=0,last=0;const got=await A.load(ways.map(w=>({id:w.id,url:`${d}${encodeURIComponent(w.id)}/move.json`})),k=>{n+=k;const now=performance.now();if(now-last>120&&turn===wish){last=now;say(`Loading the movement, ${(n/1e6).toFixed(1)} MB`)}}).catch(e=>{console.warn(e.message);return turn===wish?[]:null});
  if(!got||turn!==wish)return;
  if(!got.length){say('The figures of this movement did not load. Press it again, or another one.');return}
  const missing=ways.filter(w=>!got.some(g=>g.id===w.id)).map(w=>letter(w)||'other body');
  $('names').replaceChildren(...A.ways.map(w=>{const x=ways.find(y=>y.id===w.id);return el('div',{},letter(x)?el('b',{},x.id):null,el('span',{},nameOf(x)))}));
  rate=A.rate;dur=A.last/rate;$('seek').max=dur;run=!calm;label();layout();A.view(A.front+34,10,true);busy=false;chart();say(missing.length?`Not here yet: ${missing.join(', ')}`:'');
  const want=touchId||chosen?.id;chosen=null;if(want)touch(want);else hint();                                    // a touch may have been pressed while the figures were loading
}
const start=()=>{const[id,x]=location.hash.slice(1).split('--');return[T.movements.some(m=>m.id===id)?id:T.movements[0]?.id,x]};

// ---------- what is pressed ----------
$('tabs').onclick=e=>{const b=e.target.closest('[data-v]');if(b)choose(b.dataset.v)};
$('table').onclick=e=>{const b=e.target.closest('[data-go]');if(b){choose(b.dataset.go);$('viewer').scrollIntoView({behavior:calm?'auto':'smooth'})}};
$('play').onclick=()=>{run=!run;stop=null;if(run&&t>=dur)t=0;label()};
$('seek').oninput=()=>{t=+$('seek').value;run=false;stop=null;label()};
$('speed').onclick=e=>{const b=e.target.closest('[data-v]');if(b){setSpeed(+b.dataset.v);if(before)before.speed=speed}};
$('eye').onclick=e=>{const v=e.target.closest('[data-v]')?.dataset.v;if(v&&A?.ways.length){const az={front:0,side:90,behind:180,above:0}[v];whole(A.front+az,v==='above'?80:8);press($('eye'),v)}};
$('turn').onclick=other;$('whole').onclick=()=>whole();
$('chart').onclick=e=>{
  const l=e.target.closest('#lists [data-v]');if(l){if(l.dataset.v!==which){which=l.dataset.v;if(chosen)whole();chart();document.querySelector(`#lists [data-v="${which}"]`).focus()}return}
  const b=e.target.closest('[data-touch],[data-many]');if(b){
    if(b.dataset.many){const k=b.querySelector('.track').getBoundingClientRect(),hit=e.detail>0&&e.clientX>=k.left-6&&e.clientY>=k.top-6&&e.clientY<=k.bottom+6;touch(oneOf(b.dataset.many.split(' '),hit?(e.clientX-k.left)/k.width*dur:null))}
    else{const p=e.target.closest('.part');touch(b.dataset.touch,p&&{from:+p.dataset.a,to:+p.dataset.b})}
    if(e.detail>0)b.blur();                                                                                    // after a mouse press Space plays and pauses again
  }
};
$('c').addEventListener('pointerdown',()=>press($('eye'),''));$('c').addEventListener('wheel',()=>press($('eye'),''),{passive:true});
addEventListener('hashchange',()=>{const[id,x]=start();if(id&&(id!==M?.id||x&&x!==chosen?.id)){if(id===M?.id)touch(x);else choose(id,x)}});
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key,tag=e.target.tagName;
  if(k===' '){if(/BUTTON|A|SUMMARY|SELECT/.test(tag))return;e.preventDefault();$('play').click()}
  else if(k==='ArrowRight'||k==='ArrowLeft'){e.preventDefault();run=false;stop=null;label();const d=k==='ArrowRight'?1:-1,r=Math.round(t*rate);t=clamp((r+d*(e.shiftKey?5:1))/rate,0,dur);tick(true)}
  else if(A?.ways.length){const f={'+':.85,'=':.85,'-':1/.85}[k],a={a:-10,d:10}[k.toLowerCase()];if(f)A.come(f);else if(a)A.turnBy(a,0);if(f||a)press($('eye'),'')}
});

// ---------- begin ----------
try{T=await readJson('data/table.json')}catch(e){say('The list of movements did not load. Load the page again.');throw e}
$('tabs').replaceChildren(...T.movements.map(m=>el('button',{type:'button','data-v':m.id,'aria-pressed':'false'},m.title)));table(T);files();
fetch('REPORT.md').then(r=>r.ok?r.text():Promise.reject()).then(x=>report(x,$('report'))).catch(()=>{$('report').textContent='The report is not here yet.'});
// how fine the picture is while it moves: dots for each css pixel, and whether creases are darkened. The first one the machine can do 30 times a second is used
const best=Math.min(devicePixelRatio||1,2),one=Math.min(1,best),grades=[[best,true]];for(let r=best*.75;r>1.1;r*=.75)grades.push([r,true]);if(best>1)grades.push([1,true]);grades.push([one,false],[.75*one,false]);
let grade=0,fine=true;
try{A=new Stage($('c'));A.fine(...grades[0])}catch(e){A=null;$('viewer').classList.add('flat')}
await choose(...start());
if(A){
  let then=performance.now(),sum=0,count=-12,still=0,seen=true;
  new ResizeObserver(layout).observe($('stage'));new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting}).observe($('stage'));
  const loop=now=>{
    requestAnimationFrame(loop);const gap=(now-then)/1000,dt=Math.min(.1,gap);then=now;if(busy||!seen||!A.ways.length)return;
    if(run){t+=dt*speed;if(stop!=null&&t>=stop){t=stop;stop=null;run=false;label()}else if(t>dur)t=0}
    const drawn=A.frame(t*rate,dt);tick();
    if(drawn){
      still=0;if(fine&&grade){fine=false;A.fine(...grades[grade])}
      if(gap<1.5&&++count>0){sum+=gap;if(count>=(sum>1.6?6:40)){if(sum/count>.036&&grade<grades.length-1){grade++;fine=false;A.fine(...grades[grade])}sum=count=0}}
    }else if(grade&&!fine&&(still+=gap)>.25){fine=true;A.fine(...grades[0]);A.frame(t*rate,0);count=-2;sum=0}          // at rest: one picture as fine as it can be
    if(!window.scene)window.scene={stage:A,get list(){return list().touches},get t(){return t},set t(x){t=clamp(x,0,dur);run=false;stop=null;label();tick(true)},get state(){return{movement:M.id,which,chosen:chosen?.id,side,t,run,speed,grade,fine,dur}}};
  };
  requestAnimationFrame(loop);
}
