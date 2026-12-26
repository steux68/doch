/* TESTSEITE weg.html (26.12.2026): wie 2471, dazu nur drei Dinge: (1) der Eingang ist eine Hälfte neben „Mein Weg“, (2) die Liste heißt „Dein Plan“ statt „Dein Weg“, (3) was in „Mein Weg“ offen ist, steht oben. */
/* 2471 «Mein Ziel» (18.12.2026, Steuart): der große Knopf über „Grammatik“ (statt „Was DOCH bietet“) führt zum Lernplan.
   EINE Seite, drei Streifen wie bei Tests: 01 Stufe ↓ 02 Themen (Alle | Bestimmte) ↓ 03 Los. Danach zeigt der Knopf den Plan.
   store.ziel = [{l:"B1",t:null|[Themen]}]   (t:null = alle Themen dieser Stufe). Die Niveau-Leiste (store.level) bleibt unberührt.
   Ein Thema zählt für eine Stufe ab 5 Fragen; „sicher“ = mindestens 5 Antworten & 80 % richtig (wie 2090_stufe.js).
   Zurück-Taste: 1835_mein-ziel-ebenen.js. Aussehen: 2470_mein-ziel.css. */
(function(){
"use strict";
const $=id=>document.getElementById(id),LV=["A1","A2","B1","B2","C1"],MIN=5,PCT=.8;
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* eigene Zeichnung: Kopf, Gehirn, Zielscheibe; .zr = die drei Ringe, die vom Ziel ausgehen */
const IKON='<svg viewBox="0 0 106 112" aria-hidden="true"><path d="M30 109 V86 C14 77 7 61 7 45 C7 20 27 3 51 3 C75 3 90 19 91 39 C91 45 90 48 92 52 L98 65 C99.5 68.5 98 70.5 94.5 71 L91 71.5 L91.5 77 L88.5 79.5 L91 82.5 L89.5 87 C90 94 86 97 79 96.5 L69 95.5 V109 Z" fill="currentColor"/><g fill="#fff"><circle cx="20" cy="44" r="10"/><circle cx="25" cy="30" r="11"/><circle cx="38" cy="20" r="11.5"/><circle cx="53" cy="17" r="11"/><circle cx="67" cy="23" r="11"/><circle cx="76" cy="35" r="10"/><circle cx="75" cy="49" r="9"/><circle cx="63" cy="57" r="9.5"/><circle cx="47" cy="60" r="9"/><circle cx="32" cy="57" r="10"/><ellipse cx="49" cy="39" rx="27" ry="21"/></g><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M14 36c5-2 9 1 10 5"/><path d="M30 21c-1 6 3 9 8 8"/><path d="M46 10c-3 5-1 9 4 11"/><path d="M62 13c1 5-2 8-6 10"/><path d="M76 26c-5-1-9 2-9 6"/><path d="M84 43c-5-3-10-1-12 3"/><path d="M69 63c1-5-2-8-6-9"/><path d="M52 67c1-4-1-7-5-8"/><path d="M38 65c-2-4 0-8 4-10"/><path d="M16 51c5 2 10 0 12-5"/></g><circle cx="49" cy="39" r="18.5" fill="#fff"/><circle cx="49" cy="39" r="15.5" fill="currentColor"/><circle cx="49" cy="39" r="11" fill="#fff"/><circle class="zr" cx="49" cy="39" r="6.5"/><circle class="zr" cx="49" cy="39" r="6.5"/><circle class="zr" cx="49" cy="39" r="6.5"/><circle cx="49" cy="39" r="6.5" fill="#e30613"/></svg>';
const PF='<svg class="pf" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';

/* ---------- Daten ---------- */
let POOL=null;
function fragen(t,l){
 if(!POOL)POOL={art:ART.map(w=>({lv:w[4]||"B1"})),fall:FALL_Q,prep:PQ,gen:GEN_Q,adj:ADJ_Q,satz:SB.map(x=>({lv:x.lvl}))};
 return (POOL[t]||(GT[t]?GT[t].q:[])).filter(q=>q.lv===l).length;}
const gibt=(t,l)=>fragen(t,l)>=MIN;
const name=t=>TOPICS.find(x=>x.t===t).n;
function stand(t,l){
 if(t==="satz"){const S=SB.filter(x=>x.lvl===l),ok=S.filter(x=>store["sb"+x.id]==="ok").length,tr=S.filter(x=>store["sb"+x.id]==="try").length;return [ok,ok+tr];}
 const z=k=>((store.lvl||{})[k]||{})[l]||[0,0],a=z(t),b=t==="fall"?z("pron"):[0,0];return [a[0]+b[0],a[1]+b[1]];}
const sicher=(t,l)=>{const [r,n]=stand(t,l);return n>=MIN&&r/n>=PCT;};
const ziel=()=>Array.isArray(store.ziel)?store.ziel:[];
const aufStufe=l=>GROUPS.map(g=>({n:g.n,t:g.t.filter(t=>gibt(t,l))})).filter(g=>g.t.length);
function plan(){const s=[],da={};
 LV.forEach(l=>ziel().filter(p=>p.l===l).forEach(p=>aufStufe(l).forEach(g=>g.t.forEach(t=>{if((!p.t||p.t.includes(t))&&!da[t+l]){da[t+l]=1;s.push([t,l]);}}))));
 return s;}
const was=p=>!p.t?"Alles":p.t.length<3?p.t.map(name).join(" + "):p.t.length+" Themen";
const titel=()=>{const z=ziel();return z.length===1?z[0].l+" · "+was(z[0]):LV.filter(l=>z.some(p=>p.l===l)).join(" & ");};
const streif=(a,n)=>{const p=n?a/n*100:0;return '<span class="mzstr'+(a?" an":"")+'" aria-hidden="true"><i style="left:calc('+p+'% - '+(p/100*8)+'px)"></i></span>';};

/* ---------- Seite ---------- */
const pop=document.createElement("div");pop.id="mzPop";pop.hidden=true;pop.setAttribute("role","dialog");pop.setAttribute("aria-label","Mein Ziel");
pop.innerHTML='<div class="w"><div class="kopf"><button type="button" class="x" aria-label="Zurück"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4M10 6l-6 6 6 6"/></svg></button><span>Mein Ziel</span></div><div class="in" tabindex="-1"></div><div class="bar"><button type="button" class="mzgo"><span></span><span aria-hidden="true">→</span></button></div></div>';
document.body.appendChild(pop);
const IN=pop.querySelector(".in"),BAR=pop.querySelector(".bar");
let seite="plan",neu=null,alle=false;
function zeige(s){seite=s;IN.classList.toggle("pl",s==="plan");({wahl,plan:planSeite})[s]();IN.scrollTop=0;IN.focus({preventScroll:true});}
function leiste(text,fn,o){BAR.className="bar";BAR.innerHTML='<button type="button" class="mzgo"><span></span><span aria-hidden="true">→</span></button>';const GO=BAR.firstChild;BAR.hidden=!text;if(!text)return;GO.firstChild.textContent=text;GO.onclick=fn;GO.disabled=!!(o&&o.aus);GO.classList.toggle("neon",!!(o&&o.neon));}

/* kürzere Namen nur für die Übersicht (voller Name bleibt für Vorlesehilfen & im Plan) */
const KURZ={dopp:"Konn. zweiteilig",konn2:"Konn. formell",konn3:"Konn. mehr",vprep:"Verb + Präposition",plural:"Plural",pfall:"Präp. & Fall",nvv:"Nomen + Verb",indef:"Indefinitpronomen",praes:"Präsens",nom:"Nominalstil",modsub:"subjektive Modalverben",praet:"Präteritum & Futur",komma:"Komma"};
/* ---------- Die eine Seite: drei Streifen ---------- */
/* derselbe Pfeil wie bei „Mehr …“ (alle Apps): Neon, roter Ring, zwei Ringe laufen nach außen; ohne .ruf grau & still */
const AB='<svg viewBox="-12 -12 24 24" aria-hidden="true"><circle class="r1" r="8"/><circle class="r2" r="8"/><circle class="c" r="8"/><path d="M-3.8 -1.6L0 2.4L3.8 -1.6"/></svg>';
const kopf=(n,t,r)=>'<div class="sk"><span class="no" aria-hidden="true">0'+n+'</span><h2>'+t+'</h2>'+(r||'')+'</div>';
/* neu = {l:Stufe, m:null|"a" (alle)|"b" (bestimmte), t:[gewählte Themen]} */
function wahl(){
 const l=neu&&neu.l,m=neu&&neu.m,G=l?aufStufe(l):[],n=G.reduce((a,g)=>a+g.t.length,0),z=m==="a"?n:m==="b"?neu.t.length:0,y=IN.scrollTop;
 const zw=(k,b,s)=>'<button type="button" data-m="'+k+'" aria-pressed="'+(m===k)+'" class="'+(m===k?"on":"")+'"><b>'+b+'</b><small>'+s+'</small></button>';
 const leer=t=>'<div class="leer">'+IKON+'<p>'+t+'</p></div>';
 IN.innerHTML='<section class="sf g">'+kopf(1,"Stufe",'<div class="stu" role="group" aria-label="Stufe">'+LV.map(x=>'<button type="button" data-l="'+x+'" aria-pressed="'+(x===l)+'" class="'+(x===l?"on":"")+'">'+x+'</button>').join("")+'</div>')+'</section>'+
 '<div class="ab'+(l&&!m?" ruf":"")+'">'+AB+'</div>'+
 '<section class="sf'+(l?"":" aus")+'">'+kopf(2,"Themen",l?'<div class="zw" role="group" aria-label="Themen">'+zw("a","Alle",n+" Themen")+zw("b","Bestimmte","selbst wählen")+'</div>':"")+
  (!l?leer("Welche Stufe willst du üben?"):!m?leer("Alle Themen auf "+l+"<br>oder nur bestimmte?"):m==="a"?leer("Alle "+n+" Themen auf "+l+",<br>eins nach dem anderen."+(l==="A1"?"":"<br>Dazu etwas Leichteres zum Wiederholen.")):
  '<div class="gr">'+G.map(g=>{const an=g.t.every(t=>neu.t.includes(t));return '<div class="gz"><button type="button" class="gn" data-g="'+E(g.t.join(" "))+'" aria-pressed="'+an+'">'+E(g.n)+'</button>'+g.t.map(t=>{const o=neu.t.includes(t);return '<button type="button" class="ch'+(o?" on":"")+'" data-t="'+t+'" aria-pressed="'+o+'"'+(KURZ[t]?' aria-label="'+E(KURZ[t]+" – "+name(t))+'"':'')+'>'+E(KURZ[t]||name(t))+'</button>';}).join("")+'</div>';}).join("")+'</div>')+'</section>';
 IN.scrollTop=y;
 BAR.hidden=false;BAR.className="bar sf g"+(z?"":" aus");
 BAR.innerHTML='<div class="ab'+(z?" ruf":"")+'"><button type="button" class="mt" hidden>mehr Themen <small></small></button>'+AB+'</div><div class="losz"><span class="no" aria-hidden="true">03</span><span class="lt"><b>Los</b><small>'+(z?l+" · "+(m==="a"?"alle "+n+" Themen":z+(z===1?" Thema":" Themen")):m==="b"?"Themen antippen":"&nbsp;")+'</small></span><button type="button" class="mzgo'+(z?" neon":"")+'"'+(z?"":" disabled")+'>Start</button></div>';
 IN.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{const x=b.dataset.l;neu={l:x,m:m||null,t:neu?neu.t.filter(t=>gibt(t,x)):[]};IN.scrollTop=0;wahl();});
 IN.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{neu.m=b.dataset.m;IN.scrollTop=0;wahl();});
 const um=(T,an)=>{neu.t=an?neu.t.filter(x=>!T.includes(x)):[...new Set(neu.t.concat(T))];wahl();};
 IN.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>um([b.dataset.t],b.classList.contains("on")));
 IN.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>um(b.dataset.g.split(" "),b.getAttribute("aria-pressed")==="true"));
 BAR.querySelector(".mzgo").onclick=fertig;BAR.querySelector(".mt").onclick=()=>IN.scrollBy({top:IN.clientHeight*.6,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});
 mehrThemen();requestAnimationFrame(mehrThemen);}
