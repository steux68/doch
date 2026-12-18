/* 18.12.2026: Endlos-Animationen (Ringe an „Mehr …“ & „Mein Ziel“, Stecknadeln, wanderndes Rot) laufen nur, solange sie am Bildschirm zu sehen sind. Spart Akku; am Aussehen ändert sich nichts. */
(function(){
 if(!window.IntersectionObserver)return;
 const SC=document.getElementById('hscroll');if(!SC)return;
 const io=new IntersectionObserver(es=>es.forEach(e=>e.target.toggleAttribute('data-ruht',!e.isIntersecting)));
 const da=new WeakSet();
 function suche(){SC.querySelectorAll('.mrow,.szgo,#tstage').forEach(e=>{if(!da.has(e)){da.add(e);io.observe(e);}});}
 let t=0;new MutationObserver(()=>{if(!t)t=setTimeout(()=>{t=0;suche();},400);}).observe(SC,{childList:true,subtree:true});
 suche();
})();
