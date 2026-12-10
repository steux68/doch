/* Schieber (10.12.2026): die Neon-Flaeche gleitet unter den gewaehlten Reiter */
(function(){const REIHEN='#seg,.svg.svtg,.bzmod,#mvPop .mvtabs',merk={};
 const an=b=>b.getAttribute('aria-pressed')==='true'||b.getAttribute('aria-selected')==='true'||b.classList.contains('on');
 const name=r=>r.id||r.className.replace(/ ?(schiebt|gleitet|lt15|kl15)/g,'')+'|'+r.textContent.trim();
 function male(){document.querySelectorAll(REIHEN).forEach(r=>{if(!r.getClientRects().length)return;const a=[].find.call(r.children,an);
  if(!r.classList.contains('schiebt')){r.classList.add('schiebt');const m=merk[name(r)];if(m){r.style.setProperty('--sx',m[0]);r.style.setProperty('--sw',m[1]);void r.offsetWidth;r.classList.add('gleitet');}}
  const x=a?a.offsetLeft+'px':'0px',w=a?a.offsetWidth+'px':'0px';
  if(r.style.getPropertyValue('--sx')!==x||r.style.getPropertyValue('--sw')!==w){r.style.setProperty('--sx',x);r.style.setProperty('--sw',w);}
  merk[name(r)]=[x,w];if(a&&!r.classList.contains('gleitet'))requestAnimationFrame(()=>r.classList.add('gleitet'));});}
 let wartet=0;const bald=()=>{if(!wartet)wartet=requestAnimationFrame(()=>{wartet=0;male();});};
 new MutationObserver(bald).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden','aria-pressed','aria-selected']});
 addEventListener('resize',bald);if(document.fonts)document.fonts.ready.then(bald);bald();
})();