/* „mehr Themen · noch 5“ neben dem Pfeil, nur solange unten noch welche verdeckt sind */
function mehrThemen(){const t=BAR.querySelector(".mt");if(!t)return;const u=IN.getBoundingClientRect().bottom,n=[...IN.querySelectorAll(".ch")].filter(c=>c.getBoundingClientRect().bottom>u+2).length;
 t.hidden=!n;t.lastElementChild.textContent="noch "+n;t.parentNode.classList.toggle("ruf",!!n||!BAR.classList.contains("aus"));}
IN.addEventListener("scroll",mehrThemen,{passive:true});addEventListener("resize",()=>{if(!pop.hidden)mehrThemen();});

function fertig(){const l=neu.l,w=neu.m==="a"?null:neu.t,z=ziel().slice(),i=z.findIndex(p=>p.l===l),T=aufStufe(l).flatMap(g=>g.t).filter(t=>!w||w.includes(t));
 if(i<0)z.push({l,t:w});else z[i]={l,t:z[i].t&&w?[...new Set(z[i].t.concat(w))]:null};
 store.ziel=z;save();ersetzen=null;neu=null;alle=false;knopf();los(T.find(t=>!sicher(t,l))||T[0],l);}

function planSeite(){
 const S=plan(),ok=S.filter(x=>sicher(...x)).length,nx=S.findIndex(x=>!sicher(...x)),Z=ziel();
 const off=S.map((x,i)=>[x,i]).filter(([x])=>!sicher(...x)),zu=S.map((x,i)=>[x,i]).filter(([x])=>sicher(...x));
 const N=5,L=alle?off.concat(zu):off.slice(0,N),rest=S.length-L.length;
 const hakt=window.wgOffen?wgOffen():[];
 const nf=dueCount(),vor=store.last&&tInfo(store.last.t)?store.last:null;
 const erst=(nf?[{b:nf+" Fehler wiederholen",s:"aus Test & Spiel",fn:fehler}]:[]).concat(hakt.map(h=>({b:h.wort,s:h.l+" · "+h.thema+" · aus Mein Weg",fn:()=>{pop.hidden=true;wgLos(h.c,h.f,oeffnen);}})));
 const zeile=([[t,l],i],k)=>{const [r,n]=stand(t,l),f=sicher(t,l);
  return '<li><button type="button" class="r'+(k%2?"":" g")+(f?" fertig":"")+(i===nx&&!erst.length?" jetzt":"")+'" data-s="'+i+'"><span class="mznr" aria-hidden="true">'+(f?"✓":k+1)+'</span><span class="t"><b>'+E(name(t))+'</b><small>'+l+" · "+(f?"sicher":n?r+" von "+n+" richtig":"neu")+'</small></span>'+PF+'</button></li>';};
 IN.innerHTML='<div class="stand"><span class="ic">'+IKON+'</span><span class="t">'+
  (Z.length===1?'<b>'+E(titel())+'</b>':Z.slice().sort((a,b)=>LV.indexOf(a.l)-LV.indexOf(b.l)).map(p=>'<span class="teil"><span>'+E(p.l+" · "+was(p))+'</span><button type="button" data-x="'+p.l+'" aria-label="'+E(p.l+" · "+was(p))+' entfernen">×</button></span>').join(""))+
  '<small>'+ok+' von '+S.length+' sicher</small>'+streif(ok,S.length)+'</span></div>'+
  (erst.length?'<p class="lab">Zuerst: hier hakt es</p><ol class="weg">'+erst.map((h,k)=>'<li><button type="button" class="r'+(k%2?"":" g")+(k||vor?"":" jetzt")+'" data-h="'+k+'"><span class="mznr" aria-hidden="true">'+(k+1)+'</span><span class="t"><b>'+E(h.b)+'</b><small>'+E(h.s)+'</small></span>'+PF+'</button></li>').join("")+'</ol>':"")+
  '<p class="lab">Dein Plan</p><ol class="weg">'+L.map(zeile).join("")+'</ol>'+
  (rest>0||alle&&S.length>N?'<button type="button" class="mehr" data-a="mehr" aria-expanded="'+alle+'"><svg class="pf" viewBox="0 0 24 24" aria-hidden="true"><path d="'+(alle?"M5 15l7-7 7 7":"M5 9l7 7 7-7")+'"/></svg>'+(alle?"Weniger …":"Mehr … noch "+rest)+'</button>':"")+
  '<p class="regel">Sicher = mindestens 5 Antworten, 4 von 5 richtig.</p>'+
  '<p class="lab">Ziel ändern</p><button type="button" class="r g" data-a="dazu"><span class="t"><b>Noch etwas dazu</b><small>eine andere Stufe oder ein anderer Bereich</small></span>'+PF+'</button><button type="button" class="r" data-a="neu"><span class="t"><b>Neu wählen</b><small>Was du kannst, bleibt gespeichert</small></span>'+PF+'</button>';
 if(!Z.length){IN.querySelector(".stand").remove();const lab=[...IN.querySelectorAll(".lab")].find(x=>x.textContent==="Dein Plan");while(lab.nextSibling)lab.nextSibling.remove();lab.insertAdjacentHTML("afterend",'<button type="button" class="r g" data-a="dazu"><span class="t"><b>Ziel wählen</b><small>Stufe & Themen</small></span>'+PF+'</button>');}
 IN.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>los(...S[+b.dataset.s]));
 IN.querySelectorAll("[data-h]").forEach(b=>b.onclick=()=>erst[+b.dataset.h].fn());
 IN.querySelectorAll("[data-x]").forEach(b=>b.onclick=()=>{store.ziel=ziel().filter(p=>p.l!==b.dataset.x);save();knopf();planSeite();});
 IN.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==="mehr"){alle=!alle;const y=IN.scrollTop;planSeite();IN.scrollTop=y;}else{ersetzen=a==="neu"?ziel():null;if(a==="neu"){store.ziel=[];}neuWahl();}});
 if(vor)leiste("Weiter: "+(KURZ[vor.t]||name(vor.t)),()=>zuletzt(vor,S),{neon:1});
 else if(hakt.length)leiste("Weiter: "+hakt[0].wort,erst[nf?1:0].fn,{neon:1});
 else if(!Z.length)leiste("");
 else if(nx<0)leiste("Alles sicher. Noch etwas dazu",()=>neuWahl());
 else leiste((ok||stand(...S[nx])[1]?"Weiter: ":"Los: ")+name(S[nx][0]),()=>los(...S[nx]),{neon:1});}
