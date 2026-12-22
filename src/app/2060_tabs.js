/* Muster 29.11.: Tab-Leiste unten (Grammatik · Tests · Wörter · Geschichte · Hilfsmittel), Durchlauf wie PASSAGE.
   Ein Tab springt zum Anfang seiner Seite, beim Scrollen wandert die Markierung mit. Beim Öffnen ist kein Tab markiert.
   Schalter oben: Staunen = Zitate mit Goldrahmen. Zurück-Taste: von weiter unten nach oben. */
(function(){
 const $=id=>document.getElementById(id),SC=$('hscroll');if(!SC)return;
 const ICON={
  g:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3.5H5v17h3M16 3.5h3v17h-3M9.5 12h5"/></svg>',
  t:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16"/><path d="M8 12.5l2.8 2.8L16.5 9"/></svg>',
  w:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11h-9l-4.5 3.5V16H4z"/><path d="M8 9.5h8M8 12.5h5"/></svg>',
  z:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10M7 21h10M8 3c0 5 8 5.5 8 9s-8 4-8 9M16 3c0 5-8 5.5-8 9s8 4 8 9"/></svg>',
  h:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5c3-1.5 6-1.5 9 .5 3-2 6-2 9-.5v14c-3-1.5-6-1.5-9 .5-3-2-6-2-9-.5zM12 6v14"/></svg>'};
 const TABS=[['g','Grammatik'],['t','Tests'],['w','Wörter'],['z','Geschichte'],['h','Hilfsmittel']];
 /* Reihenfolge im Durchlauf & Seitentitel (als eigenes Element vor dem Abschnitt, damit Neuzeichnen ihn nicht löscht) */
 const ORDER=[['p-title'],['p-home','Grammatik','g'],['p-test','Tests','t'],['p-gram','Grammatikwörter','w'],['p-rede','Redewendungen'],['p-hist','Geschichte','z'],['p-links','Hilfsmittel','h']];
 const START={};
 ORDER.forEach(([id,t,k])=>{const s=$(id);if(!s)return;let h=null;
  if(t){h=document.createElement('h2');h.className='secH';h.dataset.k=k||'w';h.textContent=t;SC.appendChild(h);if(k&&!START[k])START[k]=h;}
  SC.appendChild(s);
  const more=SC.querySelector(':scope>.mrow.'+id);if(more)SC.appendChild(more);});
 [...SC.querySelectorAll(':scope>.mrow')].forEach(m=>{if(!ORDER.some(o=>m.classList.contains(o[0])))m.remove();});
 /* Zitate (Staunen) */
 const zq=document.createElement('h2');zq.className='secH zq';zq.dataset.k='q';zq.textContent='Zitate';
 const T=$('stnT'),PQ=$('p-quotes');if(T)SC.appendChild(T);SC.appendChild(zq);if(PQ)SC.appendChild(PQ);
 /* Leiste */
 const nav=document.createElement('nav');nav.className='tabA';nav.setAttribute('aria-label','Bereiche');
 TABS.forEach(([k,n])=>{const b=document.createElement('button');b.type='button';b.dataset.k=k;b.innerHTML=ICON[k]+'<span>'+n+'</span>';nav.appendChild(b);});
 document.body.appendChild(nav);
 let tab=null,frei=true,lock=0,tg=0,zit=false;
 const topOf=el=>el.getBoundingClientRect().top-SC.getBoundingClientRect().top+SC.scrollTop;
 function offen(){const tp=$('topic');if(tp&&getComputedStyle(tp).display!=='none')return true;
  return !!document.querySelector('.pop:not([hidden]):not([style*="none"]),.tlpop:not([hidden])')&&[...document.querySelectorAll('.pop,.tlpop')].some(e=>getComputedStyle(e).display!=='none');}
 function mark(){nav.querySelectorAll('button').forEach(b=>{const on=!frei&&!zit&&tab===b.dataset.k;if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});nav.hidden=offen();}
 function sp(){const last=START.h;if(!last)return;const tb=document.querySelector('.tk.b');if(!tb)return;
  /* 16.12.: Ende der Seite = Oberkante der Abschlusskante auf Höhe des unteren Ticks, danach nichts mehr */
  const z=SC.getBoundingClientRect().bottom-tb.getBoundingClientRect().top;SC.style.setProperty('--sp',Math.max(0,Math.round(z-28))+'px');}
 function tph(){sp();const pt=$('p-title');if(!pt)return;SC.style.setProperty('--tph',Math.max(0,Math.ceil(nav.getBoundingClientRect().top-pt.getBoundingClientRect().top-SC.scrollTop))/* 22.12. aufrunden: sonst schaut auf Handys mit krummen Pixelwerten die Punktlinie des Banners über der Leiste heraus */+'px');}
 if(window.ResizeObserver){const ro=new ResizeObserver(()=>tph());ro.observe(SC);ro.observe(nav);const h=document.querySelector('header');if(h)ro.observe(h);}
 addEventListener('load',()=>tph());if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>tph());
 function jump(k,sm){const el=START[k];if(!el)return;sp();lock=Date.now()+1200;
  SC.scrollTo({top:Math.max(0,topOf(el)-4),behavior:sm&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'auto'});
  /* Bilder, die noch nachladen, verschieben das Ziel: nachrücken */
  const fix=()=>{if(Math.abs(el.getBoundingClientRect().top-SC.getBoundingClientRect().top-4)>3)SC.scrollTo({top:Math.max(0,topOf(el)-4)});};setTimeout(fix,700);setTimeout(fix,1150);}
 function zurueckMerken(){if(!tg){try{history.pushState({tabs:1},'');tg=1;}catch(e){}}}
 function setZit(on){zit=on;document.documentElement.classList.toggle('zit',on);const sw=$('dsw4');if(sw){sw.dataset.m=on?'s':'d';sw.setAttribute('aria-checked',String(on));}
  SC.scrollTop=0;if(on){try{loadPics(T)}catch(e){}zurueckMerken();requestAnimationFrame(()=>dispatchEvent(new Event('resize')));}mark();}
 nav.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;frei=false;
  if(zit)setZit(false);tab=k;mark();zurueckMerken();setTimeout(()=>jump(k,true),zit?60:0);});
 /* Schalter Studieren/Staunen: ohne Neuladen */
 const sw0=$('dsw4');if(sw0){const sw=sw0.cloneNode(true);sw0.replaceWith(sw);sw.dataset.m='d';sw.setAttribute('aria-checked','false');sw.addEventListener('click',()=>setZit(!zit));}
 /* Stecknadeln auf der Karte führen zum Tab */
 const PIN={home:'g',test:'t',links:'h',rede:'w',gram:'w',hist:'z'};
 document.addEventListener('click',e=>{const p=e.target.closest&&e.target.closest('.pin[data-k]');if(!p)return;const k=p.dataset.k;
  e.stopImmediatePropagation();e.preventDefault();if(k==='quotes'){setZit(true);return;}if(PIN[k]){frei=false;tab=PIN[k];mark();zurueckMerken();jump(PIN[k],true);}},true);
 /* beim Scrollen: Markierung wandert mit */
 /* 22.12.: Anfang jedes Kapitels als Scroll-Stelle. Das letzte Kapitel ist kurz & käme sonst nie an die Reihe: es beginnt spätestens 160 px vor dem Seitenende. */
 function kapStarts(){const max=SC.scrollHeight-SC.clientHeight;return TABS.map(([x])=>{const e=(x===TABS[0][0]&&$('szC'))||START[x];/* der Banner „Mein Ziel“ gehört schon zu Grammatik */
  if(!e)return[x,Infinity,Infinity];let y=topOf(e)-90,o=topOf(START[x])-4;/* o = Titel ganz oben: dort beginnt die Füllung bei 0 */
  if(x==='h'){y=Math.min(y,max-160);o=Math.min(o,max-160);}return[x,y,o];});}
 window.KAP={starts:kapStarts,tab:()=>(frei||zit)?null:tab,springt:()=>Date.now()<lock,titel:()=>START[tab]||null,
  da:()=>{const e=START[tab];return !e||Math.abs(e.getBoundingClientRect().top-SC.getBoundingClientRect().top-4)<6||SC.scrollTop>=SC.scrollHeight-SC.clientHeight-2;}};
 let spyR=0;function spy(){spyR=0;if(Date.now()<lock||zit)return;const y=SC.scrollTop,S=kapStarts(),alt=TABS.findIndex(t=>t[0]===tab);let k=null;
  /* zurück erst 40 px hinter der Grenze: kein Flackern */
  S.forEach(([x,a],i)=>{if(y>=a-(i<=alt?40:0))k=x;});
  if(k)frei=false;if(k&&k!==tab)tab=k;if(!k&&SC.scrollTop<40){tab=null;}mark();}
 SC.addEventListener('scroll',()=>{if(!spyR)spyR=requestAnimationFrame(spy);if(SC.scrollTop>SC.clientHeight*.6)zurueckMerken();},{passive:true});
 addEventListener('popstate',()=>{if(!tg)return;tg=0;
  if(offen())return;
  if(zit){setZit(false);return;}
  lock=Date.now()+900;SC.scrollTo({top:0,behavior:'smooth'});tab=null;frei=true;mark();});
 setInterval(()=>{const h=offen();if(nav.hidden!==h)nav.hidden=h;},400);
 addEventListener('resize',()=>{tph();sp();});setTimeout(()=>{tph();sp();},300);setTimeout(sp,1500);tph();mark();
})();
/* 15.12.: 5 statt 10 (Steuart: je 5, dann „Mehr …“).
   Redewendungen: nur die ersten 10 zeigen, dann „mehr“ (Steuart 29.11.: sonst zu lang beim Durchscrollen) */
