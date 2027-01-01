/* Testseite „zwei“ (01.01.2027): Kopie von 2611 mit Änderungen für hohe Spalten & zwei Seiten. Die App benutzt das Original. */
/* 2611 Register (live seit 24.12.2026; ersetzt das Seitenmenü vom 23.12. & „Wort nachschlagen“, alter Stand: Branch vor-register). Drei Wege hinein, wie in jedem Nachschlagewerk:
   Inhalt (nach Themen) · A–Z (nach Wörtern) · Fragen (nach Zweifeln). Eine Regel: Der erste Tipp klappt auf.
   Verweise bleiben im Register, Knöpfe & lange Pfeile führen auf die Seite.
   Texte: Kennwort = TOPICS.tag, Regel = GT.tip / TIP, Beispiel = Theorie, Warum = WHY, Sätze = Fragen der App; der Rest in 2561 (Daten). */
(function(){
"use strict";
function los(){
 const $=id=>document.getElementById(id),NAV=document.querySelector("nav.tabA"),SC=$("hscroll"),APP=document.querySelector(".app"),DOC=document.documentElement;
 if(typeof openTopic!=="function"||typeof GROUPS==="undefined"||!NAV||!SC||!APP||!$("bzTile")||!$("sehb")){setTimeout(los,200);return;}
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 const rx=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
 const ruhig=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
 const DOT='<i aria-hidden="true">\u00a0·</i> ',PFEIL='<i aria-hidden="true">→</i>';
 const PF='<svg class="nkw" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>';
 /* ---------- Daten ---------- */
 const TI=t=>TOPICS.find(x=>x.t===t)||{},XT=window.REG_T||{},NAME={satz:"Satzbau",tekamolo:"TeKaMoLo",konn3:"Weitere Konnektoren"};
 const name=t=>NAME[t]||TI(t).n||t,kenn=t=>(XT[t]&&XT[t].tag)||TI(t).tag||"";
 const stufe=t=>{const m=(TI(t).ds||"").match(/([ABC][12])(?:–([ABC][12]))?\s*$/);return m?m[0].trim():"";};
 const regel=t=>(XT[t]&&XT[t].tip)||(GT[t]&&GT[t].tip)||(typeof TIP!=="undefined"&&TIP[t])||"";
 const beispiel=t=>{if(XT[t]&&XT[t].ex)return XT[t].ex;const m=((GT[t]&&GT[t].th)||"").match(/<p class="tline">([\s\S]*?)<\/p>/);return m?m[1].replace(/<[^>]+>/g,"").trim():"";};
 const PRE=window.REG_PRE,danach=t=>Object.keys(PRE).filter(x=>PRE[x].includes(t));
 const W=[];window.REG_W.trim().split("\n").forEach(l=>{const [w,z,b,e,t]=l.split("|"),s={z,b,e,t:t.split(" ")},y=W.find(k=>k.w===w);if(y)y.s.push(s);else W.push({w,s:[s],f:/^[A-ZÄÖÜ]|^n-/.test(w)});});
 const ord=new Intl.Collator("de",{sensitivity:"base"});W.sort((a,b)=>ord.compare(a.w,b.w)||a.f-b.f);
 const AL={};window.REG_A.trim().split("\n").forEach(l=>{const [a,z]=l.split("=");a.split(" ").forEach(x=>AL[x]=z.split(","));});
 const F=[];window.REG_F.trim().split("\n").forEach(l=>{const p=l.split("|");if(p.length===2)F.push({q:p[0],t:p[1].split(" "),a:[]});else F[F.length-1].a.push(p);});
 const WARUM=GROUPS.flatMap(g=>g.t).filter(t=>typeof WHY!=="undefined"&&WHY[t]).map(t=>({t,k:WHY[t]}));
 /* ---------- Zeichen: Fall in Farbe, Platz des Verbs als kleines Bild ---------- */
 const FN={N:["n","NOM","Nominativ"],A:["a","AKK","Akkusativ"],D:["d","DAT","Dativ"],G:["g","GEN","Genitiv"]};
 const BT={E:"Verb ans Ende",V:"Verb folgt direkt",O:"Position 0",Z:"zu + Infinitiv","2":"zwei Teile"};
 const RE_=(x,b,k)=>'<rect'+(k?' class="'+k+'"':"")+' x="'+x+'" y="2" width="'+b+'" height="8"/>';
 const BILD={E:RE_(.5,9,"nkk")+RE_(11.5,9)+RE_(22.5,9)+RE_(33.5,9,"nkv"),V:RE_(.5,9,"nkk")+RE_(11.5,9,"nkv")+RE_(22.5,9)+RE_(33.5,9),O:RE_(.5,9,"nkk")+RE_(14,8)+RE_(24,8,"nkv")+RE_(34,8)};
 const bild=z=>'<svg class="nksb" viewBox="0 0 43 12" role="img" aria-label="'+BT[z]+'">'+BILD[z]+'</svg>';
 const fall=z=>/^[NADG]+$/.test(z),klar=z=>fall(z)?[...z].map(c=>FN[c][2]).join(" & "):BT[z]||z;
 const zeichen=z=>fall(z)?[...z].map(c=>'<span class="nkfz nkf'+FN[c][0]+'" aria-label="'+FN[c][1]+", "+FN[c][2]+'">'+FN[c][1]+'</span>').join(""):BILD[z]?bild(z):'<span>'+esc(BT[z]||z)+'</span>';
 /* ---------- Ziele auf den Seiten (benutzen die vorhandenen Knöpfe) ---------- */
 const tab=k=>NAV.querySelector('button[data-k="'+k+'"]').click();
 const rolle=e=>{if(e)SC.scrollTo({top:e.getBoundingClientRect().top-SC.getBoundingClientRect().top+SC.scrollTop-4});};
 const dann=(k,f)=>()=>{tab(k);setTimeout(f,1250);},sicht=e=>!!e&&e.getClientRects().length>0;
 const band=id=>[...SC.querySelectorAll(":scope>.secH")].find(h=>h.nextElementSibling===$(id));
 const seh=w=>[...document.querySelectorAll("#sehb .sehk")].find(e=>e.textContent.trim().startsWith(w));
 const hilf=x=>dann("h",()=>{if(window.hmAuf)hmAuf(x);});
 const seite=(t,m)=>()=>{openTopic(t);if(m!=="learn")setMode(m);};
 const GG=[["Zeiten",()=>seh("Zeiten").click()],["Fälle",()=>seh("Fälle").click()],["Bausteine",()=>$("bzTile").click()],["Artikel",()=>$("goArtH").click()]];
 const KAP=GROUPS.map(g=>({n:g.n,t:g.t})).concat([
  {n:"Tests",z:[["Heute üben","15 Fragen, Fehler zuerst wiederholt",()=>{const b=document.getElementById("goDay");if(b)b.click()}],["Test","gemischt, aus allen Themen",()=>tab("t")],["Lückentext","ganze Texte, A1–C1",()=>$("goLueck").click()],["Gemerkt üben","was ein Herz hat",()=>window.merkStart&&merkStart()],["Text prüfen","selbst schreiben",()=>$("goWrite").click()],["Mein Ziel","Stufe & Themen wählen",()=>document.querySelector("#szC .szgo").click()],["Lernstand","was schon geübt ist",()=>tab("g")]]},
  {n:"Wörter",z:[["Grammatikwörter","woher Dativ & Co. kommen",()=>tab("w")],["Redewendungen","mit Bedeutung & Beispiel",()=>rolle(band("p-rede"))]]},
  {n:"Geschichte",z:[["Zeitleiste","vom Germanischen bis heute",()=>tab("z")],["Wusstest du …?","Zahlen & Überraschungen",dann("z",()=>rolle([...document.querySelectorAll("#p-hist h3")].find(e=>/^Wusstest/.test(e.textContent.trim()))))]]},
  {n:"Hilfsmittel",z:[...document.querySelectorAll("#p-links h3")].map(h=>h.textContent.trim()).filter(x=>x!=="Meine Favoriten").map(x=>[x,"",hilf(x)])},
  {n:"Staunen",z:[["Zitate","über die deutsche Sprache",()=>{if(!DOC.classList.contains("zit"))$("dsw4").click();}]]},
  {n:"Info",z:[["Info & Einstellungen","Anleitung, Timer",()=>{tab("t");$("goSet").click();}],["Impressum","Datenschutz, Bildnachweise",()=>$("cogb").click()]]}]);
 /* ---------- Die Zeile, überall dieselbe ---------- */
 let nr=0;const TUN={};
 const zeile=o=>{const i="r"+(++nr);TUN[i]=o;return '<button type="button" class="nkW'+(o.on?" nkon":"")+(o.fu?" nkfu":"")+(o.k?" nkku":"")+'" data-r="'+i+'"'+(o.t?' data-th="'+o.t+'"':"")+(o.e?' aria-expanded="false"':"")+(o.on?' aria-current="page"':"")+'><span class="nkn"><b>'+(o.h||esc(o.n))+'</b>'+(o.s?'<small>'+esc(o.s)+'</small>':"")+'</span>'+(o.z?'<span class="nkz'+(o.go?" nkpf":"")+'">'+o.z+'</span>':"")+'</button>';};
 const reihe=(l,x)=>x?'<div class="nkR"><dt>'+l+'</dt><dd>'+x+'</dd></div>':"";
 const kette=(L,mehr)=>L.map((x,i)=>'<span class="nkv">'+x+(i<L.length-1||mehr?DOT:"")+'</span>').join("")+(mehr?"…":"");
 const vT=t=>'<button type="button" data-v="'+t+'">'+esc(name(t))+'</button>',vW=w=>'<button type="button" data-w="'+esc(w)+'">'+esc(w)+'</button>';
 const raus=L=>'<div class="nkH">'+L.map(t=>'<button type="button" data-t="'+t+'"><b>'+esc(name(t))+'</b>'+PFEIL+'</button>').join("")+'</div>';
 /* Eintrag Thema: Regel, Beispiel, Nachbarn, Wörter, drei Türen */
 const eThema=t=>{const w=W.filter(x=>!x.f&&x.s.some(s=>s.t.includes(t))).map(x=>x.w),n=12;
  return '<p>'+esc(regel(t))+'</p><dl>'+reihe("Beispiel",beispiel(t).split(" · ").map(x=>'<span class="nks">'+esc(x)+'</span>').join(""))+reihe("Zuerst",kette((PRE[t]||[]).map(vT)))+reihe("Danach",kette(danach(t).map(vT)))+reihe("Wörter",kette(w.slice(0,n).map(vW),w.length>n))+'</dl>'+
   '<div class="nkB">'+[["learn","Lernen"],["game","Spiel"],["theo","Theorie"]].map(m=>'<button type="button" data-t="'+t+'" data-m="'+m[0]+'">'+m[1]+'</button>').join("")+'</div>';};
 const zThema=(t,on)=>zeile({n:name(t),s:kenn(t),z:stufe(t),e:()=>eThema(t),on,t});
 /* Eintrag Wort: Bedeutungen, zwei Sätze aus der App, Themen */
 function index(){if(window.FIND)return;const s=[],da={},auf=(L,t)=>L.forEach(x=>{if(!x.o||!x.s.includes("___"))return;const a=x.o[x.c||0],z=x.s.replace("___",a).replace(/\s*\([^)]*\)/g,"").replace(/<[^>]+>/g,"").trim();if(z.includes("___")||z.length>110||da[z])return;da[z]=1;s.push([z,t,x.lv||"",a,x.p,x.m]);});
  Object.keys(GT).forEach(t=>{if(!["fehler","zungen","oest"].includes(t))auf(GT[t].q,t);});auf(PQ,"prep");auf(GEN_Q,"gen");auf(ADJ_Q,"adj");auf(FALL_Q,"fall");window.FIND={s};}
 const RE=w=>new RegExp("(^|[^\\p{L}])("+rx(w)+")(?![\\p{L}])","iu"),ohne=s=>String(s).replace(/\*/g,""),fett=(s,w)=>/\*/.test(s)?esc(s).replace(/\*([^*]+)\*/g,"<b>$1</b>"):w?esc(s).replace(RE(esc(w)),(m,a,b)=>a+"<b>"+b+"</b>"):esc(s);
 /* leichte Sätze zuerst, keine Zwillinge, keine Vorsilben am Satzende (lade … ein) */
 const VOR=/^(ab|an|auf|aus|bei|durch|ein|mit|nach|über|um|unter|vor|zu)$/,OHNE=/^(ein|viel|ihr)$/;
 const saetze=(w,n,th)=>{if(th&&OHNE.test(w))return [];index();const re=RE(w),k=w.toLowerCase(),ende=VOR.test(k)?new RegExp("[^\\p{L}]"+k+"[.!?]","iu"):null,out=[],wo=s=>new Set(s.toLowerCase().match(/\p{L}+/gu));
  window.FIND.s.filter(x=>(!th||th.includes(x[1]))&&re.test(x[0])&&x[0].length<74&&!/→|…|\/|^Richtig ist/.test(x[0])&&!(ende&&ende.test(x[0]))).sort((a,b)=>(b[3].toLowerCase()===k)-(a[3].toLowerCase()===k)||(a[2]<b[2]?-1:a[2]>b[2]?1:0))
   .some(x=>{const a=wo(x[0]);if(!out.some(y=>{const b=wo(y[0]);return [...a].filter(z=>b.has(z)).length>=Math.min(a.size,b.size)*.6;}))out.push(x);return out.length>=n;});return out;};
 /* Wechselpräposition: ein Satz mit Wo?, einer mit Wohin? */
 const wowohin=x=>{const e=(window.REG_S||{})[x.w];if(e)return e.map(s=>[s]);if(!(x.s.some(s=>s.z==="D")&&x.s.some(s=>s.z==="A"&&s.t.includes("prep"))))return null;index();const f=m=>window.FIND.s.filter(s=>s[1]==="prep"&&s[4]===x.w&&s[5]===m&&RE(x.w).test(s[0])&&!/\b(in|an) (dem|das)\b/i.test(s[0])).sort((a,b)=>a[0].length-b[0].length)[0],l=[f("wo"),f("wohin")].filter(Boolean);return l.length===2?l:null;};
 const eWort=x=>{const th=[...new Set(x.s.flatMap(s=>s.t))],S=x.f||/ |…/.test(x.w)?[]:wowohin(x)||saetze(x.w,2,th);
  return '<ol class="nkM">'+x.s.map(s=>'<li class="nkR"><span class="nkz">'+zeichen(s.z)+(BILD[s.z]?'<small>'+BT[s.z]+'</small>':"")+'</span><span class="nkt"><b>'+fett(s.b,x.f?"":x.w)+'</b>'+esc(s.e)+'</span></li>').join("")+'</ol>'+
   (S.length?'<dl>'+reihe("Im Satz",S.map(s=>'<span class="nks">'+fett(s[0],x.w)+'</span>').join(""))+'</dl>':"")+raus(th.slice(0,3));};
 const kurz2=b=>b[1]&&(b[0]+b[1]).length<30?b[0]+" · "+b[1]:b[0];/* zweites Beispiel nur, wenn es in die Zeile passt */
 const zWort=x=>{const z=[...new Set(x.s.map(s=>s.z))],f=[...new Set(z.filter(fall).join(""))].join(""),r=z.filter(k=>!fall(k));
  return zeile({n:x.w,s:kurz2(x.s.slice(0,f&&r.length?1:2).map(s=>ohne(s.b))),z:(f?zeichen(f):"")+(r.length&&f.length<2?zeichen(r[0]):""),e:()=>eWort(x),fu:!x.f,k:1});};
 /* Eintrag Frage: zwei Sätze nebeneinander sagen mehr als eine Regel */
 const titel=q=>q.split(/( oder | mit (?=Komma)|\?)/).map((p,i)=>i%2?esc(p):p?'<b class="nkfr">'+esc(p)+'</b>':"").join("");
 const eFrage=f=>'<div class="nkQ">'+f.a.map(a=>{const nein=a[0].startsWith("✕"),w=a[0].replace(/^✕\s*/,""),m=/^(mit|ohne) |^Position|^Ende$/.test(w)?"":w.split(" … ")[0];
   return '<div class="nkR'+(nein?" nknein":"")+'"><span class="nkr">'+(nein?"✕ ":"")+esc(w)+'</span><span>'+fett(a[1],m)+'<small>'+esc(a[2])+'</small></span></div>';}).join("")+'</div>'+raus(f.t);
 const zFrage=f=>zeile({h:titel(f.q),n:f.q,s:f.t.map(name).join(" · "),e:()=>eFrage(f),k:1});
 const eWarum=w=>'<p class="nksk">'+esc(w.k[0])+'</p><p>'+esc(w.k[3])+'</p>'+raus([w.t]);
 const zWarum=w=>zeile({n:w.k[2],s:name(w.t),e:()=>eWarum(w),k:1});
 /* ---------- Aufbau ---------- */
 const LG=document.querySelector("h1.logo svg,.logo svg"),lg=LG?(()=>{const n=LG.cloneNode(true),o=LG.querySelectorAll("*"),m=n.querySelectorAll("*");
   o.forEach((e,i)=>{const c=getComputedStyle(e);["fill","stroke","stroke-width","font-family","font-weight","font-size","letter-spacing","paint-order"].forEach(k=>m[i].style.setProperty(k,c.getPropertyValue(k),"important"));m[i].removeAttribute("id");});return n.outerHTML;})():"DOCH!";
 const S=document.createElement("div"),P=document.createElement("div"),G=document.createElement("button");
 S.id="bmS";P.id="bmP";P.setAttribute("role","dialog");P.setAttribute("aria-modal","true");P.setAttribute("aria-label","Übersicht");
 P.innerHTML='<i class="bmr l"></i><i class="bmr r"></i><div class="bmk"><button type="button" id="bmX" aria-label="Schließen">×</button><span>Übersicht</span></div><div class="bmb"><div class="bmw"><button type="button" class="bmwl" aria-label="DOCH! zur Titelseite"><span class="bmlogo">'+lg+'</span></button><button type="button" class="zwU" role="switch" aria-checked="false" aria-label="Inhalt von Studieren oder Staunen"><b>Studieren</b><u aria-hidden="true"></u><b>Staunen</b></button></div>'+
  '<div class="nkK"><div class="nkS"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L20 20"/></svg><input id="nkI" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Wort, Thema oder Frage" aria-label="Suchen: Wort, Thema oder Frage"><button type="button" id="nkC" aria-label="Suche leeren" hidden>×</button></div>'+
  '<div class="nkT" role="tablist" aria-label="Übersicht">'+["Inhalt","A–Z","Fragen"].map((n,i)=>'<button type="button" role="tab" id="nkT'+i+'" aria-controls="nkV" data-tab="'+i+'">'+n+'</button>').join("")+'</div></div>'+
  '<div id="nkV" role="tabpanel"></div></div><div class="nkA" aria-hidden="true" hidden></div>';
 G.id="bmG";G.type="button";G.className="weg";G.setAttribute("aria-label","Übersicht öffnen (lange drücken: verschieben)");
 G.innerHTML='<svg viewBox="0 0 30 72" aria-hidden="true"><path class="d" d="M8 .5L16 36L8 71.5"/><path class="s" d="M0 0H8V72H0Z"/></svg>';
 /* Eigenes Haus (Shadow DOM): Die rund 3.700 Stilregeln der App gelten hier nicht. Das macht das Register schnell, & kein Name stößt mit einem anderen zusammen */
 const H=document.createElement("div"),R0=H.attachShadow({mode:"open"}),ST=document.createElement("style");H.id="bmH";
 ST.textContent=["seitenmenue-css","nachschlagen-css","zwei-menue-css"].map(i=>($(i)||{}).textContent||"").join("\n");P.classList.toggle("leicht",DOC.classList.contains("leicht"));R0.append(ST,S,P);
 document.body.append(G,H);
 const q=i=>R0.getElementById(i),B=P.querySelector(".bmb"),V=q("nkV"),I=q("nkI"),TA=P.querySelector(".nkT"),AZ=P.querySelector(".nkA"),KO=P.querySelector(".nkK");
 const thema=()=>{const t=$("topic");return t&&getComputedStyle(t).display!=="none"?APP.dataset.topic||"?":null;};
 let RT=0,filt="",stand=null;
 const streifen=w=>{const e=seh(w)||(w==="Bausteine"?$("bzTile"):w==="Artikel"?$("goArtH"):null);return e?[...e.querySelectorAll("i s")].map(s=>{const c=getComputedStyle(s);return c.boxShadow!=="none"?'<s class="ver"></s>':'<s style="background:'+(c.backgroundImage!=="none"?c.backgroundImage:c.backgroundColor)+'"></s>';}).join(""):"";};
 /* ---------- Testseite: Inhalt als hohe Spalten. Finden geht nach unten, Stöbern zur Seite ----------
    Studieren: Spalten mit Namen, darüber die Karte (jeder Eintrag ein Quadrat, das Neonfenster zeigt den Ausschnitt), darunter das Niveau.
    Staunen: drei hohe Tafeln. Ein Thema öffnet seine Karte von unten, die Zeile bleibt darüber sichtbar. */
 let SEITE="d",NIV=-1,karte=null;
 const KURIOS=["oest","lang","zungen"],STU=["A1","A2","B1","B2","C1"];
 const spanne=t=>{const m=stufe(t).match(/[ABC][12]/g)||["A1","C1"],f=x=>x==="C2"?4:STU.indexOf(x);return [f(m[0]),f(m[m.length-1])];};
 const kap=n=>(KAP.find(k=>k.n===n)||{z:[]}).z;
 const tun=o=>{const i="r"+(++nr);TUN[i]=o;return ' data-r="'+i+'"';};
 const hmv=n=>{const z=[...document.querySelectorAll("#p-links .hmz")].find(x=>x.querySelector("h3").textContent.trim()===n);return z?z.querySelector(".hmv").textContent:"";};
 function spalten(){return [{n:"Grundgerüst",z:GG.map(g=>[g[0],'<i class="zwL" aria-hidden="true">'+streifen(g[0])+'</i>',g[1],1])}]
   .concat(GROUPS.filter(g=>!g.t.includes("oest")).map(g=>({n:g.n,t:g.t})),
   [{n:"Üben",z:kap("Tests")},{n:"Hilfsmittel",z:kap("Hilfsmittel").map(x=>[x[0],x[1]||hmv(x[0]),x[2]])},{n:"Info",z:kap("Info")}]);}
 const schalter=()=>{const u=P.querySelector(".zwU");u.setAttribute("aria-checked",String(SEITE==="s"));};
 function vInhalt(){B.classList.add("zwi");B.scrollTop=0;schalter();if(SEITE==="s"){vStaunen();return;}
  const h=thema(),S_=spalten();
  V.innerHTML='<div class="zwK" role="group" aria-label="Karte: alle Spalten"><i class="zwF"></i>'+S_.map(s=>'<button type="button" tabindex="-1" aria-label="'+esc(s.n)+'">'+(s.t||s.z).map(x=>s.t?'<i data-sp="'+spanne(x)+'"></i>':'<i></i>').join("")+'</button>').join("")+'</div>'+
   '<div class="zwS" tabindex="-1">'+S_.map(s=>{const L=s.t||s.z;return '<section class="zwc" aria-label="'+esc(s.n)+'"><h3>'+esc(s.n)+'<small>'+L.length+'</small></h3>'+
     (s.t?s.t.map(t=>'<button type="button" class="zwR'+(t===h?" zwh":"")+'" data-th="'+t+'" data-sp="'+spanne(t)+'"'+(t===h?' aria-current="page"':"")+tun({karte:t})+'><span>'+esc(name(t))+'</span><small>'+esc(kenn(t))+'</small></button>')
      :s.z.map(z=>'<button type="button" class="zwR"'+tun({go:z[2]})+'><span>'+esc(z[0])+'</span>'+(z[3]?z[1]:'<small>'+esc(z[1])+'</small>')+'</button>')).join("")+'</section>';}).join("")+'</div>'+
   '<div class="zwN" role="group" aria-label="Niveau">'+["Alle"].concat(STU).map((n,i)=>'<button type="button" data-nv="'+(i-1)+'" aria-pressed="'+(NIV===i-1)+'">'+n+'</button>').join("")+'</div>';
  niveau(NIV);const s=V.querySelector(".zwS"),K=V.querySelector(".zwK");let bild=0;
  s.addEventListener("scroll",()=>{if(!bild)bild=requestAnimationFrame(()=>{bild=0;fenster();});},{passive:true});
  griffKarte(K,s);if(h){const r=V.querySelector(".zwh");if(r)s.scrollLeft=r.closest(".zwc").offsetLeft-s.firstElementChild.offsetLeft;}
  fenster();}
 /* Breite einer Spalte samt Fuge */
 const schritt=s=>s.children[1].offsetLeft-s.children[0].offsetLeft;
 function fenster(){const s=V.querySelector(".zwS"),K=V.querySelector(".zwK");if(!s||!K||!s.clientWidth)return;
  const b=[...K.querySelectorAll("button")],n=b.length,st=schritt(s),a=s.scrollLeft/st,z=Math.min(n,(s.scrollLeft+s.clientWidth+2)/st),w=K.querySelector(".zwF"),g=b[1].offsetLeft-b[0].offsetLeft,X=f=>b[0].offsetLeft+f*g;
  w.style.width=(X(z)-X(a))+"px";w.style.transform="translateX("+(X(a)-4)+"px)";
  b.forEach((x,i)=>x.classList.toggle("zwa",i>=a-.1&&i+1<=z+.1));}
 /* Karte: antippen springt, ziehen verschiebt das Fenster */
 function griffKarte(K,s){let x0=null,an=false;const b=[...K.querySelectorAll("button")],g=()=>b[1].offsetLeft-b[0].offsetLeft,wo=x=>(x-b[0].getBoundingClientRect().left)/g();
  K.addEventListener("pointerdown",e=>{if(e.button)return;x0=e.clientX;an=false;try{K.setPointerCapture(e.pointerId);}catch(x){}});
  K.addEventListener("pointermove",e=>{if(x0===null)return;if(!an){if(Math.abs(e.clientX-x0)<6)return;an=true;s.style.scrollSnapType="none";K.classList.add("zieht");}
   s.scrollLeft=wo(e.clientX)*schritt(s)-s.clientWidth/2;});
  const aus=e=>{if(x0===null)return;x0=null;K.classList.remove("zieht");if(an){s.style.removeProperty("scroll-snap-type");return;}if(e.type==="pointercancel")return;
   const i=Math.max(0,Math.min(b.length-1,Math.floor(wo(e.clientX)+.12)));zurSpalte(s.children[i]);};
  K.addEventListener("pointerup",aus);K.addEventListener("pointercancel",aus);
  b.forEach((x,i)=>x.addEventListener("click",e=>{if(e.detail===0)zurSpalte(s.children[i]);}));}
 const zurSpalte=c=>c.parentNode.scrollTo({left:c.offsetLeft-c.parentNode.firstElementChild.offsetLeft,behavior:ruhig()?"auto":"smooth"});
 /* Niveau: nichts bewegt sich, der Rest wird blass */
 function niveau(n){NIV=n;const weg=e=>{const [a,b]=e.dataset.sp.split(",");return NIV>=0&&(NIV<+a||NIV>+b);};
  V.querySelectorAll("[data-sp]").forEach(e=>e.classList.toggle("zwb",weg(e)));
  V.querySelectorAll(".zwN button").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.nv===NIV)));
  V.querySelectorAll(".zwc").forEach(c=>{const r=[...c.querySelectorAll(".zwR")];c.querySelector("h3 small").textContent=r.filter(x=>!x.classList.contains("zwb")).length;});}
 /* Staunen: drei hohe Tafeln */
 function vStaunen(){const E_=e=>e?e.textContent.trim():"",jahr=s=>(s.match(/\b(?:1\d{3}|20\d\d)\b/)||[s.split(" · ")[0]])[0],da={};
  const zi=[...document.querySelectorAll("#p-quotes a.qt")].map(a=>[E_(a.querySelector(".who")),jahr(E_(a.querySelector("small"))),()=>{tab("q");setTimeout(()=>a.click(),150);}]).filter(x=>!da[x[0]]&&(da[x[0]]=1));
  const ge=TL.map((e,i)=>[e.t,e.d,()=>{tab("z");setTimeout(()=>tlOpen(i),150);}]);
  const gw=[...document.querySelectorAll("#p-gram .gwz")].map(b=>[E_(b.querySelector("b")),E_(b.querySelector("small")),()=>{tab("w");setTimeout(()=>b.click(),150);}]);
  const rw=[...document.querySelectorAll("#p-rede .hmz")].map(z=>[E_(z.querySelector("h3")),E_(z.querySelector(".hmv")),dann("w",()=>{if(!z.classList.contains("auf"))z.querySelector("h3 button").click();setTimeout(()=>rolle(z),60);})]);
  const li=L=>L.map(x=>'<button type="button" class="zwR"'+tun(typeof x[2]==="string"?{karte:x[2]}:{go:x[2]})+(typeof x[2]==="string"?' data-th="'+x[2]+'"':"")+'><span>'+esc(x[0])+'</span><small>'+esc(x[1])+'</small></button>').join("");
  const tafel=(n,h)=>'<section class="zwc" aria-label="'+n+'"><div class="zwl">'+h+'</div><svg class="zwT" viewBox="0 0 280 36" aria-hidden="true"><text x="0" y="31">'+n.toUpperCase()+'</text></svg></section>';
  V.innerHTML='<div class="zwP" tabindex="-1">'+tafel("Zitate",li(zi))+tafel("Geschichte",li(ge))+tafel("Wörter",'<h4>Grammatikwörter</h4>'+li(gw)+'<h4>Redewendungen</h4>'+li(rw)+'<h4>Kurioses</h4>'+li(KURIOS.map(t=>[name(t),kenn(t),t])))+'</div>';}
 /* Themenkarte von unten, wie die Wortkarte (2697). Ein anderer Name tauscht sie aus, daneben tippen schließt sie */
 function karteAuf(t){const neu=!karte;
  if(neu){karte=document.createElement("div");karte.className="zwC";karte.setAttribute("role","dialog");P.append(karte);karte.addEventListener("click",e=>{if(e.target.closest(".zwX"))return karteZu(true);klick(e);});
   let y0=null;karte.addEventListener("touchstart",e=>{const k=karte.querySelector(".nkE");y0=k.contains(e.target)&&k.scrollTop>0?null:e.touches[0].clientY;},{passive:true});
   karte.addEventListener("touchend",e=>{if(y0!==null&&e.changedTouches[0].clientY-y0>48)karteZu();y0=null;},{passive:true});}
  karte.dataset.t=t;karte.setAttribute("aria-label",name(t));
  karte.innerHTML='<div class="bmk"><button type="button" class="zwX" aria-label="Schließen">×</button><span>'+esc(name(t))+'</span><small>'+esc(stufe(t))+'</small></div><div class="nkE">'+eThema(t)+'</div>';
  if(!neu)karte.classList.add("still");
  V.querySelectorAll(".zwR.zwo").forEach(x=>x.classList.remove("zwo"));const r=V.querySelector('.zwR[data-th="'+t+'"]');
  const H_=karte.offsetHeight-(V.querySelector(".zwN")?V.querySelector(".zwN").offsetHeight:0);V.style.setProperty("--kh",Math.max(0,H_)+24+"px");V.classList.add("zwk");
  if(r){r.classList.add("zwo");const c=r.closest(".zwc"),ro=c.querySelector(".zwl")||c,s=c.parentNode,sr=s.getBoundingClientRect(),cr=c.getBoundingClientRect();
   const quer=cr.left<sr.left-2||cr.right>sr.right+2;if(quer)zurSpalte(c);
   const o=ro.getBoundingClientRect().top+(c.querySelector("h3")?44:0),u=karte.getBoundingClientRect().top,b=r.getBoundingClientRect();
   if(b.bottom>u-4||b.top<o)ro.scrollTo({top:ro.scrollTop+b.top-o-Math.max(0,(u-o-b.height)/2),behavior:quer||ruhig()?"auto":"smooth"});}
  if(window.AppBack)AppBack.sync();}
 function karteZu(zurueck){if(!karte)return;const t=karte.dataset.t;karte.remove();karte=null;V.classList.remove("zwk");V.style.removeProperty("--kh");
  V.querySelectorAll(".zwR.zwo").forEach(x=>{x.classList.remove("zwo");if(zurueck)x.focus({preventScroll:true});});if(window.AppBack)AppBack.sync();}
 addEventListener("resize",()=>fenster());
 const FIL=["","N","A","D","G","E","V"];
 function vAZ(){const L=filt?W.filter(x=>x.s.some(s=>fall(filt)?fall(s.z)&&s.z.includes(filt):s.z===filt)):W;let c="";const bu=[];
  V.innerHTML='<div class="nkF" role="group" aria-label="Zeigen">'+FIL.map(f=>'<button type="button" data-f="'+f+'" aria-pressed="'+(filt===f)+'" aria-label="'+(f?(fall(f)?FN[f][1]+", ":"")+klar(f):"Alle")+'"'+(fall(f)?' class="nkf'+FN[f][0]+'"':"")+'>'+(f?(fall(f)?FN[f][1]:bild(f)):"Alle")+'</button>').join("")+'</div>'+
   '<p class="nkX" aria-live="polite">'+(filt?esc(klar(filt))+": "+L.length+" Wörter":L.length+" Wörter. ■ = hier steht das Verb")+'</p>'+
   '<div class="nkZ'+(L.length<24?" nkvoll":"")+'">'+L.map(x=>{const a=x.w[0].toUpperCase().normalize("NFD")[0];let k="";if(a!==c){c=a;bu.push(a);k='<h4 data-a="'+a+'">'+a+'</h4>';}return k+zWort(x);}).join("")+'</div>';
  AZ.innerHTML='<i class="nkKr"></i>'+bu.map(a=>'<span data-a="'+a+'">'+a+'</span>').join("");AZ.hidden=L.length<24;azNeu();}
 function vFragen(){V.innerHTML='<h4 class="nkh">Dies oder das?</h4>'+F.map(zFrage).join("")+'<h4 class="nkh">Warum?</h4>'+WARUM.map(zWarum).join("");}
 /* Suche (seit 28.12.2026, alter Stand: Branch vor-suche; Vorbilder: DWDS, Stimmt, LookUp): alle drei Listen auf einmal, dieselben Zeilen. Neu:
    1. Zwei Wörter, z. B. „mir oder mich“: die fertige Frage steht oben & offen, egal in welcher Reihenfolge. „oder“ zählt dabei nicht als Wort.
    2. Tippfehler: nur wenn sonst nichts da ist, das nächste Wort als Frage („Meintest du obwohl?“).
    3. Englische Fachwörter führen zum deutschen Eintrag. Angezeigt wird weiter nur Deutsch.
    4. Endungen („-en“): ein eigener Eintrag, was die Endung alles heißen kann. */
 const EN={};`word order=Wortstellung;adjective,adjectives,adjective ending,adjective endings=Adjektiv;article,articles=Artikel;noun,nouns=Artikel,Genus,Plural;gender=Genus;case,cases=Kasus,Nominativ,Akkusativ,Dativ,Genitiv;nominative=Nominativ;accusative,direct object=Akkusativ;dative,indirect object=Dativ;genitive,possessive=Genitiv;tense,tenses=Zeitformen;present,present tense=Präsens;past,past tense=Perfekt,Präteritum;perfect,present perfect=Perfekt;simple past=Präteritum;past perfect=Plusquamperfekt;future,future tense=Futur;passive,passive voice=Passiv;subjunctive,conditional=Konjunktiv II,Konjunktiv I;reported speech,indirect speech=Indirekte Rede;relative clause,relative clauses,relative pronoun=Relativsatz;subordinate clause,subordinate clauses=Nebensatz;preposition,prepositions=Präposition;two-way prepositions=Wechselpräposition;pronoun,pronouns=Pronomen;conjunction,conjunctions=Konjunktion;negation=Verneinung;imperative=Imperativ;infinitive=Infinitiv;modal verb,modal verbs=Modalverb;separable verb,separable verbs=Trennbares Verb;reflexive,reflexive verbs=Reflexiv;comparative=Komparativ;superlative=Steigerung;participle,past participle=Partizip II;question word,question words=Fragewort;subject=Subjekt;object=Objekt;comma,commas=Komma;declension=Deklination;particle,particles=Modalpartikel,Fokuspartikel;focus particle,focus particles=Fokuspartikel`.split(";").forEach(l=>{const [a,z]=l.split("=");a.split(",").forEach(x=>EN[x]=z.split(","));});
 const END={"-e":[["Adjektiv","der alt*e* Plan","nach der, die & das im Nominativ Singular","adj"],["Verb","ich zeichn*e*","Präsens, 1. Person","praes"],["Plural","die Tisch*e*","viele maskuline Nomen","plural"]],
  "-en":[["Adjektiv","mit dem alt*en* Plan","nach Artikel in Dativ, Genitiv & Plural immer","adj"],["Verb","wir zeichn*en*","Infinitiv, wir & sie","praes"],["Plural","die Frau*en*","viele feminine Nomen","plural"],["Partizip II","gegang*en*","starke Verben","perf"]],
  "-er":[["Adjektiv","ein alt*er* Plan","nach ein: -er zeigt maskulin","adj"],["Vergleich","ält*er* als","Komparativ","komp"],["Plural","die Kind*er*","oft bei neutralen Nomen","plural"]],
  "-es":[["Adjektiv","ein alt*es* Haus","nach ein: -es zeigt neutrum","adj"],["G","die Farbe des Haus*es*","maskulin & neutrum, oft nur -s","gen"]],
  "-em":[["Adjektiv","aus alt*em* Holz","ohne Artikel: -em zeigt den Dativ","adj"],["D","d*em*, ein*em*, mein*em*","maskulin & neutrum","fall"]],
  "-n":[["n-Dekl.","den Kollege*n*, dem Kunde*n*","einige maskuline Nomen, überall außer im Nominativ Singular","plural"],["D","mit den Kinder*n*","Plural","plural"]]};
 const EE=w=>({w,f:true,s:END[w].map(([z,b,e,t])=>({z,b,e,t:[t]}))});
 const flach=s=>s.toLowerCase().replace(/ä|ae/g,"a").replace(/ö|oe/g,"o").replace(/ü|ue/g,"u").replace(/ß/g,"ss");
 /* Wie viele Buchstaben sind anders? Zwei vertauschte zählen als einer. */
 const weit=(a,b)=>{const d=[...Array(a.length+1)].map((_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1);}return d[a.length][b.length];};
 /* Wie klingt es? obwol = obwohl, trozdem = trotzdem, wehrend = während */
 const klang=s=>s.toLowerCase().replace(/ä|ae/g,"e").replace(/ö|oe/g,"o").replace(/ü|ue/g,"u").replace(/ß/g,"s").replace(/ph|v/g,"f").replace(/tz|ts/g,"z").replace(/ck|c(?!h)/g,"k").replace(/th|dt/g,"t").replace(/ie/g,"i").replace(/([aeiou])h/g,"$1").replace(/(.)\1+/g,"$1").replace(/[dbg]$/,c=>({d:"t",b:"p",g:"k"})[c]);
 /* Nächstes Wort: zwei Buchstaben vertauscht (wiel) → klingt gleich → bei langen Wörtern ein bis zwei andere Buchstaben. Kurze Wörter sonst nie, sonst würde aus Stein „sein“ */
 const nah=k=>{const f=flach(k),a=klang(k);if(f.length<3)return "";let b="",n=9;
  W.map(x=>x.w).concat(Object.keys(AL)).filter(w=>!/ /.test(w)).forEach(w=>{const v=flach(w),c=klang(w);let m=9;
   if(f.length>3&&f.length===v.length&&f!==v&&weit(f,v)===1&&[...f].sort().join("")===[...v].sort().join(""))m=0;else if(a===c)m=.5;
   else if(a.length>6&&a[0]===c[0]){const d=weit(a,c);if(d<=(a.length>9?2:1))m=d;}
   if(m<n){n=m;b=w;}});return b;};
 function vSuche(q,statt){const k=q.toLowerCase().replace(/["„“”‚‘»«]/g,"").replace(/[?!.,]+$/,"").trim(),r=new RegExp("(^|[^\\p{L}])"+rx(k),"u"),an=s=>r.test(String(s).toLowerCase());
  const alle=k.split(/[\s/,]+/).filter(Boolean),ohneO=alle.filter(x=>!/^(oder|or|vs)$/.test(x)),teile=ohneO.length?ohneO:alle,kurz=w=>w.toLowerCase().replace(/ … /g," ");
  const paar=new Set(ohneO).size>1?F.filter(x=>{const l=x.q.toLowerCase().match(/[\p{L}-]+/gu)||[];return teile.every(t=>l.includes(t));}):[];
  const ganz=W.filter(x=>kurz(x.w)===kurz(k)),endung=teile.filter(x=>END[x]).map(EE);
  let gen=ganz.length?ganz:endung.length?endung:teile.length<2?[]:W.filter(x=>kurz(x.w).startsWith(k+' ')).concat(teile.flatMap(t=>W.filter(x=>x.w.toLowerCase()===t)));
  if(!gen.length&&EN[k])gen=EN[k].map(n=>W.find(x=>x.w===n)).filter(Boolean);
  const al=(AL[k]||(teile.length>1&&!gen.length?teile.flatMap(x=>AL[x]||[]):0)||(k.length>3?[...new Set(Object.keys(AL).filter(a=>a.startsWith(k)).flatMap(a=>AL[a]))]:[])).map(n=>W.find(x=>x.w===n)).filter(x=>x&&!gen.includes(x));
  const w=[...new Set(gen.concat(al,/^endung/.test(k)?Object.keys(END).map(EE):[],W.filter(x=>an(x.w))))].slice(0,8);
  const ALLE=GROUPS.flatMap(g=>g.t),t=[...new Set(paar.flatMap(x=>x.t).concat(gen.concat(al).slice(0,2).flatMap(x=>x.s.flatMap(s=>s.t))).concat(ALLE.filter(t=>an(name(t)))).concat(ALLE.filter(t=>an(kenn(t))),k.length>2?ALLE.filter(t=>an(TI(t).ds||"")):[]))].slice(0,6);
  const f=F.filter(x=>an(x.q)).concat(k.length>4?F.filter(x=>!an(x.q)&&x.a.some(a=>an(ohne(a[1])))):[]).filter(x=>!paar.includes(x)).slice(0,5),g=k.length>2?WARUM.filter(x=>an(x.k[0])||an(x.k[1])||an(x.k[2])||an(name(x.t))).slice(0,3):[];
  const s=k.length>1&&!gen.length&&!al.length&&!paar.length?saetze(q,3):[],kopf=(n,l)=>l.length?'<h4 class="nkh">'+n+'</h4>':"";
  const leer=!(w.length+t.length+f.length+g.length+s.length+paar.length);
  if(leer&&!statt){const n=nah(k);if(n){vSuche(n,q);return;}}
  const dazu=(statt?'<p class="nkx">Meintest du <b>'+esc(gen[0]?gen[0].w:al[0]&&al[0].f&&!/^(trennbar|maskulin|feminin)$/.test(q)?q[0].toUpperCase()+q.slice(1):q)+'</b>?</p>':""),aus=x=>'<p class="nkx">Zu „'+esc(x)+'“ steht hier keine Grammatik. Die Bedeutung findest du im Wörterbuch:<br><a class="nkw" target="_blank" rel="noopener" href="https://www.duden.de/suchen/dudenonline/'+encodeURIComponent(x)+'">Duden</a> <a class="nkw" target="_blank" rel="noopener" href="https://www.dwds.de/wb/'+encodeURIComponent(x)+'">DWDS</a></p>';
  V.innerHTML=dazu+kopf("Dies oder das?",paar)+paar.map(zFrage).join("")+kopf("Wörter",w)+w.map(zWort).join("")+kopf("Themen",t)+t.map(x=>zThema(x)).join("")+kopf("Fragen",f.concat(g))+f.map(zFrage).join("")+g.map(zWarum).join("")+
   kopf("Im Satz",s)+s.map(x=>'<p class="nkx">'+fett(x[0],q)+'</p>').join("")+(leer?aus(q):statt?aus(statt):"");
  if(paar.length||gen.length||(AL[k]&&al.length===1))eintrag(V.querySelector(".nkW"),true);}
 /* Zuletzt gesucht (29.12.): leeres Suchfeld antippen = die letzten 5, „Mehr …“ = alle (höchstens 50). Nur auf diesem Gerät. Gemerkt wird erst bei Suchtaste oder Tipp auf ein Ergebnis. */
 let ZG=[],zAlle=false;try{const a=JSON.parse(localStorage.getItem("doch_gesucht"));if(Array.isArray(a))ZG=a.filter(x=>typeof x==="string"&&x).slice(0,50);}catch(e){}
 const zSichern=()=>{try{localStorage.setItem("doch_gesucht",JSON.stringify(ZG));}catch(e){}};
 function merkeSuche(w){w=(w||"").trim();if(w.length<2)return;ZG=[w,...ZG.filter(x=>x.toLowerCase()!==w.toLowerCase())].slice(0,50);zSichern();}
 const LUPE='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L20 20"/></svg>';
 function vZuletzt(){const n=ZG.length-5;
  V.innerHTML='<div class="nkzk"><h4 class="nkh">Zuletzt gesucht</h4><button type="button" data-x="weg">Löschen</button></div><div class="nkzl">'+(zAlle?ZG:ZG.slice(0,5)).map(w=>'<button type="button" data-z="'+esc(w).replace(/"/g,"&quot;")+'">'+LUPE+'<span>'+esc(w)+'</span></button>').join("")+'</div>'+
   (n>0?'<button type="button" class="nkzm" data-x="mehr" aria-expanded="'+zAlle+'"><i aria-hidden="true">'+(zAlle?"⌃":"⌄")+'</i><b>'+(zAlle?"Weniger …":"Mehr …")+'</b>'+(zAlle?"":' <small>noch '+n+'</small>')+'</button>':"");}
 function zeigen(z){const w=I.value.trim();q("nkC").hidden=!w;TA.classList.toggle("nksu",!!w);TA.style.setProperty("--rt",RT);
  TA.querySelectorAll("button").forEach((b,i)=>{b.setAttribute("aria-selected",String(!w&&i===RT));b.tabIndex=i===RT?0:-1;});V.setAttribute("aria-labelledby","nkT"+RT);
  AZ.hidden=true;karteZu();B.classList.remove("zwi");Object.keys(TUN).forEach(k=>delete TUN[k]);stand=null;if(w)vSuche(w);else if(z===true&&ZG.length)vZuletzt();else{[vInhalt,vAZ,vFragen][RT]();if(!RT)stand=thema();}}
 const anfang=()=>{const h=B.querySelector(".bmw").offsetHeight;if(B.scrollTop>h)B.scrollTop=h;azNeu();};
 /* ---------- Aufklappen: immer nur eines, das Angetippte bleibt an seinem Platz ---------- */
 const fest=(b,f)=>{const y=b.getBoundingClientRect().top;f();B.scrollTop+=b.getBoundingClientRect().top-y;};
 const holen=el=>requestAnimationFrame(()=>requestAnimationFrame(()=>{if(el.isConnected)holen1(el);}));
 function holen1(el){const o=el.getBoundingClientRect(),k=KO.getBoundingClientRect().bottom,u=B.getBoundingClientRect().bottom-12;let d=0;
  if(o.bottom>u)d=Math.min(o.bottom-u,o.top-k-4);if(o.top<k+4)d=o.top-k-4;
  if(Math.abs(d)<3)return;const h=B.querySelector(".bmw").offsetHeight,z=B.scrollTop+d;B.scrollTo({top:z>0&&z<h?h:z,behavior:ruhig()?"auto":"smooth"});}
 function gruppe(b,an,still){const g=KAP[+b.parentNode.dataset.k],u=b.nextElementSibling,h=thema();
  fest(b,()=>{V.querySelectorAll('.nkP[aria-expanded="true"]').forEach(x=>{x.setAttribute("aria-expanded","false");x.nextElementSibling.hidden=true;x.nextElementSibling.innerHTML="";});
   if(an){b.setAttribute("aria-expanded","true");u.hidden=false;u.innerHTML=g.t?g.t.map(t=>zThema(t,t===h)).join(""):g.z.map(z=>zeile({n:z[0],s:z[1],z:PFEIL,go:z[2]})).join("");}});
  if(an&&!still)holen(b.parentNode);}
 function eintrag(b,an,still){const o=b.closest(".nkO");if(an===!!o)return;
  fest(b,()=>{V.querySelectorAll(".nkO").forEach(x=>{const k=x.querySelector(".nkW");k.setAttribute("aria-expanded","false");k.querySelector(".nkw").remove();x.replaceWith(k);});
   if(an){const d=document.createElement("div"),e=document.createElement("div");d.className="nkO";e.className="nkE";b.replaceWith(d);d.append(b,e);e.innerHTML=TUN[b.dataset.r].e();b.setAttribute("aria-expanded","true");b.insertAdjacentHTML("beforeend",PF);}});
  mit();if(an&&!still)holen(b.closest(".nkO"));}
 /* Verweis auf ein Thema: im Register bleiben */
 function verweis(t){I.value="";RT=0;zeigen();oeffneThema(t);}
 function oeffneThema(t){const s=KURIOS.includes(t)?"s":"d";if(SEITE!==s){SEITE=s;zeigen();}karteAuf(t);}
 const suche=w=>{I.value=w;zeigen();anfang();};
 function gehe(f){schliesse();if(thema())$("back").click();setTimeout(f,80);}
 const klick=e=>{const b=e.target.closest("button");if(!b){if(karte&&!karte.contains(e.target))karteZu();return;}const D=b.dataset;
  if(D.z!==undefined){merkeSuche(D.z);return suche(D.z);}
  if(D.x==="weg"){ZG=[];zSichern();return zeigen();}
  if(D.x==="mehr"){zAlle=!zAlle;return vZuletzt();}
  if(D.g!==undefined)return gehe(GG[+D.g][1]);
  if(b.classList.contains("nkP")){const g=KAP[+b.parentNode.dataset.k],n=e.target.closest("[data-n]");if(n&&b.getAttribute("aria-expanded")!=="true")return oeffneThema(n.dataset.n);return g.z&&g.z.length===1?gehe(g.z[0][2]):gruppe(b,b.getAttribute("aria-expanded")!=="true");}
  if(D.f!==undefined){filt=filt===D.f?"":D.f;zeigen();const n=V.querySelector('[data-f="'+filt+'"]');n&&n.focus({preventScroll:true});return;}
  if(D.v)return verweis(D.v);if(D.w)return suche(D.w);if(D.t)return gehe(seite(D.t,D.m||"learn"));
  if(D.nv!==undefined)return niveau(+D.nv);const o=TUN[D.r];if(!o)return;if(o.karte)return karteAuf(o.karte);if(o.go)return gehe(o.go);eintrag(b,b.getAttribute("aria-expanded")!=="true");};V.addEventListener("click",klick);
 P.querySelector(".zwU").addEventListener("click",()=>{SEITE=SEITE==="s"?"d":"s";I.value="";RT=0;zeigen();});
 I.addEventListener("input",()=>{zeigen(true);anfang();});I.addEventListener("focus",()=>{B.classList.add("tippt");if(!I.value.trim()&&ZG.length){zAlle=false;zeigen(true);anfang();}});I.addEventListener("blur",()=>setTimeout(()=>B.classList.remove("tippt"),250));
 I.addEventListener("keydown",e=>{if(e.key==="Enter"){merkeSuche(I.value);I.blur();}});
 V.addEventListener("click",e=>{if(I.value.trim()&&e.target.closest("button,a"))merkeSuche(I.value);},true);
 q("nkC").addEventListener("click",()=>{I.value="";zeigen();anfang();I.focus({preventScroll:true});});
 let taz=0;TA.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||Date.now()-taz<350)return;I.value="";RT=+b.dataset.tab;zeigen();anfang();});
 TA.addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();RT=(RT+d+3)%3;I.value="";zeigen();q("nkT"+RT).focus();});
 /* Reiter sind Schieber (§ 11): antippen oder ziehen. Der Zug gehört dem Reiter, nicht dem Menü */
 {let x0=null,an=false,v=0;TA.addEventListener("pointerdown",e=>{if(e.button||I.value.trim())return;x0=e.clientX;an=false;v=RT;e.stopPropagation();});
  TA.addEventListener("pointermove",e=>{if(x0===null)return;const dx=e.clientX-x0;if(!an){if(Math.abs(dx)<8)return;an=true;TA.classList.add("zieht");try{TA.setPointerCapture(e.pointerId);}catch(x){}}
   v=Math.max(0,Math.min(2,RT+dx*3/(TA.clientWidth-8)));TA.style.setProperty("--rt",v);});
  const aus=e=>{if(x0===null)return;x0=null;if(!an)return;taz=Date.now();TA.classList.remove("zieht");const n=e.type==="pointercancel"?RT:Math.round(v);if(n===RT){TA.style.setProperty("--rt",RT);return;}RT=n;zeigen();anfang();};
  TA.addEventListener("pointerup",aus);TA.addEventListener("pointercancel",aus);}
 P.querySelector(".bmwl").addEventListener("click",()=>gehe(()=>{if(DOC.classList.contains("zit"))$("dsw4").click();SC.scrollTo({top:0});}));q("bmX").addEventListener("click",()=>schliesse());
 /* ---------- Griffregister: der Kreis zeigt, wo man liest; antippen oder mit dem Daumen fahren springt hin ---------- */
 let akt=-1,halt=false,greift=false,von=0,bild1=0,BU=[],KOP=[];
 function setze(i){if(i===akt)return;const L=BU;if(L[akt])L[akt].classList.remove("nkan");akt=i;if(!L[i])return;L[i].classList.add("nkan");AZ.firstChild.style.transform="translateY("+(i+.5)/L.length*100+"%)";}
 /* Die Leiste beginnt unter der Filterzeile & wächst beim Scrollen bis unter die Reiter. Unter dem Daumen bleibt sie stehen */
 const leiste=()=>{const x=V.querySelector(".nkX");if(x&&!greift)AZ.style.top=Math.round(Math.max(KO.getBoundingClientRect().bottom,x.getBoundingClientRect().bottom))+"px";};
 /* Leselinie: ein Drittel unter den Reitern. Am Anfang & nach einem Sprung ganz oben, am Ende ganz unten: So kommt jeder Buchstabe dran */
 function lesen(){const o=KO.getBoundingClientRect().bottom,H=B.getBoundingClientRect().bottom-o,s=B.scrollTop,m=B.scrollHeight-B.clientHeight,l=m<H?H*s/(m||1):Math.max(Math.min(H/3,Math.abs(s-von)),H-(m-s));
  let n=0;KOP.forEach((h,i)=>{if(h.getBoundingClientRect().top<=o+l+1)n=i;});setze(n);}
 function mit(){if(AZ.hidden)return;leiste();if(!halt)lesen();}
 function azNeu(){if(AZ.hidden)return;BU=[...AZ.querySelectorAll("span")];KOP=[...V.querySelectorAll(".nkZ h4")];BU.forEach(x=>x.classList.remove("nkan"));akt=-1;halt=false;von=B.scrollTop;mit();}
 B.addEventListener("scroll",()=>{if(!bild1&&!AZ.hidden)bild1=requestAnimationFrame(()=>{bild1=0;mit();});},{passive:true});
 ["pointerdown","wheel"].forEach(n=>B.addEventListener(n,()=>{halt=false;},{passive:true}));addEventListener("resize",()=>mit());
 {const hin=y=>{const L=BU,r=AZ.getBoundingClientRect(),i=Math.max(0,Math.min(L.length-1,Math.floor((y-r.top)/r.height*L.length)));if(i===akt&&halt)return;setze(i);halt=true;
   /* A = ganz nach oben, mit der Filterzeile */
   B.scrollTop=i?KOP[i].getBoundingClientRect().top-B.getBoundingClientRect().top+B.scrollTop-KO.offsetHeight:Math.min(B.scrollTop,B.querySelector(".bmw").offsetHeight);von=B.scrollTop;try{navigator.vibrate&&navigator.vibrate(4);}catch(e){}};
  AZ.addEventListener("pointerdown",e=>{greift=true;try{AZ.setPointerCapture(e.pointerId);}catch(x){}e.preventDefault();hin(e.clientY);});AZ.addEventListener("pointermove",e=>{if(greift)hin(e.clientY);});
  const aus=()=>{if(!greift)return;greift=false;AZ.classList.add("weich");leiste();setTimeout(()=>AZ.classList.remove("weich"),220);};AZ.addEventListener("pointerup",aus);AZ.addEventListener("pointercancel",aus);}
 /* ---------- Auf & zu, Ziehen, Lasche: wie bisher (2561) ---------- */
 let auf=false;const WB=()=>P.offsetWidth;
 let ort={s:"l",y:.6};try{const o=JSON.parse(localStorage.getItem("doch_baum_ort"));if(o&&(o.s==="l"||o.s==="r")&&o.y>=0&&o.y<=1)ort=o;}catch(e){}
 const VZ_=()=>ort.s==="l"?-1:1,OBEN=68,UNTEN=()=>innerHeight-84-72;
 function platz(){const l=ort.s==="l";G.classList.toggle("li",l);P.classList.toggle("li",l);G.style.left=l?"0px":(innerWidth-44)+"px";G.style.top=Math.round(Math.min(UNTEN(),Math.max(OBEN,ort.y*innerHeight)))+"px";
  if(!auf)lage(WB()*1.05,false);}
 const merken=()=>{try{localStorage.setItem("doch_baum_ort",JSON.stringify(ort));}catch(e){}};
 const lage=(x,sanft)=>{P.classList.toggle("sanft",!!sanft);S.classList.toggle("sanft",!!sanft);P.style.transform="translateX("+VZ_()*x+"px)";S.style.opacity=String(Math.max(0,1-x/WB()));};
 let gemerkt=false;/* beim Öffnen steht immer der Inhalt da; neu gezeichnet wird nur, wenn sich etwas geändert hat */
 const frisch=()=>{const se=DOC.classList.contains("zit")?"s":"d";karteZu();if(SEITE!==se){SEITE=se;stand="?";}if(V.querySelector(".nkzk")||RT||filt||I.value||stand===null&&!V.firstChild||stand!==thema()||V.querySelector('[aria-expanded="true"]')){I.value="";RT=0;filt="";zeigen();}};
 const hierEinmal=()=>{if(!gemerkt){gemerkt=true;frisch();B.scrollTop=0;const on=V.querySelector(".nkW.nkon");if(on){const o=on.getBoundingClientRect(),u=B.getBoundingClientRect();if(o.bottom>u.bottom-60)B.scrollTop=on.closest(".nkG").getBoundingClientRect().top-u.top-KO.offsetHeight;}}};
 function oeffne(){if(!auf)hierEinmal();auf=true;P.classList.add("an");S.classList.add("an");P.offsetWidth;lage(0,true);G.classList.add("weg");APP.inert=true;NAV.inert=true;q("bmX").focus({preventScroll:true});if(window.AppBack)AppBack.sync();}
 function schliesse(){karteZu();auf=false;gemerkt=false;lage(WB()*1.05,true);P.classList.remove("an");S.classList.remove("an");APP.inert=false;NAV.inert=false;if(R0.activeElement)R0.activeElement.blur();griff();if(window.AppBack)AppBack.sync();}
 window.bmAuf=()=>auf;window.bmZu=schliesse;window.bmOeffne=oeffne;window.zwKarte=()=>!!karte;window.zwKarteZu=()=>karteZu(true);window.nkSuche=suche;window.nkTab=i=>{I.value="";RT=i;zeigen();};
 S.addEventListener("click",schliesse);
 addEventListener("keydown",e=>{if(auf&&e.key==="Escape"){e.stopPropagation();karte?karteZu(true):schliesse();}},true);
 let kl=0,kl2=0;
 function ziehen(el,beiZug,ende){let x0=null,y0,t0,an=false;
  el.addEventListener("pointerdown",e=>{if(e.button||e.target.closest(".nkA,input,.zwK,.zwS,.zwP,.zwC"))return;x0=e.clientX;y0=e.clientY;t0=Date.now();an=false;});
  el.addEventListener("pointermove",e=>{if(x0===null)return;const dx=e.clientX-x0,dy=e.clientY-y0;
   if(!an){if(Math.abs(dx)<8||Math.abs(dx)<1.5*Math.abs(dy))return;an=true;try{el.setPointerCapture(e.pointerId);}catch(x){}}
   beiZug(dx);});
  const fertig=(e,ab)=>{if(x0===null)return;const dx=e.clientX-x0,v=dx/Math.max(1,Date.now()-t0);x0=null;if(an){kl=Date.now();ende(ab?0:dx,ab?0:v);}};
  el.addEventListener("pointerup",e=>fertig(e));el.addEventListener("pointercancel",e=>fertig(e,true));
  el.addEventListener("click",e=>{if(Date.now()-kl<350){e.stopImmediatePropagation();e.preventDefault();}},true);}
 {let x0=null,y0=0,t=0,los1=false;
  const ende=()=>{clearTimeout(t);x0=null;if(!los1)return;los1=false;kl2=Date.now();const b=G.getBoundingClientRect();ort={s:b.left+22<innerWidth/2?"l":"r",y:Math.min(1,Math.max(0,b.top/innerHeight))};G.classList.remove("hoch");platz();merken();griff();};
  G.addEventListener("pointerdown",e=>{if(e.button)return;x0=e.clientX;y0=e.clientY;los1=false;try{G.setPointerCapture(e.pointerId);}catch(x){}
   t=setTimeout(()=>{los1=true;G.classList.add("hoch");try{navigator.vibrate&&navigator.vibrate(15);}catch(x){}},450);});
  G.addEventListener("pointermove",e=>{if(x0===null)return;if(!los1){if(Math.hypot(e.clientX-x0,e.clientY-y0)>10)clearTimeout(t);return;}
   G.style.left=Math.min(innerWidth-44,Math.max(0,e.clientX-22))+"px";G.style.top=Math.min(UNTEN(),Math.max(OBEN,e.clientY-36))+"px";});
  G.addEventListener("pointerup",ende);G.addEventListener("pointercancel",ende);G.addEventListener("contextmenu",e=>e.preventDefault());
  G.addEventListener("keydown",e=>{const d={ArrowUp:-.05,ArrowDown:.05}[e.key];if(d)ort.y=Math.min(1,Math.max(0,ort.y+d));else if(e.key==="ArrowLeft")ort.s="l";else if(e.key==="ArrowRight")ort.s="r";else return;e.preventDefault();platz();merken();});}
 [P,S].forEach(el=>ziehen(el,dx=>lage(Math.max(0,VZ_()*dx),false),(dx,v)=>VZ_()*dx>70||VZ_()*v>.4?schliesse():oeffne()));
 G.addEventListener("click",()=>{if(Date.now()-kl2>350)oeffne();});
 const POP=["sp","mvPop","bkov","setpop","qpop","tlpop","bzPop","mzPop"];
 function griff(){const t=thema();
  const weg=auf||POP.some(i=>{const e=$(i);return e&&!e.hidden&&getComputedStyle(e).display!=="none"&&getComputedStyle(e).visibility!=="hidden";})||(typeof GP!=="undefined"&&!!GP.open)||
   (ort.s==="r"&&!t&&SC.scrollTop<SC.clientHeight*.6&&!DOC.classList.contains("zit"));
  G.classList.toggle("weg",weg);G.classList.toggle("titel",!t&&SC.scrollTop<SC.clientHeight*.4&&!DOC.classList.contains("zit"));}
 /* In einer ruhigen Sekunde vorbereiten: Inhalt zeichnen, Satzsammlung ordnen */
 const ruhe=window.requestIdleCallback||(f=>setTimeout(f,1500));ruhe(()=>{if(!auf)zeigen();ruhe(index);},{timeout:4000});
 window.nkHaus=R0;
 /* Wortkarte (2697): derselbe Eintrag wie in A–Z, für ein Wort im Text */
 window.wkQuelle={da:w=>W.find(x=>x.w===w)||W.find(x=>x.w===w.toLowerCase()),html:eWort,stil:ST.textContent,gehe:t=>{if(thema())$("back").click();setTimeout(seite(t,"learn"),80);}};
 platz();addEventListener("resize",platz);griff();setInterval(griff,300);SC.addEventListener("scroll",()=>requestAnimationFrame(griff),{passive:true});
}
los();
})();
