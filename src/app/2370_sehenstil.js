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
 /* Kopfkasten & Zeilen im Spiel */
 function kasten(){
  const sr=$('srow'),gc=sr?[...sr.querySelectorAll('.gc')]:[],gm=sr?sr.querySelector('.gm'):null,gs=sr?sr.querySelectorAll('.gs b'):[];
  const on=app.dataset.mode==='game'&&(gc.length>0||!!gm)&&gs.length>=3&&da($('gqpop'));app.classList.toggle('sx-on',on);
  let t=$('sxTop'),rows=$('sxRows');
  if(!on){if(rows)rows.remove();if(t)t.remove();return;}
  if(!t){t=document.createElement('div');t.id='sxTop';t.innerHTML='<div><span>Fragen</span><select id="sxN" aria-label="Anzahl Fragen"></select></div><div><span>Antwort</span><select id="sxM" aria-label="Antwortart"><option value="0">Wählen</option><option value="1">Tippen</option></select></div><div><span>Punkte</span><b id="sxP"></b></div>';
   sr.after(t);
   $('sxN').onchange=e=>{const b=[...$('srow').querySelectorAll('.gc')].find(x=>x.textContent.trim()===e.target.value);b&&b.click();};
   $('sxM').onchange=e=>{const b=$('srow').querySelector('.gm');if(b&&String(+(b.getAttribute('aria-pressed')==='true'))!==e.target.value)b.click();};}
  t.classList.toggle('sx-ohne',!gc.some(b=>b.textContent.trim()));
  const sel=$('sxN'),vals=gc.map(b=>b.textContent.trim()).join();
  if(sel.dataset.v!==vals){sel.dataset.v=vals;sel.innerHTML=gc.map(b=>'<option>'+b.textContent.trim()+'</option>').join('');}
  const cur=gc.find(b=>b.getAttribute('aria-pressed')==='true'||/\b(on|act|active|sel)\b/.test(b.className));
  if(cur&&document.activeElement!==sel)set(sel,'value',cur.textContent.trim());
  set($('sxM'),'disabled',!gm);if(gm&&document.activeElement!==$('sxM'))set($('sxM'),'value',String(+(gm.getAttribute('aria-pressed')==='true')));
  const p=gs[0].textContent;set($('sxP'),'textContent',p.includes('/')?p:p+' / '+(gs[0].nextSibling?(gs[0].nextSibling.textContent.match(/\d+/)||['0'])[0]:'0'));
  const panel=$('panel');
  if(!rows){rows=document.createElement('div');rows.id='sxRows';rows.innerHTML='<div class="sx-reg"><span class="sx-k">Regel</span><button type="button">Theorie zu diesem Thema →</button></div><div><span class="sx-k">Stand</span><span id="sxS"></span><button type="button" class="sx-neu">Neu</button></div><div class="sx-far"><span class="sx-k">Farben</span><span class="sx-f"></span></div>';
   panel.appendChild(rows);
   rows.querySelector('.sx-reg button').onclick=()=>$('mTheo').click();
   rows.querySelector('.sx-neu').onclick=()=>{const b=$('srow').querySelector('.gn');b&&b.click();};}
  if(panel.lastElementChild!==rows)panel.appendChild(rows);
  set(rows.querySelector('.sx-reg'),'hidden',!da($('mTheo'))||!!$('panel').querySelector('.wxl'));
  const s='Serie '+gs[1].textContent+' · Beste '+gs[2].textContent;set($('sxS'),'textContent',s);
  const lg=sr.querySelector('.lg'),f=rows.querySelector('.sx-f');
  if(lg&&f.dataset.h!==lg.innerHTML){f.dataset.h=lg.innerHTML;f.innerHTML=lg.innerHTML;}
  set(rows.querySelector('.sx-far'),'hidden',!lg||!lg.textContent.trim());
 }
 function artikel(){
  const o=document.querySelector('#panel .opts.gen'),w=o&&[...o.children].map(b=>b.textContent.replace(/[^a-zäöü]/gi,'')).join(' ')==='der die das';
  let band=$('sxBand');
  if(app.dataset.mode==='game'&&w){if(!band){band=document.createElement('div');band.id='sxBand';band.innerHTML='<span>Maskulin</span><span>Feminin</span><span>Neutrum</span>';}if(o.previousElementSibling!==band)o.before(band);}
  else if(band)band.remove();
 }
 function fallFarbe(){ /* richtige Antwort in der Farbe der Lücke */
  const gap=$('gap'),ok=document.querySelector('#panel .opts:not(.gen) .opt.ok');if(!ok||!gap)return;
  const c=getComputedStyle(gap).backgroundColor;if(c&&c!=='rgba(0, 0, 0, 0)'&&ok.dataset.sx!==c){ok.dataset.sx=c;ok.style.setProperty('background',c,'important');}
 }
 function run(){
  try{
  const m=app.dataset.mode,topic=$('topic');
  {const g=$('goGame');if(g){const b=g.querySelector('b');if(b&&b.textContent!=='Spiel'){b.textContent='Spiel';g.setAttribute('aria-label','Jetzt du: Spiel starten');}}}
  kasten();artikel();fallFarbe();
  if(!topic||!da($('ttl'))){return;}
  let el=null,prev=null,next=null,num='';
  const sb=$('sbnav'),stage=$('stage');
  if(m==='game'&&sb&&stage&&stage.querySelector('.sbq')){el=stage.querySelector('.sben');next=sb.querySelector('button');num=(sb.querySelector('span')||{}).textContent||'';}
  else if(m==='game'&&da($('gqpop'))&&$('gnE')){
   prev=$('gnA');next=$('gnE');num=($('gchip')||{}).textContent||'';
   const tx=$('tx');el=$('stagew')&&$('stagew').getBoundingClientRect().height>20?stage:(tx&&tx.textContent.trim()?tx:null);
   if(!el){const o=document.querySelector('#panel .opts');if(!o)el=null;}
   if(!num.trim()||/Noch eine Runde/.test(($('gqpop')||{}).textContent||''))el=null;}
  else if(m==='learn'&&$('bW')){
   const c=$('ct'),x=/(\d+)\s*\/\s*(\d+)/.exec(c?c.textContent:'');
   if(x&&+x[2]>1){prev=$('bZ');next=$('bW');num=+x[1]+' / '+x[2];
    el=[...document.querySelectorAll('#stage .story .sq,#stage .rcard .rh,#stage>p.en')].find(da)||fallbackRow();
    if(el.id==='sxRow')num='Karte '+num;}
  }
  const row=$('sxRow');if(row&&row!==el)row.remove();
  weg(el);if(el)nav(el,prev,next,num);
  }catch(e){console.warn('sehenstil',e);}
 }
 let t=0;new MutationObserver(()=>{if(!t)t=requestAnimationFrame(()=>{t=0;run();});}).observe(app,{subtree:true,childList:true,attributes:true,attributeFilter:['data-mode','hidden','disabled','class']});
 setInterval(run,250);run();
})();