(function(){
 const N=5,P=document.getElementById('p-rede');if(!P)return;let auf=false,btn=null,busy=false,mo=null;
 function cap(){const qs=P.querySelector('.qbs');if(!qs||busy)return;busy=true;
  const alle=[...qs.querySelectorAll('.rwi')];alle.forEach(r=>r.classList.remove('rwcut'));
  const sicht=alle.filter(r=>r.offsetParent!==null||getComputedStyle(r).display!=='none');
  if(!auf)sicht.slice(N).forEach(r=>r.classList.add('rwcut'));
  qs.querySelectorAll('.qsec').forEach(h=>{const l=h.nextElementSibling;const leer=l&&l.classList.contains('rwlist')&&![...l.querySelectorAll('.rwi')].some(r=>!r.classList.contains('rwcut'));h.classList.toggle('rwcut',!!leer);if(l)l.classList.toggle('rwcut',!!leer);});
  if(!btn){btn=document.createElement('button');btn.type='button';btn.className='mrow capm rwmehr';
   btn.innerHTML='<svg class="pl" viewBox="-12 -12 24 24" aria-hidden="true"><circle class="r1" r="8"></circle><circle class="r2" r="8"></circle><circle class="c" r="8"></circle><path d="M-3.8 -1.6L0 2.4L3.8 -1.6"></path></svg><span class="mt"><span class="l1"><span class="cvt"></span> <b>Redewendungen</b></span></span><small></small>';
   btn.addEventListener('click',()=>{auf=!auf;busy=false;cap();if(!auf){const h=[...document.querySelectorAll('#hscroll>.secH')].find(x=>x.nextElementSibling===P);if(h)h.scrollIntoView({block:'start'});}});
  }
  if(!btn.isConnected){const w=P.querySelector('.qbw');if(w)w.after(btn);else P.appendChild(btn);}
  const rest=sicht.length-N;btn.hidden=rest<=0;btn.classList.toggle('auf',auf);
  btn.querySelector('.cvt').textContent=auf?'weniger':'mehr';btn.querySelector('small').textContent=auf?'':'noch '+rest;
  btn.setAttribute('aria-expanded',String(auf));busy=false;
  /* 18.12.: eigene Änderungen verwerfen, sonst löst cap() sich über den Beobachter endlos selbst aus */
  if(mo)mo.takeRecords();}
 /* Filter wechselt die Liste: neu kürzen, wieder zu */
 P.addEventListener('click',e=>{if(e.target.closest('#rchips button')){auf=false;setTimeout(cap,30);}},true);
 let mt=0;mo=new MutationObserver(()=>{if(busy)return;clearTimeout(mt);mt=setTimeout(cap,0);});mo.observe(P,{childList:true,subtree:true});
 cap();setTimeout(cap,500);
})();