let vonHier=false;
function fehler(){vonHier=true;pop.hidden=true;ERRMODE=true;openTopic("test");$("ttl").textContent="Fehler wiederholen";setMode("game");}
function zuletzt(v,S){const st=S.find(x=>x[0]===v.t&&!sicher(...x));if(st)return los(...st);vonHier=true;pop.hidden=true;openTopic(v.t);if(v.m!=="learn")setMode(v.m);}
const offenes=()=>dueCount()>0||!!(window.wgOffen&&wgOffen().length)||!!(store.last&&tInfo(store.last.t));

/* „Neu wählen“ abgebrochen → altes Ziel kommt zurück */
let ersetzen=null;
function neuWahl(){neu=null;zeige("wahl");}
function zurueck(){
 if(seite==="wahl"){if(ersetzen){store.ziel=ersetzen;ersetzen=null;}neu=null;if(ziel().length||offenes())return zeige("plan");}
 schliessen();}
function oeffnen(){ersetzen=null;pop.hidden=false;neu=null;zeige(ziel().length||offenes()?"plan":"wahl");}
function schliessen(){if(ersetzen&&!ziel().length)store.ziel=ersetzen;ersetzen=null;pop.hidden=true;knopf();const h=$("hscroll"),c=$("szC");if(h&&c)h.scrollTop+=c.getBoundingClientRect().top-h.getBoundingClientRect().top-20;}
pop.querySelector(".x").onclick=zurueck;
addEventListener("keydown",e=>{if(e.key==="Escape"&&!pop.hidden)zurueck();});
/* Zurück-Taste: jede Seite ist eine Ebene (angemeldet in 1835_mein-ziel-ebenen.js) */
window.mzTief=()=>pop.hidden?0:seite==="plan"?1:1+(ersetzen||ziel().length||offenes()?1:0);window.mzZu=zurueck;

