/* Schieber (10.12.2026): die Neon-Flaeche gleitet unter den gewaehlten Reiter; mit dem Finger ziehbar */
(function(){const REIHEN='#seg,.svg.svtg,.bzmod,#mvPop .mvtabs',merk={};let zug=null,gezogen=0;
 const an=b=>b.getAttribute('aria-pressed')==='true'||b.getAttribute('aria-selected')==='true'||b.classList.contains('on');
 const name=r=>r.id||r.className.replace(/ ?(schiebt|gleitet|lt15|kl15)/g,'')+'|'+r.textContent.trim();
 function male(){document.querySelectorAll(REIHEN).forEach(r=>{if(!r.getClientRects().length||(zug&&zug.zieht&&zug.r===r))return;const a=[].find.call(r.children,an);
  if(!r.classList.contains('schiebt')){r.classList.add('schiebt');const m=merk[name(r)];if(m){r.style.setProperty('--sx',m[0]);r.style.setProperty('--sw',m[1]);void r.offsetWidth;r.classList.add('gleitet');}}
  const x=a?a.offsetLeft+'px':'0px',w=a?a.offsetWidth+'px':'0px';
  if(r.style.getPropertyValue('--sx')!==x||r.style.getPropertyValue('--sw')!==w){r.style.setProperty('--sx',x);r.style.setProperty('--sw',w);}
  merk[name(r)]=[x,w];if(a&&!r.classList.contains('gleitet'))requestAnimationFrame(()=>r.classList.add('gleitet'));});}
 let wartet=0;const bald=()=>{if(!wartet)wartet=requestAnimationFrame(()=>{wartet=0;male();});};
 new MutationObserver(bald).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','aria-pressed','aria-selected']});
 addEventListener('resize',bald);
 /* Ziehen: ab 6 px waagrecht folgt die Flaeche dem Finger, beim Loslassen gilt der naechste Reiter */
 const kinder=r=>[].filter.call(r.children,c=>c.getClientRects().length);
 const naechst=(r,m)=>kinder(r).reduce((p,c)=>Math.abs(c.offsetLeft+c.offsetWidth/2-m)<Math.abs(p.offsetLeft+p.offsetWidth/2-m)?c:p);
 const wo=(r,e)=>e.clientX-r.getBoundingClientRect().left-r.clientLeft;
 document.addEventListener('pointerdown',e=>{const r=e.target.closest&&e.target.closest('.schiebt');zug=null;if(!r||!e.isPrimary||e.button)return;
  const a=[].find.call(r.children,an),p=wo(r,e);zug={r,id:e.pointerId,x0:e.clientX,y0:e.clientY,zieht:false,d:a&&p>=a.offsetLeft&&p<a.offsetLeft+a.offsetWidth?p-a.offsetLeft-a.offsetWidth/2:0,m:0,x:0,w:a?a.offsetWidth:0};},true);
 document.addEventListener('pointermove',e=>{const z=zug;if(!z||e.pointerId!==z.id)return;const r=z.r,dx=e.clientX-z.x0,dy=e.clientY-z.y0;
  if(!z.zieht){if(Math.abs(dx)<6||Math.abs(dx)<Math.abs(dy))return;z.zieht=true;r.classList.remove('gleitet');try{r.setPointerCapture(z.id);}catch(_){}}
  const k=kinder(r),von=k[0].offsetLeft,bis=k[k.length-1].offsetLeft+k[k.length-1].offsetWidth,p=wo(r,e);
  z.m=p-z.d;z.w=naechst(r,z.m).offsetWidth;z.x=Math.max(von,Math.min(bis-z.w,z.m-z.w/2));r.style.setProperty('--sx',z.x+'px');r.style.setProperty('--sw',z.w+'px');},true);
 const ende=ab=>e=>{const z=zug;if(!z||e.pointerId!==z.id)return;zug=null;if(!z.zieht)return;const r=z.r,ziel=naechst(r,z.m);gezogen=Date.now();
  merk[name(r)]=[z.x+'px',z.w+'px'];void r.offsetWidth;r.classList.add('gleitet');if(!ab&&!an(ziel))ziel.click();bald();};
 document.addEventListener('pointerup',ende(false),true);document.addEventListener('pointercancel',ende(true),true);
 document.addEventListener('click',e=>{if(e.isTrusted&&Date.now()-gezogen<350&&e.target.closest&&e.target.closest('.schiebt')){e.stopPropagation();e.preventDefault();}},true);if(document.fonts)document.fonts.ready.then(bald);bald();
})();