/* Grammatikwörter als Schachbrett (2 Spalten, grau/weiß); Antippen öffnet die ganze Karte im Pop-up (Steuart 29.11.) */
(function(){
 const P=document.getElementById('p-gram');if(!P||typeof openPop!=='function'||typeof GP==='undefined')return;
 const arts=[...P.querySelectorAll('article.fwc')];if(!arts.length)return;
 const E=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const items=arts.map(a=>{const w=a.querySelector('.fwt b').textContent,d=document.createElement('div');
  const c=a.cloneNode(true);const t=c.querySelector('.fwt');if(t)t.remove();
  d.innerHTML='<h3>'+E(w)+'</h3><div class="fwc fwpop"'+(a.getAttribute('style')?' style="'+E(a.getAttribute('style'))+'"':'')+'>'+c.innerHTML+'</div>';return d;});
 const g=document.createElement('div');g.className='gwgrid';
 arts.forEach((a,i)=>{const w=a.querySelector('.fwt b').textContent,m=w.match(/^(der|die|das) (.+)$/),lv=(a.querySelector('.lv')||{}).textContent||'',hk=(a.querySelector('.fwk')||{}).textContent||'';
  const cc=a.style.getPropertyValue('--cc');const b=document.createElement('button');b.type='button';b.className='gwz';
  b.innerHTML=(cc?'<span class="gwf" style="background:'+E(cc)+'"></span>':'')+'<i>'+E(lv)+'</i><b>'+(m?'<span class="art">'+m[1]+'</span> '+E(m[2]):E(w))+'</b><small>'+E(hk)+'</small>';
  b.addEventListener('click',()=>{GP.items=items;GP.after=null;openPop(i);});g.appendChild(b);});
 P.appendChild(g);
 /* Kartenstil gilt sonst nur in #p-gram: Regeln für das Pop-up (#pb) mitnehmen */
 const neu=[];for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch(e){continue}
  for(const r of rs){if(r.selectorText&&/#p-gram \.fw/.test(r.selectorText))neu.push(r.cssText.replace(/#p-gram /g,'#pb '));}}
 const st=document.createElement('style');st.id='gw-pop-css';st.textContent=neu.join('\n');document.head.appendChild(st);
})();

/* Bänder: Schrift füllt die Bandhöhe (knapp darüber hinaus), lange Titel werden schmaler gestaucht statt kleiner */
(function(){/* gleiche Bandgröße in allen drei Apps: Größe so, dass das längste Wort aller Apps (und jedes sichtbare Band) gerade passt; nichts wird gestaucht */
let capR=0;function CAP(){if(!capR){const m=document.createElement('canvas').getContext('2d');m.font='600 200px DdBand,Carlito,sans-serif';const t=m.measureText('H');capR=(t.actualBoundingBoxAscent||140)/200;if(capR<.5||capR>.9)capR=.7;}return capR;}
const NAMES=['GRAMMATIK','TESTS','GRAMMATIKWÖRTER','REDEWENDUNGEN','GESCHICHTE','HILFSMITTEL','ZITATE','IMPRESSUM','DRESSURAUFGABEN','PFERDEWISSEN','MATERIAL & LINKS','ÜBER UNS','LEISTUNGEN','PROJEKTE','DOWNLOADS','KONTAKT'];
function BH(W){const cx=document.createElement('canvas').getContext('2d');cx.font='600 100px DdBand,Carlito,sans-serif';const all=NAMES.concat([...document.querySelectorAll('.secH')].map(x=>(x.dataset.t||x.dataset.bt||x.textContent||'').toUpperCase()));let m=0;all.forEach(n=>{m=Math.max(m,cx.measureText(n).width/100+n.length*.02);});return Math.min(34,(W-32)*1.01/m/1.4286);}
function fit(){document.querySelectorAll('.secH').forEach(h=>{if(!h.clientWidth)return;if(!h.firstElementChild){const t=h.textContent;h.dataset.t=t;h.innerHTML='<span>'+t.replace(/[äöüÄÖÜ]/g,m=>'<span class="u">'+({ä:'a',ö:'o',ü:'u',Ä:'A',Ö:'O',Ü:'U'})[m]+'</span>')+'</span>';}const sp=h.firstElementChild;sp.style.transform='none';h.style.setProperty('--bh',BH(h.clientWidth).toFixed(2)+'px');{const bhx=BH(h.clientWidth);h.style.setProperty('font-size',((bhx-1.2)/CAP()).toFixed(3)+'px','important');}const w=1,av=1;
  /* erster Buchstabe bündig an den linken Bandrand (I, E, H … haben sonst einen Spalt) */
  const k=w>av?av/w:1,cs=getComputedStyle(h),cx=document.createElement('canvas').getContext('2d');cx.font='600 '+cs.fontSize+' '+cs.fontFamily;
  const F4=parseFloat(cs.fontSize)*4,cv=document.createElement('canvas');cv.width=Math.ceil(F4*1.5);cv.height=Math.ceil(F4*1.6);const c2=cv.getContext('2d');c2.font='600 '+F4+'px '+cs.fontFamily;c2.fillStyle='#000';c2.fillText(h.dataset.t.charAt(0).toUpperCase(),40,F4*1.2);
  const id=c2.getImageData(0,0,cv.width,cv.height).data;let x0=cv.width;for(let y=0;y<cv.height;y+=2){for(let x=0;x<x0;x++){if(id[(y*cv.width+x)*4+3]>128){x0=x;break;}}}
  const b=(x0-40)/4;sp.style.marginLeft=(0-b*k).toFixed(2)+'px';sp.style.position='relative';sp.style.top='0';
  /* Grundlinie genau auf die Unterkante des Bands: gemessen statt geschätzt, damit der Text auf jedem Handy/Browser am Band klebt */
  let pr=sp.querySelector(':scope>i.bl');if(!pr){pr=document.createElement('i');pr.className='bl';pr.setAttribute('aria-hidden','true');pr.style.cssText='display:inline-block;width:0;height:0;vertical-align:baseline';sp.appendChild(pr);}
  const hr=h.getBoundingClientRect(),dy=hr.top+h.offsetHeight-pr.getBoundingClientRect().bottom;sp.style.top=dy.toFixed(2)+'px';
  /* Umlautpunkte: in Bandfarbe knapp über der Bandkante */
  const u=sp.querySelector('.u');if(u){h.style.setProperty('--dy',(hr.top-u.getBoundingClientRect().top).toFixed(2)+'px');}});}
 window.addEventListener('resize',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{capR=0;fit()});setTimeout(fit,300);setTimeout(fit,1500);})();