/* ---------- Üben auf der Stufe des Schritts, ohne die Niveau-Leiste zu ändern ---------- */
let akt=null;
/* Mischung wie im Test (Steuart, 30.10.): etwa 50 % die Stufe selbst, 20 % eine darunter, 30 % noch leichter; zählt für „sicher“ nur die Stufe selbst.
   Satzbau zählt seine Sätze der Reihe nach: dort nur die Stufe selbst. */
const bl=byLevel;byLevel=function(list){if(!akt)return bl.apply(this,arguments);
 const k=LV.indexOf(akt[1]),at=list.filter(q=>q.lv===akt[1]);if(!at.length)return bl.apply(this,arguments);if(akt[0]==="satz"||!k)return at;
 const q3=Math.round(ARTN()*2/3),N=akt[0]!=="fall"?ARTN():list===PRON_Q?ARTN()-q3:q3 /* Fälle: 2/3 Fälle, 1/3 Pronomen (0730) */,A=shuffle(at),M=shuffle(list.filter(q=>LV.indexOf(q.lv)===k-1)),F=shuffle(list.filter(q=>{const i=LV.indexOf(q.lv);return i>=0&&i<k-1;}));
 const a=A.slice(0,Math.ceil(N*.5)),m=M.slice(0,Math.round(N*.2)),f=F.slice(0,Math.max(0,N-a.length-m.length)>Math.round(N*.3)?Math.round(N*.3):Math.max(0,N-a.length-m.length));
 return a.concat(m,f,A.slice(a.length),M.slice(m.length),F.slice(f.length)).slice(0,Math.min(N,2*A.length)); /* nie mehr Leichteres als Fragen der Stufe; lieber eine kürzere Runde */};
