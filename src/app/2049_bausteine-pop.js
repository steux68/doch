/* 08.12. Bausteine als eigene Vollbildseite (wie die Themen): Kachel auf der Grammatik-Seite öffnet sie.
   Kopf „← BAUSTEINE“, Reiter Satzbau | Fälle | Zeiten, Steine direkt unter den Feldern, feste Leiste unten (Prüfen / Weiter). */
(function(){
 const P=document.getElementById('p-bau');if(!P||document.getElementById('bzPop'))return;
 const $=id=>document.getElementById(id);
 const pop=document.createElement('div');pop.id='bzPop';pop.hidden=true;pop.setAttribute('role','dialog');pop.setAttribute('aria-label','Bausteine');
 pop.innerHTML='<div class="bzpw"><div class="bzph"><button type="button" id="bzX" aria-label="Zurück">←</button><span>Bausteine</span></div>'+
  '<div class="bzpb" id="bzPb"></div><div class="bzpbar"><button type="button" id="bzGo"><span id="bzGoT"></span><span aria-hidden="true">→</span></button></div></div>';
 document.body.appendChild(pop);$('bzPb').appendChild(P);
 /* Steine direkt unter die Felder, Rückmeldung danach */
 const vor=(tray,ziel)=>{const t=$(tray),z=$(ziel);if(!t||!z)return;const lb=t.previousElementSibling;if(lb&&lb.classList.contains('bzl'))z.before(lb);z.before(t);};
 vor('bzT','bzM');vor('fzT','fzM');vor('zzTr','zzMsg');
 /* Kachel auf der Grammatik-Seite */
 const home=$('p-home'),gw=$('gwTeaser');
 if(home){const k=document.createElement('button');k.type='button';k.className='gwt bztile';k.id='bzTile';
  k.innerHTML='<i class="gws" aria-hidden="true"></i><span class="gwm"><b>Bausteine</b><small>Sätze bauen · Fälle · Zeiten</small></span><span class="gwk">Öffnen →</span>';
  if(gw)gw.before(k);else home.appendChild(k);k.onclick=auf;}
 let tick=0,hist=false;
 function modus(){const d=P.querySelector('[data-mod]:not([hidden])');return d?d.dataset.mod:'s';}
 function sync(){const m=modus(),go=$('bzGo'),T=$('bzGoT');let lab='',ok=false;
  if(m==='s'){ok=!$('bzA').hidden;lab=ok?'Nächster Satz':'Leg alle Steine – dann wird geprüft';}
  else if(m==='f'){ok=!$('fzA').hidden;lab=ok?'Nächstes Verb':'Leg die Nomen, wähle die Artikel';}
  else{const fertig=!$('zzA').hidden;ok=true;lab=fertig?'Nächster Satz':'Prüfen';}
  if(T.textContent!==lab)T.textContent=lab;go.classList.toggle('aus',!ok);go.setAttribute('aria-disabled',String(!ok));}
 $('bzGo').onclick=()=>{const m=modus();
  if(m==='s'){if(!$('bzA').hidden)$('bzW').click();}
  else if(m==='f'){if(!$('fzA').hidden)$('fzW').click();}
  else{if($('zzA').hidden)$('zzP').click();else $('zzW').click();}
  sync();$('bzPb').scrollTop=0;};
 function auf(){pop.hidden=false;document.documentElement.classList.add('bzauf');sync();clearInterval(tick);tick=setInterval(sync,250);
  try{history.pushState({bz:1},'');hist=true;}catch(e){hist=false;}
  setTimeout(()=>{$('bzX').focus();dispatchEvent(new Event('resize'));},50);}
 function zu(){pop.hidden=true;document.documentElement.classList.remove('bzauf');clearInterval(tick);const k=$('bzTile');if(k)k.focus();}
 $('bzX').onclick=()=>{zu();if(hist){hist=false;try{history.back();}catch(e){}}};
 addEventListener('popstate',()=>{if(!pop.hidden){hist=false;zu();}});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!pop.hidden)$('bzX').click();});
 window.bzAuf=auf;
})();
