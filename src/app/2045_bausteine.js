/* 08.12. Bausteine: Sätze aus farbigen Steinen bauen (Modul Satzbau). Bildsprache: claude/bildsprache-bausteine.md
   Steht vor 2060_tabs.js, damit der Abschnitt p-bau in die Reihenfolge der Seiten einsortiert wird (unter Grammatik). */
(function(){
 const SC=document.getElementById('hscroll');if(!SC||document.getElementById('p-bau'))return;
 const P=document.createElement('section');P.className='hp bz';P.id='p-bau';SC.appendChild(P);
 /* k: nom akk dat ang (Angabe) v1 (gebeugtes Verb) v2 (zweiter Verbteil) · n = Reihenfolge im Nebensatz/Mittelfeld · zus: Verbteil wird im Nebensatz angehängt (an+rufe) */
 const TK={te:'Te',ka:'Ka',mo:'Mo',lo:'Lo'},TO={te:0,ka:1,mo:2,lo:3};
 const W={nom:'Wer?',akk:'Was?',akkp:'Wen?',dat:'Wem?'};
 const L=[
  {s:1,v:'trinken',need:['nom','akk'],st:[['a','morgens','ang',0,'te'],['b','Kaffee','akk'],['c','trinke','v1'],['d','ich','nom']],n:'dab'},
  {s:1,v:'spielen',need:['nom'],st:[['a','im Garten','ang',0,'lo'],['b','spielen','v1'],['c','die Kinder','nom']],n:'ca'},
  {s:1,v:'lesen',need:['nom','akk'],st:[['a','die Zeitung','akk'],['b','am Abend','ang',0,'te'],['c','liest','v1'],['d','mein Vater','nom']],n:'dba'},
  {s:2,v:'schicken',need:['nom','dat','akk'],st:[['c','dem Vater','dat'],['a','gestern','ang',0,'te'],['f','geschickt','v2'],['b','habe','v1'],['e','einen Brief','akk'],['d','ich','nom']],n:'dace'},
  {s:2,v:'machen',need:['nom','akk'],st:[['a','einen Ausflug','akk'],['b','wollen','v1'],['c','am Wochenende','ang',0,'te'],['d','machen','v2'],['e','wir','nom']],n:'eca'},
  {s:2,v:'ankommen',need:['nom'],st:[['a','pünktlich','ang',0,'mo'],['b','ist','v1'],['c','in Wien','ang',0,'lo'],['d','angekommen','v2'],['e','der Zug','nom']],n:'eac'},
  {s:2,v:'anrufen',need:['nom','akkp'],st:[['a','an','v2',1],['b','morgen','ang',0,'te'],['c','rufe','v1'],['d','dich','akk'],['e','ich','nom']],n:'edb'},
  {s:3,v:'zeigen',need:['nom','dat','akk'],st:[['e','das Museum','akk'],['b','zeigt','v1'],['a','morgen','ang',0,'te'],['c','die Lehrerin','nom'],['d','den Kindern','dat']],n:'cade'},
  {s:3,v:'schenken',need:['nom','dat','akk'],st:[['a','ein Buch','akk'],['b','hat','v1'],['c','ihrer Freundin','dat'],['d','geschenkt','v2'],['e','sie','nom']],n:'eca'},
  {s:3,v:'bringen',need:['nom','dat','akk'],st:[['a','die Rechnung','akk'],['b','gleich','ang',0,'te'],['c','bringt','v1'],['d','uns','dat'],['e','der Kellner','nom']],n:'edba'},
  {s:3,v:'helfen',need:['nom','dat'],st:[['a','seiner Nachbarin','dat'],['b','hilft','v1'],['c','jeden Samstag','ang',0,'te'],['d','mein Bruder','nom']],n:'dca'},
  {s:3,v:'erklären',need:['nom','dat','akk'],st:[['a','die Regel','akk'],['b','hat','v1'],['c','noch einmal','ang',0,'te'],['d','erklärt','v2'],['e','uns','dat'],['f','der Lehrer','nom']],n:'feca'},
  {s:4,v:'fahren',need:['nom'],st:[['a','mit dem Zug','ang',0,'mo'],['b','fahre','v1'],['c','nach Berlin','ang',0,'lo'],['d','wegen der Arbeit','ang',0,'ka'],['e','morgen','ang',0,'te'],['f','ich','nom']],n:'fedac'},
  {s:4,v:'warten',need:['nom'],st:[['a','im Zimmer','ang',0,'lo'],['b','hat','v1'],['c','leise','ang',0,'mo'],['d','gewartet','v2'],['e','aus Angst','ang',0,'ka'],['f','gestern','ang',0,'te'],['g','sie','nom']],n:'gfeca'},
  {s:4,v:'gehen',need:['nom'],st:[['a','zu Fuß','ang',0,'mo'],['b','sind','v1'],['c','in die Stadt','ang',0,'lo'],['d','trotz des Regens','ang',0,'ka'],['e','gegangen','v2'],['f','am Sonntag','ang',0,'te'],['g','wir','nom']],n:'gfdac'},
  {s:4,v:'geben',need:['nom','dat','akk'],st:[['a','die Spritze','akk'],['b','hat','v1'],['c','im Wartezimmer','ang',0,'lo'],['d','geduldig','ang',0,'mo'],['e','gegeben','v2'],['f','dem Kind','dat'],['g','gestern','ang',0,'te'],['h','der Arzt','nom']],n:'hfgdca'},
  {s:5,t:'w',v:'spielen',need:['nom'],st:[['a','die Kinder','nom'],['b','wo','w'],['c','spielen','v1']],n:'a'},
  {s:5,t:'w',v:'schicken',need:['nom','akk'],st:[['a','den Brief','akk'],['b','hast','v1'],['c','wann','w'],['d','geschickt','v2'],['e','du','nom']],n:'ea'},
  {s:5,t:'w',v:'schenken',need:['nom','dat','akk'],st:[['a','die Blumen','akk'],['b','schenkst','v1'],['c','du','nom'],['d','wem','w',0,'','dat']],n:'ca'},
  {s:5,t:'ns',v:'regnen',need:['nom'],st:[['a','regnet','v1'],['b','heute','ang',0,'te'],['c','obwohl','kj'],['d','es','nom']],n:'db'},
  {s:5,t:'ns',v:'fahren',need:['nom'],st:[['a','nach Wien','ang',0,'lo'],['b','dass','kj'],['c','fährt','v1'],['d','morgen','ang',0,'te'],['e','er','nom']],n:'eda'},
  {s:5,t:'ns',v:'geben',need:['nom','dat','akk'],st:[['a','das Buch','akk'],['b','gibst','v1'],['c','wenn','kj'],['d','mir','dat'],['e','du','nom']],n:'eda'},
  {s:5,t:'ns',v:'verpassen',need:['nom','akk'],st:[['a','haben','v1'],['b','den Zug','akk'],['c','verpasst','v2'],['d','weil','kj'],['e','wir','nom']],n:'eb'}];
 const SN={1:'Stufe 1 · Verb auf Platz 2',2:'Stufe 2 · Die Satzklammer',3:'Stufe 3 · Wem? und Was?',4:'Stufe 4 · TeKaMoLo',5:'Stufe 5 · Fragen und Nebensätze'};
 const FN={vf:'Vorfeld',v1:'Platz 2',mf:'Mittelfeld',v2:'Ende'};
 const FALL={nom:'Nominativ',akk:'Akkusativ',dat:'Dativ',ang:'Angabe',v1:'Verb',v2:'Verb',w:'Fragewort',kj:'Konjunktion'};
 let st=(typeof store!=='undefined'&&store)||{};
 let fr=false;let si=Math.min(L.length-1,Math.max(0,+(st.bau&&st.bau.i)||0)),S,F,sel,neb;
 const E=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 P.innerHTML='<p class="bzi">Sätze aus Steinen bauen. <b>Rot</b> ist das Verb, die <b>Farbe</b> zeigt den Fall.</p>'+
  '<div class="bzk"><span class="bzst" id="bzSt"></span><span class="bzn" id="bzN"></span></div>'+
  '<div class="bzl">Das Verb braucht</div><div class="bzv" id="bzV"></div>'+
  '<div class="bzl">Der Satz</div><div class="bzr" id="bzR"></div>'+
  '<p class="bztk" id="bzTk" hidden>Angaben im Mittelfeld: <b>Te</b> wann → <b>Ka</b> warum → <b>Mo</b> wie → <b>Lo</b> wo</p>'+
  '<p class="bzm" id="bzM" aria-live="polite"></p>'+
  '<div class="bzl">Steine</div><div class="bzt" id="bzT"></div>'+
  '<p class="bzd" id="bzD" hidden></p>'+
  '<div class="bza" id="bzA" hidden><button type="button" class="bzb" id="bzU">Umstellen</button><button type="button" class="bzb" id="bzF">Frage</button><button type="button" class="bzb" id="bzNs">Nebensatz</button><button type="button" class="bzb" id="bzW">Nächster Satz →</button></div>'+
  '<div class="bzkj" id="bzKj" hidden><button type="button">weil</button><button type="button">dass</button><button type="button">obwohl</button><button type="button">wenn</button></div>'+
  '<div class="bzg"><span data-k="nom"><i style="background:#ededeb"></i>Nominativ</span><span data-k="akk"><i style="background:#f0be83"></i>Akkusativ</span><span data-k="dat"><i style="background:#c3ccfc"></i>Dativ</span><span data-k="v"><i class="v"></i>Verb</span><span data-k="ang"><i class="g"></i>Angabe</span><span data-k="w"><i class="q"></i>Fragewort</span><span data-k="kj"><i class="kk"></i>Konjunktion</span></div>';
 const $=id=>document.getElementById(id);
 const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
 const where=id=>{for(const f in F)if(F[f].indexOf(id)>=0)return f;return null;};
 const ids=()=>Object.keys(S),all=()=>ids().every(where),isV=id=>S[id].k==='v1'||S[id].k==='v2';
 const nOrder=()=>L[si].n.split('');
 const typ=()=>L[si].t||'',byK=k=>ids().filter(i=>S[i].k===k);
 let kjSel='weil';
 const PRO=/^(ich|du|er|es|sie|wir|ihr|mir|dir|ihm|uns|euch|ihnen|mich|dich|ihn)$/;
 function mfOk(){const m=F.mf,i=m.findIndex(x=>S[x].k==='nom');if(i<1)return true;
  return !PRO.test(S[m[i]].t)&&m.slice(0,i).every(x=>PRO.test(S[x].t)&&S[x].k!=='ang');}
 function msg(t){$('bzM').textContent=t;}
 function merk(){try{st.bau={i:si};if(typeof save==='function')save();}catch(e){}}
 function load(){S={};L[si].st.forEach(x=>{S[x[0]]={id:x[0],t:x[1],k:x[2],zus:!!x[3],a:x[4]||'',c:x[5]||''};});F={vf:[],v1:[],mf:[],v2:[]};sel=null;neb=false;fr=false;ERR={};
  $('bzSt').textContent=SN[L[si].s];$('bzN').textContent='Satz '+(si+1)+' / '+L.length;msg('Tippe einen Stein an, dann ein Feld.');merk();render();}
 function lay(){if(!neb)return F;
  const v1=byK('v1'),v2=byK('v2'),n=nOrder();
  if(typ()==='ns')return {vf:[n[0]],v1:v1,mf:n.slice(1),v2:v2};
  if(typ()==='w')return {vf:[],v1:byK('w'),mf:n,v2:v2.concat(v1)};
  return {vf:[],v1:['KJ'],mf:n,v2:v2.concat(v1)};}
 const kj=()=>fr?'ob':kjSel;
 const capV=(f,s)=>f==='vf'||(fr&&!neb&&f==='v1'&&!F.vf.length)?cap(s.t):s.t;
 function hint(s){return s.k==='w'?'Das Fragewort. Wohin gehört es?':s.k==='kj'?'Die Konjunktion. Sie leitet den Nebensatz ein. Wohin?':typ()==='ns'&&s.k==='v1'?'Das gebeugte Verb. Wo steht es im Nebensatz?':s.k==='v1'?'Das gebeugte Verb. Wohin gehört es?':s.k==='v2'?'Der zweite Verbteil. Wohin gehört er?':s.k==='ang'?'Eine Angabe (wann, wo, wie). Sie kann vorne oder in der Mitte stehen.':'Ein Mitspieler des Verbs ('+(s.k==='akk'&&L[si].need.indexOf('akkp')>=0?'Wen?':W[s.k])+'). Wohin?';}
 function stone(id,f){const b=document.createElement('button');b.type='button';b.dataset.id=id;
  if(id==='KJ'){b.className='bzs kj';b.textContent=kj();return b;}
  const s=S[id];b.className='bzs '+s.k+(sel===id?' sel':'')+(ERR[id]?' err':'');b.textContent=capV(f,s);if(s.a)b.innerHTML='<span class="bzta">'+TK[s.a]+'</span>'+E(capV(f,s));
  b.setAttribute('aria-label',b.textContent+', '+FALL[s.k]+(f?', liegt im '+FN[f]:''));
  b.onpointerdown=e=>drag(e,b,id,f);
  b.onclick=e=>{e.stopPropagation();if(neb||Date.now()<noClick)return;
   if(f&&sel&&sel!==id){place(f);return;}
   if(f){F[f].splice(F[f].indexOf(id),1);sel=null;ERR={};fr=false;msg('Zurück zu den Steinen.');}
   else{sel=sel===id?null:id;if(sel)msg(hint(s));}render();};return b;}
 /* Ziehen mit dem Finger (oder der Maus); Tippen geht weiter wie bisher */
 let noClick=0;
 function zielBei(x,y){const el=document.elementFromPoint(x,y);if(!el)return null;
  const fd=el.closest&&el.closest('#p-bau .bzf');if(fd)return fd;return el.closest&&el.closest('#bzT');}
 function drag(e,b,id,f){if(neb||e.button>0)return;const x0=e.clientX,y0=e.clientY;let g=null,ziel=null,dx=0,dy=0;
  const mv=ev=>{if(!g){if(Math.hypot(ev.clientX-x0,ev.clientY-y0)<8)return;
    const r=b.getBoundingClientRect();dx=x0-r.left;dy=y0-r.top;g=b.cloneNode(true);g.classList.add('zug');
    g.style.cssText='position:fixed;z-index:10050;pointer-events:none;margin:0;width:'+r.width+'px;left:'+r.left+'px;top:'+r.top+'px';
    document.body.appendChild(g);b.style.opacity='.3';}
   ev.preventDefault();g.style.left=(ev.clientX-dx)+'px';g.style.top=(ev.clientY-dy)+'px';
   const z=zielBei(ev.clientX,ev.clientY);if(z!==ziel){if(ziel)ziel.classList.remove('ueber');ziel=z;if(ziel)ziel.classList.add('ueber');}};
  const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
   if(!g)return;g.remove();b.style.opacity='';if(ziel)ziel.classList.remove('ueber');noClick=Date.now()+400;
   if(ziel&&ziel.classList.contains('bzf')){const nf=ziel.dataset.f;if(f)F[f].splice(F[f].indexOf(id),1);sel=id;place(nf);}
   else if(ziel&&f){F[f].splice(F[f].indexOf(id),1);sel=null;ERR={};msg('Zurück zu den Steinen.');render();}
   else render();};
  addEventListener('pointermove',mv,{passive:false});addEventListener('pointerup',up);addEventListener('pointercancel',up);}
 function wackel(f){const el=P.querySelector('.bzf[data-f="'+f+'"]');if(!el)return;el.classList.remove('no');void el.offsetWidth;el.classList.add('no');}
 let ERR={};
 function pruef(){ERR={};const out=[];const add=(id,t)=>{if(!ERR[id]){ERR[id]=1;out.push(t);}};
  if(typ()==='ns'){for(const f in F)F[f].forEach(id=>{const s=S[id];
    if(s.k==='kj'&&f!=='v1')add(id,'„'+s.t+'“ leitet den Nebensatz ein. Es steht ganz vorne im Feld Konj.');
    else if(f==='v1'&&s.k!=='kj')add(id,'Ins Feld Konj. (Konjunktion) gehört nur „'+S[byK('kj')[0]].t+'“.');
    else if(s.k==='v1'&&f!=='v2')add(id,'Im Nebensatz steht das gebeugte Verb („'+s.t+'“) ganz am Ende.');
    else if(s.k==='v2'&&f!=='v2')add(id,'„'+s.t+'“ gehört ans Ende, direkt vor das gebeugte Verb.');
    else if(f==='v2'&&!isV(id))add(id,'Ans Ende gehören nur die Verben.');
    else if(f==='vf')add(id,'Im Nebensatz bleibt das Vorfeld leer: Die Konjunktion steht ganz vorne.');});
   const fin=F.v2.filter(i=>S[i].k==='v1');if(fin.length&&F.v2.indexOf(fin[0])!==F.v2.length-1)add(fin[0],'Das gebeugte Verb („'+S[fin[0]].t+'“) steht ganz am Schluss.');
   if(!out.length&&!mfOk()){const n=F.mf.find(x=>S[x].k==='nom');add(n,'Im Mittelfeld steht das Subjekt („'+S[n].t+'“) meist ganz vorne.');}
   return out;}
  if(typ()==='w'){const w=byK('w')[0];if(where(w)!=='vf')add(w,'Das Fragewort („'+S[w].t+'“) steht ganz vorne im Vorfeld.');
   F.vf.forEach(id=>{if(id!==w)add(id,'In der W-Frage steht im Vorfeld nur das Fragewort.');});}
  for(const f in F)F[f].forEach(id=>{const s=S[id];
   if(s.k==='v1'&&f!=='v1')add(id,'„'+s.t+'“ ist das gebeugte Verb. Im Hauptsatz steht es immer auf Platz 2.');
   else if(s.k==='v2'&&f!=='v2')add(id,'„'+s.t+'“ ist der zweite Verbteil. Er schließt die Klammer am Ende.');
   else if((f==='v1'||f==='v2')&&!isV(id)&&!(typ()==='w'&&S[id].k==='w'))add(id,'„'+s.t+'“ ist kein Verb. Auf Platz 2 und ans Ende gehören nur Verben.');});
  if(!typ()&&F.vf.length>1)F.vf.slice(1).forEach(id=>add(id,'Im Vorfeld steht genau ein Satzglied. „'+S[id].t+'“ gehört woandershin.'));
  if(!typ()&&!F.vf.length&&!fr)out.push('Das Vorfeld ist leer. Im Aussagesatz steht dort genau ein Satzglied.');
  if(!out.length&&!mfOk()){const n=F.mf.find(x=>S[x].k==='nom');add(n,'Im Mittelfeld steht das Subjekt („'+S[n].t+'“) meist ganz vorne.');}
  return out;}
 function place(f){F[f].push(sel);sel=null;ERR={};let note='';
  if(all()&&typ()!=='ns'&&!ids().some(i=>S[i].k==='v2')){const weg=F.v2.filter(i=>!isV(i));
   if(weg.length){F.v2=F.v2.filter(i=>isV(i));F.mf=F.mf.concat(weg);
    note=' Ohne zweites Verb bleibt das Ende leer – „'+S[weg[0]].t+'“ steht dann ganz hinten im Mittelfeld.';}}
  if(all()){const seq=F.vf.concat(F.v1,F.mf,F.v2),vv=seq.filter(i=>S[i].k==='v2');
   fr=false;
   if(!typ()&&S[seq[0]].k==='v1'&&(!vv.length||seq.slice(-vv.length).every(i=>S[i].k==='v2'))){
    fr=true;F={vf:[],v1:[seq[0]],mf:seq.filter(i=>!isV(i)),v2:vv};}}
  if(all()){const e=pruef();
   if(e.length)msg((e.length>1?e.length+' Fehler. ':'Noch ein Fehler. ')+e[0]+' Tippe den markierten Stein an und lege ihn neu.');
   else{const m=F.mf.filter(i=>S[i].k==='dat'||S[i].k==='akk');const pro=m.some(i=>PRO.test(S[i].t));
    const tk=F.mf.filter(i=>S[i].a).map(i=>TO[S[i].a]),tkOk=tk.every((v,k)=>!k||tk[k-1]<=v);
    const ob=F.mf.filter(i=>S[i].k==='dat'||S[i].k==='akk'),proSpaet=ob.some((i,k)=>PRO.test(S[i].t)&&ob.slice(0,k).some(j=>!PRO.test(S[j].t)));
    msg((proSpaet?'Richtig, aber üblicher klingt: Kurze Pronomen (mir, dich …) kommen vor die Nomen.':!tkOk?'Richtig, aber üblicher klingt: wann – warum – wie – wo (TeKaMoLo).':m.length===2&&S[m[0]].k==='akk'&&!pro?'Richtig. Üblicher klingt es so: Dativ vor Akkusativ.':(fr?'Richtig – eine Ja/Nein-Frage. Das Verb steht ganz vorne, das Vorfeld bleibt leer.':typ()==='w'?'Richtig – eine W-Frage. Das Fragewort steht vorne, das Verb auf Platz 2.':typ()==='ns'?'Richtig – ein Nebensatz. Die Konjunktion steht vorne, das gebeugte Verb ganz am Ende.':'Richtig!'))+note+(note||fr||typ()?'':' Probier Umstellen, Frage oder Nebensatz.'));}}
  else msg('Gelegt.');render();}
 function satz(Lx){const w=[];['vf','v1','mf','v2'].forEach(f=>Lx[f].forEach(id=>{
   if(id==='KJ'){w.push(kj());return;}const s=S[id],t=capV(f,s);
   if(neb&&!typ()&&f==='v2'&&w.length&&Lx.v2.indexOf(id)>0&&S[Lx.v2[0]].zus)w[w.length-1]+=t;else w.push(t);}));return w.join(' ');}
 function lab(f){const t=typ();
  if(t==='ns'&&!neb)return {vf:'– leer',v1:'Konj.',mf:'Mittelfeld',v2:'Ende'}[f];
  if(t==='w')return neb?{vf:'– leer',v1:'Fragew.',mf:'Mittelfeld',v2:'Ende'}[f]:(f==='vf'?'Fragewort':FN[f]);
  if(t==='ns')return FN[f];
  return neb&&f==='v1'?'Konj.':(neb||fr)&&f==='vf'?'– leer':fr&&f==='v1'?'Verb vorne':FN[f];}
 function legende(){const K=new Set(ids().map(i=>S[i].k==='v1'||S[i].k==='v2'?'v':S[i].k));P.querySelectorAll('.bzg>span').forEach(e=>{e.hidden=!K.has(e.dataset.k)});}
 function render(){legende();const first={};P.querySelectorAll('.bzs').forEach(e=>{first[e.dataset.id]=e.getBoundingClientRect();});
  const Lx=lay(),R=$('bzR');R.innerHTML='';
  ['vf','v1','mf','v2'].forEach(f=>{const d=document.createElement('div');d.className='bzf '+f+(f==='v1'||f==='v2'?' k':'')+(sel&&!neb?' hot':'');d.dataset.f=f;
   d.innerHTML='<span class="lb">'+lab(f)+'</span>';
   Lx[f].forEach(id=>d.appendChild(stone(id,f)));
   d.onclick=()=>{if(sel&&!neb)place(f);};
   if(sel&&!neb){d.setAttribute('role','button');d.tabIndex=0;d.setAttribute('aria-label','Hierhin: '+FN[f]);d.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();place(f);}};}
   R.appendChild(d);});
  $('bzTk').hidden=ids().filter(i=>S[i].a).length<2;
  const T=$('bzT');T.innerHTML='';ids().forEach(id=>{if(!where(id))T.appendChild(stone(id,null));});
  const V=$('bzV');V.innerHTML='<span class="bzp vb">'+E(L[si].v)+'</span>';
  L[si].need.forEach(n=>{const k=n==='akkp'?'akk':n,ok=ids().some(id=>(S[id].k===k||S[id].c===k)&&where(id));
   const p=document.createElement('span');p.className='bzp '+(ok?'ok '+k:'');p.textContent=W[n];V.appendChild(p);});
  const done=neb||(all()&&!pruef().length);$('bzD').hidden=!done;$('bzA').hidden=!done;
  const t=typ(),pre=(t==='ns'?!neb:neb)?'…, ':'',end=(fr&&!neb)||(t==='w'&&!neb)?'?':'.';
  if(done)$('bzD').textContent=pre+satz(Lx)+end;
  $('bzKj').hidden=!(neb&&!fr&&!t);[...$('bzKj').children].forEach(b=>b.classList.toggle('on',b.textContent===kjSel));
  $('bzF').textContent=fr?'Aussage':'Frage';$('bzF').hidden=neb||!!t;
  $('bzNs').textContent=(t==='ns'?!neb:neb)?'Hauptsatz':'Nebensatz';$('bzU').hidden=neb||fr||!!t;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  P.querySelectorAll('.bzs').forEach(e=>{const a=first[e.dataset.id];if(!a)return;const b=e.getBoundingClientRect(),dx=a.left-b.left,dy=a.top-b.top;if(!dx&&!dy)return;
   e.style.transition='none';e.style.transform='translate('+dx+'px,'+dy+'px)';
   requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.transition='transform .55s cubic-bezier(.3,.8,.3,1)';e.style.transform='';}));});}
 $('bzU').onclick=()=>{const nv=nOrder(),i=nv.indexOf(F.vf[0]),nx=nv[(i+1)%nv.length];F.vf=[nx];F.mf=nv.filter(x=>x!==nx);
  msg('Ein anderes Satzglied steht vorne. Das Verb bleibt auf Platz 2.');render();};
 $('bzF').onclick=()=>{const nv=nOrder(),v1=ids().filter(i=>S[i].k==='v1'),v2=ids().filter(i=>S[i].k==='v2');fr=!fr;
  F=fr?{vf:[],v1:v1,mf:nv,v2:v2}:{vf:[nv[0]],v1:v1,mf:nv.slice(1),v2:v2};
  msg(fr?'Ja/Nein-Frage: Das Verb springt ganz nach vorne, das Vorfeld bleibt leer.':'Aussagesatz: Ein Satzglied steht vorne, das Verb auf Platz 2.');render();};
 $('bzNs').onclick=()=>{neb=!neb;if(typ()==='ns'){msg(neb?'Als Hauptsatz: Ohne Konjunktion springt das gebeugte Verb auf Platz 2.':'Zurück zum Nebensatz: Konjunktion vorne, Verb am Ende.');render();return;}
  if(typ()==='w'){msg(neb?'Als Nebensatz (indirekte Frage): Das Fragewort leitet ein, das Verb wandert ans Ende.':'Zurück zur W-Frage: Das Verb steht wieder auf Platz 2.');render();return;}
  msg(neb?(fr?'Mit „ob“ wird die Frage zum Nebensatz: Das gebeugte Verb wandert ganz ans Ende.':'Mit „'+kjSel+'“ wird es ein Nebensatz: Das gebeugte Verb wandert ganz ans Ende. Probier auch die anderen Konjunktionen.'):'Zurück zum Hauptsatz: Das Verb springt wieder auf Platz 2.');render();};
 [...$('bzKj').children].forEach(b=>b.onclick=()=>{kjSel=b.textContent;msg('Mit „'+kjSel+'“: Bei allen diesen Konjunktionen steht das gebeugte Verb am Ende.');render();});
 $('bzW').onclick=()=>{si=(si+1)%L.length;load();};P.bzSchritt=d=>{si=(si+d+L.length)%L.length;load();};
 load();
})();
