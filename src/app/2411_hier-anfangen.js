/* 2411 «Hier anfangen» (15.12.2026, aus der Testkopie übernommen).
   1  „Hier anfangen“ steht oben im Grammatik-Kasten (erste Zeile), Neon-Kreis wie „Weiter geht’s“.
   2  Es öffnet die Bausteine-Seite (Stile von #p-bau/#bzPop zur Laufzeit übernommen) mit zwei Reitern:
      Übersicht = Baum aller Teile (Pins, Linien & gelbe Punkte wie die Startkarte), Ein Satz = der zerlegte Satz.
   3  Kurz statt endlos: Zitate 5, Hilfsmittel 6, Redewendungen 5 (2060_tabs.js), dann „Mehr …“. */
(function(){
"use strict";
const $=id=>document.getElementById(id);

/* ---------- 2  Stile der Bausteine-Seite übernehmen (#bzPop → #szPop, #p-bau → #p-sz, #bzX… → #szX…) ---------- */
function stileUebernehmen(){
 let out=[];
 for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch(e){continue}
  for(const r of rs){const t=r.cssText;if(t.indexOf("#p-bau")>=0||t.indexOf("#bzPop")>=0)out.push(t.replace(/#p-bau\b/g,"#p-sz").replace(/#bz([A-Za-z])/g,"#sz$1"));}}
 const st=document.createElement("style");st.id="szStile";st.textContent=out.join("\n");document.head.appendChild(st);
}

/* ---------- der Satz ---------- */
const TEILE=[
 {n:"01",k:"Platz 2",i:"Satzbau · A1–B1",t:"satz"},
 {n:"02",k:"Perfekt",i:"Zeitformen · A2–B1",t:"perf"},
 {n:"03",k:"Dativ",i:"Fälle & Pronomen · A1–B1",t:"fall"},
 {n:"04",k:"Akkusativ",i:"Verben & Fälle · A1–B1",t:"vkas"},
 {n:"05",k:"doch!",i:"Modalpartikeln · A2–C1",t:"mpart"},
 {n:"06",k:"TeKaMoLo",i:"Satz · A2–B2",t:"tekamolo"}];
const stein=(c,lab,wort,t,aria)=>'<button type="button" class="bzs '+c+'" data-t="'+t+'" aria-label="'+aria+'"><span class="bzta">'+lab+'</span>'+wort+'</button>';
const zeile=(p)=>'<div class="tests rows2 eins"><button type="button" class="tst wide" data-t="'+p.t+'"><span class="tl"><span class="no">'+p.n+'</span><b>'+p.k+'</b></span><small>'+p.i+'</small></button></div>';


/* ---------- Übersicht: der Baum ---------- */
const ZIEL=[];
const AESTE=()=>[
 {ic:"g",n:"01",k:"Grammatik",p:"var(--k-gramm)",c:"var(--szb-g)",go:{pin:"home"},m:"7 Gruppen · 49 Themen · 5 Werkzeuge",b:[
  ["Zeiten","Alle Zeitformen auf einen Blick – vom Plusquamperfekt bis zum Futur II.","Werkzeug",{pin:"home",sel:".sehk",txt:"ZEITEN",klick:1}],
  ["Fälle","Nominativ, Akkusativ, Dativ & Genitiv – mit Fragewörtern und Endungen.","Werkzeug",{pin:"home",sel:".sehk",txt:"FÄLLE",klick:1}],
  ["Bausteine","Sätze aus farbigen Steinen bauen: Verb auf Platz 2, Fälle, TeKaMoLo.","Werkzeug",{pin:"home",sel:"#bzTile",klick:1}],
  ["Artikel","der, die oder das? Antworten per Tipp, nicht per Tastatur.","Trainer",{pin:"home",sel:"#goArtH",klick:1}],
  ["Heute üben","15 Fragen, gemischt: zuerst deine Fehler, dann deine schwachen Themen.","Spiel",{pin:"home",sel:"#dayb",klick:1}],
  ...(typeof GROUPS!=="undefined"?GROUPS:[]).map((g,i)=>[g.n,g.t.map(t=>{const x=TOPICS.find(y=>y.t===t);return x?x.n:t}).slice(0,4).join(", ")+(g.t.length>4?" …":"."),g.t.length+" Themen",{pin:"home",sel:"#g"+i,auf:1}])]},
 {ic:"t",n:"02",k:"Tests",p:"var(--k-tests)",c:"var(--szb-t)",go:{pin:"test"},m:"3 Arten zu prüfen",b:[
  ["Test","Fragen nach Niveau und Bereich – 10, 20 oder 50 auf einmal.","A1–C1",{pin:"test",sel:"#goTestRow"}],
  ["Lückentext","Ganze Texte mit Lücken: Grammatik im Zusammenhang.","A1–C1",{pin:"test",sel:".tst",txt:"Lückentext"}],
  ["Text prüfen","Eigenen Text schreiben und mit LanguageTool prüfen lassen.","Werkzeug",{pin:"test",sel:".tst",txt:"Text prüfen"}]]},
 {ic:"w",n:"03",k:"Wörter",p:"var(--k-woerter)",c:"var(--szb-w)",go:{pin:"gram"},m:"Grammatikwörter in 4 Teilen",b:[
  ["Das Wort selbst","Die Fachwörter der Grammatik, erklärt – woher sie kommen und was sie heißen.","Grammatikwörter",{pin:"gram",sel:"#p-gram h3, #p-gram h4",txt:"Das Wort selbst"}],
  ["Die vier Fälle","Woher Nominativ, Akkusativ, Dativ und Genitiv ihre Namen haben.","Grammatikwörter",{pin:"gram",sel:"#p-gram h3, #p-gram h4",txt:"Die vier Fälle"}],
  ["Wortarten","Nomen, Verb, Adjektiv & Co. – die Namen der Wortarten.","Grammatikwörter",{pin:"gram",sel:"#p-gram h3, #p-gram h4",txt:"Wortarten"}],
  ["Formen und Laute","Umlaut, Ablaut, Endung – Wörter für Formen und Laute.","Grammatikwörter",{pin:"gram",sel:"#p-gram h3, #p-gram h4",txt:"Formen und Laute"}]]},
 {ic:"z",n:"04",k:"Geschichte",p:"var(--k-gesch)",c:"var(--szb-z)",go:{pin:"hist"},m:"Zeitleiste & Überraschungen",b:[
  ["Zeitleiste","Die Geschichte der deutschen Sprache, Bild für Bild.","Zeitleiste",{pin:"hist"}],
  ["Wusstest du …?","Kurze Überraschungen rund um die deutsche Sprache.","Sammlung",{pin:"hist",sel:"#p-hist h3, #p-hist h4, #p-hist .qsec",txt:"Wusstest"}]]},
 {ic:"h",n:"05",k:"Hilfsmittel",p:"var(--band)",c:"var(--szb-h)",go:{pin:"links"},m:"Ausgewählte Links in 10 Gruppen",b:[
  ["Wörterbücher","Duden, DWDS, LEO & Co.","Links",{pin:"links",sel:"#p-links h3, #p-links h4",txt:"Wörterbücher"}],
  ["Aussprache","Wörter hören und richtig aussprechen.","Links",{pin:"links",sel:"#p-links h3, #p-links h4",txt:"Aussprache",mehr:1}],
  ["Lesen & Hören","Einfache Nachrichten, Podcasts und Texte.","Links",{pin:"links",sel:"#p-links h3, #p-links h4",txt:"Lesen",mehr:1}],
  ["Prüfungen & Kurse","ÖSD, Goethe, telc – Prüfungen und Kurse.","Links",{pin:"links",sel:"#p-links h3, #p-links h4",txt:"Prüfungen",mehr:1}]]},
 {ic:"q",n:"A",k:"Zitate",p:"var(--k-tests)",c:"var(--szb-q)",go:{pin:"quotes"},m:(typeof QUOTES!=="undefined"?QUOTES.filter(q=>q.q).length+" Zitate":"Zitate"),b:[
  ["Über die deutsche Sprache","Was berühmte Leute über Deutsch gesagt haben.","Zitate",{pin:"quotes",sel:"#p-quotes .qchips button",txt:"Über die deutsche",klick:1}],
  ["Deutsch zu meinem Pferd","Spott und Liebe: Deutsch im Mund der Welt.","Zitate",{pin:"quotes",sel:"#p-quotes .qchips button",txt:"Pferd",klick:1}],
  ["Sprachwitz","Wortspiele und Pointen auf Deutsch.","Zitate",{pin:"quotes",sel:"#p-quotes .qchips button",txt:"Sprachwitz",klick:1}]]},
 {ic:"w",n:"B",k:"Redewendungen",p:"var(--k-woerter)",c:"var(--szb-w)",go:{pin:"rede"},m:(typeof RW!=="undefined"?RW.length+" Wendungen":"Wendungen"),b:[
  ["Helfen & Zusammenhalten","Jemandem unter die Arme greifen & Co.","Wendungen",{pin:"rede",sel:"#p-rede .qchips button",txt:"Helfen",klick:1}],
  ["Gefühle & Nerven","Die Nase voll haben, aus der Haut fahren …","Wendungen",{pin:"rede",sel:"#p-rede .qchips button",txt:"Gefühle",klick:1}],
  ["Lehnwörter","Wörter, die Deutsch von anderen Sprachen hat – und umgekehrt.","Wörter",{pin:"rede",sel:"#p-rede .qchips button",txt:"Lehnwörter",klick:1}],
  ["Scheinenglisch","Handy, Beamer, Oldtimer: klingt Englisch, ist es aber nicht.","Wörter",{pin:"rede",sel:"#p-rede .qchips button",txt:"Scheinenglisch",klick:1}]]}];
/* Symbole: dieselben wie in der unteren Leiste (dort kopiert); nur Zitate ist neu, im gleichen Strich (22 px, 1,6, runde Enden) */
const ZIT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 7c-3 1-5 3.5-5 7a2.5 2.5 0 1 0 2.5-2.5"/><path d="M19 7c-3 1-5 3.5-5 7a2.5 2.5 0 1 0 2.5-2.5"/></svg>';
function symbol(k){if(k==="q")return ZIT;const b=document.querySelector('nav.tabA button[data-k="'+k+'"] svg');if(!b)return "";const s=b.cloneNode(true);s.removeAttribute("class");return s.outerHTML;}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function baum(){ZIEL.length=0;
 let h='<p class="bzi">Alles, was DOCH bietet. <b>Tippe ein Feld</b>: du siehst kurz, was es ist.</p><div class="sztr"><div class="szroot"><b>DOCH!</b><span><i>ein Sprachbaum</i><small>5 Kapitel · 2 Sammlungen</small></span></div><ol class="szast">';
 AESTE().forEach(a=>{const ai=ZIEL.push(Object.assign({t:a.k,s:a.m,m:"Kapitel",p:a.p},a.go))-1;
  h+='<li style="--c:'+a.c+';--p:'+a.p+'"><b class="szpin" aria-hidden="true">'+a.n+'</b><div class="szbox"><button type="button" class="szkn" data-i="'+ai+'"><span class="szic" data-ic="'+a.ic+'"></span><span class="szkt"><b>'+esc(a.k)+'</b><small>'+esc(a.m)+'</small></span></button><div class="szbl">';
  a.b.forEach(x=>{const i=ZIEL.push(Object.assign({t:x[0],s:x[1],m:x[2],p:a.p},x[3]))-1;h+='<button type="button" class="szbt" data-i="'+i+'">'+esc(x[0])+'</button>';});
  h+='</div></div></li>';});
 return h+'</ol></div>';}
function stamm(pop){const ol=pop.querySelector(".szast");if(!ol||!ol.getClientRects().length)return;const L=ol.querySelectorAll(":scope>li");const last=L[L.length-1];if(!last)return;
 const pin=last.querySelector(".szpin");const O=ol.getBoundingClientRect(),P=pin.getBoundingClientRect();
 ol.style.setProperty("--tb",Math.max(0,Math.round(O.bottom-(P.top+P.height/2)))+"px");}
function reiter(pop,v){pop.querySelectorAll(".bzmod .svb").forEach(t=>{const on=t.dataset.v===v;t.classList.toggle("on",on);t.setAttribute("aria-selected",String(on));});
 pop.querySelectorAll("#p-sz>[data-mod]").forEach(d=>d.hidden=d.dataset.mod!==v);kartezu(pop);pop.querySelector(".bzpb").scrollTop=0;requestAnimationFrame(()=>stamm(pop));}
function karte(pop,kn){const i=+kn.dataset.i,z=ZIEL[i],K=pop.querySelector(".szkarte");
 pop.querySelectorAll(".szbt.on,.szkn.on,li.on").forEach(x=>x.classList.remove("on"));kn.classList.add("on");if(kn.classList.contains("szkn"))kn.closest("li").classList.add("on");
 K.dataset.i=i;K.querySelector(".szkh").style.background=z.p;K.querySelector(".szkh span").textContent=z.t;K.setAttribute("aria-label",z.t);
 K.querySelector(".szks").textContent=z.s;K.querySelector(".szkm").textContent=z.m;K.hidden=false;K.dataset.y=pop.querySelector(".bzpb").scrollTop;K.querySelector(".szauf").focus({preventScroll:true});}
function kartezu(pop){const K=pop.querySelector(".szkarte");if(K)K.hidden=true;pop.querySelectorAll(".szbt.on,.szkn.on,li.on").forEach(x=>x.classList.remove("on"));}
function geh(z){if(!z)return;
 const pin=document.querySelector('#tstage .pin[data-k="'+z.pin+'"]');if(pin)pin.click();
 if(!z.sel)return;
 setTimeout(()=>{const finde=()=>[...document.querySelectorAll(z.sel)].find(e=>!z.txt||e.textContent.toUpperCase().includes(z.txt.toUpperCase()));
  let e=finde();
  if(z.mehr&&(!e||!e.getClientRects().length)){const m=document.querySelector("#p-links .szmehr");if(m&&m.getAttribute("aria-expanded")!=="true")m.click();e=finde();}
  if(!e)return;if(z.auf&&e.getAttribute("aria-expanded")==="false")e.click();if(z.klick)e.click();
  setTimeout(()=>{const t=e.closest(".grp")||e;t.scrollIntoView({block:"start",behavior:"smooth"});},z.klick&&!z.auf?0:120);},520);}

function satzSeite(){
 const pop=document.createElement("div");pop.id="szPop";pop.hidden=true;pop.setAttribute("role","dialog");pop.setAttribute("aria-label","Hier anfangen");
 pop.innerHTML='<div class="bzpw"><div class="bzph"><button type="button" id="szX" aria-label="Zurück">←</button><span>Hier anfangen</span></div>'+
 '<div class="bzpb"><div id="p-sz" class="hp bz">'+
 '<div class="svg svtg bzmod" role="tablist" style="--n:2"><button type="button" role="tab" class="svb svo fr on" data-v="u" aria-selected="true">Übersicht</button><button type="button" role="tab" class="svb svo fr" data-v="s" aria-selected="false">Ein Satz</button></div>'+
 '<div data-mod="u" class="szuw">'+baum()+'</div>'+
 '<div data-mod="s" hidden><p class="bzi">Ein Satz, in seine Teile zerlegt. <b>Tippe einen Stein</b> oder eine Zeile: sie führt ins Thema.</p>'+
 '<div><div class="bzk"><span class="bzst">Satz 1 · Dativ & Akkusativ</span></div>'+
 '<div class="bzl">Das Verb braucht</div><div class="bzv"><span class="bzp vb">geben</span><span class="bzp nom ok">Wer? ich</span><span class="bzp dat ok">Wem? dem Pferd</span><span class="bzp akk ok">Was? einen Apfel</span></div>'+
 '<div class="bzl">Davor</div><div class="bzv">'+stein("pt","5","Doch,","mpart","Doch, 5: doch!")+'</div>'+
 '<div class="bzl">Der Satz</div><div class="bzr">'+
  '<div class="bzf vf" data-f="vf"><span class="lb">Vorfeld</span>'+stein("nom","&nbsp;","ich","fall","ich, Nominativ")+'</div>'+
  '<div class="bzf v1 k" data-f="v1"><span class="lb">Platz 2</span>'+stein("v1","1","habe","satz","habe, 1: Platz 2")+'</div>'+
  '<div class="bzf mf" data-f="mf"><span class="lb">Mittelfeld</span>'+stein("dat","3","dem Pferd","fall","dem Pferd, 3: Dativ")+stein("ang","6 · Te","gestern","tekamolo","gestern, 6: TeKaMoLo")+stein("akk","4","einen Apfel","vkas","einen Apfel, 4: Akkusativ")+'</div>'+
  '<div class="bzf v2 k" data-f="v2"><span class="lb">Ende</span>'+stein("v2","2","gegeben","perf","gegeben, 2: Perfekt")+'</div></div>'+
 '<p class="bztk">Angaben im Mittelfeld: <b>Te</b> wann → <b>Ka</b> warum → <b>Mo</b> wie → <b>Lo</b> wo</p>'+
 '<div class="bzg"><span data-k="nom"><i style="background:#ededeb"></i>Nominativ</span><span data-k="akk"><i style="background:#f0be83"></i>Akkusativ</span><span data-k="dat"><i style="background:#c3ccfc"></i>Dativ</span><span data-k="v"><i class="v"></i>Verb</span><span data-k="ang"><i class="g"></i>Angabe</span></div>'+
 '<div class="bzl">Sechs Teile</div>'+TEILE.map(zeile).join("")+
 '</div></div></div></div></div>'+
 '<div class="szkarte" hidden role="dialog"><div class="szkh"><button type="button" aria-label="Schließen">×</button><span></span></div><div class="szkb"><p class="szks"></p><p class="szkm"></p><div class="rgact"><button type="button" class="szauf">Öffnen →</button></div></div></div>';
 document.body.appendChild(pop);
 /* Farben nicht neu festlegen, sondern übernehmen: Kapitel-Bandfarben (--b der Kapiteltitel) & Gelb der Kartenpunkte */
 const farben=()=>{["g","t","w","z","h","q"].forEach(k=>{const h=document.querySelector('h2.secH[data-k="'+k+'"]');const v=h&&getComputedStyle(h).getPropertyValue("--b").trim();pop.style.setProperty("--szb-"+k,v||"var(--line)");});
  const d=document.querySelector(".tmap .caps circle");if(d)pop.style.setProperty("--gelb",getComputedStyle(d).fill);};
 farben();
 const zu=()=>{pop.hidden=true;};
 $("szX").onclick=zu;
 pop.querySelectorAll(".bzmod .svb").forEach(t=>t.onclick=()=>reiter(pop,t.dataset.v));
 pop.addEventListener("click",e=>{
  const kn=e.target.closest(".szkn,.szbt");if(kn){karte(pop,kn);return;}
  const b=e.target.closest("[data-t]");if(!b)return;zu();try{openTopic(b.dataset.t);setMode("learn");}catch(x){}});
 const K=pop.querySelector(".szkarte");K.querySelector(".szkh button").onclick=()=>kartezu(pop);
 /* Karte schließt sich, sobald gescrollt wird (mehr als 12 px) */
 pop.querySelector(".bzpb").addEventListener("scroll",e=>{if(!K.hidden&&Math.abs(e.target.scrollTop-(+K.dataset.y||0))>12)kartezu(pop);},{passive:true});
 addEventListener("resize",()=>{if(!pop.hidden)stamm(pop);});
 K.querySelector(".szauf").onclick=()=>{const i=K.dataset.i;kartezu(pop);zu();geh(ZIEL[i]);};
 addEventListener("keydown",e=>{if(e.key==="Escape"&&!pop.hidden)zu();});
 return pop;
}

/* ---------- 1  Eingang: erste Zeile im Grammatik-Kasten ---------- */
function eingang(pop){
 const H=$("p-home");if(!H)return;
 const w=document.createElement("div");w.id="szC";
 w.innerHTML='<button type="button" class="szgo" aria-label="Hier anfangen: Was DOCH bietet – ein Sprachbaum"><span class="szt"><small>Hier anfangen</small><b>Was DOCH bietet</b><i>ein Sprachbaum</i></span>'+
  '<svg class="pl" viewBox="-12 -12 24 24" aria-hidden="true"><circle class="r1" r="8"></circle><circle class="r2" r="8"></circle><circle class="c" r="8"></circle><path d="M-1.6 -3.8L2.4 0L-1.6 3.8"></path></svg></button>';
 H.prepend(w);
 w.querySelector("button").onclick=()=>{pop.querySelectorAll(".szic:empty").forEach(s=>s.innerHTML=symbol(s.dataset.ic));reiter(pop,"u");pop.hidden=false;};
 w.querySelector("button").addEventListener("click",()=>{},{once:true});
}

/* ---------- 3  „Mehr …“ für Zitate & Hilfsmittel, gebaut wie die Redewendungen-Zeile ---------- */
function rwStileFuer(ids){
 let out=[];
 for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch(e){continue}
  for(const r of rs){const t=r.cssText;if(t.indexOf("#p-rede")>=0&&t.indexOf("rwmehr")>=0)ids.forEach(id=>out.push(t.replace(/#p-rede\b/g,"#"+id)));}}
 const s=document.createElement("style");s.id="szMehr";s.textContent=out.join("\n");document.head.appendChild(s);
}
function mehrZeile(wort){const b=document.createElement("button");b.type="button";b.className="mrow capm rwmehr szmehr";
 b.innerHTML='<svg class="pl" viewBox="-12 -12 24 24" aria-hidden="true"><circle class="r1" r="8"></circle><circle class="r2" r="8"></circle><circle class="c" r="8"></circle><path d="M-3.8 -1.6L0 2.4L3.8 -1.6"></path></svg><span class="mt"><span class="l1"><span class="cvt"></span> <b>'+wort+'</b></span></span><small></small>';
 return b;}
function kuerzen(P,wort,teile,N,hinter,zaehle){
 if(!P)return;let auf=false;const b=mehrZeile(wort);
 function cap(){const alle=teile();const rest=zaehle?zaehle():Math.max(0,alle.length-N);
  alle.forEach((e,i)=>e.style.display=(!auf&&i>=N)?"none":"");
  if(!b.isConnected){const h=hinter();if(h)h.after(b);else P.appendChild(b);}
  b.hidden=rest<=0;b.classList.toggle("auf",auf);b.querySelector(".cvt").textContent=auf?"weniger":"mehr";
  b.querySelector("small").textContent=auf?"":"noch "+rest;b.setAttribute("aria-expanded",String(auf));}
 b.addEventListener("click",()=>{auf=!auf;cap();if(!auf){const h=[...document.querySelectorAll("#hscroll>.secH")].find(x=>x.nextElementSibling===P);if(h)h.scrollIntoView({block:"start"});}});
 P.addEventListener("click",e=>{if(e.target.closest(".qchips button")){auf=false;setTimeout(cap,40);}},true);
 cap();setTimeout(cap,600);return cap;
}

function los(){
 if(typeof openTopic!=="function"||!$("p-bau")||!$("tstage")){setTimeout(los,200);return;}
 stileUebernehmen();rwStileFuer(["p-quotes","p-links","p-hist"]);
 const pop=satzSeite();eingang(pop);
 /* Zitate: 5 sichtbare (nach Filter) */
 const Q=$("p-quotes");
 kuerzen(Q,"Zitate",()=>[...Q.querySelectorAll(".qlist>*")].filter(e=>getComputedStyle(e).display!=="none"||e.style.display==="none").filter(e=>!e.hidden),5,()=>Q.querySelector(".qbw"));
 /* Wusstest du …?: 5, dann „Mehr Überraschungen“ */
 const W=$("p-hist");
 if(W){const hl=W.querySelector(".hlist");if(hl)kuerzen(W,"Überraschungen",()=>[...hl.querySelectorAll(".hi")],5,()=>hl);}
 /* Hilfsmittel: Favoriten bleiben, dann Wörterbücher mit 6 Links; alles andere unter „Mehr …“ */
 const L=$("p-links");
 if(L){const gr=[...L.children].filter(k=>k.id!=="favL");const erste=gr[0];
  kuerzen(L,"Hilfsmittel",()=>{const r=erste?[...erste.querySelectorAll(".rows.links>*")]:[];return r.concat(erste?[...erste.querySelectorAll(".tline")]:[]).concat(gr.slice(1));},6,()=>erste&&erste.querySelector(".rows.links"),()=>Math.max(0,L.querySelectorAll(".rows.links>*").length-(L.querySelector("#favL")?L.querySelectorAll("#favL .rows.links>*").length:0)-6));}
}
if(document.readyState==="loading")addEventListener("DOMContentLoaded",()=>setTimeout(los,300));else setTimeout(los,300);
})();
