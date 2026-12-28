/* 08.12. Bausteine, Modul Fälle: Das Verb öffnet Rollen (Wer? Wen?/Was? Wem? – auch mit Präposition: mit wem? wohin?).
   Nomen in die Rolle legen – der Stein nimmt die Farbe des Falls an –, dann Artikel (oder Pronomen-Form) wählen.
   Geprüft wird, wenn alles liegt. Bildsprache wie Satzbau. Außerdem: Umschalter der Module (Satzbau | Fälle | Zeiten). */
(function(){
 const P=document.getElementById('p-bau');if(!P||document.getElementById('bzFall'))return;
 const $=id=>document.getElementById(id);
 const E=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 /* Umschalter; der bisherige Inhalt (außer Einleitung) wandert in #bzSatz */
 const intro=P.querySelector('.bzi');const sw=document.createElement('div');sw.className='svg svtg bzmod';sw.style.setProperty('--n',2);sw.setAttribute('role','tablist');
 sw.innerHTML='<button type="button" role="tab" class="svb svo fr" data-m="s">Satzbau</button><button type="button" role="tab" class="svb svo fr" data-m="f">Fälle</button>';
 const SZ=document.createElement('div');SZ.id='bzSatz';SZ.dataset.mod='s';
 [...P.children].forEach(c=>{if(c!==intro)SZ.appendChild(c);});
 const FA=document.createElement('div');FA.id='bzFall';FA.dataset.mod='f';FA.hidden=true;
 if(intro)intro.after(sw);else P.prepend(sw);sw.after(SZ);SZ.after(FA);
 let st=(typeof store!=='undefined'&&store)||{};
 function modus(m){if(!P.querySelector('[data-mod="'+m+'"]'))m='s';
  [...sw.children].forEach(b=>{const on=b.dataset.m===m;b.classList.toggle('on',on);b.setAttribute('aria-selected',String(on));});
  P.querySelectorAll('[data-mod]').forEach(d=>{d.hidden=d.dataset.mod!==m;});
  try{st.bau=st.bau||{};st.bau.m=m;if(typeof save==='function')save();}catch(e){}}
 window.bzModus=modus;
 sw.onclick=e=>{const b=e.target.closest('button');if(b)modus(b.dataset.m);};

 const ART={nom:{m:'der',f:'die',n:'das',pl:'die'},akk:{m:'den',f:'die',n:'das',pl:'die'},dat:{m:'dem',f:'der',n:'dem',pl:'den'},gen:{m:'des',f:'der',n:'des',pl:'der'}};
 const CN={nom:'Nominativ',akk:'Akkusativ',dat:'Dativ',gen:'Genitiv'},GN={m:'maskulin',f:'feminin',n:'neutral',pl:'Plural',pro:'ein Pronomen'},GK={m:'m',f:'f',n:'n',pl:'Pl',pro:'Pron.'};
 const PRO={ich:{nom:'ich',akk:'mich',dat:'mir'},du:{nom:'du',akk:'dich',dat:'dir'},er:{nom:'er',akk:'ihn',dat:'ihm'},sie:{nom:'sie',akk:'sie',dat:'ihr'},wir:{nom:'wir',akk:'uns',dat:'uns'},ihr:{nom:'ihr',akk:'euch',dat:'euch'}};
 const PCH={ich:['ich','mich','mir'],du:['du','dich','dir'],er:['er','ihn','ihm'],sie:['sie','ihr','ihn'],wir:['wir','uns','euch']};
 const CH=['der','die','das','den','dem','des'];
 const QD={nom:'Wer?',akk:'Was?',dat:'Wem?',gen:'Wessen?'};
 /* Runde: v Infinitiv, f gebeugte Form, fix Subjekt, sl Rollen (Fall oder {id,c,p,q}), n Nomen [Wort, Genus, Rolle, Form in dieser Rolle], h Denkhilfe, t Satzende */
 const R=[
  {s:1,v:'sehen',f:'sehe',fix:'ich',sl:['nom',{id:'akk',c:'akk',q:'Wen?'}],n:[['Hund','m','akk']],h:'Wen sehe ich?'},
  {s:1,v:'kaufen',f:'kaufen',fix:'wir',sl:['nom','akk'],n:[['Tasche','f','akk']],h:'Was kaufen wir?'},
  {s:1,v:'suchen',f:'sucht',fix:'er',sl:['nom','akk'],n:[['Buch','n','akk']],h:'Was sucht er?'},
  {s:1,v:'brauchen',f:'brauche',fix:'ich',sl:['nom','akk'],n:[['Schuhe','pl','akk']],h:'Was brauche ich?'},
  {s:2,v:'helfen',f:'helfe',fix:'ich',sl:['nom','dat'],n:[['Mann','m','dat']],h:'helfen fragt immer: Wem helfe ich?'},
  {s:2,v:'danken',f:'danken',fix:'wir',sl:['nom','dat'],n:[['Lehrerin','f','dat']],h:'danken fragt: Wem danken wir?'},
  {s:2,v:'gehören',f:'gehört',sl:[{id:'nom',c:'nom',q:'Was?'},'dat'],n:[['Fahrrad','n','nom'],['Kind','n','dat']],h:'Was gehört wem? Das Fahrrad gehört – wem?'},
  {s:2,v:'antworten',f:'antwortet',fix:'sie',sl:['nom','dat'],n:[['Kinder','pl','dat','Kindern']],h:'Wem antwortet sie?'},
  {s:3,v:'geben',f:'gebe',fix:'ich',sl:['nom','dat','akk'],n:[['Ball','m','akk'],['Kind','n','dat']],h:'Wer bekommt etwas (Wem?) – und was wird gegeben (Was?)'},
  {s:3,v:'zeigen',f:'zeigt',fix:'er',sl:['nom','dat','akk'],n:[['Weg','m','akk'],['Frau','f','dat']],h:'Wem zeigt er etwas – und was zeigt er?'},
  {s:3,v:'schenken',f:'schenken',fix:'wir',sl:['nom','dat','akk'],n:[['Bild','n','akk'],['Eltern','pl','dat']],h:'Wem schenken wir etwas – und was?'},
  {s:3,v:'erklären',f:'erklärt',sl:['nom','dat','akk'],n:[['Regel','f','akk'],['Lehrerin','f','nom'],['Schüler','pl','dat','Schülern']],h:'Wer erklärt – wem – was?'},
  {s:4,v:'fahren',f:'fahre',fix:'ich',sl:['nom',{id:'mit',c:'dat',p:'mit',q:'Womit?'}],n:[['Bus','m','mit']],h:'mit verlangt immer den Dativ.'},
  {s:4,v:'wohnen',f:'wohnt',fix:'sie',sl:['nom',{id:'bei',c:'dat',p:'bei',q:'Bei wem?'}],n:[['Oma','f','bei']],h:'bei verlangt immer den Dativ.'},
  {s:4,v:'kaufen',f:'kaufen',fix:'wir',sl:['nom','akk',{id:'fuer',c:'akk',p:'für',q:'Für wen?'}],n:[['Mutter','f','fuer'],['Geschenk','n','akk']],h:'Was kaufen wir – und für wen? für verlangt den Akkusativ.'},
  {s:4,v:'gehen',f:'geht',fix:'er',sl:['nom',{id:'ohne',c:'akk',p:'ohne',q:'Ohne wen?'}],n:[['Hund','m','ohne']],h:'ohne verlangt immer den Akkusativ.'},
  {s:5,v:'legen',f:'lege',fix:'ich',sl:['nom','akk',{id:'auf',c:'akk',p:'auf',q:'Wohin?'}],n:[['Tisch','m','auf'],['Buch','n','akk']],h:'legen ist eine Bewegung: Wohin? → Akkusativ.'},
  {s:5,v:'liegen',f:'liegt',sl:[{id:'nom',c:'nom',q:'Was?'},{id:'auf',c:'dat',p:'auf',q:'Wo?'}],n:[['Buch','n','nom'],['Tisch','m','auf']],h:'liegen ist ein Ort, keine Bewegung: Wo? → Dativ.'},
  {s:5,v:'stellen',f:'stellen',fix:'wir',sl:['nom','akk',{id:'in',c:'akk',p:'in',q:'Wohin?'}],n:[['Lampe','f','akk'],['Ecke','f','in']],h:'stellen ist eine Bewegung: Wohin? → Akkusativ.'},
  {s:5,v:'stehen',f:'steht',sl:[{id:'nom',c:'nom',q:'Was?'},{id:'in',c:'dat',p:'in',q:'Wo?'}],n:[['Ecke','f','in'],['Lampe','f','nom']],h:'stehen ist ein Ort: Wo? → Dativ.'},
  {s:6,v:'bleiben',f:'bleiben',fix:'wir',sl:['nom',{id:'weg',c:'gen',p:'wegen',q:'Warum?'}],n:[['Regen','m','weg','Regens']],t:'zu Hause',h:'wegen verlangt den Genitiv.'},
  {s:6,v:'spazieren gehen',f:'geht',fix:'sie',sl:['nom',{id:'tr',c:'gen',p:'trotz',q:'Trotz was?'}],n:[['Kälte','f','tr']],t:'spazieren',h:'trotz verlangt den Genitiv.'},
  {s:6,v:'nehmen',f:'nehme',fix:'ich',sl:['nom','akk',{id:'st',c:'gen',p:'statt',q:'Statt was?'}],n:[['Zug','m','st','Zuges'],['Bus','m','akk']],h:'Was nehme ich – und statt was? statt verlangt den Genitiv.'},
  {s:7,v:'helfen',f:'hilfst',fix:'du',sl:['nom','dat'],n:[['ich','pro','dat']],h:'helfen fragt: Wem? – Pronomen im Dativ.'},
  {s:7,v:'sehen',f:'sehe',fix:'ich',sl:['nom',{id:'akk',c:'akk',q:'Wen?'}],n:[['du','pro','akk']],h:'sehen fragt: Wen? – Pronomen im Akkusativ.'},
  {s:7,v:'danken',f:'dankt',fix:'er',sl:['nom','dat'],n:[['sie','pro','dat']],h:'danken fragt: Wem?'},
  {s:7,v:'besuchen',f:'besucht',fix:'sie',sl:['nom',{id:'akk',c:'akk',q:'Wen?'}],n:[['wir','pro','akk']],h:'besuchen fragt: Wen?'},
  {s:7,v:'geben',f:'geben',fix:'wir',sl:['nom','dat','akk'],n:[['Buch','n','akk'],['er','pro','dat']],h:'Wem geben wir es – und was?'}];
 const SN={1:'Stufe 1 · Akkusativ: Wen? Was?',2:'Stufe 2 · Dativ: Wem?',3:'Stufe 3 · Wem? und Was? zusammen',4:'Stufe 4 · Präpositionen: mit, bei, für, ohne',5:'Stufe 5 · Wo? oder Wohin?',6:'Stufe 6 · Genitiv: wegen, trotz, statt',7:'Stufe 7 · Pronomen: mir, dich, ihm …'};
 const OK={4:'Richtig! Hier bestimmt die Präposition den Fall.',5:'Richtig! Gleiche Präposition – Wo? → Dativ, Wohin? → Akkusativ.',6:'Richtig! Diese Präpositionen verlangen den Genitiv.',7:'Richtig! Auch Pronomen ändern ihre Form mit dem Fall.'};
 let ri=Math.min(R.length-1,Math.max(0,+(st.bau&&st.bau.f)||0)),pos,art,sel,ERR,AERR,done,SL;
 FA.innerHTML='<div class="sv bzsv">'+
  '<div class="sn bzkopf"><span class="snc" id="fzSt"></span><span class="bzn" id="fzN"></span></div>'+
  '<div class="sn"><div class="svg bzrow" id="fzBand"></div><div class="svg bzrow" id="fzS"></div></div>'+
  '<div class="sn"><div class="snh" id="fzHero"></div></div>'+
  '<div class="sn" id="fzBild"></div>'+
  '<div class="sn"><div class="snc snant">Nomen · antippen oder ziehen</div><div class="bztr" id="fzT"></div></div>'+
  '<div class="sn"><div class="snc snant" id="fzChL">Artikel</div><div class="svg" id="fzCh"></div></div>'+
  '<div class="sn" id="fzInfo"></div>'+
  '<div id="fzTab" hidden></div>'+
  '<p class="bzd" id="fzD" hidden></p>'+
  '<div class="bza" id="fzA" hidden><button type="button" class="bzb" id="fzW">Nächstes Verb →</button></div></div>';
 const r=()=>R[ri];
 const slot=id=>SL.find(s=>s.id===id),cOf=id=>slot(id).c,Q=id=>slot(id).q;
 const isPro=k=>r().n[k][1]==='pro';
 const form=(k,id)=>{const x=r().n[k];if(x[1]==='pro')return art[k]||x[0];return id===x[2]&&x[3]?x[3]:x[0];};
 const want=k=>{const x=r().n[k],c=cOf(x[2]);return x[1]==='pro'?PRO[x[0]][c]:ART[c][x[1]];};
 const PL='<svg class="ar" viewBox="-12 -12 24 24" aria-hidden="true"><path class="dt" transform="rotate(180)" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/></svg>',PR='<svg class="ar" viewBox="-12 -12 24 24" aria-hidden="true"><path class="dt" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/></svg>';
 window.bzPfeile=[PL,PR];
 const COL={nom:'#ededeb',akk:'#f0be83',dat:'#c3ccfc',gen:'#a98ae0'};
 let aktiv=null,MSG='';
 function msg(t){MSG=t;const m=$('fzM');if(m)m.textContent=t;}
 function load(){SL=r().sl.map(x=>typeof x==='string'?{id:x,c:x,q:QD[x]}:x);
  pos=r().n.map(()=>null);art=r().n.map(()=>null);sel=null;aktiv=null;ERR={};AERR={};done=false;
  $('fzSt').textContent=SN[r().s];$('fzN').textContent='Verb '+(ri+1)+' / '+R.length;
  msg('Lege jedes Nomen in seine Rolle. Dann wähle '+(r().n.some((x,k)=>isPro(k))?'die passende Form.':'den Artikel.'));
  try{st.bau=st.bau||{};st.bau.f=ri;if(typeof save==='function')save();}catch(e){}render();}
 const inSlot=id=>r().n.map((x,k)=>k).filter(k=>pos[k]===id);
 function pruef(){ERR={};AERR={};const out=[];const N=r().n;
  SL.forEach(s=>{const ks=inSlot(s.id);if(ks.length>1)ks.slice(1).forEach(k=>{ERR[k]=1;out.push('In jede Rolle passt nur ein Nomen.');});});
  N.forEach((x,k)=>{if(ERR[k])return;if(pos[k]!==x[2]){ERR[k]=1;out.push('„'+x[0]+'“ passt nicht zu „'+(slot(pos[k]).p?slot(pos[k]).p+' – ':'')+Q(pos[k])+'“. '+r().h);}});
  N.forEach((x,k)=>{if(ERR[k])return;const s=slot(pos[k]),c=s.c,w=want(k);if(art[k]===w)return;AERR[k]=1;
   const vor=(s.p?s.p:s.q)+' → '+CN[c];
   if(x[1]==='pro')out.push(vor+': '+x[0]+' → '+w+'.');
   else out.push(vor+'. „'+x[0]+'“ ist '+GN[x[1]]+': '+(s.p?s.p+' ':'')+w+' '+form(k,x[2])+'.'+(c==='dat'&&x[1]==='pl'&&x[3]?' Im Dativ Plural bekommt das Nomen ein -n.':'')+(c==='gen'&&x[3]?' Im Genitiv bekommen maskuline und neutrale Nomen -s oder -es.':''));});
  return out;}
 const fertig=()=>pos.every(p=>p)&&art.every(a=>a);
 function check(){if(!fertig()){done=false;return;}const e=pruef();done=!e.length;
  msg(done?(OK[r().s]||'Richtig! Die Rolle bestimmt den Fall, der Fall den Artikel.'):(e.length>1?e.length+' Fehler. ':'Noch ein Fehler. ')+e[0]);}
 const nounTxt=(k,id)=>{const x=r().n[k];if(x[1]==='pro')return art[k]?'<b>'+E(art[k])+'</b>':'___ ('+E(x[0])+')';
  const f=form(k,id),extra=f!==x[0]&&f.indexOf(x[0])===0?f.slice(x[0].length):'';
  return (art[k]?'<b>'+E(art[k])+'</b> ':'___ ')+E(extra?x[0]:f)+(extra?'<u>'+E(extra)+'</u>':'');};
 function teil(s,html){if(s.id==='nom'&&r().fix)return E(r().fix);const k=r().n.findIndex((x,i)=>pos[i]===s.id);
  if(k<0)return html?'<span class="bzlu">___</span>':'';
  const t=(s.p?E(s.p)+' ':'')+(isPro(k)?(art[k]?E(art[k]):'___'):(art[k]?E(art[k]):'___')+' '+E(form(k,s.id)));
  return html?'<span class="np'+(ERR[k]||AERR[k]?' bzerr':'')+'" style="background:'+COL[s.c]+'">'+t+'</span>':t.replace(/<[^>]+>/g,'');}
 function folge(){const proIn=s=>r().n.some((x,k)=>pos[k]===s.id&&isPro(k));
  return SL.filter(s=>s.id!=='nom').map((s,i)=>[s,i]).sort((a,b)=>(proIn(b[0])-proIn(a[0]))||(a[1]-b[1])).map(x=>x[0]);}
 function satzH(){const w=[teil(slot('nom'),1),'<b class="bzvb">'+E(r().f)+'</b>'].concat(folge().map(s=>teil(s,1)),r().t?[E(r().t)]:[]).join(' ');
  return w.replace(/^(<span[^>]*>)?([a-zäöü])/,(m,a,b)=>(a||'')+b.toUpperCase())+'.';}
 function satz(){const w=[teil(slot('nom')),r().f].concat(folge().map(s=>teil(s)),r().t?[r().t]:[]).join(' ');return w.charAt(0).toUpperCase()+w.slice(1)+'.';}
 function setzeAktiv(k){aktiv=k;render();}
 function put(id){if(sel===null)return;const k=sel;pos[k]=id;art[k]=null;sel=null;aktiv=k;ERR={};AERR={};done=false;msg(isPro(k)?'Jetzt die Form wählen.':'Jetzt den Artikel wählen.');check();render();}
 let noClick=0;
 function drag(e,b,k){if(e.button>0)return;const x0=e.clientX,y0=e.clientY;let g=null,ziel=null,dx=0,dy=0;
  const mv=ev=>{if(!g){if(Math.hypot(ev.clientX-x0,ev.clientY-y0)<8)return;const rc=b.getBoundingClientRect();dx=x0-rc.left;dy=y0-rc.top;
    g=b.cloneNode(true);g.classList.add('zug');g.style.cssText='position:fixed;z-index:10050;pointer-events:none;margin:0;width:'+rc.width+'px;height:'+rc.height+'px;left:'+rc.left+'px;top:'+rc.top+'px;background:#cdff3e';document.body.appendChild(g);b.style.opacity='.3';}
   ev.preventDefault();g.style.left=(ev.clientX-dx)+'px';g.style.top=(ev.clientY-dy)+'px';
   const el=document.elementFromPoint(ev.clientX,ev.clientY),z=el&&(el.closest('#fzS .bzslot')||el.closest('#fzT'));
   if(z!==ziel){if(ziel)ziel.classList.remove('ueber');ziel=z;if(ziel)ziel.classList.add('ueber');}};
  const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
   if(!g)return;g.remove();b.style.opacity='';if(ziel)ziel.classList.remove('ueber');noClick=Date.now()+400;
   if(ziel&&ziel.classList.contains('bzslot')&&ziel.dataset.id){sel=k;put(ziel.dataset.id);}
   else if(ziel&&pos[k]){pos[k]=null;art[k]=null;done=false;ERR={};AERR={};msg('Zurück zu den Nomen.');render();}else render();};
  addEventListener('pointermove',mv,{passive:false});addEventListener('pointerup',up);addEventListener('pointercancel',up);}
 function tabelle(){const used={};r().n.forEach((x,k)=>{if(pos[k])used[cOf(pos[k])+(x[1]==='pro'?x[0]:x[1])]=1;});
  const pro=r().n.some((x,k)=>isPro(k)),gen=SL.some(s=>s.c==='gen');
  const cs=pro?['nom','akk','dat']:gen?['nom','akk','dat','gen']:['nom','akk','dat'],gs=pro?['ich','du','er','sie','wir','ihr']:['m','f','n','pl'];
  let h='<table class="fztab'+(pro?' pro':'')+'"><tr><th></th>'+gs.map(g=>'<th>'+(pro?g:GK[g])+'</th>').join('')+'</tr>';
  cs.forEach(c=>{h+='<tr><th class="'+c+'">'+CN[c].slice(0,3)+'</th>';gs.forEach(g=>{const v=pro?PRO[g][c]:ART[c][g]+(c==='dat'&&g==='pl'?' <small>+n</small>':c==='gen'&&(g==='m'||g==='n')?' <small>+s</small>':'');
   h+='<td class="'+c+(used[c+g]?' on':'')+'">'+v+'</td>';});h+='</tr>';});
  return h+'</table>';}
 function render(){const n=SL.length;
  /* Kopfband: Rollen in Fallfarbe (wie WER? WEN? WEM? WESSEN? in Sehen) */
  const B=$('fzBand');B.style.setProperty('--n',n);
  B.innerHTML=SL.map(s=>'<span class="svb svbn" style="background:'+COL[s.c]+'">'+E((s.p?s.p+' · ':'')+s.q)+'</span>').join('');
  /* graues Band mit weißen Feldern: hier hinein */
  const S=$('fzS');S.style.setProperty('--n',n);S.innerHTML='';
  SL.forEach(s=>{const fest=s.id==='nom'&&r().fix,ks=inSlot(s.id),d=document.createElement('div');
   d.className='bzslot'+(sel!==null&&!fest?' hot':'')+(fest?' fest':'');d.dataset.id=fest?'':s.id;d.style.setProperty('--fc',COL[s.c]);
   if(fest)d.innerHTML='<span class="bzin" style="background:'+COL[s.c]+'">'+E(r().fix)+'</span>';
   else if(!ks.length)d.innerHTML='<span class="bzhol">'+(sel!==null?'hier antippen':'hierhin')+'</span>';
   ks.forEach(k=>{const b=document.createElement('button');b.type='button';b.className='bzin'+(aktiv===k?' akt':'')+(ERR[k]||AERR[k]?' err':'');b.dataset.k=k;
    b.style.background=COL[s.c];b.innerHTML=nounTxt(k,s.id);b.setAttribute('aria-label',r().n[k][0]+' in '+s.q);
    b.onpointerdown=e=>drag(e,b,k);
    b.onclick=e=>{e.stopPropagation();if(Date.now()<noClick)return;if(sel!==null&&sel!==k){put(s.id);return;}
     if(aktiv===k){pos[k]=null;art[k]=null;aktiv=null;done=false;ERR={};AERR={};msg('Zurück zu den Nomen.');render();}else setzeAktiv(k);};
    d.appendChild(b);});
   d.onclick=()=>{if(sel!==null&&!fest)put(s.id);};
   if(sel!==null&&!fest){d.setAttribute('role','button');d.tabIndex=0;d.setAttribute('aria-label','Hierhin: '+s.q);d.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();put(s.id);}};}
   S.appendChild(d);});
  /* großer Satz mit Pfeilen (wie Sehen) */
  $('fzHero').innerHTML='<span role="button" tabindex="0" class="svar l" aria-label="Voriges Verb">'+PL+'</span><div class="sns">'+satzH()+'</div><span role="button" tabindex="0" class="svar r" aria-label="Nächstes Verb">'+PR+'</span>';
  $('fzHero').querySelector('.l').onclick=()=>{ri=(ri-1+R.length)%R.length;load();};$('fzHero').querySelector('.r').onclick=()=>{ri=(ri+1)%R.length;load();};
  /* Bildung: Grundform → Form im Fall */
  const ak=aktiv!==null&&pos[aktiv]?aktiv:r().n.findIndex((x,k)=>pos[k]);
  let bild='<div class="snbl"><div class="snbh"><span class="snc">Bildung · Rolle → Fall → Artikel</span></div><span class="snf">';
  if(ak>=0&&pos[ak]){const x=r().n[ak],s=slot(pos[ak]),c=s.c;
   bild+=x[1]==='pro'?E(x[0])+' → '+(s.q)+' → '+CN[c]+(done?' → <span class="np" style="background:'+COL[c]+'">'+E(want(ak))+'</span>':''):
    E(ART.nom[x[1]]+' '+x[0])+' → '+E(s.q)+' → '+CN[c]+(done?' → <span class="np" style="background:'+COL[c]+'">'+E((s.p?s.p+' ':'')+want(ak)+' '+form(ak,x[2]))+'</span>':'');}
  else bild+='<span class="bzgr">'+E(r().v)+' braucht: '+SL.map(s=>E((s.p?s.p+' ':'')+s.q)).join(' · ')+'</span>';
  $('fzBild').innerHTML=bild+'</span></div>';
  /* Nomen */
  const T=$('fzT');T.innerHTML='';r().n.forEach((x,k)=>{if(pos[k])return;const b=document.createElement('button');b.type='button';
   b.className='bzno'+(sel===k?' sel':'');b.dataset.k=k;b.innerHTML=E(x[0])+' <small>'+GK[x[1]]+'</small>';b.setAttribute('aria-label',x[0]+', '+GN[x[1]]);
   b.onpointerdown=e=>drag(e,b,k);
   b.onclick=e=>{e.stopPropagation();if(Date.now()<noClick)return;sel=sel===k?null:k;if(sel!==null)msg('„'+x[0]+'“ ist '+GN[x[1]]+'. In welche Rolle gehört es? Tippe ein Feld im grauen Band.');render();};
   T.appendChild(b);});
  if(!T.children.length)T.innerHTML='<span class="bzgr">alle gelegt</span>';
  /* Artikel bzw. Pronomen-Form für das gewählte Nomen */
  const C=$('fzCh'),opts=ak>=0&&pos[ak]?(isPro(ak)?PCH[r().n[ak][0]]:CH):CH;C.style.setProperty('--n',opts.length);
  $('fzChL').textContent=(ak>=0&&pos[ak]?(isPro(ak)?'Form':'Artikel')+' für „'+r().n[ak][0]+'“':'Artikel');
  C.innerHTML=opts.map(a=>'<span role="button" tabindex="0" class="svb svo fr bzart'+(ak>=0&&art[ak]===a?' on'+(AERR[ak]?' err':''):'')+'" data-a="'+E(a)+'">'+E(a)+'</span>').join('');
  C.querySelectorAll('.bzart').forEach(b=>{const go=()=>{if(!(ak>=0&&pos[ak])){msg('Lege zuerst ein Nomen in eine Rolle.');render();return;}
    art[ak]=b.dataset.a;ERR={};AERR={};check();
    if(!fertig()){const nx=r().n.findIndex((x,k)=>pos[k]&&!art[k]);if(nx>=0)aktiv=nx;msg(pos.every(p=>p)?'Jetzt die anderen wählen.':'Weiter: Lege die übrigen Nomen in ihre Rolle.');}
    render();};b.onclick=go;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}};});
  /* Zeilen wie Gebrauch / Signale / Achtung */
  $('fzInfo').innerHTML='<div class="svr bzsvr"><span>'+(done?'Richtig':ERR&&Object.keys(ERR).length||Object.keys(AERR).length?'Achtung':'Hinweis')+'</span><span id="fzM">'+E(MSG)+'</span></div>'+
   '<div class="svr bzsvr"><span>Frage</span><span>'+E(r().h)+'</span></div>';
  const zeigTab=fertig();$('fzD').hidden=!done;$('fzA').hidden=!done;$('fzTab').hidden=!zeigTab;
  if(done)$('fzD').textContent=satz();if(zeigTab)$('fzTab').innerHTML=tabelle();}
 P._fz=R;/* für tests/ */
 $('fzW').onclick=()=>{ri=(ri+1)%R.length;load();};
 load();modus(st.bau&&st.bau.m||'s');
})();
