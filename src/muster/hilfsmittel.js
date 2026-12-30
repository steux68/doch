/* 30.12.2026 Probe: Hilfsmittel, eine Zeile je Gruppe statt „Mehr Hilfsmittel“. Die Links & Tipps ziehen unverändert in die Zeile um.
   Nur eine Gruppe offen. „Meine Favoriten“ (#favL) bleibt ausgeblendet (13.12.) & unberührt. hmAuf(Name) öffnet eine Gruppe (Seitenmenü). */
(function(){
 const P=document.getElementById('p-links'),SC=document.getElementById('hscroll');if(!P||!SC)return;
 const E=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
 const liste=document.createElement('div');liste.className='hm';const Z=[];
 [...P.querySelectorAll(':scope>.tc:not(#favL)')].forEach((tc,i)=>{
  const h=tc.querySelector('h3'),n=h.textContent.trim();
  const z=document.createElement('div');z.className='hmz';
  z.innerHTML='<div class="hmk"><div><h3><button type="button" aria-expanded="false" aria-controls="hmi'+i+'">'+E(n)+'</button></h3><span class="hmv"></span></div><span class="hmn"></span><span class="hmw" aria-hidden="true"></span></div><div class="hmi" id="hmi'+i+'" hidden></div>';
  const inn=z.querySelector('.hmi');
  h.remove();inn.append(...tc.children);tc.remove();
  const o={n,z,inn,b:z.querySelector('button')};
  z.querySelector('.hmv').textContent=[...inn.querySelectorAll('.rows>div')].map(r=>r.firstElementChild.textContent.trim().replace(/ \(.*\)$/,'')).join(' · ');
  z.querySelector('.hmn').textContent=inn.querySelectorAll('.rows a').length;
  o.b.addEventListener('click',()=>stell(o,!z.classList.contains('auf')));
  Z.push(o);liste.append(z);});
 P.append(liste);
 function stell(o,auf){
  const y=o.z.getBoundingClientRect().top;
  Z.forEach(x=>{const an=x===o&&auf;x.z.classList.toggle('auf',an);x.inn.hidden=!an;x.b.setAttribute('aria-expanded',String(an));});
  SC.scrollTop+=o.z.getBoundingClientRect().top-y;           /* die getippte Zeile bleibt unter dem Finger */
  if(!auf)return;
  const leiste=document.querySelector('nav.tabA'),r=SC.getBoundingClientRect(),k=o.z.getBoundingClientRect();
  const unten=Math.min(r.bottom,leiste&&leiste.offsetHeight?leiste.getBoundingClientRect().top:r.bottom);
  /* so weit wie nötig, mindestens bis der Kapiteltitel oben steht: sonst springt die untere Leiste zu „Geschichte“ */
  const titel=[...document.querySelectorAll('#hscroll>.secH')].find(h=>h.nextElementSibling===P),tt=titel?titel.getBoundingClientRect().top-r.top:0;
  const d=Math.max(tt,Math.min(k.bottom+12-unten,k.top-r.top-12));
  if(d>0)SC.scrollBy({top:d,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 }
 window.hmAuf=n=>{const o=Z.find(x=>x.n===n);if(!o)return;stell(o,true);
  SC.scrollTo({top:SC.scrollTop+o.z.getBoundingClientRect().top-SC.getBoundingClientRect().top-12});};
})();
