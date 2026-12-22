/* 22.12.2026: gehört zu 2530_kapitel-stand.css. Braucht window.KAP aus 2060_tabs.js. */
(function(){
 const SC=document.getElementById('hscroll'),nav=document.querySelector('nav.tabA');if(!SC||!nav||!window.KAP)return;
 const B=document.createElement('div');B.className='kapB';B.setAttribute('aria-hidden','true');B.innerHTML='<span></span>';document.body.appendChild(B);
 const K=[...nav.querySelectorAll('button')],DAUER=750;let alt=null,offen=false,raf=0,ruhe=0,aus=0,seit=0;
 function zeig(){offen=false;const i=K.findIndex(b=>b.dataset.k===KAP.tab());if(i<0||nav.hidden)return;
  const r=SC.getBoundingClientRect(),u=nav.getBoundingClientRect().top;B.style.top=r.top+'px';B.style.height=(u-r.top)+'px';
  B.firstChild.textContent=K[i].querySelector('span').textContent;
  B.classList.add('an');clearTimeout(aus);aus=setTimeout(()=>B.classList.remove('an'),DAUER);}
 /* nach dem Antippen erst zeigen, wenn die Seite angekommen ist */
 function warte(){clearTimeout(ruhe);ruhe=setTimeout(()=>{if(!offen)return;if(KAP.da()||Date.now()-seit>1400)zeig();else warte();},90);}
 function merke(){if(!offen){offen=true;seit=Date.now();}warte();}
 function stand(){raf=0;const k=KAP.tab(),S=KAP.starts(),i=S.findIndex(s=>s[0]===k);
  if(i>=0){const a=S[i][2],e=i<S.length-1?S[i+1][1]:SC.scrollHeight-SC.clientHeight;
   const p=e>a?Math.max(0,Math.min(1,(SC.scrollTop-a)/(e-a))):1;K[i].style.setProperty('--p',(p*100).toFixed(1));}
  if(k!==alt){alt=k;if(k){if(offen||KAP.springt())merke();else zeig();}else B.classList.remove('an');}}
 const req=()=>{if(!raf)raf=requestAnimationFrame(stand);};
 SC.addEventListener('scroll',()=>{req();if(offen)warte();},{passive:true});
 nav.addEventListener('click',e=>{if(e.target.closest('button')){offen=false;B.classList.remove('an');merke();req();}});
 new MutationObserver(()=>{if(nav.hidden)B.classList.remove('an');req();}).observe(nav,{attributes:true,subtree:true,attributeFilter:['aria-current','hidden']});
 addEventListener('resize',req);
 if(window.ResizeObserver){const ro=new ResizeObserver(req);SC.querySelectorAll(':scope>section').forEach(s=>ro.observe(s));}
 req();
})();
