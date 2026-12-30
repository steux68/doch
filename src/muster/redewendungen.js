/* Seit 30.12.2026: Zeilen zum Aufklappen auf der Hauptseite, eine Zeile je Gruppe, statt „Mehr …“. Für Hilfsmittel & Redewendungen.
   Der Inhalt zieht unverändert in die Zeile um. Je Kapitel nur eine Gruppe offen. „Meine Favoriten“ (#favL) bleibt ausgeblendet (13.12.).
   hmAuf(Name) öffnet eine Gruppe in Hilfsmittel (Seitenmenü). */
(function(){
 const SC=document.getElementById('hscroll');if(!SC)return;
 const E=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),T=e=>e.textContent.trim();
 /* G: Gruppen [{n: Name, teile: [Knoten], v: graue Namen, z: Anzahl}] */
 function klapp(P,G,kurz,titelHoch){
  const liste=document.createElement('div');liste.className='hm';
  const Z=G.map((g,i)=>{
   const z=document.createElement('div');z.className='hmz';
   z.innerHTML='<div class="hmk"><div><h3><button type="button" aria-expanded="false" aria-controls="'+kurz+i+'">'+E(g.n)+'</button></h3><span class="hmv">'+E(g.v.join(' · '))+'</span></div><span class="hmn">'+g.z+'</span><span class="hmw" aria-hidden="true"></span></div><div class="hmi" id="'+kurz+i+'" hidden></div>';
   const o={n:g.n,z,inn:z.querySelector('.hmi'),b:z.querySelector('button')};o.inn.append(...g.teile);
   o.b.addEventListener('click',()=>stell(o,!z.classList.contains('auf')));
   liste.append(z);return o;});
  P.append(liste);
  function stell(o,auf){
   const y=o.z.firstElementChild.getBoundingClientRect().top;   /* der Titel, nicht die Karte: er kann oben kleben */
   Z.forEach(x=>{const an=x===o&&auf;x.z.classList.toggle('auf',an);x.inn.hidden=!an;x.b.setAttribute('aria-expanded',String(an));});
   SC.scrollTop+=o.z.getBoundingClientRect().top-y;           /* die getippte Zeile bleibt unter dem Finger */
   if(!auf)return;
   const leiste=document.querySelector('nav.tabA'),r=SC.getBoundingClientRect(),k=o.z.getBoundingClientRect();
   const unten=Math.min(r.bottom,leiste&&leiste.offsetHeight?leiste.getBoundingClientRect().top:r.bottom);
   let d=Math.min(k.bottom+12-unten,k.top-r.top-12);
   /* letztes Kapitel: mindestens bis der Titel oben steht, sonst springt die untere Leiste zu „Geschichte“ */
   if(titelHoch){const h=[...document.querySelectorAll('#hscroll>.secH')].find(h=>h.nextElementSibling===P);if(h)d=Math.max(d,h.getBoundingClientRect().top-r.top);}
   if(d>0)SC.scrollBy({top:d,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
  return n=>{const o=Z.find(x=>x.n===n);if(!o)return;stell(o,true);
   SC.scrollTo({top:SC.scrollTop+o.z.getBoundingClientRect().top-SC.getBoundingClientRect().top-12});};
 }
 const L=document.getElementById('p-links');
 if(L)window.hmAuf=klapp(L,[...L.querySelectorAll(':scope>.tc:not(#favL)')].map(tc=>{
  const h=tc.querySelector('h3'),n=T(h);h.remove();tc.remove();
  return {n,teile:[...tc.children],v:[...tc.querySelectorAll('.rows>div')].map(r=>T(r.firstElementChild).replace(/ \(.*\)$/,'')),z:tc.querySelectorAll('.rows a').length};}),'hmi',true);
 const W=document.getElementById('p-rede');
 if(W&&W.querySelector('.qsec')){
  const G=[...W.querySelectorAll('.qsec')].map(h=>{const l=h.nextElementSibling;return {n:T(h),teile:[l],v:[...l.querySelectorAll('.rwp')].map(T),z:l.querySelectorAll('.rwi').length};});
  W.textContent='';klapp(W,G,'rwg',false);}
})();
