/* Testkopie «Neue Ordnung» (15.12.2026) – nur rundgang.html.
   1  Karte bleibt Start: Eingang „C · Ein Satz, seziert“ als Zeile wie „01 Test“, unten in der freien Fläche der Karte.
   2  Satzseite = Bausteine-Seite: gleiche Felder, Steine, Legende (Stile von #p-bau/#bzPop zur Laufzeit übernommen).
   3  Kurz statt endlos: Zitate 5, Hilfsmittel eine Gruppe (6), dann „Mehr …“ wie bei den Redewendungen (dort 5, siehe 2060_tabs_kurz.js). */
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

function satzSeite(){
 const pop=document.createElement("div");pop.id="szPop";pop.hidden=true;pop.setAttribute("role","dialog");pop.setAttribute("aria-label","Ein Satz, seziert");
 pop.innerHTML='<div class="bzpw"><div class="bzph"><button type="button" id="szX" aria-label="Zurück">←</button><span>Ein Satz, seziert</span></div>'+
 '<div class="bzpb"><div id="p-sz" class="hp bz">'+
 '<p class="bzi">Ein Satz, in seine Teile zerlegt. <b>Tippe einen Stein</b> oder eine Zeile: sie führt ins Thema.</p>'+
 '<div data-mod="s"><div class="bzk"><span class="bzst">Satz 1 · Dativ & Akkusativ</span></div>'+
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
 '</div></div></div></div>';
 document.body.appendChild(pop);
 const zu=()=>{pop.hidden=true;};
 $("szX").onclick=zu;
 pop.addEventListener("click",e=>{const b=e.target.closest("[data-t]");if(!b)return;zu();try{openTopic(b.dataset.t);setMode("learn");}catch(x){}});
 addEventListener("keydown",e=>{if(e.key==="Escape"&&!pop.hidden)zu();});
 return pop;
}

/* ---------- 1  Eingang auf der Karte ----------
   Die Kartenfläche (#tstage) wird um die Zeile + 2 × 18 px kürzer; die Karte ordnet sich selbst neu (resize).
   Darunter liegt die Zeile frei, bis an die Rahmenlinien, Schatten nur oben & unten (wie die Kapitelkästen). */
function eingang(pop){
 const st=$("tstage"),tp=$("p-title");if(!st||!tp)return;
 const w=document.createElement("div");w.id="szC";w.className="tests rows2 eins";
 w.innerHTML='<button type="button" class="szgo" aria-label="Hier anfangen: Ein Satz, seziert, 6 Teile"><span class="szk" aria-hidden="true">→</span><span class="szt"><b>Hier anfangen</b><small>Ein Satz, seziert · 6 Teile · A1–B1</small></span></button>';
 tp.appendChild(w);
 w.querySelector("button").onclick=()=>{pop.hidden=false;pop.querySelector(".bzpb").scrollTop=0;};
 let busy=false;
 function lage(){if(busy)return;busy=true;
  const T=tp.getBoundingClientRect();if(!T.height){busy=false;return;}
  w.classList.toggle("eng",T.height<640);const h=w.offsetHeight||68;
  const H=Math.round(T.height-h-36);
  if(Math.abs(st.getBoundingClientRect().height-H)>1){st.style.setProperty("height",H+"px","important");st.style.setProperty("min-height",H+"px","important");st.style.flex="none";
   dispatchEvent(new Event("resize"));}
  w.style.top=Math.round(st.getBoundingClientRect().bottom-T.top+18)+"px";
  setTimeout(()=>{busy=false;},120);}
 lage();setTimeout(lage,400);setTimeout(lage,1500);addEventListener("resize",()=>setTimeout(lage,80));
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
 stileUebernehmen();rwStileFuer(["p-quotes","p-links"]);
 const pop=satzSeite();eingang(pop);
 /* Zitate: 5 sichtbare (nach Filter) */
 const Q=$("p-quotes");
 kuerzen(Q,"Zitate",()=>[...Q.querySelectorAll(".qlist>*")].filter(e=>getComputedStyle(e).display!=="none"||e.style.display==="none").filter(e=>!e.hidden),5,()=>Q.querySelector(".qbw"));
 /* Hilfsmittel: Favoriten bleiben, dann Wörterbücher mit 6 Links; alles andere unter „Mehr …“ */
 const L=$("p-links");
 if(L){const gr=[...L.children].filter(k=>k.id!=="favL");const erste=gr[0];
  kuerzen(L,"Hilfsmittel",()=>{const r=erste?[...erste.querySelectorAll(".rows.links>*")]:[];return r.concat(erste?[...erste.querySelectorAll(".tline")]:[]).concat(gr.slice(1));},6,()=>erste&&erste.querySelector(".rows.links"),()=>Math.max(0,L.querySelectorAll(".rows.links>*").length-(L.querySelector("#favL")?L.querySelectorAll("#favL .rows.links>*").length:0)-6));}
}
if(document.readyState==="loading")addEventListener("DOMContentLoaded",()=>setTimeout(los,300));else setTimeout(los,300);
})();
