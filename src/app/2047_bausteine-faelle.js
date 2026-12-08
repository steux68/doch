/* 08.12. Bausteine, Modul Fälle: Das Verb öffnet Rollen (Wer? Wen?/Was? Wem?). Nomen in die Rolle legen –
   der Stein nimmt die Farbe des Falls an –, dann den Artikel wählen. Geprüft wird, wenn alles liegt. Bildsprache wie Satzbau. */
(function(){
 const P=document.getElementById('p-bau');if(!P||document.getElementById('bzFall'))return;
 const $=id=>document.getElementById(id);
 const E=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 /* Umschalter Satzbau | Fälle; der bisherige Inhalt (außer Einleitung) wandert in #bzSatz */
 const intro=P.querySelector('.bzi');const sw=document.createElement('div');sw.className='bzmod';sw.setAttribute('role','tablist');
 sw.innerHTML='<button type="button" role="tab" data-m="s">Satzbau</button><button type="button" role="tab" data-m="f">Fälle</button>';
 const SZ=document.createElement('div');SZ.id='bzSatz';
 [...P.children].forEach(c=>{if(c!==intro)SZ.appendChild(c);});
 const FA=document.createElement('div');FA.id='bzFall';FA.hidden=true;
 if(intro)intro.after(sw);else P.prepend(sw);sw.after(SZ);SZ.after(FA);
 let st=(typeof store!=='undefined'&&store)||{};
 function modus(m){[...sw.children].forEach(b=>{const on=b.dataset.m===m;b.classList.toggle('on',on);b.setAttribute('aria-selected',String(on));});
  SZ.hidden=m!=='s';FA.hidden=m!=='f';try{st.bau=st.bau||{};st.bau.m=m;if(typeof save==='function')save();}catch(e){}}
 sw.onclick=e=>{const b=e.target.closest('button');if(b)modus(b.dataset.m);};

 const ART={nom:{m:'der',f:'die',n:'das',pl:'die'},akk:{m:'den',f:'die',n:'das',pl:'die'},dat:{m:'dem',f:'der',n:'dem',pl:'den'}};
 const CN={nom:'Nominativ',akk:'Akkusativ',dat:'Dativ'},GN={m:'maskulin',f:'feminin',n:'neutral',pl:'Plural'},GK={m:'m',f:'f',n:'n',pl:'Pl'};
 const CH=['der','die','das','den','dem','des'];
 /* Runde: v Infinitiv, f gebeugte Form, fix: Subjekt schon gesetzt, sl Rollen, n Nomen [Wort, Genus, Rolle, Form im Dativ Plural], q Fragen, h Denkhilfe */
 const R=[
  {s:1,v:'sehen',f:'sehe',fix:'ich',sl:['nom','akk'],n:[['Hund','m','akk']],q:{akk:'Wen?'},h:'Wen sehe ich?'},
  {s:1,v:'kaufen',f:'kaufen',fix:'wir',sl:['nom','akk'],n:[['Tasche','f','akk']],q:{akk:'Was?'},h:'Was kaufen wir?'},
  {s:1,v:'suchen',f:'sucht',fix:'er',sl:['nom','akk'],n:[['Buch','n','akk']],q:{akk:'Was?'},h:'Was sucht er?'},
  {s:1,v:'brauchen',f:'brauche',fix:'ich',sl:['nom','akk'],n:[['Schuhe','pl','akk']],q:{akk:'Was?'},h:'Was brauche ich?'},
  {s:2,v:'helfen',f:'helfe',fix:'ich',sl:['nom','dat'],n:[['Mann','m','dat']],q:{dat:'Wem?'},h:'helfen fragt immer: Wem helfe ich?'},
  {s:2,v:'danken',f:'danken',fix:'wir',sl:['nom','dat'],n:[['Lehrerin','f','dat']],q:{dat:'Wem?'},h:'danken fragt: Wem danken wir?'},
  {s:2,v:'gehören',f:'gehört',sl:['nom','dat'],n:[['Fahrrad','n','nom'],['Kind','n','dat']],q:{nom:'Wer? / Was?',dat:'Wem?'},h:'Was gehört wem? Das Fahrrad gehört – wem?'},
  {s:2,v:'antworten',f:'antwortet',fix:'sie',sl:['nom','dat'],n:[['Kinder','pl','dat','Kindern']],q:{dat:'Wem?'},h:'Wem antwortet sie?'},
  {s:3,v:'geben',f:'gebe',fix:'ich',sl:['nom','dat','akk'],n:[['Ball','m','akk'],['Kind','n','dat']],q:{dat:'Wem?',akk:'Was?'},h:'Wer bekommt etwas (Wem?) – und was wird gegeben (Was?)'},
  {s:3,v:'zeigen',f:'zeigt',fix:'er',sl:['nom','dat','akk'],n:[['Weg','m','akk'],['Frau','f','dat']],q:{dat:'Wem?',akk:'Was?'},h:'Wem zeigt er etwas – und was zeigt er?'},
  {s:3,v:'schenken',f:'schenken',fix:'wir',sl:['nom','dat','akk'],n:[['Bild','n','akk'],['Eltern','pl','dat','Eltern']],q:{dat:'Wem?',akk:'Was?'},h:'Wem schenken wir etwas – und was?'},
  {s:3,v:'erklären',f:'erklärt',sl:['nom','dat','akk'],n:[['Regel','f','akk'],['Lehrerin','f','nom'],['Schüler','pl','dat','Schülern']],q:{nom:'Wer?',dat:'Wem?',akk:'Was?'},h:'Wer erklärt – wem – was?'}];
 const SN={1:'Stufe 1 · Akkusativ: Wen? Was?',2:'Stufe 2 · Dativ: Wem?',3:'Stufe 3 · Wem? und Was? zusammen'};
 let ri=Math.min(R.length-1,Math.max(0,+(st.bau&&st.bau.f)||0)),pos,art,sel,ERR,AERR,done;
 FA.innerHTML='<div class="bzk"><span class="bzst" id="fzSt"></span><span class="bzn" id="fzN"></span></div>'+
  '<div class="bzl">Das Verb und seine Rollen</div><div class="fzv" id="fzV"></div><div id="fzS"></div>'+
  '<p class="bzm" id="fzM" aria-live="polite"></p>'+
  '<div class="bzl">Nomen</div><div class="bzt" id="fzT"></div>'+
  '<p class="bzd" id="fzD" hidden></p><div id="fzTab" hidden></div>'+
  '<div class="bza" id="fzA" hidden><button type="button" class="bzb" id="fzW">Nächstes Verb →</button></div>';
 const r=()=>R[ri],form=(k,c)=>{const x=r().n[k];return c==='dat'&&x[1]==='pl'&&x[3]?x[3]:x[0];};
 const Q=c=>c==='nom'?(r().q.nom||'Wer?'):r().q[c];
 function msg(t){$('fzM').textContent=t;}
 function load(){pos=r().n.map(()=>null);art=r().n.map(()=>null);sel=null;ERR={};AERR={};done=false;
  $('fzSt').textContent=SN[r().s];$('fzN').textContent='Verb '+(ri+1)+' / '+R.length;
  msg('Lege jedes Nomen in seine Rolle. Dann wähle den Artikel.');try{st.bau=st.bau||{};st.bau.f=ri;if(typeof save==='function')save();}catch(e){}render();}
 function inSlot(c){return r().n.map((x,k)=>k).filter(k=>pos[k]===c);}
 function pruef(){ERR={};AERR={};const out=[];const N=r().n;
  r().sl.forEach(c=>{const ks=inSlot(c);if(ks.length>1)ks.slice(1).forEach(k=>{ERR[k]=1;out.push('In jede Rolle passt nur ein Nomen.');});});
  N.forEach((x,k)=>{if(ERR[k])return;if(pos[k]!==x[2]){ERR[k]=1;out.push('„'+x[0]+'“ passt nicht zu „'+Q(pos[k])+'“. '+r().h);}});
  N.forEach((x,k)=>{if(ERR[k])return;const c=pos[k],want=ART[c][x[1]];
   if(art[k]!==want){AERR[k]=1;out.push(Q(c)+' → '+CN[c]+'. „'+x[0]+'“ ist '+GN[x[1]]+': '+want+' '+form(k,c)+'.'+(c==='dat'&&x[1]==='pl'?' Im Dativ Plural bekommt das Nomen ein -n.':''));}});
  return out;}
 function fertig(){return pos.every(p=>p)&&art.every(a=>a);}
 function check(){if(!fertig()){done=false;return;}const e=pruef();done=!e.length;
  msg(done?'Richtig! Die Rolle bestimmt den Fall, der Fall den Artikel.':(e.length>1?e.length+' Fehler. ':'Noch ein Fehler. ')+e[0]);}
 function satz(){const part=c=>{if(c==='nom'&&r().fix)return r().fix;const k=r().n.findIndex((x,i)=>pos[i]===c);return k<0?'':art[k]+' '+form(k,c);};
  const w=[part('nom'),r().f].concat(r().sl.indexOf('dat')>=0?[part('dat')]:[],r().sl.indexOf('akk')>=0?[part('akk')]:[]).join(' ');
  return w.charAt(0).toUpperCase()+w.slice(1)+'.';}
 function nounEl(k,inside){const x=r().n[k],c=inside?pos[k]:null,b=document.createElement('button');b.type='button';
  b.className='bzs fzn'+(c?' '+c:'')+(sel===k?' sel':'')+(ERR[k]?' err':'');b.dataset.k=k;
  b.innerHTML='<span class="bzta">'+GK[x[1]]+'</span>'+(c?(art[k]?'<b>'+E(art[k])+'</b> ':'<i class="fzl">___</i> ')+E(form(k,c)).replace(/n$/,x[1]==='pl'&&c==='dat'&&x[3]&&x[3]!==x[0]?'<u>n</u>':'n'):E(x[0]));
  b.setAttribute('aria-label',x[0]+', '+GN[x[1]]+(c?', Rolle '+Q(c):''));
  b.onpointerdown=e=>drag(e,b,k);
  b.onclick=e=>{e.stopPropagation();if(Date.now()<noClick)return;
   if(inside&&sel!==null&&sel!==k){put(pos[k]);return;}
   if(inside){pos[k]=null;art[k]=null;sel=null;done=false;ERR={};AERR={};msg('Zurück zu den Nomen.');}
   else{sel=sel===k?null:k;if(sel!==null)msg('„'+x[0]+'“ ist '+GN[x[1]]+'. In welche Rolle gehört es?');}render();};return b;}
 function put(c){if(sel===null)return;pos[sel]=c;art[sel]=null;sel=null;ERR={};AERR={};done=false;msg('Jetzt den Artikel wählen.');check();render();}
 let noClick=0;
 function drag(e,b,k){if(e.button>0)return;const x0=e.clientX,y0=e.clientY;let g=null,ziel=null,dx=0,dy=0;
  const mv=ev=>{if(!g){if(Math.hypot(ev.clientX-x0,ev.clientY-y0)<8)return;const rc=b.getBoundingClientRect();dx=x0-rc.left;dy=y0-rc.top;
    g=b.cloneNode(true);g.classList.add('zug');g.style.cssText='position:fixed;z-index:9999;pointer-events:none;margin:0;width:'+rc.width+'px;left:'+rc.left+'px;top:'+rc.top+'px';document.body.appendChild(g);b.style.opacity='.3';}
   ev.preventDefault();g.style.left=(ev.clientX-dx)+'px';g.style.top=(ev.clientY-dy)+'px';
   const el=document.elementFromPoint(ev.clientX,ev.clientY),z=el&&(el.closest('#bzFall .fzb')||el.closest('#fzT'));
   if(z!==ziel){if(ziel)ziel.classList.remove('ueber');ziel=z;if(ziel)ziel.classList.add('ueber');}};
  const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
   if(!g)return;g.remove();b.style.opacity='';if(ziel)ziel.classList.remove('ueber');noClick=Date.now()+400;
   if(ziel&&ziel.classList.contains('fzb')){sel=k;put(ziel.dataset.c);}
   else if(ziel&&pos[k]){pos[k]=null;art[k]=null;done=false;ERR={};AERR={};msg('Zurück zu den Nomen.');render();}else render();};
  addEventListener('pointermove',mv,{passive:false});addEventListener('pointerup',up);addEventListener('pointercancel',up);}
 function tabelle(){const used={};r().n.forEach((x,k)=>{if(pos[k])used[pos[k]+x[1]]=1;});
  let h='<table class="fztab"><tr><th></th><th>m</th><th>f</th><th>n</th><th>Pl</th></tr>';
  ['nom','akk','dat'].forEach(c=>{h+='<tr><th class="'+c+'">'+CN[c].slice(0,3)+'</th>';['m','f','n','pl'].forEach(g=>{h+='<td class="'+c+(used[c+g]?' on':'')+'">'+ART[c][g]+(c==='dat'&&g==='pl'?' …n':'')+'</td>';});h+='</tr>';});
  return h+'</table>';}
 function render(){const V=$('fzV');V.innerHTML='<span class="bzp vb">'+E(r().v)+'</span>';
  const S=$('fzS');S.innerHTML='';
  r().sl.forEach(c=>{const row=document.createElement('div');row.className='fzs';
   row.innerHTML='<span class="fzq '+c+'">'+E(Q(c))+' · '+CN[c]+'</span>';
   const box=document.createElement('div');box.className='fzb'+(sel!==null?' hot':'');box.dataset.c=c;
   box.onclick=()=>{if(sel!==null)put(c);};
   if(sel!==null){box.setAttribute('role','button');box.tabIndex=0;box.setAttribute('aria-label','Hierhin: '+Q(c));box.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();put(c);}};}
   if(c==='nom'&&r().fix){const f=document.createElement('span');f.className='bzs nom fzfix';f.textContent=r().fix;box.appendChild(f);}
   inSlot(c).forEach(k=>{const w=document.createElement('div');w.className='fzw';w.appendChild(nounEl(k,true));
    const ch=document.createElement('div');ch.className='fzch';
    CH.forEach(a=>{const b=document.createElement('button');b.type='button';b.textContent=a;b.className=(art[k]===a?'on':'')+(art[k]===a&&AERR[k]?' err':'');
     b.setAttribute('aria-pressed',String(art[k]===a));b.onclick=e=>{e.stopPropagation();art[k]=a;ERR={};AERR={};check();if(!fertig())msg(pos.every(p=>p)?'Jetzt die anderen Artikel wählen.':'Weiter: Lege die übrigen Nomen in ihre Rolle.');render();};ch.appendChild(b);});
    w.appendChild(ch);box.appendChild(w);});
   row.appendChild(box);S.appendChild(row);});
  const T=$('fzT');T.innerHTML='';r().n.forEach((x,k)=>{if(!pos[k])T.appendChild(nounEl(k,false));});
  const zeigTab=fertig();$('fzD').hidden=!done;$('fzA').hidden=!done;$('fzTab').hidden=!zeigTab;
  if(done)$('fzD').textContent=satz();if(zeigTab)$('fzTab').innerHTML=tabelle();}
 $('fzW').onclick=()=>{ri=(ri+1)%R.length;load();};
 load();modus(st.bau&&st.bau.m==='f'?'f':'s');
})();
