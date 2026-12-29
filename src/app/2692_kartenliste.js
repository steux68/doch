/* 29.12.2026 (Steuart): Alle Karten eines Themas in einer Liste, Antippen springt hin. Tür: Kasten „Thema“, auf Karten ohne Kasten „Karte 1 / 20“.
   Zurück-Taste: Anmeldung in 1835 (klOffen / klZu). */
(function(){
 const app=document.querySelector('.app');if(!app)return;
 const $$=id=>document.getElementById(id);
 const text=h=>{const d=document.createElement('div');d.innerHTML=h||'';return d.textContent.replace(/[\[\]]/g,'').replace(/\s+/g,' ').trim();};
 function karten(){
  try{
   if(T==='satz')return SB.map(c=>[c.topic,(c.clauses||[]).map(q=>q.seg.map(s=>s[1]).filter(Boolean).join(' ')).join(', ')+(c.p||'.')]);
   if(T==='prep')return PR.map(c=>[c.p,text(c.wo||c.ex)]);
   const C=GT[T]?GT[T].cards:({art:()=>ART_CARDS,pron:()=>PRON_CARDS,gen:()=>GEN_CARDS,fall:()=>FALL_CARDS.concat(PRON_CARDS),adj:()=>ADJ_CARDS})[T]();
   return C.map(c=>c.b==='Regler'?['Ausprobieren','Satz & Form selbst einstellen']:[c.b,text(c.tx)]);
  }catch(e){return null;}
 }
 /* nur, wenn die Liste zur Zählung der Seite passt */
 function passt(){
  if(app.dataset.mode!=='learn'||$$('topic').hidden)return null;
  const x=/(\d+)\s*\/\s*(\d+)/.exec(($$('ct')||{}).textContent||'');if(!x||+x[2]<2)return null;
  const L=karten();return L&&L.length===+x[2]?{L:L,i:+x[1]-1,key:T+'|'+x[0]}:null;
 }
 let liste=null,stand='';
 function tuer(){return document.querySelector('.klTuer');}
 window.klOffen=()=>!!liste;
 window.klZu=function(){
  if(!liste)return;liste.remove();liste=null;document.documentElement.classList.remove('klOffen');
  const t=tuer();if(t)t.setAttribute('aria-expanded','false');
  if(window.AppBack)AppBack.sync();
 };
 function auf(){
  const t=tuer(),p=passt();if(!t||!p)return;
  window.scrollTo(0,0);
  const box=$$('sxThema')||$$('sxRow'),r=box.getBoundingClientRect();
  liste=document.createElement('div');liste.id='klL';liste.setAttribute('role','group');liste.setAttribute('aria-label','Alle Karten');
  liste.style.cssText='left:'+r.left+'px;width:'+r.width+'px;top:'+Math.round(r.bottom)+'px';
  p.L.forEach((k,i)=>{const z=document.createElement('div');z.className='r'+(i===p.i?' an':'');z.setAttribute('role','button');z.tabIndex=0;
   if(i===p.i)z.setAttribute('aria-current','true');
   const n=document.createElement('span');n.className='n';n.textContent=String(i+1).padStart(2,'0');
   const s=document.createElement('span');s.className='t';const b=document.createElement('b');b.textContent=k[0];s.append(b,' '+k[1]);
   z.append(n,s);z.onclick=()=>{klZu();idx=i;render();};
   z.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();z.click();}};
   liste.append(z);});
  app.append(liste);stand=p.key;
  document.documentElement.classList.add('klOffen');t.setAttribute('aria-expanded','true');if(window.AppBack)AppBack.sync();
  const an=liste.querySelector('.an');if(an.offsetTop+an.offsetHeight>liste.clientHeight)liste.scrollTop=an.offsetTop-liste.offsetTop-132;
  an.focus({preventScroll:true});
 }
 function schalte(){liste?klZu():auf();}
 function mach(el,name){
  el.classList.add('klTuer');el.setAttribute('role','button');el.tabIndex=0;el.setAttribute('aria-expanded',liste?'true':'false');
  el.setAttribute('aria-label',name+' · alle Karten');
  el.onclick=e=>{e.stopPropagation();schalte();};
  el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();schalte();}};
  if(!el.querySelector(':scope>.klW')){const w=document.createElement('i');w.className='klW';w.setAttribute('aria-hidden','true');el.append(w);}
 }
 function weg(el){if(el.classList.contains('klKarte')){el.remove();return;}
  el.classList.remove('klTuer');['role','tabindex','aria-expanded','aria-label'].forEach(a=>el.removeAttribute(a));el.onclick=el.onkeydown=null;const w=el.querySelector(':scope>.klW');if(w)w.remove();}
 function pruefe(){
  const p=passt(),box=$$('sxThema'),reihe=$$('sxRow');
  if(liste&&(!p||p.key!==stand))klZu();
  if(box){if(p){mach(box,'Thema '+box.querySelector('b').textContent);}else if(box.classList.contains('klTuer'))weg(box);}
  let k=document.querySelector('.klKarte');
  const num=!box&&p&&reihe&&reihe.dataset.eigen==='1'?reihe.querySelector(':scope>.sx-n[data-n^="Karte"]'):null;
  if(!num){if(k)k.remove();return;}
  if(!k||k.parentElement!==reihe){if(k)k.remove();k=document.createElement('div');k.className='klKarte';reihe.append(k);}
  mach(k,num.dataset.n);
  const a=num.getBoundingClientRect(),b=reihe.getBoundingClientRect(),top=Math.round(a.top+a.height/2-b.top-22)+'px';
  if(k.style.top!==top)k.style.top=top;
  if(getComputedStyle(reihe).position==='static')reihe.style.position='relative';
 }
 const OPT={subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['data-mode','hidden','data-n','data-eigen']};
 const mo=new MutationObserver(sicher);
 function sicher(){mo.disconnect();try{pruefe();}finally{mo.takeRecords();mo.observe(app,OPT);}}
 addEventListener('keydown',e=>{if(e.key==='Escape'&&liste){e.stopPropagation();klZu();}},true);
 addEventListener('resize',()=>klZu());
 sicher();setInterval(sicher,400);
})();
