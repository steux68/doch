/* 30.12.2026 Probe: Theorie klappt in der Liste auf statt als Pop-up darüber.
   Der echte Inhaltskasten #pb zieht in die Zeile um & danach zurück ins Pop-up. So gelten alle Stile, Bögen & Tabellen weiter;
   auch das Wischen auf #pb (0690) blättert weiter, jetzt zur nächsten Zeile. Andere Pop-ups (Grammatikwörter) bleiben, wie sie sind.
   Zurück-Taste: Anmeldung in aufklappen_ebenen.js (akOffen / akZu). */
(function(){
 const $$=id=>document.getElementById(id),pb=$$('pb'),pop=$$('pop'),theo=$$('theo');if(!pb||!pop||!theo)return;
 const danach=pb.nextSibling,altOpen=openPop,altClose=closePop,altGal=theoGallery;
 const ruhig=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 let karte=null;
 const heim=()=>{if(pb.parentElement!==pop)pop.insertBefore(pb,danach);};
 function zu(){
  if(!karte){heim();return;}
  const k=karte,b=k.querySelector('.tli');karte=null;heim();
  if(b){b.setAttribute('aria-expanded','false');b.removeAttribute('aria-controls');k.replaceWith(b);}else k.remove();
  if(window.AppBack)AppBack.sync();
 }
 window.akOffen=()=>!!karte&&karte.isConnected;
 window.akZu=zu;
 window.closePop=function(){zu();altClose();};
 window.theoGallery=function(){zu();altGal();theo.querySelectorAll('.tli').forEach(b=>b.setAttribute('aria-expanded','false'));};
 window.openPop=function(i){
  const b=$$('gt'+i),app=document.querySelector('.app');
  if(app.dataset.mode!=='theo'||$$('topic').hidden||!theo.querySelector('.tlist')){zu();return altOpen(i);}
  if(!b||!GP.items[i])return;                                  /* vor der ersten & nach der letzten Zeile: nichts */
  if(karte&&karte.contains(b)){const y=b.getBoundingClientRect().top;zu();theo.scrollTop+=b.getBoundingClientRect().top-y;return;}
  const y=b.getBoundingClientRect().top;zu();
  GP.i=i;pb.innerHTML=GP.items[i].innerHTML;
  karte=document.createElement('div');karte.className='akK';b.before(karte);karte.append(b,pb);
  b.setAttribute('aria-expanded','true');b.setAttribute('aria-controls','pb');
  arcsSoon(pb);if(T==='art')bindOwn();GP.after&&GP.after();
  /* die getippte Zeile bleibt unter dem Finger; nur wenn der Inhalt unten nicht passt, rückt sie so weit wie nötig nach oben */
  theo.scrollTop+=karte.getBoundingClientRect().top-y;
  const r=theo.getBoundingClientRect(),k=karte.getBoundingClientRect(),d=Math.min(k.bottom+12-r.bottom,k.top-r.top);
  const weg=d>0?d:k.top<r.top?k.top-r.top:0;
  if(weg)theo.scrollBy({top:weg,behavior:ruhig()?'auto':'smooth'});
  if(window.AppBack)AppBack.sync();
 };
 /* Sicherheit: ersetzt jemand den Inhalt der Theorie, kommt #pb zurück ins Pop-up */
 new MutationObserver(()=>{if(!pb.isConnected){karte=null;heim();}}).observe(theo,{childList:true,subtree:true});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&karte){const b=karte.querySelector('.tli');zu();b&&b.focus();}});
 if(app0())theo.querySelectorAll('.tli').forEach(b=>b.setAttribute('aria-expanded','false'));
 function app0(){return !!theo.querySelector('.tlist');}
})();
