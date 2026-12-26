/* TESTKOPIE (26.12.2026): Der Knopf weicht Knöpfen & Text aus; Ziehen nach innen öffnet. */
(function start(k){
 const G=document.getElementById('bmG');if(!G){if((k||0)<100)setTimeout(()=>start((k||0)+1),100);return;}
 G.querySelector('svg').setAttribute('viewBox','0 0 44 44');
 const d=G.querySelector('.d'),s=G.querySelector('.s');d.setAttribute('d','M0 0');s.setAttribute('d','M0 0');
 const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('class','kn');p.setAttribute('d','M26 13L17 22L26 31');G.querySelector('svg').appendChild(p);
 const TIPP='button,a,input,select,textarea,label,summary,[role=button],[role=tab],[data-t],[onclick]';
 function last(x,y){let n=0;const seen=new Set();
  for(const [dx,dy] of [[22,22],[6,22],[38,22],[22,6],[22,38],[9,9],[35,9],[9,35],[35,35]]){
   const e=document.elementsFromPoint(x+dx,y+dy).find(e=>e!==G&&!G.contains(e));if(!e||seen.has(e))continue;seen.add(e);
   if(e.closest(TIPP)||getComputedStyle(e).cursor==='pointer'){n+=100;continue;}
   for(const t of e.childNodes){if(t.nodeType!==3||!t.textContent.trim())continue;const r=document.createRange();r.selectNodeContents(t);
    if([...r.getClientRects()].some(c=>c.right>x&&c.left<x+44&&c.bottom>y&&c.top<y+44)){n+=1;break;}}}
  return n;}
 let wunsch=null,finger=false,uhr=0;
 function platz(){if(finger||G.classList.contains('weg')||G.classList.contains('titel')){return;}
  const li=G.classList.contains('li'),x=li?4:innerWidth-48,oben=68,unten=innerHeight-84-48;
  if(wunsch===null)wunsch=parseFloat(G.style.top)||innerHeight*.6;
  const w=Math.min(unten,Math.max(oben,wunsch));let best=null;
  for(let a=0;a<=unten-oben;a+=12){for(const y of a?[w+a,w-a]:[w]){if(y<oben||y>unten)continue;const n=last(x,y)+a/10000;if(!best||n<best.n)best={n,y};}if(best&&best.n<1)break;}
  G.style.left=x+'px';G.style.top=Math.round(best.y)+'px';if(G.classList.contains('voll')!==(best.n>=1))G.classList.toggle('voll');}
 const bald=()=>{if(!uhr)uhr=setTimeout(()=>{uhr=0;platz();},250);};
 addEventListener('scroll',bald,{capture:true,passive:true});addEventListener('resize',()=>{wunsch=null;bald();});
 addEventListener('click',bald,true);
 new MutationObserver(bald).observe(document.querySelector('.app')||document.body,{childList:true,subtree:true});
 new MutationObserver(bald).observe(G,{attributes:true,attributeFilter:['class']});
 let x0=null,y0=0,t0=0;
 G.addEventListener('pointerdown',e=>{finger=true;x0=e.clientX;y0=e.clientY;t0=Date.now();});
 G.addEventListener('pointermove',e=>{if(x0===null||G.classList.contains('hoch'))return;const dx=(e.clientX-x0)*(G.classList.contains('li')?1:-1);if(dx>28&&Math.abs(e.clientY-y0)<40&&Date.now()-t0<400){x0=null;finger=false;G.click();}});
 const los=()=>{if(G.classList.contains('hoch'))setTimeout(()=>{wunsch=parseFloat(G.style.top);bald();},60);finger=false;x0=null;bald();};
 G.addEventListener('pointerup',los,true);G.addEventListener('pointercancel',los);
 bald();
})();