const Z=document.createElement("button");Z.type="button";Z.id="mzZ";Z.innerHTML='<span>← Mein Ziel</span><small></small>';document.body.appendChild(Z);
function zStand(){if(!akt)return;const [r,n]=stand(...akt);Z.lastChild.textContent=sicher(...akt)?"✓ sicher":n?r+" von "+n+" richtig":akt[1]+" · neu";}
function los(t,l){const ge=stand(t,l)[1]>0||(store.seen||{})[t];akt=[t,l];pop.hidden=true;openTopic(t);if(ge)setMode("game");Z.classList.add("da");document.documentElement.classList.add("mzan");zStand();}
Z.onclick=()=>goHome();
function ende(){akt=null;Z.classList.remove("da");document.documentElement.classList.remove("mzan");}
const gh=goHome;goHome=function(){const von=!!akt||vonHier,x=gh.apply(this,arguments);vonHier=false;ende();knopf();if(von)oeffnen();return x;};
const nr=noteResult;noteResult=function(){const x=nr.apply(this,arguments);setTimeout(zStand,0);return x;};

document.addEventListener("click",()=>{if(akt)setTimeout(zStand,60);});document.addEventListener("keyup",()=>{if(akt)setTimeout(zStand,60);});

/* ---------- Eingang: der große Knopf ---------- */
const knopf=()=>{const z=ziel(),S=plan(),ok=S.filter(x=>sicher(...x)).length,b=tor.querySelector(".zi");
 b.querySelector(".szt").innerHTML='<b>Mein Ziel</b>'+(dueCount()?'<small>'+dueCount()+' Fehler offen</small>':z.length?'<small>'+ok+' von '+S.length+' sicher</small>'+streif(ok,S.length):'<i>Wohin will ich?</i>');
 b.setAttribute("aria-label",dueCount()?"Mein Ziel "+dueCount()+" Fehler offen":z.length?"Mein Ziel · "+LV.filter(l=>z.some(p=>p.l===l)).join(" & ")+" "+ok+" von "+S.length+" sicher":"Mein Ziel Wohin will ich?");};
const tor=document.createElement("div");tor.id="szC";
/* Pfeil = der normale runde Pfeil (wie in Spiel & Sehen); die Winkel sind nur für „mehr“ & nach unten/oben */
tor.innerHTML='<button type="button" class="szgo zi"><span class="szbaum">'+IKON+'</span><span class="szt"></span><span class="szpf" aria-hidden="true"><svg viewBox="-12 -12 24 24"><path d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/></svg></span></button>';
tor.firstChild.onclick=oeffnen;knopf();
(function setzen(n){const H=$("p-home"),T=H&&[...document.querySelectorAll("#hscroll>.secH")].find(x=>x.nextElementSibling===H);
 if(T)T.before(tor);else if(n<60)setTimeout(()=>setzen(n+1),100);else if(H)H.prepend(tor);})(0);
})();
