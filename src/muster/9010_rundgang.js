/* Testkopie «Rundgang & Heute» (15.12.2026) – nur in rundgang.html.
   Rundgang: ein Satz wie eine anatomische Zeichnung, 6 Punkte führen in die App.
   Heute: Startseite, die sich jeden Tag ändert – nur aus vorhandenen Inhalten (RW, QUOTES, Wusstest du, Fehler, store.last). */
(function(){
"use strict";
const KEY="doch.rundgang.v1";
let S={};try{S=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){}
S.ok=S.ok||[];S.tage=S.tage||[];
const sp=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const heute=new Date(),tagNr=Math.floor((heute.getTime()-heute.getTimezoneOffset()*6e4)/864e5);
if(S.tage[S.tage.length-1]!==tagNr){S.tage.push(tagNr);S.tage=S.tage.slice(-60);sp();}
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---------- die sechs Punkte ---------- */
const P=[
 {n:"01",k:"Platz 2",x:.50,y:30,f:"var(--k-gramm)",kopf:"Platz 2 · das Verb",
  q:"Im Hauptsatz steht das Verb an <b>zweiter Stelle</b>.",
  tab:[["Ich habe …","ich = Platz 1"],["Gestern habe ich …","gestern = Platz 1"],["Doch, ich habe …","„Doch“ zählt nicht mit"]],
  t:"Vorne darf vieles stehen. Das Verb bleibt auf Platz 2.",top:"satz",wo:"Grammatik › 01 Satz › Satzbau"},
 {n:"02",k:"Perfekt",x:.86,y:340,f:"var(--z-verg)",kopf:"Perfekt · die Verbklammer",
  q:"<b>habe … gegeben</b> = haben + Partizip II",
  tab:[["Präsens","ich gebe"],["Präteritum","ich gab"],["Perfekt","ich habe gegeben"],["Futur I","ich werde geben"]],
  t:"Die zwei Teile umklammern den Satz. Alles andere steht dazwischen.",top:"perf",wo:"Grammatik › 05 Verb › Zeitformen"},
 {n:"03",k:"Dativ",x:.08,y:340,f:"var(--f-dat)",kopf:"Dativ · 3. Fall",
  q:"Wem gebe ich den Apfel? <b>dem Pferd</b>",
  tab:[["der Hund","dem Hund"],["die Stute","der Stute"],["das Pferd","dem Pferd"],["die Pferde","den Pferden"]],
  t:"Der Dativ zeigt, wer etwas bekommt.",top:"fall",wo:"Grammatik › 02 Nomen & Fälle › Fälle & Pronomen"},
 {n:"04",k:"Akkusativ",x:.40,y:370,f:"var(--f-akk)",kopf:"Akkusativ · 4. Fall",
  q:"Was gebe ich dem Pferd? <b>einen Apfel</b>",
  tab:[["der Apfel","einen Apfel"],["die Karotte","eine Karotte"],["das Brot","ein Brot"]],
  t:"„geben“ braucht beides: jemandem (Dativ) etwas (Akkusativ).",top:"vkas",wo:"Grammatik › 02 Nomen & Fälle › Verben & Fälle"},
 {n:"05",k:"doch!",x:.08,y:30,f:"var(--band)",kopf:"doch! · Ja nach Nein",
  q:"„Hast du ihm nichts gegeben?“ – „<b>Doch!</b>“",
  tab:[["Frage ohne „nicht“","Ja!"],["Frage mit „nicht“","Doch!"]],
  t:"Doch widerspricht einer verneinten Frage. Englisch hat dafür kein eigenes Wort – darum heißt diese App DOCH!",top:"mpart",wo:"Grammatik › 01 Satz › Modalpartikeln"},
 {n:"06",k:"TeKaMoLo",x:.88,y:30,f:"var(--k-gramm)",kopf:"gestern · TeKaMoLo",
  q:"Wann? <b>gestern</b>",
  tab:[["Te · temporal","wann?"],["Ka · kausal","warum?"],["Mo · modal","wie?"],["Lo · lokal","wo?"]],
  t:"Angaben im Mittelfeld folgen oft dieser Reihenfolge.",top:"tekamolo",wo:"Grammatik › 01 Satz › TEKAMOLO"}];

/* ---------- Ebene bauen ---------- */
const L=document.createElement("section");L.className="zg-l";L.hidden=true;L.setAttribute("aria-label","Rundgang & Heute");
document.body.appendChild(L);
function lage(){const h=document.getElementById("hscroll"),n=document.querySelector("nav.tabA");
 if(h)L.style.top=Math.round(h.getBoundingClientRect().top)+"px";
 if(n)L.style.bottom=Math.round(innerHeight-n.getBoundingClientRect().top)+"px";}

function zeige(w){lage();L.hidden=false;L.scrollTop=0;(w==="rg"?baueRg:baueHeute)();}
function zu(){L.hidden=true;}

/* ---------- Rundgang ---------- */
function baueRg(){
 const k=S.ok.length;
 L.innerHTML='<div class="zg-in"><h2 class="zg-t">Rundgang</h2><p class="zg-k">Ein Satz – sechs Geheimnisse</p>'+
 '<p class="zg-x">Tippe auf einen Punkt. Jeder öffnet einen Teil von DOCH.</p>'+
 '<div class="zg-box"><svg class="zg-svg" aria-hidden="true"></svg>'+
 '<p class="zg-satz"><span class="zg-w nom" data-z="05">Doch</span>, ich <span class="zg-w verg v2" data-z="01">habe</span><br>'+
 '<span class="zg-w dat" data-z="03">dem Pferd</span> <span class="zg-w tmp" data-z="06">gestern</span><br>'+
 '<span class="zg-w akk" data-z="04">einen Apfel</span> <span class="zg-w verg" data-z="02">gegeben</span>.</p>'+
 P.map((p,i)=>'<button type="button" class="zg-p'+(S.ok.includes(p.n)?' ok':' neu')+'" data-p="'+p.n+'" style="--k:'+i+';top:'+p.y+'px" aria-label="'+p.n+' '+esc(p.k)+': '+esc(p.kopf)+'"><b>'+p.n+'</b><span>'+esc(p.k)+'</span></button>').join("")+
 '</div><div class="zg-pop" hidden role="dialog" aria-modal="false"></div>'+
 '<div class="zg-foot"><div class="zg-zahl"><span class="zg-n">'+k+' / 6 entdeckt</span><div class="zg-dots" aria-hidden="true">'+P.map((p,i)=>'<i class="'+(i<k?'ja':'')+'"></i>').join("")+'</div></div>'+
 (k>=6?'<button type="button" class="zg-weiter" data-go="heute">Weiter zu Heute →</button>':'<button type="button" class="zg-weiter leise" data-go="heute">Überspringen →</button>')+
 '</div></div>';
 L.querySelectorAll(".zg-p").forEach(b=>b.onclick=()=>karte(b.dataset.p));
 L.querySelector("[data-go=heute]").onclick=()=>{S.gesehen=1;sp();zeige("heute");};
 requestAnimationFrame(linien);}

function linien(){const box=L.querySelector(".zg-box");if(!box||L.hidden)return;const B=box.getBoundingClientRect(),W=B.width,sv=box.querySelector("svg");
 box.querySelectorAll(".zg-p").forEach(b=>{const p=P.find(x=>x.n===b.dataset.p);b.style.left=Math.round(Math.max(42,Math.min(W-42,p.x*W))-42)+"px";});
 let h="";
 box.querySelectorAll(".zg-p").forEach(b=>{const w=box.querySelector('[data-z="'+b.dataset.p+'"]');if(!w)return;
  const a=b.querySelector("b").getBoundingClientRect(),r=w.getBoundingClientRect(),unten=r.top>a.top;
  const px=a.left+a.width/2-B.left,tx=r.left+r.width/2-B.left;
  const y0=(unten?b.getBoundingClientRect().bottom+4:a.top-4)-B.top,ty=(unten?r.top:r.bottom)-B.top,yk=ty+(unten?-12:12);
  h+='<path d="M'+px+' '+y0+'V'+yk+'H'+tx+'V'+ty+'" fill="none" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="1 2"/>'+
     '<circle cx="'+tx+'" cy="'+ty+'" r="4.5" fill="#ffd400" stroke="#1a1a1a" stroke-width="1"/>';});
 sv.innerHTML=h;}

function karte(n){const p=P.find(x=>x.n===n),pop=L.querySelector(".zg-pop");
 L.querySelectorAll(".zg-p").forEach(b=>b.classList.toggle("on",b.dataset.p===n));
 L.querySelectorAll(".zg-w").forEach(w=>w.classList.toggle("lit",w.dataset.z===n));
 pop.innerHTML='<div class="zg-ph" style="background:'+p.f+'"><button type="button" aria-label="Schließen">×</button>'+esc(p.kopf)+'</div>'+
  '<div class="zg-pb"><p class="q">'+p.q+'</p><table>'+p.tab.map(r=>'<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td></tr>').join("")+'</table>'+
  '<p class="t">'+esc(p.t)+'</p><div class="zg-act"><button type="button" data-m="learn">Lernen</button><button type="button" data-m="game">Spiel</button></div>'+
  '<p class="zg-wo">Immer zu finden: '+esc(p.wo)+'</p></div>';
 pop.hidden=false;pop.setAttribute("aria-label",p.kopf);
 if(!S.ok.includes(n)){S.ok.push(n);sp();}
 const b=L.querySelector('.zg-p[data-p="'+n+'"]');b.classList.remove("neu");b.classList.add("ok");
 const k=S.ok.length;L.querySelectorAll(".zg-dots i").forEach((d,i)=>d.classList.toggle("ja",i<k));
 L.querySelector(".zg-n").textContent=k+" / 6 entdeckt";
 if(k>=6){const g=L.querySelector("[data-go=heute]");g.className="zg-weiter";g.textContent="Weiter zu Heute →";}
 pop.querySelector(".zg-ph button").onclick=()=>{pop.hidden=true;L.querySelectorAll(".zg-p.on,.zg-w.lit").forEach(e=>e.classList.remove("on","lit"));};
 pop.querySelectorAll("[data-m]").forEach(x=>x.onclick=()=>oeffne(p.top,x.dataset.m));
 pop.querySelector(".zg-ph button").focus({preventScroll:true});}

function oeffne(t,m){zu();try{openTopic(t);setMode(m);}catch(e){}}

/* ---------- Heute ---------- */
function wusstest(){return [...document.querySelectorAll(".hlist .hi")].map(e=>{const b=e.querySelector("b"),s=e.querySelector("span");
 if(!b||!s)return null;const c=s.cloneNode(true);c.querySelectorAll("a").forEach(a=>a.remove());return [b.textContent.trim(),c.textContent.trim()];}).filter(Boolean);}
function serie(){let n=1;for(let i=S.tage.length-1;i>0;i--){if(S.tage[i]-S.tage[i-1]===1)n++;else break;}return n;}
function tab(i){zu();const b=document.querySelectorAll("nav.tabA button")[i];if(b)b.click();}

function baueHeute(){
 const datum=heute.toLocaleDateString("de-AT",{weekday:"long",day:"numeric",month:"long"});
 let h='<div class="zg-in"><h2 class="zg-t">Heute</h2><p class="zg-k">'+esc(datum)+'</p>';
 /* Redewendung des Tages */
 try{const r=RW[tagNr%RW.length];
  h+='<button type="button" class="zg-c rahmen" data-a="rede"><p class="zg-k">Redewendung des Tages</p><div class="z"><span class="s">'+esc(r[2])+'</span><small>'+esc(r[1])+'</small></div>'+
   '<p class="e">'+esc(r[3])+'</p>'+(r[5]?'<p class="b">'+esc(r[5])+'</p>':'')+'<p class="w">Mehr Redewendungen → Wörter</p></button>';}catch(e){}
 /* Weiter, wo du warst */
 try{const l=store.last;if(l&&l.t){const ti=TOPICS.find(x=>x.t===l.t);if(ti)
  h+='<button type="button" class="zg-c" data-a="last"><p class="zg-k">Weiter, wo du warst</p><div class="z"><span>'+esc(ti.n)+'</span><small>'+esc((MNAME&&MNAME[l.m])||"Lernen")+'</small></div></button>';}}catch(e){}
 /* Heute üben (vorhandene Mischung: Fehler + schwache Themen) */
 let f=0;try{f=mistQs("err").length}catch(e){}
 h+='<button type="button" class="zg-c" data-a="ueben"><p class="zg-k">Heute üben</p><div class="z"><span>15 Fragen, gemischt</span>'+(f?'<small>'+Math.min(f,5)+' aus Fehlern</small>':'')+'</div>'+
  '<p class="e">'+(f?'Deine Fehler kommen zuerst, dann die Themen, die dir noch schwerfallen.':'Fragen aus den Themen, die du noch wenig geübt hast.')+'</p></button>';
 /* Wusstest du? */
 const W=wusstest();if(W.length){const w=W[(tagNr*3)%W.length];
  h+='<button type="button" class="zg-c" data-a="wuss"><p class="zg-k">Wusstest du …?</p><div class="z"><span><b>'+esc(w[0])+'</b></span></div><p class="e pf">'+esc(w[1])+'</p></button>';}
 /* Zitat des Tages */
 try{const Q=QUOTES.filter(x=>x.q);const z=Q[(tagNr*7)%Q.length];
  h+='<button type="button" class="zg-c" data-a="zitat"><p class="zg-k">Zitat des Tages</p><p class="e pf" style="font-size:16px">„'+esc(z.q.replace(/^[„"“]|[“"]$/g,""))+'“</p><p class="w">'+esc(z.who)+' · '+esc(z.when)+'</p></button>';}catch(e){}
 /* Rundgang */
 h+='<button type="button" class="zg-c" data-a="rg"><p class="zg-k">Rundgang</p><div class="z"><span>Ein Satz – sechs Geheimnisse</span><small>'+S.ok.length+' / 6</small></div></button>';
 const s=serie();
 h+='<div class="zg-foot"><span>'+(s>1?'Serie: '+s+' Tage':'Tag 1 – schön, dass du da bist')+'</span><button type="button" class="zg-weiter leise" data-a="karte">Karte ansehen →</button></div></div>';
 L.innerHTML=h;
 const A={rede:()=>{tab(2);setTimeout(()=>{const r=document.getElementById("p-rede");r&&r.scrollIntoView({block:"start"});},250);},
  last:()=>{const l=store.last;oeffne(l.t,l.m||"learn");},
  ueben:()=>{zu();window.__dArm=1;try{ERRMODE=false;}catch(e){}openTopic("test");const t=document.getElementById("ttl");if(t)t.textContent="Heute üben";setMode("game");},
  wuss:()=>tab(3),
  zitat:()=>{zu();const p=[...document.querySelectorAll(".pin")].find(e=>/Zitate/.test(e.textContent));p&&p.click();},
  rg:()=>zeige("rg"),karte:zu};
 L.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>A[b.dataset.a]&&A[b.dataset.a]());}

/* ---------- einhängen ---------- */
function los(){
 if(typeof RW==="undefined"||typeof openTopic!=="function"||!document.querySelector("nav.tabA")){setTimeout(los,200);return;}
 document.querySelector("nav.tabA").addEventListener("click",e=>{if(e.isTrusted)zu();},true);
 const sw=document.getElementById("dsw4");sw&&sw.addEventListener("click",e=>{if(e.isTrusted)zu();},true);
 const bk=document.getElementById("back");if(bk){const o=bk.onclick;bk.onclick=function(){const r=o&&o.apply(this,arguments);setTimeout(()=>zeige("heute"),160);return r;};}
 addEventListener("resize",()=>{if(!L.hidden){lage();linien();}});
 document.fonts&&document.fonts.ready.then(()=>{if(!L.hidden)linien();});
 zeige(S.gesehen||S.ok.length>=6?"heute":"rg");}
if(document.readyState==="loading")addEventListener("DOMContentLoaded",()=>setTimeout(los,300));else setTimeout(los,300);
})();
