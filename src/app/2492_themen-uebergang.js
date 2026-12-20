/* 20.12.2026: Thema öffnen / zurückgehen = kurzes Einblenden (nur Deckkraft, 250 ms, ease-out).
   Nichts bewegt sich: Pfeile & Kopfzeile behalten ihre festen Plätze. Aus bei „Bewegung reduzieren“.
   Ohne Web-Animations-API passiert nichts (öffnet wie bisher). Zurück: Eintrag „themen-uebergang-js“ aus teile.json nehmen. */
(function(){
 const T=document.getElementById('topic'),H=document.getElementById('home');
 if(!T||!H||!T.animate||!window.MutationObserver)return;
 const mq=matchMedia('(prefers-reduced-motion: reduce)');
 const AN={duration:250,easing:'ease-out'},KF=[{opacity:0},{opacity:1}];
 /* #topic hat display:contents und lässt sich nicht selbst animieren: seine sichtbaren Kinder einblenden */
 function ein(e){if(e&&!e.hidden)e.animate(KF,AN);}
 new MutationObserver(()=>{
  if(mq.matches)return;
  if(!T.hidden)[].forEach.call(T.children,ein);
 }).observe(T,{attributes:true,attributeFilter:['hidden']});
 new MutationObserver(()=>{
  if(mq.matches)return;
  if(!H.hidden)ein(H);
 }).observe(H,{attributes:true,attributeFilter:['hidden']});
})();
