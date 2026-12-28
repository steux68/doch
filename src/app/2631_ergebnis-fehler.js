/* Ergebnisseite (26.12.2026): Am Ende einer Runde stehen die falschen Sätze da, mit Grund, & „Nur diese“ üben. */
(function(){
 const PF='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12H22M17 7l5 5-5 5"/></svg>';
 const app=()=>document.body;
 const her=()=>['panel','sxRows'].forEach(id=>{const e=document.getElementById(id);if(e)e.style.removeProperty('display');});
 const falsch=()=>MC.list.map((q,i)=>{const h=(MC.hist||{})[i];if(!h)return null;
   const du=h.ty!=null?String(h.ty).trim():(h.c>=0?q.o[h.c]:null);
   const ok=h.ty!=null?du===q.o[q.c]:h.c===q.c;return ok?null:{q,du};}).filter(Boolean);
 const wort=q=>{const m=String(q.s).match(/\(([^()]+)\)\s*$/);return m?m[1]:(baseOf(q)||'');};
 function zeigen(){
  const F=falsch();if(!F.length)return;
  const n=MC.list.length,s=MC.score,w=[...new Set(F.map(f=>wort(f.q)))],eins=F.length>1&&w.length===1&&w[0];
  const zeile=f=>{const q=f.q,satz=esc(String(q.s).replace(/\s*\([^()]+\)\s*$/,'').replace(/\[(.+?)\]/,'$1')).replace('___','<b>'+esc(q.o[q.c])+'</b>');
   const richtig=String(q.s).indexOf('___')<0?'<p><b>✓ '+esc(q.o[q.c])+'</b></p>':'';
   return '<div class="z"><p>'+satz+'</p>'+richtig+'<small><em>✕ '+esc(f.du||'keine Antwort')+'</em>'+esc(q.why||'')+'</small></div>';};
  const st=document.getElementById('stage');
  if(MC.tipp==null){const g=document.getElementById('gt'),c=g&&g.cloneNode(true);if(c)c.querySelectorAll('button').forEach(b=>b.remove());MC.tipp=c?c.innerHTML.trim():'';}
  const tipp=MC.tipp?'<div class="tipp"><i>TIPP</i><div>'+MC.tipp+'<button type="button" data-a="r">ansehen →</button></div></div>':'';
  st.innerHTML='<div class="erg"><div class="kopf"><b>'+s+' von '+n+'</b><span>'+F.length+(F.length===1?' Fehler':' Fehler')+(eins?', alle bei einem Wort':'')+'</span></div>'+
   '<div class="hakt"><i>HIER HAKT ES</i>'+(eins?'<div>'+esc(eins)+'</div>':'')+'</div><div class="liste">'+F.map(zeile).join('')+'</div>'+tipp+
   '<div class="kn"><button type="button" data-a="f"><span>Nur diese '+F.length+' üben</span>'+PF+'</button><button type="button" data-a="n"><span>Neue Runde</span>'+PF+'</button></div></div>';
  app().classList.add('erg-neu');
  const weg=()=>['panel','sxRows'].forEach(id=>{const e=document.getElementById(id);if(e&&app().classList.contains('erg-neu'))e.style.setProperty('display','none','important');});
  weg();[60,300,900].forEach(ms=>setTimeout(weg,ms));
  const t=MC.t,list=F.map(f=>f.q);
  st.querySelector('[data-a=f]').onclick=e=>{e.stopPropagation();MC={t,list:list.map(mix),i:0,score:0,done:false,per:{},old:0};mcRender();};
  st.querySelector('[data-a=n]').onclick=e=>{e.stopPropagation();MC=null;render();};
  const r=st.querySelector('[data-a=r]');if(r)r.onclick=e=>{e.stopPropagation();const b=document.querySelector('#sxRows .sx-reg button');if(b)b.click();else setMode('theo');};
  const sc=document.getElementById('gqpop');if(sc)sc.scrollTop=0;
 }
 window.ergZeigen=zeigen;
 const n0=mcNext;mcNext=function(){const ende=MC&&MC.done&&MC.i===MC.list.length-1;n0.apply(this,arguments);if(ende)zeigen();};
 const r0=mcRender;mcRender=function(){const a=app();if(a)a.classList.remove('erg-neu');her();return r0.apply(this,arguments);};
 new MutationObserver(()=>{const a=app();if(a&&a.classList.contains('erg-neu')&&!document.querySelector('#stage .erg')){a.classList.remove('erg-neu');her();}})
  .observe(document.getElementById('stage'),{childList:true});
})();
