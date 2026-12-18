/* 2411 Kurz statt endlos (15.12.2026): Zitate 5, Geschichte 5, Hilfsmittel 6, dann „Mehr …“ (Redewendungen: 2060_tabs.js).
   Bis 18.12. stand hier auch „Hier anfangen · Was DOCH bietet“ (Sprachbaum & Ein Satz): jetzt „Mein Ziel“ (2471). Alter Stand: Branch vor-ziel. */
(function(){
"use strict";
const $=id=>document.getElementById(id);

/* ---------- „Mehr …“ für Zitate & Hilfsmittel, gebaut wie die Redewendungen-Zeile ---------- */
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
 rwStileFuer(["p-quotes","p-links","p-hist"]);
 /* Zitate: 5 sichtbare (nach Filter) */
 const Q=$("p-quotes");
 kuerzen(Q,"Zitate",()=>[...Q.querySelectorAll(".qlist>*")].filter(e=>getComputedStyle(e).display!=="none"||e.style.display==="none").filter(e=>!e.hidden),5,()=>Q.querySelector(".qbw"));
 /* Wusstest du …?: 5, dann „Mehr Überraschungen“ */
 const W=$("p-hist");
 if(W){const hl=W.querySelector(".hlist");if(hl)kuerzen(W,"Geschichte",()=>[...hl.querySelectorAll(".hi")],5,()=>hl);}
 /* Hilfsmittel: Favoriten bleiben, dann Wörterbücher mit 6 Links; alles andere unter „Mehr …“ */
 const L=$("p-links");
 if(L){const gr=[...L.children].filter(k=>k.id!=="favL");const erste=gr[0];
  kuerzen(L,"Hilfsmittel",()=>{const r=erste?[...erste.querySelectorAll(".rows.links>*")]:[];return r.concat(erste?[...erste.querySelectorAll(".tline")]:[]).concat(gr.slice(1));},6,()=>erste&&erste.querySelector(".rows.links"),()=>Math.max(0,L.querySelectorAll(".rows.links>*").length-(L.querySelector("#favL")?L.querySelectorAll("#favL .rows.links>*").length:0)-6));}
}
if(document.readyState==="loading")addEventListener("DOMContentLoaded",()=>setTimeout(los,300));else setTimeout(los,300);
})();
