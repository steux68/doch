/* 08.12. Bausteine als eigene Vollbildseite (wie die Themen): Kachel auf der Grammatik-Seite öffnet sie.
   Kopf „← BAUSTEINE“, Reiter Satzbau | Fälle | Zeiten, Steine direkt unter den Feldern, feste Leiste unten (Prüfen / Weiter). */
(function(){
 const P=document.getElementById('p-bau');if(!P||document.getElementById('bzPop'))return;
 const $=id=>document.getElementById(id);
 const pop=document.createElement('div');pop.id='bzPop';pop.hidden=true;pop.setAttribute('role','dialog');pop.setAttribute('aria-label','Bausteine');
 pop.innerHTML='<div class="bzpw"><div class="bzph"><button type="button" id="bzX" aria-label="Zurück">←</button><span>Bausteine</span></div>'+
  '<div class="bzpb" id="bzPb"></div><div class="bzpbar"><span id="bzNum"></span><button type="button" id="bzGo"><span id="bzGoT"></span></button></div></div>';
 document.body.appendChild(pop);$('bzPb').appendChild(P);
 /* Steine direkt unter die Felder, Rückmeldung danach */
 const vor=(tray,ziel)=>{const t=$(tray),z=$(ziel);if(!t||!z)return;const lb=t.previousElementSibling;if(lb&&lb.classList.contains('bzl'))z.before(lb);z.before(t);};
 vor('bzT','bzM');vor('zzTr','zzMsg');
 /* Karte im festen 2×2-Raster bei Zeiten / Fälle / Artikel (Steuart 08.12.: kein Wischen mehr, alle Karten gleich groß) */
 const sehb=$('sehb'),art=$('goArtH');
 if(sehb){const k=document.createElement('div');k.className='sehk bzk0';k.id='bzTile';k.setAttribute('role','button');k.tabIndex=0;
  k.setAttribute('aria-label','Bausteine: Sätze bauen, Fälle, Zeiten');
  k.innerHTML='<b>Bausteine</b><i><s style="background:#ededeb">ICH</s><s style="background:#fff;box-shadow:inset 0 0 0 1.5px #e30613;color:#e30613;font-weight:700">GEBE</s><s style="background:#c3ccfc">DIR</s><s style="background:#f0be83">ES</s></i>';
  if(art)art.before(k);else sehb.appendChild(k);k.onclick=auf;k.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();auf();}};}
 /* Grammatikwörter-Zeile unten weg: es gibt den ganzen Abschnitt weiter unten */
 const gwt=$('gwTeaser');if(gwt)gwt.remove();
 let tick=0,hist=false;
 function modus(){const d=P.querySelector('[data-mod]:not([hidden])');return d?d.dataset.mod:'s';}
 function sync(){const m=modus(),go=$('bzGo'),T=$('bzGoT');let lab='',ok=false;
  if(m==='s'){ok=!$('bzA').hidden;lab=ok?'Weiter':'Leg alle Steine – dann wird geprüft';}
  else if(m==='f'){ok=!$('fzA').hidden;lab=ok?'Weiter':'Leg die Nomen, wähle die Artikel';}
  else if(m==='e'){ok=false;lab='';}
  else if(m==='t'){const fertig=!$('tkA').hidden;ok=true;lab=fertig?'Weiter':'Prüfen';}
  else{const fertig=!$('zzA').hidden;ok=true;lab=fertig?'Weiter':'Prüfen';}
  if(T.textContent!==lab)T.textContent=lab;{const v=lab?'':'hidden';if(go.style.visibility!==v)go.style.visibility=v;}go.classList.toggle('aus',!ok);go.classList.toggle('pf',ok&&lab==='Weiter');
  {const n=P.querySelector('[data-mod]:not([hidden]) :is(#bzN,#fzN,#zzN,#tkN,#esN)'),z=n?n.textContent.replace(/^[^0-9]*/,''):'';if($('bzNum').textContent!==z)$('bzNum').textContent=z;}go.setAttribute('aria-disabled',String(!ok));}
 $('bzGo').onclick=()=>{const m=modus();
  if(m==='s'){if(!$('bzA').hidden)$('bzW').click();}
  else if(m==='e')return;
  else if(m==='f'){if(!$('fzA').hidden)$('fzW').click();}
  else if(m==='t'){if($('tkA').hidden)$('tkP').click();else $('tkW').click();}
  else{if($('zzA').hidden)$('zzP').click();else $('zzW').click();}
  sync();$('bzPb').scrollTop=0;};
 function auf(){pop.hidden=false;document.documentElement.classList.add('bzauf');sync();clearInterval(tick);tick=setInterval(sync,250);
  try{history.pushState({bz:1},'');hist=true;}catch(e){hist=false;}
  setTimeout(()=>{pop.setAttribute('tabindex','-1');pop.focus({preventScroll:true});dispatchEvent(new Event('resize'));},50);}
 function zu(){pop.hidden=true;document.documentElement.classList.remove('bzauf');clearInterval(tick);const k=$('bzTile');if(k)k.focus();}
 $('bzX').onclick=()=>{zu();if(hist){hist=false;try{history.back();}catch(e){}}};
 addEventListener('popstate',()=>{if(!pop.hidden){hist=false;zu();}});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!pop.hidden)$('bzX').click();});
 window.bzAuf=auf;
})();
