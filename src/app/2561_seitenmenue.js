/* 2561 Seitenmenü (23.12.2026, Steuart). Lasche antippen = Menü gleitet von ihrer Seite herein; lange drücken = verschieben, wird gemerkt.
   Kein Wischen am Rand (Zurück-Geste & Kurzwahl-Programme). Nur Wege, kein Fortschritt; alle Ziele benutzen vorhandene Knöpfe & openTopic().
   Zurück-Taste: Ebene in 1835. */
(function(){
"use strict";
function los(){
 const $=id=>document.getElementById(id),NAV=document.querySelector("nav.tabA"),SC=$("hscroll"),APP=document.querySelector(".app");
 if(typeof openTopic!=="function"||typeof GROUPS==="undefined"||!NAV||!SC||!APP||!$("bzTile")){setTimeout(los,200);return;}
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 const NAME={satz:"Satzbau",art:"Artikel",fall:"Fälle",gen:"Genitiv",adj:"Adjektive",prep:"Präpositionen"};
 const name=t=>NAME[t]||(GT[t]&&GT[t].name)||t;
 const PF='<svg class="bmw2" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>';
 const sicht=e=>!!e&&e.getClientRects().length>0;
 /* ---------- Ziele ---------- */
 const Z=[],ziel=f=>Z.push(f)-1;
 const tab=k=>NAV.querySelector('button[data-k="'+k+'"]').click();
 const rolle=e=>{if(e)SC.scrollTo({top:e.getBoundingClientRect().top-SC.getBoundingClientRect().top+SC.scrollTop-4});};
 const dann=(k,f)=>()=>{tab(k);setTimeout(f,1250);};
 const band=id=>[...SC.querySelectorAll(":scope>.secH")].find(h=>h.nextElementSibling===$(id));
 const feld=(t,i,extra)=>'<button type="button" class="bmt" data-z="'+i+'"'+(extra||"")+'>'+esc(t)+'</button>';
 const seh=w=>[...document.querySelectorAll("#sehb .sehk")].find(e=>e.textContent.trim().startsWith(w));
 const felder={
  t:()=>[["Test",()=>tab("t")],["Lückentext",()=>$("goLueck").click()],["Text prüfen",()=>$("goWrite").click()]],
  w:()=>[["Grammatikwörter",()=>tab("w")],["Redewendungen",()=>rolle(band("p-rede"))]],
  h:()=>[...document.querySelectorAll("#p-links h3")].map(h=>h.textContent.trim()).filter(x=>x!=="Meine Favoriten").map(x=>[x,dann("h",()=>{
    const h=[...document.querySelectorAll("#p-links h3")].find(e=>e.textContent.trim()===x),m=document.querySelector("#p-links .szmehr");
    if(!sicht(h)&&m&&m.getAttribute("aria-expanded")!=="true")m.click();setTimeout(()=>rolle(h),60);})])};
 /* ---------- Baum: Balken von Rand zu Rand, erster Tipp klappt auf ---------- */
 const reihen=L=>'<div class="bmf">'+L.map(x=>feld(x[0],ziel(x[1]),x[2])).join("")+'</div>';
 const LG=document.querySelector("h1.logo svg,.logo svg"),lg=LG?(()=>{const n=LG.cloneNode(true),o=LG.querySelectorAll("*"),m=n.querySelectorAll("*");
   o.forEach((e,i)=>{const c=getComputedStyle(e);["fill","stroke","stroke-width","font-family","font-weight","font-size","letter-spacing","paint-order"].forEach(k=>m[i].style.setProperty(k,c.getPropertyValue(k),"important"));m[i].removeAttribute("id");});return n.outerHTML;})():"DOCH!";
 let h='<i class="bmr l"></i><i class="bmr r"></i><i class="bmq"></i><div class="bmk"><button type="button" id="bmX" aria-label="Schließen">×</button><span>Übersicht</span></div><div class="bmb"><button type="button" class="bmw" aria-label="DOCH! zur Titelseite" data-z="'+
  ziel(()=>SC.scrollTo({top:0}))+'"><span class="bmlogo">'+lg+'</span><small>zur Titelseite</small></button><ol class="bma">';
 [["g","Grammatik","var(--k-gramm)"],["t","Tests","var(--k-tests)"],["w","Wörter","var(--k-woerter)"],["z","Geschichte","var(--k-gesch)"],["h","Hilfsmittel","var(--k-hilf)"]].forEach(([k,n,p])=>{
  const ic=NAV.querySelector('button[data-k="'+k+'"] svg').cloneNode(true);ic.removeAttribute("class");
  h+='<li data-k="'+k+'" style="--p:'+p+'"><button type="button" class="bmv" aria-expanded="false"><span class="bmic">'+ic.outerHTML+'</span><b>'+n+'</b>'+PF+'</button><div class="bmi" hidden>';
  if(k==="g"){h+=reihen([["Kapitel ansehen",()=>tab("g")]])+'<ol class="bmz">';
   [["Grundgerüst",["Zeiten","Fälle","Bausteine","Artikel"].map(w=>[w,()=>(w==="Bausteine"?$("bzTile"):w==="Artikel"?$("goArtH"):seh(w)).click()])]]
    .concat(GROUPS.map(g=>[g.n,g.t.map(t=>[name(t),()=>openTopic(t),' data-t="'+t+'"'])]))
    .forEach(([gn,L])=>{h+='<li><button type="button" class="bmg" aria-expanded="false"><span>'+esc(gn)+'</span>'+PF+'</button><div class="bmu" hidden>'+reihen(L)+'</div></li>';});
   h+='</ol>';}
  else if(k==="z")h+=reihen([["Zeitleiste",()=>tab("z")]]);
  else h+=reihen((k==="h"?[["Kapitel ansehen",()=>tab("h")]]:[]).concat(felder[k]()));
  h+='</div></li>';});
 h+='</ol></div>';
 const S=document.createElement("div"),P=document.createElement("div"),G=document.createElement("button");
 S.id="bmS";P.id="bmP";P.setAttribute("role","dialog");P.setAttribute("aria-modal","true");P.setAttribute("aria-label","Übersicht");P.innerHTML=h;
 G.id="bmG";G.type="button";G.className="weg";G.setAttribute("aria-label","Übersicht öffnen (lange drücken: verschieben)");
 G.innerHTML='<svg viewBox="0 0 30 72" aria-hidden="true"><path class="d" d="M8 .5L29 36L8 71.5"/><path class="s" d="M0 0H8V72H0Z"/></svg>';
 document.body.append(G,S,P);
 /* ---------- Aufklappen: immer nur ein Ast ---------- */
 const klapp=(b,an)=>{b.setAttribute("aria-expanded",String(an));(b.classList.contains("bmv")?b.closest("li").querySelector(".bmi"):b.nextElementSibling).hidden=!an;};
 /* aufklappen & den Balken nach oben holen, wenn der Ast sonst unter den Rand fällt */
 const auf1=(sel,b)=>{const an=b.getAttribute("aria-expanded")!=="true";nur(sel,an?b:null);if(!an)return;const B=P.querySelector(".bmb"),o=B.getBoundingClientRect(),l=b.closest("li").getBoundingClientRect();
  if(l.top<o.top||l.bottom>o.bottom)B.scrollTo({top:B.scrollTop+l.top-o.top-(sel===".bmg"?44:4),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});};
 const nur=(sel,b)=>P.querySelectorAll(sel).forEach(x=>klapp(x,x===b));
 /* ---------- Wo bin ich? ---------- */
 const thema=()=>{const t=$("topic");return t&&getComputedStyle(t).display!=="none"?APP.dataset.topic||"?":null;};
 function hier(){const t=thema(),on=t&&P.querySelector('.bmt[data-t="'+t+'"]'),akt=NAV.querySelector("[aria-current]");
  let k=t?(on?"g":"t"):akt?akt.dataset.k:null;
  P.querySelectorAll(".bmt.on").forEach(x=>{x.classList.remove("on");x.removeAttribute("aria-current");});
  P.querySelectorAll(".bma>li").forEach(l=>l.classList.toggle("hier",l.dataset.k===k));
  nur(".bmv",k?P.querySelector('li[data-k="'+k+'"] .bmv'):null);nur(".bmg",null);
  if(!on&&k&&!t){const e=P.querySelector('li[data-k="'+k+'"] .bmt');e.classList.add("on");e.setAttribute("aria-current","page");}
  if(on){on.classList.add("on");on.setAttribute("aria-current","page");nur(".bmg",on.closest(".bmu").previousElementSibling);}
  const B=P.querySelector(".bmb");B.scrollTop=0;
  if(on)B.scrollTop=Math.max(0,on.closest("li").getBoundingClientRect().top-B.getBoundingClientRect().top-66);}
 /* ---------- Auf & zu ---------- */
 let auf=false;const W=()=>P.offsetWidth;
 /* Platz der Lasche: Seite l/r & Höhe 0–1, je Gerät gemerkt */
 let ort={s:"l",y:.6};try{const o=JSON.parse(localStorage.getItem("doch_baum_ort"));if(o&&(o.s==="l"||o.s==="r")&&o.y>=0&&o.y<=1)ort=o;}catch(e){}
 const V=()=>ort.s==="l"?-1:1;
 const OBEN=68,UNTEN=()=>innerHeight-84-72;
 function platz(){const l=ort.s==="l";G.classList.toggle("li",l);P.classList.toggle("li",l);G.style.left=l?"0px":(innerWidth-44)+"px";G.style.top=Math.round(Math.min(UNTEN(),Math.max(OBEN,ort.y*innerHeight)))+"px";
  if(!auf)lage(W()*1.05,false);}
 const merken=()=>{try{localStorage.setItem("doch_baum_ort",JSON.stringify(ort));}catch(e){}};
 const lage=(x,sanft)=>{P.classList.toggle("sanft",!!sanft);S.classList.toggle("sanft",!!sanft);P.style.transform="translateX("+V()*x+"px)";S.style.opacity=String(Math.max(0,1-x/W()));};
 const zeigen=()=>{P.classList.add("an");S.classList.add("an");};
 function oeffne(){if(!auf)hierEinmal();auf=true;zeigen();P.offsetWidth;lage(0,true);G.classList.add("weg");APP.inert=true;NAV.inert=true;$("bmX").focus({preventScroll:true});if(window.AppBack)AppBack.sync();}
 function schliesse(){auf=false;gemerkt=false;lage(W()*1.05,true);P.classList.remove("an");S.classList.remove("an");APP.inert=false;NAV.inert=false;if(P.contains(document.activeElement))document.activeElement.blur();griff();if(window.AppBack)AppBack.sync();}
 let gemerkt=false;const hierEinmal=()=>{if(!gemerkt){gemerkt=true;hier();}};
 window.bmAuf=()=>auf;window.bmZu=schliesse;
 S.addEventListener("click",schliesse);
 addEventListener("keydown",e=>{if(auf&&e.key==="Escape"){e.stopPropagation();schliesse();}},true);
 P.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.id==="bmX")return schliesse();
  if(b.classList.contains("bmv")){nur(".bmg",null);return auf1(".bmv",b);}
  if(b.classList.contains("bmg"))return auf1(".bmg",b);
  if(b.dataset.z===undefined)return;
  const da=b.dataset.t&&b.dataset.t===thema();schliesse();if(da)return;
  if(thema())$("back").click();
  setTimeout(Z[+b.dataset.z],80);});
 /* ---------- Ziehen: Griff nach links, Baum nach rechts ---------- */
 let kl=0,kl2=0;
 function ziehen(el,start,beiZug,ende){let x0=null,y0,t0,an=false;
  el.addEventListener("pointerdown",e=>{if(e.button)return;x0=e.clientX;y0=e.clientY;t0=Date.now();an=false;});
  el.addEventListener("pointermove",e=>{if(x0===null)return;const dx=e.clientX-x0,dy=e.clientY-y0;
   if(!an){if(Math.abs(dx)<8||Math.abs(dx)<1.5*Math.abs(dy))return;an=true;try{el.setPointerCapture(e.pointerId);}catch(x){}start();}
   beiZug(dx);});
  const fertig=(e,ab)=>{if(x0===null)return;const dx=e.clientX-x0,v=dx/Math.max(1,Date.now()-t0);x0=null;if(an){kl=Date.now();ende(ab?0:dx,ab?0:v);}};
  el.addEventListener("pointerup",e=>fertig(e));el.addEventListener("pointercancel",e=>fertig(e,true));
  el.addEventListener("click",e=>{if(Date.now()-kl<350){e.stopImmediatePropagation();e.preventDefault();}},true);}
 /* Lange drücken (0,45 s) hebt die Lasche an, dann folgt sie dem Finger; beim Loslassen an den näheren Rand */
 {let x0=null,y0=0,t=0,los1=false;
  const ende=()=>{clearTimeout(t);x0=null;if(!los1)return;los1=false;kl2=Date.now();const b=G.getBoundingClientRect();ort={s:b.left+22<innerWidth/2?"l":"r",y:Math.min(1,Math.max(0,b.top/innerHeight))};G.classList.remove("hoch");platz();merken();griff();};
  G.addEventListener("pointerdown",e=>{if(e.button)return;x0=e.clientX;y0=e.clientY;los1=false;try{G.setPointerCapture(e.pointerId);}catch(x){}
   t=setTimeout(()=>{los1=true;G.classList.add("hoch");try{navigator.vibrate&&navigator.vibrate(15);}catch(x){}},450);});
  G.addEventListener("pointermove",e=>{if(x0===null)return;if(!los1){if(Math.hypot(e.clientX-x0,e.clientY-y0)>10)clearTimeout(t);return;}
   G.style.left=Math.min(innerWidth-44,Math.max(0,e.clientX-22))+"px";G.style.top=Math.min(UNTEN(),Math.max(OBEN,e.clientY-36))+"px";});
  G.addEventListener("pointerup",ende);G.addEventListener("pointercancel",ende);
  G.addEventListener("contextmenu",e=>e.preventDefault());
  /* Tastatur: Pfeile verschieben */
  G.addEventListener("keydown",e=>{const d={ArrowUp:-.05,ArrowDown:.05}[e.key];if(d)ort.y=Math.min(1,Math.max(0,ort.y+d));else if(e.key==="ArrowLeft")ort.s="l";else if(e.key==="ArrowRight")ort.s="r";else return;e.preventDefault();platz();merken();});}
 [P,S].forEach(el=>ziehen(el,()=>{},dx=>lage(Math.max(0,V()*dx),false),(dx,v)=>V()*dx>70||V()*v>.4?schliesse():oeffne()));
 G.addEventListener("click",()=>{if(Date.now()-kl2>350)oeffne();});
 /* ---------- Lasche: immer da, nur nicht unter Pop-ups; rechts auch nicht auf der Titelseite (Impressum) ---------- */
 const POP=["sp","mvPop","bkov","setpop","qpop","tlpop","bzPop","mzPop"];
 function griff(){const t=thema();
  const weg=auf||POP.some(i=>{const e=$(i);return e&&!e.hidden&&getComputedStyle(e).display!=="none"&&getComputedStyle(e).visibility!=="hidden";})||(typeof GP!=="undefined"&&!!GP.open)||
   (ort.s==="r"&&!t&&SC.scrollTop<SC.clientHeight*.6&&!document.documentElement.classList.contains("zit"));
  G.classList.toggle("weg",weg);}
 platz();addEventListener("resize",platz);griff();setInterval(griff,300);SC.addEventListener("scroll",()=>requestAnimationFrame(griff),{passive:true});
}
los();
})();
