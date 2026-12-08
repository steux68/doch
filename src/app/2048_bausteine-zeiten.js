/* 08.12. Bausteine, Modul Zeiten: Zeitstrahl zeigt die gesuchte Zeit; die Verbformen sind rote Steine.
   Auf Platz 2 das gebeugte Verb (oder haben/sein/werden), ans Ende Partizip II oder Infinitiv. Prüfen per Knopf.
   Danach „Alle Zeiten“: derselbe Satz wandert über den Zeitstrahl. Bildsprache wie Satzbau. */
(function(){
 const P=document.getElementById('p-bau'),sw=P&&P.querySelector('.bzmod');if(!P||!sw||document.getElementById('bzZeit'))return;
 const $=id=>document.getElementById(id);
 const E=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const ZB=document.createElement('button');ZB.type='button';ZB.className='svb svo fr';ZB.setAttribute('role','tab');sw.style.setProperty('--n',3);ZB.dataset.m='z';ZB.textContent='Zeiten';sw.appendChild(ZB);
 const Z=document.createElement('div');Z.id='bzZeit';Z.dataset.mod='z';Z.hidden=true;P.querySelector('[data-mod="f"]').after(Z);
 let st=(typeof store!=='undefined'&&store)||{};
 const AUX={ich:{h:['habe','hatte'],s:['bin','war'],w:'werde'},du:{h:['hast','hattest'],s:['bist','warst'],w:'wirst'},er:{h:['hat','hatte'],s:['ist','war'],w:'wird'},sie:{h:['hat','hatte'],s:['ist','war'],w:'wird'},wir:{h:['haben','hatten'],s:['sind','waren'],w:'werden'}};
 const V={
  kaufen:{su:'ich',pres:'kaufe',praet:'kaufte',part:'gekauft',inf:'kaufen',aux:'h',o:'ein Buch'},
  spielen:{su:'wir',pres:'spielen',praet:'spielten',part:'gespielt',inf:'spielen',aux:'h',o:'Fußball'},
  lesen:{su:'sie',pres:'liest',praet:'las',part:'gelesen',inf:'lesen',aux:'h',o:'die Zeitung'},
  essen:{su:'er',pres:'isst',praet:'aß',part:'gegessen',inf:'essen',aux:'h',o:'eine Pizza'},
  gehen:{su:'ich',pres:'gehe',praet:'ging',part:'gegangen',inf:'gehen',aux:'s',o:'ins Kino'},
  fahren:{su:'er',pres:'fährt',praet:'fuhr',part:'gefahren',inf:'fahren',aux:'s',o:'nach Wien'},
  kommen:{su:'wir',pres:'kommen',praet:'kamen',part:'gekommen',inf:'kommen',aux:'s',o:'nach Hause'},
  bleiben:{su:'du',pres:'bleibst',praet:'bliebst',part:'geblieben',inf:'bleiben',aux:'s',o:'zu Hause'}};
 const TN={pres:'Präsens',perf:'Perfekt',praet:'Präteritum',plusq:'Plusquamperfekt',fut:'Futur I'};
 const TW={pres:'heute',perf:'gestern',praet:'gestern',plusq:'vorher',fut:'morgen'};
 const TS={pres:'jetzt',perf:'vergangen – so erzählt man beim Sprechen',praet:'vergangen – so erzählt man in Texten',plusq:'noch früher: vor einer anderen Vergangenheit',fut:'später'};
 const TX={pres:50,perf:0,praet:0,plusq:0,fut:0};
 const RD=[['kaufen','pres',1],['kaufen','perf',1],['spielen','perf',1],['lesen','perf',1],
  ['gehen','perf',2],['fahren','perf',2],['kommen','perf',2],['bleiben','perf',2],
  ['kaufen','praet',3],['gehen','praet',3],['fahren','praet',3],['essen','praet',3],
  ['kaufen','plusq',4],['gehen','plusq',4],['spielen','fut',4],['fahren','fut',4],['essen','perf',4]];
 const SN={1:'Stufe 1 · Präsens und Perfekt mit haben',2:'Stufe 2 · Perfekt mit sein',3:'Stufe 3 · Präteritum',4:'Stufe 4 · Plusquamperfekt und Futur'};
 const POS={plusq:52,perf:140,praet:140,pres:228,fut:300};
 let ri=Math.min(RD.length-1,Math.max(0,+(st.bau&&st.bau.z)||0)),F,sel,done,ERR,blick;
 Z.innerHTML='<div class="bzk"><span class="bzst" id="zzSt"></span><span class="bzn" id="zzN"></span></div>'+
  '<div class="bzl">Gesucht</div><p class="zzt" id="zzT"></p>'+
  '<svg class="zzs" id="zzS" viewBox="0 0 340 74" role="img" aria-label="Zeitstrahl"><line x1="8" y1="30" x2="332" y2="30" stroke="#1a1a1a" stroke-width="1.5"/>'+
   '<path d="M326 25l7 5-7 5" fill="none" stroke="#1a1a1a" stroke-width="1.5"/>'+
   '<line x1="228" y1="18" x2="228" y2="42" stroke="#1a1a1a" stroke-width="1.5" stroke-dasharray="3 2"/>'+
   '<path id="zzA1" d="M60 22 Q96 6 132 22" fill="none" stroke="#b8b8b8" stroke-width="1.5"/><path d="M128 17l5 5-7 2" fill="none" stroke="#b8b8b8" stroke-width="1.5" id="zzA1h"/>'+
   '<g font-family="Carlito,Lato,sans-serif" font-size="11" fill="#666" text-anchor="middle"><text x="52" y="56">Plusq.</text><text x="140" y="56">Perfekt</text><text x="140" y="69">Präteritum</text><text x="228" y="56">Präsens</text><text x="228" y="69">jetzt</text><text x="300" y="56">Futur</text></g>'+
   '<g fill="#fff" stroke="#b8b8b8" stroke-width="1.5"><circle cx="52" cy="30" r="5"/><circle cx="140" cy="30" r="5"/><circle cx="228" cy="30" r="5"/><circle cx="300" cy="30" r="5"/></g>'+
   '<g id="zzM" class="zzm"><circle cx="0" cy="30" r="8" fill="#1a1a1a"/></g></svg>'+
  '<div class="bzl">Der Satz</div><div class="bzr" id="zzR"></div>'+
  '<p class="bzm" id="zzMsg" aria-live="polite"></p>'+
  '<div class="bzl">Verbformen</div><div class="bzt" id="zzTr"></div>'+
  '<div class="bza"><button type="button" class="bzb" id="zzP">Prüfen</button></div>'+
  '<p class="bzd" id="zzD" hidden></p>'+
  '<div class="zzl" id="zzL" hidden></div>'+
  '<div class="bza" id="zzA" hidden><button type="button" class="bzb" id="zzAll">Alle Zeiten</button><button type="button" class="bzb" id="zzW">Nächster Satz →</button></div>';
 const r=()=>RD[ri],v=()=>V[r()[0]],ti=()=>r()[1];
 const ax=()=>AUX[v().su];
 function soll(t){const x=v(),a=ax(),h=a[x.aux];return {pres:[x.pres,''],perf:[h[0],x.part],praet:[x.praet,''],plusq:[h[1],x.part],fut:[a.w,x.inf]}[t];}
 function formen(){const x=v(),a=ax(),s=r()[2],L=[['pres',x.pres],['part',x.part],['inf',x.inf],['hP',a.h[0]],['sP',a.s[0]]];
  if(s>=3)L.push(['praet',x.praet]);if(s>=4)L.push(['hPr',a.h[1]],['sPr',a.s[1]],['w',a.w]);
  const seen={},out=[];L.forEach(([k,t])=>{if(seen[t]){seen[t].k.push(k);return;}seen[t]={t,k:[k]};out.push(seen[t]);});
  return out.map((o,i)=>({id:'z'+i,t:o.t,k:o.k}));}
 const NAME={pres:'Präsens',praet:'Präteritum',part:'Partizip II',inf:'Infinitiv',hP:'haben im Präsens',sP:'sein im Präsens',hPr:'haben im Präteritum',sPr:'sein im Präteritum',w:'werden'};
 let FO=[];
 const fo=id=>FO.find(f=>f.id===id);
 function msg(t){$('zzMsg').textContent=t;}
 function marker(t){$('zzM').style.transform='translateX('+POS[t]+'px)';const on=t==='plusq';
  $('zzA1').setAttribute('stroke',on?'#1a1a1a':'#b8b8b8');$('zzA1h').setAttribute('stroke',on?'#1a1a1a':'#b8b8b8');}
 function load(){FO=formen();F={p2:null,end:null};sel=null;done=false;ERR={};blick=null;
  $('zzSt').textContent=SN[r()[2]];$('zzN').textContent='Satz '+(ri+1)+' / '+RD.length;
  $('zzT').innerHTML='<b>'+TN[ti()]+'</b> von <b class="zzv">'+E(r()[0])+'</b> · '+TS[ti()];
  marker(ti());$('zzL').hidden=true;
  msg('Lege die Verbform(en) auf Platz 2 und, wenn nötig, ans Ende. Dann: Prüfen.');
  try{st.bau=st.bau||{};st.bau.z=ri;if(typeof save==='function')save();}catch(e){}render();}
 function pruef(){ERR={};const s=soll(ti()),t=ti(),x=v(),p=F.p2&&fo(F.p2).t,e=F.end&&fo(F.end).t;
  const zwei=!!s[1],out=[];
  const was=id=>{const f=fo(id);return f.k.map(k=>NAME[k]).join(' / ');};
  const regel={pres:'Im Präsens steht nur eine Verbform auf Platz 2.',praet:'Im Präteritum steht nur eine Verbform auf Platz 2 – die Präteritumform.',perf:'Das Perfekt hat zwei Teile: haben oder sein auf Platz 2, das Partizip II am Ende.',plusq:'Das Plusquamperfekt hat zwei Teile: hatte oder war auf Platz 2, das Partizip II am Ende.',fut:'Das Futur hat zwei Teile: werden auf Platz 2, der Infinitiv am Ende.'}[t];
  const auxGrund=x.aux==='s'?(r()[0]==='bleiben'?'„bleiben“ bildet das Perfekt mit sein – eine Ausnahme, wie sein und werden.':'„'+r()[0]+'“ ist eine Bewegung von A nach B – dann mit sein.'):'„'+r()[0]+'“ hat ein Objekt (was?) und ist keine Bewegung – dann mit haben.';
  if(!p)out.push('Auf Platz 2 fehlt das gebeugte Verb. '+regel);
  else if(p!==s[0]){ERR[F.p2]=1;const f=fo(F.p2);
   if((t==='perf'||t==='plusq')&&f.k.some(k=>k[0]==='h'||k[0]==='s')&&!f.k.includes('w'))out.push('„'+p+'“ ist '+was(F.p2)+'. '+auxGrund);
   else out.push('„'+p+'“ ist '+was(F.p2)+'. '+regel);}
  if(zwei){if(!e)out.push('Am Ende fehlt noch ein Teil. '+regel);else if(e!==s[1]){ERR[F.end]=1;out.push('„'+e+'“ ist '+was(F.end)+'. '+regel);}}
  else if(e){ERR[F.end]=1;out.push('Im '+TN[t]+' gibt es nur ein Verb – das Ende bleibt leer.');}
  return out;}
 function satzText(t,p,e){const x=v(),w=[x.su.charAt(0).toUpperCase()+x.su.slice(1),p,TW[t],x.o].concat(e?[e]:[]);return w.join(' ')+'.';}
 function stone(id,f){const o=fo(id),b=document.createElement('button');b.type='button';b.dataset.id=id;
  b.className='bzs v1'+(sel===id?' sel':'')+(ERR[id]?' err':'');b.textContent=o.t;
  b.setAttribute('aria-label',o.t+(f?', liegt auf '+(f==='p2'?'Platz 2':'Ende'):''));
  b.onpointerdown=e=>drag(e,b,id,f);
  b.onclick=e=>{e.stopPropagation();if(blick||Date.now()<noClick)return;
   if(f&&sel&&sel!==id){put(f);return;}
   if(f){F[f]=null;sel=null;ERR={};done=false;msg('Zurück zu den Formen.');}
   else{sel=sel===id?null:id;if(sel)msg('„'+o.t+'“ – wohin? Platz 2 oder Ende?');}render();};return b;}
 function put(f){if(!sel)return;for(const k in F)if(F[k]===sel)F[k]=null;F[f]=sel;sel=null;ERR={};done=false;msg('Gelegt. Wenn alles liegt: Prüfen.');render();}
 let noClick=0;
 function drag(e,b,id,f){if(blick||e.button>0)return;const x0=e.clientX,y0=e.clientY;let g=null,ziel=null,dx=0,dy=0;
  const mv=ev=>{if(!g){if(Math.hypot(ev.clientX-x0,ev.clientY-y0)<8)return;const rc=b.getBoundingClientRect();dx=x0-rc.left;dy=y0-rc.top;
    g=b.cloneNode(true);g.classList.add('zug');g.style.cssText='position:fixed;z-index:10050;pointer-events:none;margin:0;width:'+rc.width+'px;left:'+rc.left+'px;top:'+rc.top+'px';document.body.appendChild(g);b.style.opacity='.3';}
   ev.preventDefault();g.style.left=(ev.clientX-dx)+'px';g.style.top=(ev.clientY-dy)+'px';
   const el=document.elementFromPoint(ev.clientX,ev.clientY),z=el&&(el.closest('#zzR .bzf.k')||el.closest('#zzTr'));
   if(z!==ziel){if(ziel)ziel.classList.remove('ueber');ziel=z;if(ziel)ziel.classList.add('ueber');}};
  const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
   if(!g)return;g.remove();b.style.opacity='';if(ziel)ziel.classList.remove('ueber');noClick=Date.now()+400;
   if(ziel&&ziel.classList.contains('bzf')){sel=id;put(ziel.dataset.f);}
   else if(ziel&&f){F[f]=null;ERR={};done=false;msg('Zurück zu den Formen.');render();}else render();};
  addEventListener('pointermove',mv,{passive:false});addEventListener('pointerup',up);addEventListener('pointercancel',up);}
 function render(){const first={};Z.querySelectorAll('#zzR .bzs').forEach(e=>{first[e.dataset.key||e.dataset.id]=e.getBoundingClientRect();});
  const x=v(),t=blick||ti(),R=$('zzR');R.innerHTML='';
  const fixe=(txt,cls)=>{const s=document.createElement('span');s.className='bzs '+cls+' zzfix';s.textContent=txt;s.dataset.key='fx'+txt;return s;};
  [['vf','Vorfeld'],['p2','Platz 2'],['mf','Mittelfeld'],['end','Ende']].forEach(([f,lb])=>{
   const d=document.createElement('div');d.className='bzf '+(f==='p2'?'v1 k':f==='end'?'v2 k':f)+(sel&&(f==='p2'||f==='end')?' hot':'');d.dataset.f=f;
   d.innerHTML='<span class="lb">'+lb+'</span>';
   if(f==='vf')d.appendChild(fixe(x.su.charAt(0).toUpperCase()+x.su.slice(1),'nom'));
   if(f==='mf'){const a=fixe(TW[t],'ang');a.dataset.key='tw';d.appendChild(a);d.appendChild(fixe(x.o,/^(ein|die|Fußball)/.test(x.o)?'akk':'ang'));}
   if(f==='p2'||f==='end'){
    if(blick){const s=soll(blick)[f==='p2'?0:1];if(s){const b=fixe(s,'v1');b.dataset.key=f;d.appendChild(b);}}
    else if(F[f])d.appendChild(stone(F[f],f));
    d.onclick=()=>{if(sel)put(f);};
    if(sel){d.setAttribute('role','button');d.tabIndex=0;d.setAttribute('aria-label','Hierhin: '+lb);d.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();put(f);}};}}
   R.appendChild(d);});
  const T=$('zzTr');T.innerHTML='';if(!blick)FO.forEach(o=>{if(F.p2!==o.id&&F.end!==o.id)T.appendChild(stone(o.id,null));});
  $('zzD').hidden=!done;$('zzA').hidden=!done;$('zzP').hidden=done;
  if(done)$('zzD').textContent=satzText(t,soll(t)[0],soll(t)[1]);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  Z.querySelectorAll('#zzR .bzs').forEach(e=>{const a=first[e.dataset.key||e.dataset.id];if(!a)return;const b=e.getBoundingClientRect(),dx=a.left-b.left,dy=a.top-b.top;if(!dx&&!dy)return;
   e.style.transition='none';e.style.transform='translate('+dx+'px,'+dy+'px)';requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.transition='transform .55s cubic-bezier(.3,.8,.3,1)';e.style.transform='';}));});}
 $('zzP').onclick=()=>{const e=pruef();done=!e.length;
  msg(done?'Richtig! '+TN[ti()]+(soll(ti())[1]?': zwei Teile bilden die Satzklammer.':': eine Form auf Platz 2.'):(e.length>1?e.length+' Fehler. ':'')+e[0]);render();};
 $('zzAll').onclick=()=>{const L=$('zzL');L.hidden=false;L.innerHTML='';
  ['plusq','praet','perf','pres','fut'].forEach(t=>{const s=soll(t),b=document.createElement('button');b.type='button';b.dataset.t=t;
   b.innerHTML='<span class="zzln">'+TN[t]+'</span>'+E(satzText(t,s[0],s[1]));
   b.onclick=()=>{blick=t;marker(t);L.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));
    $('zzT').innerHTML='<b>'+TN[t]+'</b> von <b class="zzv">'+E(r()[0])+'</b> · '+TS[t];$('zzD').textContent=satzText(t,s[0],s[1]);
    msg(s[1]?'Zwei Teile: „'+s[0]+'“ auf Platz 2, „'+s[1]+'“ am Ende.':'Eine Form: „'+s[0]+'“ auf Platz 2, das Ende bleibt leer.');render();};
   L.appendChild(b);});
  msg('Tippe eine Zeit an: Der Punkt wandert über den Zeitstrahl, die Verbformen wechseln.');};
 $('zzW').onclick=()=>{ri=(ri+1)%RD.length;load();};
 Z._zz={RD,V,AUX};/* für tests/ */
 load();
 if(st.bau&&st.bau.m==='z'&&window.bzModus)window.bzModus('z');
})();
