/* 30.12.2026 Probe: Wortkarte. Kursive Wörter (2694), die in A–Z einen eigenen Eintrag haben, sind antippbar; je Text nur beim ersten Mal.
   Die Karte ist derselbe Eintrag wie in A–Z (wkQuelle aus 2611), mit denselben Stilen, in einem eigenen Haus (Shadow DOM).
   NICHT: Stellen, an denen das Wort dort etwas anderes meint als seine Karte: [Stück des Textes, Wort]. */
(function(){
 const NICHT=[["Stamm + -sten","am"],["dies ist förmlicher","das"],["ganze Aussage zeigen","das"],["im Gespräch das","das"],["ganzen Gedanken","das"],["alten Zeigwort","der"],["ganz regelmäßig: ich sei","sein"],["pro heißt je","mit"],["pro heißt je","über"]];
 const ruhig=()=>matchMedia('(prefers-reduced-motion: reduce)').matches,doc=document.documentElement;
 let Q=null,H=null,R=null,P=null,wort=null,luft=null;
 /* Platz unter dem Text, solange die Karte offen ist: sonst kann das letzte Wort einer Seite nicht über die Karte rücken */
 const platz=(s,h)=>{if(luft&&luft!==s){luft.style.removeProperty('padding-bottom');luft=null;}if(s){luft=s;s.style.setProperty('padding-bottom',h+'px','important');}};
 /* Lernen scrollt nicht: dort rückt die ganze Seite so weit hoch wie nötig, wie bei der Tastatur */
 const APP=document.querySelector('.app');
 const hoch=d=>{if(d>0){APP.style.setProperty('transition',ruhig()?'none':'transform .18s ease-out');APP.style.setProperty('transform','translateY('+-Math.round(d)+'px)');}else{APP.style.removeProperty('transform');}};
 function deko(i){
  if(i.dataset.wk!==undefined||i.closest('button,a,#bmH'))return;
  const w=i.textContent.trim(),x=Q.da(w);i.dataset.wk='';if(!x)return;
  const T=i.closest('p,li,dd,td,small,div')||i.parentElement,t=T.textContent;
  if(NICHT.some(n=>n[1]===w&&t.includes(n[0])))return;
  if([...T.querySelectorAll('i.kv.wk')].some(e=>e.dataset.wk===x.w))return;
  i.dataset.wk=x.w;i.classList.add('wk');i.tabIndex=0;i.setAttribute('role','button');i.setAttribute('aria-haspopup','dialog');}
 function bau(){
  H=document.createElement('div');H.id='wkH';R=H.attachShadow({mode:'open'});
  R.innerHTML='<style>'+Q.stil+'\n#bmP.wk{top:auto!important;left:0!important;right:0!important;width:auto!important;max-width:none!important;height:auto!important;max-height:62%;display:flex!important;flex-direction:column;visibility:visible!important;transform:none!important;padding-bottom:env(safe-area-inset-bottom,0px);box-shadow:0 -2px 6px rgba(0,0,0,.28),0 0 0 1px rgba(0,0,0,.06)!important}#bmP.wk .bmk{margin-top:0}#bmP.wk .wkI{overflow-y:auto;overscroll-behavior:contain;padding:12px 8px 0}@media (prefers-reduced-motion:no-preference){#bmP.wk{animation:wkauf .18s ease-out}@keyframes wkauf{from{transform:translateY(24px);opacity:0}}}</style>';
  document.body.append(H);}
 const roller=e=>{for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const o=getComputedStyle(p).overflowY;if((o==='auto'||o==='scroll')&&p.clientHeight>240)return p;}return null;};
 /* das angetippte Wort bleibt über der Karte sichtbar: erst scrollen, der Rest geht über hoch() */
 function zeig(i){
  const s=roller(i),schon=-(new DOMMatrix(getComputedStyle(APP).transform).m42||0);
  const d=i.getBoundingClientRect().bottom+24-(innerHeight-P.offsetHeight);let rest=d;
  if(s){platz(s,P.offsetHeight+36);const geht=Math.max(0,Math.min(d,s.scrollHeight-s.clientHeight-s.scrollTop));rest=d-geht;if(geht>0)s.scrollBy({top:geht,behavior:ruhig()?'auto':'smooth'});}
  if(rest>0||schon)hoch(schon+rest);}
 function auf(i){
  const x=Q.da(i.dataset.wk);if(!x)return;if(!H)bau();
  if(wort)wort.classList.remove('wkan');wort=i;i.classList.add('wkan');if(P)P.remove();
  P=document.createElement('div');P.id='bmP';P.className='wk'+(doc.classList.contains('leicht')?' leicht':'');P.setAttribute('role','dialog');P.setAttribute('aria-label',x.w);
  P.innerHTML='<div class="bmk"><button type="button" id="bmX" aria-label="Schließen">×</button><span></span></div><div class="nkE wkI">'+Q.html(x)+'</div>';
  P.querySelector('.bmk span').textContent=x.w;
  /* „Zum Thema“ nur, wenn man nicht schon dort ist */
  const hier=document.getElementById('topic').hidden?'':document.querySelector('.app').dataset.topic;
  P.querySelectorAll('.nkH button').forEach(b=>{if(b.dataset.t===hier)b.remove();else b.addEventListener('click',()=>{const t=b.dataset.t;zu();if(window.akZu)akZu();Q.gehe(t);});});
  P.querySelector('#bmX').addEventListener('click',()=>zu(true));
  /* nach unten wischen schließt */
  let y0=null;const I=P.querySelector('.wkI');
  P.addEventListener('touchstart',e=>{y0=I.contains(e.target)&&I.scrollTop>0?null:e.touches[0].clientY;},{passive:true});
  P.addEventListener('touchend',e=>{if(y0!==null&&e.changedTouches[0].clientY-y0>48)zu();y0=null;},{passive:true});
  R.append(P);doc.classList.add('wkauf');
  zeig(i);setTimeout(()=>{if(P&&wort===i&&i.getBoundingClientRect().bottom+4>innerHeight-P.offsetHeight)zeig(i);},320);   /* zweiter Blick, falls die Seite inzwischen gerückt ist */
  P.querySelector('#bmX').focus({preventScroll:true});if(window.AppBack)AppBack.sync();}
 function zu(zurueck){if(!P)return;P.remove();P=null;platz(null);hoch(0);doc.classList.remove('wkauf');const w=wort;wort=null;if(w){w.classList.remove('wkan');if(zurueck&&w.isConnected)w.focus({preventScroll:true});}if(window.AppBack)AppBack.sync();}
 window.wkOffen=()=>!!P;window.wkZu=zu;
 function start(){
  if(!window.wkQuelle){setTimeout(start,200);return;}Q=window.wkQuelle;
  document.querySelectorAll('i.kv').forEach(deko);
  new MutationObserver(L=>{for(const r of L)for(const n of r.addedNodes)if(n.nodeType===1){if(n.matches('i.kv'))deko(n);else n.querySelectorAll('i.kv').forEach(deko);}
   if(P&&wort&&!wort.isConnected)zu();}).observe(document.body,{childList:true,subtree:true});
  document.addEventListener('click',e=>{const i=e.target.closest&&e.target.closest('i.kv.wk');
   if(i){e.preventDefault();e.stopPropagation();i===wort?zu():auf(i);return;}
   if(P&&!H.contains(e.target)){e.preventDefault();e.stopPropagation();zu();}},true);   /* daneben tippen schließt nur die Karte */
  document.addEventListener('keydown',e=>{const i=e.target.closest&&e.target.closest('i.kv.wk');
   if(i&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();auf(i);}
   else if(P&&e.key==='Escape'){e.stopImmediatePropagation();zu(true);}},true);}
 start();
})();
