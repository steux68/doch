/* 11.12. Pfeile & Kästen wie „Sehen“. Eigene Pfeile ohne Text, die die vorhandenen Knöpfe auslösen. */
(function(){
 const $=id=>document.getElementById(id),app=document.querySelector('.app');if(!app)return;
 const P='<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/></svg>',
       Z='<svg viewBox="-12 -12 24 24" aria-hidden="true"><path transform="rotate(180)" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/></svg>';
 const da=e=>!!e&&e.getClientRects().length>0&&e.getBoundingClientRect().height>0;
 const usable=b=>!!b&&!b.hidden&&!b.disabled;
 function set(el,k,v){if(el[k]!==v)el[k]=v;}
 /* Pfeile an ein Element hängen */
 function nav(el,prev,next,num,pre){
  pre=pre||'';let l=el.querySelector(':scope>.sx-l'),r=el.querySelector(':scope>.sx-r'),n=el.querySelector(':scope>.sx-n');
  if(!l){l=document.createElement('button');l.type='button';l.className='sx-a sx-l';l.innerHTML=Z;l.setAttribute('aria-label','Zurück');el.appendChild(l);}
  if(!r){r=document.createElement('button');r.type='button';r.className='sx-a sx-r';r.innerHTML=P;r.setAttribute('aria-label','Weiter');el.appendChild(r);}
  if(!n){n=document.createElement('span');n.className='sx-n';el.appendChild(n);}
  el.classList.add('sx-q');
  set(l,'disabled',!usable(prev));set(r,'disabled',!usable(next));
  l.onclick=e=>{e.stopPropagation();usable(prev)&&prev.click();setTimeout(run,30);};
  r.onclick=e=>{e.stopPropagation();usable(next)&&next.click();setTimeout(run,30);};
  if(n.dataset.n!==num)n.dataset.n=num;
 }
 function weg(keep){document.querySelectorAll('#topic .sx-q').forEach(el=>{if(el===keep)return;el.querySelectorAll(':scope>.sx-a,:scope>.sx-n').forEach(x=>x.remove());el.classList.remove('sx-q');});}
 function fallbackRow(){let row=$('sxRow');if(!row){row=document.createElement('div');row.id='sxRow';$('seg').after(row);}return row;}
 /* FARBEN nur zeigen, wenn auf der Seite wirklich ein Wort gefaerbt ist (Legende verspricht sonst Farben, die es nicht gibt) */
 /* Farbe nach der Antwort (12.12.): nur wo das Lückenwort ganz einer Legendenfarbe entspricht */
 const GAPK={konn:'k',dopp:'k',konn2:'k',vprep:'k',mpart:'k',fokus:'k',anprep:'k'};
 function aktFrage(){try{return MC.list[MC.i];}catch(e){return null;}}
 function farbF(q){const f=q&&window.FARB&&window.FARB[q.s];return f==='-'?[]:f?f.split(' ').map(x=>{const [w,c]=x.split('>');return [w.replace(/~/g,' '),c];}):null;}
 const FK=['k','v','ng','x','r','a','s','nom','akk','dat','gen'];
 function satzFarbe(F,an){
  const tx=$('tx');if(!tx||tx.dataset.fd===(an?'1':'0')&&tx.dataset.fq===aktFrage().s)return;
  if(!an)return;
  tx.dataset.fq=aktFrage().s;tx.dataset.fd='1';
  F.forEach(([w0,c])=>{const gap=$('gap'),h=w0.match(/^(.*)#(\d+)$/),w=h?h[1]:w0,nr=h?+h[2]:0;
   if(!nr&&gap&&gap.textContent.trim()===w&&!gap.dataset.fc){gap.dataset.fc='1';return;}
   const re=new RegExp('(^|[^A-Za-zÄÖÜäöüß])('+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![A-Za-zÄÖÜäöüß])','g');
   const wk=document.createTreeWalker(tx,NodeFilter.SHOW_TEXT);let n,k=0;
   /* #n = n-tes Vorkommen im Satz ohne Lücke (z. B. rechts vom Pfeil); ohne #n das erste noch nicht gefärbte */
   while((n=wk.nextNode())){const p=n.parentNode;if(p.closest&&(p.closest('#gap')||p.closest('#sxKey')))continue;const inWt=!!(p.closest&&p.closest('.wt'));
    if(!nr&&inWt)continue;re.lastIndex=0;let m,hit=null;
    while((m=re.exec(n.textContent))){if(!nr){hit=m;break;}if(++k===nr){hit=inWt?null:m;break;}}
    if(nr&&k>=nr&&!hit)break;if(!hit)continue;
    const i=hit.index+hit[1].length,mid=n.splitText(i);mid.splitText(w.length);const sp=document.createElement('span');sp.className='wt '+c;mid.parentNode.replaceChild(sp,mid);sp.appendChild(mid);break;}});
 }
 function gapFarbe(){
  const gap=$('gap');if(!gap)return;const q=aktFrage(),game=q&&app.dataset.mode==='game',F=game&&farbF(q),
   gt=gap.textContent.trim(),fe=F&&F.find(x=>x[0]===gt),kl=F?(fe?fe[1]:null):(game&&GAPK[q.t]),an=!!(kl&&MC.done&&gt);
  FK.forEach(c=>{if(c!==kl&&gap.classList.contains(c))gap.classList.remove(c);});
  [['wt',an],[kl||'k',an],['sx-gf',an]].forEach(([c,on])=>{if(gap.classList.contains(c)!==on)gap.classList.toggle(c,on);});
  if(F&&MC.done&&gt)satzFarbe(F,true);
 }
 function farbig(){if(!da($('ttl')))return true;return [...document.querySelectorAll('#stage .wt,#stage mark,#panel .wt,#panel mark')].some(e=>da(e)&&!e.closest('#lg')&&!e.closest('#sxRows')&&!e.closest('#sxKey'));}
 /* Kopfkasten & Zeilen im Spiel */
 function kasten(){
  const sr=$('srow'),gc=sr?[...sr.querySelectorAll('.gc')]:[],gm=sr?sr.querySelector('.gm'):null,gs=sr?sr.querySelectorAll('.gs b'):[];
  const on=app.dataset.mode==='game'&&(gc.length>0||!!gm)&&gs.length>=3&&da($('gqpop'));app.classList.toggle('sx-on',on);
  let t=$('sxTop'),rows=$('sxRows');
  if(!on){if(rows)rows.remove();if(t)t.remove();weiterKnopf(false);return;}
  if(!t){t=document.createElement('div');t.id='sxTop';t.innerHTML='<div><span>Fragen</span><select id="sxN" aria-label="Anzahl Fragen"></select></div><div><span>Modus</span><select id="sxM" aria-label="Modus: wählen oder tippen"><option value="0">Wählen</option><option value="1">Tippen</option></select></div><div><span>Punkte</span><b id="sxP"></b></div>';
   sr.after(t);
   $('sxN').onchange=e=>{const b=[...$('srow').querySelectorAll('.gc')].find(x=>x.textContent.trim()===e.target.value);b&&b.click();};
   $('sxM').onchange=e=>{const b=$('srow').querySelector('.gm');if(b&&String(+(b.getAttribute('aria-pressed')==='true'))!==e.target.value)b.click();};}
  t.classList.toggle('sx-ohne',!gc.some(b=>b.textContent.trim()));
  const sel=$('sxN'),vals=gc.map(b=>b.textContent.trim()).join();
  if(sel.dataset.v!==vals){sel.dataset.v=vals;sel.innerHTML=gc.map(b=>'<option>'+b.textContent.trim()+'</option>').join('');}
  const cur=gc.find(b=>b.getAttribute('aria-pressed')==='true'||/\b(on|act|active|sel)\b/.test(b.className));
  if(cur&&document.activeElement!==sel)set(sel,'value',cur.textContent.trim());
  set($('sxM'),'disabled',!gm);if(gm&&document.activeElement!==$('sxM'))set($('sxM'),'value',String(+(gm.getAttribute('aria-pressed')==='true')));
  const p=gs[0].textContent,noch0=!+((gs[0].nextSibling&&gs[0].nextSibling.textContent.match(/\d+/))||p.match(/\d+$/)||[0])[0];   /* 24.12.: keine Nullen, solange nichts beantwortet ist */
  set($('sxP'),'textContent',noch0?'–':p.includes('/')?p:p+' / '+(gs[0].nextSibling?(gs[0].nextSibling.textContent.match(/\d+/)||['0'])[0]:'0'));
  const panel=$('panel');
  if(!rows){rows=document.createElement('div');rows.id='sxRows';rows.innerHTML='<div class="sx-reg"><span class="sx-k">Regel</span><button type="button">ansehen →</button></div><div><span class="sx-k">Stand</span><span id="sxS"></span><button type="button" class="sx-neu">Neue Runde</button></div><div class="sx-far"><span class="sx-k">Farben</span><span class="sx-f"></span></div>';
   panel.appendChild(rows);
   rows.querySelector('.sx-reg button').onclick=()=>$('mTheo').click();
   rows.querySelector('.sx-neu').onclick=()=>{const b=$('srow').querySelector('.gn');b&&b.click();};}
  if([...panel.children].filter(x=>x.id!=='sxW').pop()!==rows)panel.appendChild(rows);
  set(rows.querySelector('.sx-reg'),'hidden',!da($('mTheo'))||!!$('panel').querySelector('.wxl'));
  const s=noch0&&!+gs[2].textContent?'–':noch0?'Beste '+gs[2].textContent:'Serie '+gs[1].textContent+' · Beste '+gs[2].textContent;set($('sxS'),'textContent',s);
  const lg=sr.querySelector('.lg'),f=rows.querySelector('.sx-f');
  if(lg){let h=lg.innerHTML;const q=aktFrage(),gm=q&&app.dataset.mode==='game',F=gm&&farbF(q),kl=F?F.map(x=>x[1]):(gm&&GAPK[q.t]?[GAPK[q.t]]:null);
   if(kl){const d=document.createElement('div');d.innerHTML=h;[...d.children].forEach(x=>{if(x.classList.contains('lgc')){if(!kl.some(c=>x.classList.contains(c)))x.remove();return;}[...x.querySelectorAll('.wt')].forEach(b=>{if(!kl.some(c=>b.classList.contains(c)))b.remove();});[...x.childNodes].forEach(n=>{if(n.nodeType===3&&/^[\s+]*$/.test(n.textContent))n.remove();});if(!x.querySelector('.wt'))x.remove();});h=d.innerHTML;}
   if(f.dataset.h!==h){f.dataset.h=h;f.innerHTML=h;}}
  set(rows.querySelector('.sx-far'),'hidden',app.dataset.mode==='game'||!lg||!lg.textContent.trim()||!farbig());
  schluessel(f);weiterKnopf(true);
  if(window.artTipp)window.artTipp(rows);
 }
 /* 23.12. (Steuart): großer „Weiter“-Knopf unter den Zeilen, für den Daumen; nur nach der Antwort. Löst denselben Knopf aus wie der Pfeil oben */
 function weiterKnopf(on){
  /* „Noch eine Runde“ steht im Panel & gehört nur zur Ergebnisseite */
  const wn=$('wNew');if(wn&&!(app.dataset.mode==='game'&&document.querySelector('.stage.res')))wn.remove();
  let w=$('sxW');const next=$('gnE'),zeigen=on&&typeof MC!=='undefined'&&!!MC&&!!MC.done&&usable(next)&&!document.querySelector('.stage.res');
  if(!zeigen){if(w)w.remove();return;}
  const panel=$('panel');
  if(!w){w=document.createElement('button');w.type='button';w.id='sxW';w.className='wbig';w.innerHTML='<span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12H22M17 7l5 5-5 5"/></svg>';
   w.onclick=()=>{const n=$('gnE');if(usable(n))n.click();const sc=$('gqpop');if(sc)sc.scrollTop=0;setTimeout(run,30);};}
  if(panel.lastElementChild!==w)panel.appendChild(w);
  set(w.firstChild,'textContent',/Ergebnis/.test(($('bW')||{}).textContent||'')?'Ergebnis':'Weiter');
 }
 /* Kleiner Farbschlüssel direkt unter dem Satz (12.12., Steuart: immer in der Nähe, auch bei Farbschwäche); erst nach der Antwort, nur die Farben dieses Satzes */
 function schluessel(f){
  const tx=$('tx'),zeigen=!!(tx&&f&&MC.done&&app.dataset.mode==='game'&&f.textContent.trim()&&farbig());let k=$('sxKey');
  if(!zeigen){if(k)k.remove();return;}
  if(!k||k.parentNode!==tx){if(k)k.remove();k=document.createElement('div');k.id='sxKey';k.setAttribute('aria-label','Farbschlüssel');tx.appendChild(k);}
  /* 23.12. (Steuart): nicht das Musterwort der Legende („weil“), sondern das Wort aus diesem Satz („ob“) */
  const W=[...tx.querySelectorAll('.wt')].filter(e=>!e.closest('#sxKey')&&da(e)),h=f.innerHTML+'|'+W.map(e=>e.className+e.textContent).join('|');
  if(k.dataset.h!==h){k.dataset.h=h;k.innerHTML=f.innerHTML;const frei=W.slice(),art=e=>['k','v','x','r','a','s','ng'].find(c=>e.classList.contains(c));
   k.querySelectorAll(':scope>span').forEach(sp=>{const B=[...sp.querySelectorAll('b.wt')];if(!B.length)return;
    const sep=B[1]&&B[0].nextSibling?B[0].nextSibling.textContent:' ',ende=B[B.length-1].nextSibling?B[B.length-1].nextSibling.textContent:'',gut=[];
    B.forEach(b=>{const i=frei.findIndex(e=>art(e)===art(b));if(i<0)return;b.textContent=frei.splice(i,1)[0].textContent.replace(/[.,!?;:]+$/,'').trim();gut.push(b);});
    if(!gut.length){sp.remove();return;}
    sp.textContent='';gut.forEach((b,i)=>{if(i)sp.append(sep);sp.append(b);});sp.append(ende);});}
 }
 function artikel(){
  const o=document.querySelector('#panel .opts.gen'),w=o&&[...o.children].map(b=>b.textContent.replace(/[^a-zäöü]/gi,'')).join(' ')==='der die das';
  let band=$('sxBand');
  if(app.dataset.mode==='game'&&w){if(!band){band=document.createElement('div');band.id='sxBand';band.innerHTML='<span>Maskulin</span><span>Feminin</span><span>Neutrum</span>';}if(o.previousElementSibling!==band)o.before(band);}
  else if(band)band.remove();
 }
 function fallFarbe(){ /* richtige Antwort in der Farbe der Lücke */
  const gap=$('gap'),ok=document.querySelector('#panel .opts:not(.gen) .opt.ok');if(!ok||!gap||gap.classList.contains('sx-gf'))return;
  const c=getComputedStyle(gap).backgroundColor;if(c&&c!=='rgba(0, 0, 0, 0)'&&ok.dataset.sx!==c){ok.dataset.sx=c;ok.style.setProperty('background',c,'important');}
 }
 /* Feste Plätze (11.12., Steuart: Pfeile bleiben immer an derselben Stelle) – Maße wie auf „Sehen“ */
 const ZEILE={kasten:100,frage:162,aktion:280,antwort:324};
 function pin(e,y){
  if(!e||!da(e))return;let sc=window.scrollY;for(let p=e.parentElement;p;p=p.parentElement)sc+=p.scrollTop||0;
  const m=parseFloat(getComputedStyle(e).marginTop)||0,top=e.getBoundingClientRect().top+sc-app.getBoundingClientRect().top-window.scrollY;
  const neu=Math.max(0,Math.round((y-(top-m))*2)/2);
  if(Math.abs(neu-m)>.6)e.style.setProperty('margin-top',neu+'px','important');
 }
 function thema(m){
  let box=$('sxThema'),text='';
  if(m==='learn'){const bd=$('bd');text=bd?bd.textContent.trim():'';const sk=document.querySelector('#stage .story .sk');if(T==='satz'&&SB[idx])text=SB[idx].topic;/* 29.12.: Name der Karte statt Niveau */if(!text&&sk)text=sk.textContent.trim();}
  else{const t=document.querySelector('#stage .sbtag');if(t)text=[...t.children].map(x=>x.textContent.trim()).join(' · ');}
  if(!text&&$('ttl'))text=$('ttl').textContent.trim();
  if(!box){box=document.createElement('div');box.id='sxThema';box.innerHTML='<div><span></span><b></b></div>';$('seg').after(box);}
  if($('seg').nextElementSibling!==box)$('seg').after(box); /* der Kasten steht immer direkt unter dem Schieber */
  set(box.querySelector('span'),'textContent',m==='learn'?'Thema':'Aufgabe');set(box.querySelector('b'),'textContent',text);
  return box;
 }
 function lege(el,m){
  const fest=!!el&&!(el.id==='sxRow'&&el.dataset.eigen==='1');app.classList.toggle('sx-fest',fest);
  let box=$('sxThema');
  const braucht=fest&&(m==='learn'||!!document.querySelector('#stage .sbq'));
  if(braucht)box=thema(m);else if(box){box.remove();box=null;}
  if(!fest)return;
  pin(box||($('sxTop')&&da($('sxTop'))?$('sxTop'):null),ZEILE.kasten);
  /* lange Sätze: kleinere Schrift statt verschobener Pfeile */
  const key=el.textContent+'|'+innerWidth;
  if(el.dataset.sxk!==key){el.dataset.sxk=key;el.classList.remove('sx-klein');
   el.style.setProperty('display','flow-root','important');el.style.setProperty('height','auto','important');el.style.setProperty('max-height','none','important');el.style.setProperty('min-height','0','important');
   const zuHoch=el.offsetHeight-16>96;['display','height','max-height','min-height'].forEach(p=>el.style.removeProperty(p));if(zuHoch)el.classList.add('sx-klein');}
  pin(el,ZEILE.frage);
  if(m==='game'){const o=document.querySelector('#panel .opts');if(o){const band=$('sxBand');pin(o.classList.contains('gen')?null:o,ZEILE.aktion);if(band)pin(band,ZEILE.antwort);}}
 }
 /* Bausteine: Stufe im Kasten (‹ ›), runde Pfeile & Nummer neben der Aufgabe, an derselben Stelle wie überall */
 function bausteine(){
  const pop=$('bzPop');if(!pop||pop.hidden)return;
  const mod=pop.querySelector('#p-bau [data-mod]:not([hidden])'),reihe=mod&&mod.querySelector(':scope>.bzk.wpz');
  pop.classList.toggle('sx-bz',!!reihe);if(!reihe)return;
  let b=mod.querySelector(':scope>.sx-bzn');
  if(!b){b=document.createElement('div');b.className='sx-bzn';b.innerHTML='<button type="button" class="sx-a sx-l" aria-label="Voriger Satz">'+Z+'</button><button type="button" class="sx-a sx-r" aria-label="Nächster Satz">'+P+'</button><span class="sx-n"></span>';reihe.after(b);
   /* ein Pfeilpaar für Satzbau & Zeiten (die schwarzen im Kasten entfallen): vor & zurück, wie das Wischen */
   const schritt=d=>{const o=mod.bzSchritt?mod:$('p-bau');if(o&&o.bzSchritt)o.bzSchritt(d);setTimeout(bausteine,60);};
   b.querySelector('.sx-l').onclick=()=>schritt(-1);b.querySelector('.sx-r').onclick=()=>schritt(1);}
  const n=$('bzNum').textContent,s=b.querySelector('.sx-n');if(s.dataset.n!==n)s.dataset.n=n;
 }
 function run(){
  try{
  const m=app.dataset.mode,topic=$('topic');
  {const g=$('goGame');if(g){const b=g.querySelector('b');if(b&&b.textContent!=='Spiel'){b.textContent='Spiel';g.setAttribute('aria-label','Jetzt du: Spiel starten');}}}
  gapFarbe();kasten();artikel();fallFarbe();bausteine();app.classList.toggle('sx-ohnefarbe',!farbig());
  if(!topic||!da($('ttl'))){return;}
  let el=null,prev=null,next=null,num='';
  const sb=$('sbnav'),stage=$('stage');
  if(m==='game'&&sb&&stage&&stage.querySelector('.sbq')){el=stage.querySelector('.sben');next=sb.querySelector('button');num=(sb.querySelector('span')||{}).textContent||'';}
  else if(m==='game'&&da($('gqpop'))&&$('gnE')){
   prev=$('gnA');next=$('gnE');num=($('gchip')||{}).textContent||'';
   const tx=$('tx'),hat=!!(tx&&tx.textContent.trim()),sw=$('stagew');
   const hinweis=hat&&stage&&!stage.querySelector('button,input,svg,img,.noun')&&stage.textContent.trim().length<50?[...(stage.firstElementChild&&stage.firstElementChild.children.length>1?stage.firstElementChild.children:[stage])].map(x=>x.textContent.trim()).filter(Boolean).join(' · '):'';
   const bild=hat&&stage&&!!stage.querySelector('svg,img')&&!stage.querySelector('input,.noun');app.classList.toggle('sx-bild',bild);
   app.classList.toggle('sx-hinw',!!hinweis);
   if(hinweis){const t=($('ttl')||{}).textContent||'',h=t&&hinweis.toLowerCase().includes(t.trim().toLowerCase())?'':hinweis;if(tx.dataset.hinweis!==h)tx.dataset.hinweis=h;el=tx;}
   else{if(tx&&tx.dataset.hinweis!==undefined)delete tx.dataset.hinweis;el=bild?tx:(sw&&sw.getBoundingClientRect().height>20?stage:(hat?tx:null));}
   if(!el){const o=document.querySelector('#panel .opts');if(!o)el=null;}
   if(!num.trim()||/Noch eine Runde/.test(($('gqpop')||{}).textContent||''))el=null;}
  else if(m==='learn'&&$('bW')){
   const c=$('ct'),x=/(\d+)\s*\/\s*(\d+)/.exec(c?c.textContent:'');
   if(x&&+x[2]>1){prev=$('bZ');next=$('bW');num=+x[1]+' / '+x[2];
    el=[...document.querySelectorAll('#stage .story .sq,#stage .rcard .rh,#stage>p.en')].find(da)||fallbackRow();
    if(el.id==='sxRow'){
     /* Seiten mit eigenen Satz-Pfeilen (Fälle, Zeitformen) bleiben wie sie sind */
     const eigen=[...document.querySelectorAll('#stage .svar')].some(da);el.dataset.eigen=eigen?'1':'';
     let s=el.querySelector(':scope>.sx-t');const tx=$('tx');
     if(eigen){num='Karte '+num;if(s)s.remove();}
     else{if(!s){s=document.createElement('div');s.className='sx-t';el.prepend(s);}const h=tx?tx.innerHTML.replace(/ id="[^"]*"/g,''):'';if(s.dataset.h!==h){s.dataset.h=h;s.innerHTML=h;delete el.dataset.sxk;}}
    }}
  }
  const row=$('sxRow');if(row&&row!==el)row.remove();
  weg(el);if(el)nav(el,prev,next,num);
  lege(el,m);
  }catch(e){console.warn('sehenstil',e);}
 }
 /* 20.12.2026: sofort statt im nächsten Bild – sonst wird ein Thema erst im alten Zustand gezeichnet und springt dann */
 /* 21.12.2026: run() ändert selbst Klassen & Knoten – während run() nicht beobachten, sonst Endlosschleife (Artikel → Spiel hing).
    Zusätzlich höchstens 20 Läufe pro Bild; danach erst im nächsten Bild weiter. */
 const OPT={subtree:true,childList:true,attributes:true,attributeFilter:['data-mode','hidden','disabled','class']};
 let laeufe=0,spaeter=false;
 const mo=new MutationObserver(()=>{
  if(laeufe>20){if(!spaeter){spaeter=true;requestAnimationFrame(()=>{spaeter=false;laeufe=0;sicher();});}return;}
  laeufe++;if(laeufe===1)requestAnimationFrame(()=>{laeufe=0;});
  sicher();});
 function sicher(){mo.disconnect();try{run();}finally{mo.takeRecords();mo.observe(app,OPT);}}
 mo.observe(app,OPT);
 setInterval(run,250);run();
})();
