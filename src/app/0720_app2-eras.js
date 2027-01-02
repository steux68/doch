/* the usual periods of German, as coloured bands on the strip (name + colour, so colour is never the only cue) */
const ERAS=[[-200,700,"Germanisch","#ebebeb","#6e6e6a"],[700,1050,"Althochdeutsch","#e3efb4","#6f8a1a"],[1050,1350,"Mittelhochdeutsch","#f5efcf","#9a7d0a"],[1350,1650,"Frühneuhochdeutsch","#f4dcd8","#a3241c"],[1650,2040,"Neuhochdeutsch","#d3def0","#1d4f9e"]];
const eraOf=y=>ERAS.find(e=>y>=e[0]&&y<e[1])||ERAS[4];
const tlCol=e=>e.h?"#3a3c37":eraOf(e.y)[4];
/* geometry (Steuart, 30 Oct): as tall as the phone allows, two rows above and two below; the pictures as big as fit; entries spaced so no line crosses a card */
const TXW=62;let TLG=null;
/* four clean rows, two above and two below the axis (Steuart, 31 Oct): small square picture, date and title beside it */
function tlGeo(){const sc=document.getElementById("hscroll"),vh=sc&&sc.clientHeight>200?sc.clientHeight:(window.innerHeight||700)-82,Hf=Math.round(Math.min(760,Math.max(300,vh-66-23-46-44))),th=Math.min(64,Math.max(52,Math.floor((Hf/2-24-6-7)/2))),cw=th+6+TXW,x=th+6,H=2*(24+2*th+6+7),d=0,g=0,S=Math.max(46,Math.ceil((th/2+6+TXW+4)/2)),X0=Math.ceil(th/2)+10;
  return {H,th,cw,x,d,g,S,X0,W:Math.ceil(X0+(TL.length-1)*S+cw-th/2+14)};}
const tlX=(y,G)=>{const P=TL.map((e,i)=>[e.y,G.X0+i*G.S]);if(y<=P[0][0])return Math.max(0,P[0][1]-(P[0][0]-y)*.2);for(let i=1;i<P.length;i++)if(y<=P[i][0]){const a=P[i-1],b=P[i];return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]);}const L=P[P.length-1];return Math.min(G.W-2,L[1]+(y-L[0])*3);};
const tlLab=e=>e.lab||String(Math.floor(e.y));
const tlThumb=e=>e.ty?'<span class="ty '+e.ty+'">'+e.smp+'</span>':'<i>'+e.ini+'</i>'+(e.w?'<img alt="" loading="lazy" data-w="'+e.w.join("|")+'">':'');
function tlHTML(){const G=TLG=tlGeo(),lanes={a:[],b:[]};let sp="";
  TL.forEach((e,i)=>{if(!e.e)return;const s=i%2?"b":"a",x1=tlX(e.y,G),x2=tlX(e.e,G),L=lanes[s];let k=0;while(L[k]!=null&&L[k]>x1-2&&k<2)k++;L[k]=x2;
    sp+='<i class="tlsp '+s+'" style="left:'+x1+'px;width:'+Math.max(6,x2-x1)+'px;--k:'+k+';background:'+tlCol(e)+'" title="'+esc(e.d)+'"></i>';});
  return '<div class="tlw"><div class="tl" id="tl" style="height:'+G.H+'px;--th:'+G.th+'px;--cw:'+G.cw+'px;--tw:'+TXW+'px;--x:'+G.x+'px;--d:'+G.d+'px;--g:'+G.g+'px"><div class="tlc" style="width:'+G.W+'px">'+
   ERAS.map(r=>{const a=r[0]<=-200?0:Math.max(0,tlX(r[0],G)),b=tlX(r[1],G);return '<i class="tlwash" style="left:'+a+'px;width:'+(b-a)+'px;background:'+r[3]+'"></i><i class="tlera" style="left:'+a+'px;width:'+(b-a)+'px;background:'+r[3]+';color:'+r[4]+'">'+r[2]+'</i>';}).join("")+
   '<i class="tlyr"></i>'+sp+
   TL.map((e,i)=>{const ln=["a1","b1","a2","b2"][i%4],x=G.X0+i*G.S;return '<span class="tltk'+(e.h?' h':'')+'" data-i="'+i+'" style="left:'+x+'px;--ec:'+tlCol(e)+'">'+tlLab(e)+'</span><i class="tlln '+ln+'" style="left:'+x+'px;background:'+tlCol(e)+'"></i>'+
     '<button type="button" class="tlcd '+ln+(e.h?' h':'')+'" data-i="'+i+'" style="left:'+(x-G.th/2)+'px" aria-label="'+esc(e.d)+': '+esc(e.t)+(e.h?' (Zeitgeschehen)':'')+'"><span class="tlth">'+tlThumb(e)+'</span><span class="tltx"><small>'+esc(e.d)+'</small><b>'+esc(e.t)+'</b>'+(e.h?'<em>Zeitgeschehen</em>':'')+'</span></button>';}).join("")+
   '</div></div><button type="button" class="tlar pw" aria-label="zurück">'+ARW(-1)+'</button><button type="button" class="tlar pe" aria-label="weiter">'+ARW(1)+'</button></div><div class="tls tlsm" id="tlsm" aria-label="Zeitleiste – Jahre">'+TL.map((e,i)=>'<button type="button" data-i="'+i+'" class="'+(e.h?'h':'')+'" style="--ec:'+tlCol(e)+'" aria-label="'+esc(e.d)+': '+esc(e.t)+'">'+tlLab(e)+'</button>').join("")+'</div>';}
/* the year strip under the timeline moves with it (Steuart, 30 Oct): drag either one, the other follows; the entry in the middle is lime */
function tlBind(){const P=$("p-hist");P.querySelectorAll(".tlcd").forEach(b=>b.onclick=()=>tlOpen(+b.dataset.i));loadPics(P);
  const T=$("tl"),M=$("tlsm");if(!T||!M)return;let who=null,t0=0;const now=()=>performance.now(),frac=e=>e.scrollLeft/Math.max(1,e.scrollWidth-e.clientWidth);
  const cur=()=>{const mx=T.scrollWidth-T.clientWidth;if(mx>0&&T.scrollLeft>=mx-4)return TL.length-1;if(T.scrollLeft<4)return 0;return Math.max(0,Math.min(TL.length-1,Math.round((T.scrollLeft+T.clientWidth/2-TLG.X0)/TLG.S)))};let last=-1;
  const mark=()=>{const i=cur();if(i===last)return;last=i;M.querySelectorAll("button").forEach((b,k)=>b.classList.toggle("on",k===i));T.querySelectorAll(".tltk").forEach((b,k)=>b.classList.toggle("on",k===i));};
  const pw=P.querySelector(".tlw>.pw"),pe=P.querySelector(".tlw>.pe"),ends=()=>{pw.toggleAttribute("data-off",T.scrollLeft<4);pe.toggleAttribute("data-off",T.scrollLeft>T.scrollWidth-T.clientWidth-4);};
  pw.onclick=()=>T.scrollBy({left:-T.clientWidth*.6,behavior:reduceM?"auto":"smooth"});pe.onclick=()=>T.scrollBy({left:T.clientWidth*.6,behavior:reduceM?"auto":"smooth"});T.addEventListener("scroll",ends,{passive:true});ends();
  T.addEventListener("scroll",()=>{mark();if(who==="M"&&now()-t0<150)return;who="T";t0=now();M.scrollLeft=frac(T)*(M.scrollWidth-M.clientWidth);},{passive:true});
  M.addEventListener("scroll",()=>{if(who==="T"&&now()-t0<150)return;who="M";t0=now();T.scrollLeft=frac(M)*(T.scrollWidth-T.clientWidth);},{passive:true});
  M.querySelectorAll("button").forEach(b=>b.onclick=()=>{who="T";t0=now()+400;const i=+b.dataset.i;T.scrollTo({left:TLG.X0+i*TLG.S-T.clientWidth/2,behavior:reduceM?"auto":"smooth"});setTimeout(()=>{M.scrollTo({left:b.offsetLeft-M.clientWidth/2+b.offsetWidth/2,behavior:reduceM?"auto":"smooth"});},50);});
  mark();}
/* rebuild when the phone turns or the height changes a lot */
function tlFit(){const box=$("tlbox");if(!box||!TLG)return;const G=tlGeo();if(Math.abs(G.H-TLG.H)<8)return;const sl=$("tl").scrollLeft/TLG.W;box.innerHTML=tlHTML();tlBind();$("tl").scrollLeft=sl*TLG.W;}
let tlRT=0;window.addEventListener("resize",()=>{clearTimeout(tlRT);tlRT=setTimeout(tlFit,250);});
const TLO={i:0,open:false};
const ARW=k=>'<svg class="ar" width="34" height="34" viewBox="-12 -12 24 24" aria-hidden="true"><path class="rg" d="'+(k<0?'M-7.88 -5.31A9.5 9.5 0 1 1 -7.88 5.31':'M7.88 5.31A9.5 9.5 0 1 1 7.88 -5.31')+'"/><path class="dt" transform="rotate('+(k<0?180:0)+')" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/><text x="'+(k<0?-9.5:9.5)+'" y="0">'+(k<0?"W":"E")+'</text></svg>';
function tlOpen(i){const n=TL.length;i=(i+n)%n;TLO.i=i;const e=TL[i],r=eraOf(e.y),l=SRCL(e.l);
  if(!TLO.open){TLO.open=true;navPush("tl");$("tlpop").hidden=false;}
  $("tlk").innerHTML='Geschichte <b>'+String(i+1).padStart(2,"0")+'</b> / '+n;
  $("tlb").innerHTML='<div class="gfig tlfig'+(e.h&&!e.w?' h':'')+'">'+(e.ty?'<span class="ty '+e.ty+'">'+e.big+'</span><span class="ty '+e.ty+' abc">'+e.abc+'</span>':e.w?'<i>'+e.ini+'</i><img alt="'+esc(e.t)+'" data-w="'+e.w.join("|")+'">':'<span class="ty anti">'+e.ini+'</span>')+
    '<button type="button" class="tlar pw" aria-label="früher">'+ARW(-1)+'</button><button type="button" class="tlar pe" aria-label="später">'+ARW(1)+'</button></div>'+
    '<p class="gs">'+esc(e.d)+' · '+(e.h?'Zeitgeschehen':r[2])+'</p><h4>'+esc(e.t)+'</h4><p>'+e.x+'</p><p class="tline">'+'<a class="wk" href="'+l[0]+'" target="_blank" rel="noopener" title="'+l[1]+'" aria-label="Mehr bei '+l[1]+'">mehr ↗</a></p>';
  $("tlb").scrollTop=0;$("tlb").querySelector(".pw").onclick=()=>tlOpen(TLO.i-1);$("tlb").querySelector(".pe").onclick=()=>tlOpen(TLO.i+1);
  loadPics($("tlb"));$("tlb").querySelectorAll(".gfig img[data-w]").forEach(im=>{const u=store.pics2&&store.pics2[im.dataset.w];if(u&&/\/\d+px-/.test(u)){im.onerror=()=>{im.onerror=null;im.src=u;};im.src=u.replace(/\/\d+px-/,"/800px-");}});
  $("tls").querySelectorAll("button").forEach((b,k)=>{b.classList.toggle("on",k===i);b.setAttribute("aria-current",k===i?"true":"false");});
  const on=$("tls").children[i];if(on){const S=$("tls");S.scrollTo({left:on.offsetLeft-S.clientWidth/2+on.offsetWidth/2,behavior:reduceM?"auto":"smooth"});}
  const T=$("tl");if(T&&TLG)T.scrollLeft=TLG.X0+i*TLG.S-T.clientWidth/2;}
function tlClose(){TLO.open=false;$("tlpop").hidden=true;}
(()=>{const p=document.createElement("div");p.className="tlpop";p.id="tlpop";p.hidden=true;p.setAttribute("role","dialog");p.setAttribute("aria-modal","true");p.setAttribute("aria-labelledby","tlk");
  p.innerHTML='<div class="tlcard"><div class="tltop"><span class="tlk" id="tlk"></span><button type="button" class="tlx" id="tlx" aria-label="Schließen"><svg viewBox="-12 -12 24 24" aria-hidden="true"><circle class="rg" r="9.5"/><path class="xx" d="M-3.6 -3.6L3.6 3.6M3.6 -3.6L-3.6 3.6"/></svg></button></div><div class="tlbody" id="tlb"></div>'+
   '<div class="tls" id="tls" aria-label="Zeitleiste">'+TL.map((e,i)=>'<button type="button" data-i="'+i+'" class="'+(e.h?'h':'')+'" style="--ec:'+tlCol(e)+'" aria-label="'+esc(e.d)+': '+esc(e.t)+'">'+tlLab(e)+'</button>').join("")+'</div></div>';
  document.body.appendChild(p);
  p.addEventListener("click",e=>{if(e.target===p){if(navState()==="tl")history.back();else tlClose();}});
  $("tlx").onclick=()=>{if(navState()==="tl")history.back();else tlClose();};
  $("tls").querySelectorAll("button").forEach(b=>b.onclick=()=>tlOpen(+b.dataset.i));
  document.addEventListener("keydown",e=>{if(!TLO.open)return;if(e.key==="Escape"){if(navState()==="tl")history.back();else tlClose();}if(e.key==="ArrowRight")tlOpen(TLO.i+1);if(e.key==="ArrowLeft")tlOpen(TLO.i-1);});
  let x0=null,y0=0;const tb=$("tlb");tb.addEventListener("touchstart",e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY;},{passive:true});
  tb.addEventListener("touchend",e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)tlOpen(TLO.i+(dx<0?1:-1));},{passive:true});})();
const HIST='<div class="tc tlsec"><div id="tlbox">'+tlHTML()+'</div><p class="tline">Die ganze Sprachgeschichte: <a class="wk" href="'+WK("Geschichte der deutschen Sprache")+'" target="_blank" rel="noopener" aria-label="Mehr bei Wikipedia: Geschichte der deutschen Sprache">mehr ↗</a></p></div>'+
'<div class="tc"><h3>Wusstest du …?</h3><div class="hlist">'+[
 ["6 Länder","Amtssprache in Deutschland, Österreich, der Schweiz, Liechtenstein, Luxemburg und Belgien.","Deutsche Sprache"],
 ["Groß","Alle Nomen schreibt man groß – als einzige große Sprache.","Großschreibung"],
 ["kein ß","Die Schweiz schreibt ss statt ß: Strasse, gross.",["https://de.wikipedia.org/wiki/Eszett","Wikipedia: Eszett"]],
 ["23 Wörter","Seit dem EU-Beitritt 1995 sind 23 österreichische Wörter geschützt: Paradeiser, Erdäpfel, Marillen …","Österreichisches Deutsch"],
 ["63 Buchstaben","Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz – ein Gesetz aus Mecklenburg-Vorpommern, 2013 abgeschafft.","Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz"],
 ["Handy","Klingt englisch, ist aber deutsch. Englisch sagt mobile phone.",["https://www.duden.de/rechtschreibung/Handy","Duden"]],
 ["151 000", "Stichwörter im Rechtschreibduden (29. Auflage, 2024), davon 3000 neu. Das Oxford English Dictionary hat über 520 000 Einträge – aber Deutsch baut neue Wörter einfach zusammen und steht in keinem Wörterbuch vollständig.", ["https://cdn.duden.de/public_files/2024-08/Pressemappe_D1_29_Aufl_digital.pdf", "Duden"]],
 ["17,4 Mio.", "verschiedene Grundformen fand der Duden in seinem Textkorpus. Den Standardwortschatz schätzt die Redaktion auf 300 000 bis 400 000 Wörter.", ["https://www.goethe.de/prj/ger/de/kre/spk/21784921.html", "Goethe-Institut"]],
 ["Verb am Ende", "Die häufigste Wortstellung der Welt: 564 von 1376 Sprachen stellen das Verb ans Ende (Japanisch, Türkisch), 488 hinter das Subjekt (Englisch). Deutsch macht beides – Position 2 im Hauptsatz, Ende im Nebensatz, wie Niederländisch.", ["https://wals.info/feature/81A", "WALS"]],
 ["Nr. 1", "Deutsch ist die häufigste Muttersprache in der EU. Weltweit sprechen es rund 130 Millionen Menschen als Erst- oder Zweitsprache.", ["https://www.bundesregierung.de/breg-de/aktuelles/fakten-deutsche-sprache-1723168", "Bundesregierung"]],
 ["15,4 Mio.", "Menschen lernten 2020 weltweit Deutsch als Fremdsprache, die meisten in Polen (1,95 Millionen). In Afrika stieg die Zahl um fast die Hälfte.", ["https://www.goethe.de/de/uun/prs/pma/p20/21882824.html", "Goethe-Institut"]],
 ["der · die · und", "Die drei häufigsten Wörter der deutschen Sprache – danach kommen in und den.", ["https://www.bundesregierung.de/breg-de/aktuelles/fakten-deutsche-sprache-1723168", "Bundesregierung"]],
 ["3 Genera", "Deutsch hat drei grammatische Geschlechter wie Latein und Russisch; Französisch, Italienisch und Spanisch haben zwei, Englisch hat sie verloren.", "Genus"],
 ["die Sonne", "Bei uns ist die Sonne weiblich und der Mond männlich – auf Französisch und Italienisch umgekehrt: le soleil, la lune; il sole, la luna.", "Genus"],
 ["doch", "Ein eigenes Ja auf eine verneinte Frage: „Kommst du nicht?“ – „Doch!“ Englisch hat dafür kein Wort, Französisch hat si.", ["https://www.duden.de/rechtschreibung/doch", "Duden"]],
 ["Angst", "Deutsche Wörter im Englischen: Kindergarten, Zeitgeist, Schadenfreude, Wanderlust, Angst.", ["https://en.wikipedia.org/wiki/List_of_German_expressions_in_English", "Wikipedia"]],
 ["1916", "Seit 1916 erscheint in Windhuk die Allgemeine Zeitung – die einzige deutsche Tageszeitung, die außerhalb des deutschsprachigen Europa übrig ist.", ["https://en.wikipedia.org/wiki/Allgemeine_Zeitung_(Namibia)", "Wikipedia"]]
].map(r=>hi(r[0],r[1],r[2])).join("")+'</div></div>';
const DMODE=(()=>{try{return sessionStorage.getItem("dochMode")==="s"?"s":"d"}catch(e){return"d"}})();document.documentElement.setAttribute("data-dmode",DMODE);
const SECS=DMODE==="s"?[["quotes","Zitate"],["rede","Redewendungen"],["gram","Grammatikwörter"],["hist","Geschichte"],["study","Studieren"]]:[["home","Grammatik"],["test","Tests"],["links","Hilfsmittel"],["wow","Staunen"]];
const DR={open:false,k:null};   /* the old rising panel is gone; kept so older checks stay false */
const HB=24,ROWS=SECS.length,SC=$("hscroll"),HBODY=$("hbody");
const secEl=k=>$("p-"+k);
const BARS=SECS.map(([k,n],i)=>{const r=i,b=document.createElement("div");b.className="hb "+(i&1?"hr":"hl")+(i===0?" first":"");b.dataset.i=i;
  b.innerHTML="<b>"+n+"</b><small>["+String(i+1).padStart(2,"0")+"]</small>";b.style.top=r*HB+"px";b.style.bottom=(ROWS-1-r)*HB+"px";
  b.setAttribute("role","link");b.tabIndex=0;SC.insertBefore(b,secEl(k));secEl(k).style.scrollMarginTop=(r*HB+24)+"px";
  const go=()=>tapGo(b,i);b.addEventListener("click",go);b.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go();}});return b;});
const PAGES=SECS.map(([k])=>secEl(k));
const secTop=i=>Math.max(0,PAGES[i].offsetTop-(i*HB+24));
function tailDock(){const e=PAGES[PAGES.length-1];if(!e)return;e.style.marginBottom='';const need=secTop(PAGES.length-1)-(SC.scrollHeight-SC.clientHeight);if(need>0)e.style.marginBottom=Math.ceil(need)+'px';}
window.addEventListener('resize',tailDock);window.addEventListener('load',tailDock);[300,1200,3000].forEach(ms=>setTimeout(tailDock,ms));if(window.ResizeObserver){try{new ResizeObserver(tailDock).observe(PAGES[PAGES.length-1]);}catch(_){}}tailDock();
const reduceM=matchMedia("(prefers-reduced-motion: reduce)").matches;
function tapGo(el,i){el.classList.add("hit");setTimeout(()=>{SC.scrollTo({top:secTop(i),behavior:reduceM?"auto":"smooth"});setTimeout(()=>el.classList.remove("hit"),500);},reduceM?60:280);}
/* sections other than Grammatik, filled once (Test again when the level changes) */
const TLEN=()=>[10,20,50].includes(store.tlen)?store.tlen:20;
function renderTest(){
  const L=store.level||"all",ne=dueCount();
  $("p-test").innerHTML='<div class="tc tpg">'+
   '<div class="sehb"><div class="sehg"><div class="sehk tkx"><b>Länge</b><div class="tlen2">'+[15,30,45].map(k=>'<button data-n="'+k+'" aria-pressed="'+(TLEN()===k)+'">'+k+'</button>').join("")+'</div></div>'+
   '<div class="sehk tkx" id="tErr"'+(ne?'':' hidden')+'><b>Fehler wiederholen</b><span class="tern">'+ne+(ne===1?' Frage':' Fragen')+' →</span></div></div></div>'+
   '<div class="lvsel" role="group" aria-label="Niveau"><div id="lvs2">'+["all"].concat(LVLS.slice(0,5)).map(l=>'<button class="lvb" data-l="'+l+'" aria-pressed="'+(L===l)+'">'+(l==="all"?"Alle":l)+'</button>').join("")+'</div></div>'+
   '<div class="rcb"><button class="resume" id="goTest"><span><small>Test starten</small><b>'+TLEN()+' Fragen · '+(L==="all"?"alle Niveaus":L)+'</b></span><b>→</b></button></div>'+
   '<div class="tests rows2"><button class="tst wide" id="goLueck"><span class="tl"><span class="no">03</span><b>Lückentext</b></span><small>ganze Texte · A1–C1</small></button><button class="tst wide" id="goWrite"><span class="tl"><span class="no">04</span><b>Text prüfen</b></span><small>Schreiben · LanguageTool</small></button><button class="tst wide" id="goMerk"><span class="tl"><span class="no">05</span><b>Gemerkt üben</b></span><small>'+(window.merkZeile?merkZeile():"")+'</small></button><button class="tst wide" id="goSet"><span class="tl"><span class="no"><span class="cogi" aria-hidden="true"></span></span><b class="setb">Einstellungen</b></span><small>Info · Anleitung · Timer</small></button></div></div>';
  $("p-test").querySelectorAll(".tlen2 button").forEach(x=>x.onclick=()=>{store.tlen=+x.dataset.n;save();renderTest();});
  $("p-test").querySelectorAll("#lvs2 .lvb").forEach(x=>x.onclick=()=>{store.level=x.dataset.l;save();renderHome();renderTest();});
  $("goTest").onclick=()=>{TESTLV=(store.level&&store.level!=="all")?store.level:"all";openTopic("test");};
  $("tErr").onclick=()=>{ERRMODE=true;openTopic("test");$("ttl").textContent="Fehler wiederholen";setMode("game");};
  $("goWrite").onclick=()=>openTopic("write");$("goSet").onclick=()=>{const c=$("cogb");if(c)c.click();};$("goLueck").onclick=()=>openTopic("lueck");$("goMerk").onclick=()=>window.merkStart&&merkStart();}
$("p-links").innerHTML=TH_LINKS;
renderQuotes();renderRede();
$("p-hist").innerHTML=HIST;loadPics($("p-hist"));
tlBind();requestAnimationFrame(()=>requestAnimationFrame(tlFit));
(()=>{const st=$("sets"),B=$("setb");st.hidden=false;
  const ih=document.createElement("div");ih.innerHTML='<p class="ih first">Info &amp; Anleitung</p><p class="tline"><b>Als App auf den Startbildschirm</b><br><b>iPhone (Safari):</b> Teilen-Symbol → „Zum Home-Bildschirm“<br><b>Android (Chrome):</b> Menü ⋮ → „Zum Startbildschirm hinzufügen“</p><p class="ih">So lernst du</p><p class="tline"><b>Grammatik:</b> Thema antippen. <b>Lernen</b> zeigt die Regel Karte für Karte, <b>Spiel</b> stellt Fragen, <b>Theorie</b> fasst alles zusammen. Oben außerdem: Zeiten, Fälle, Bausteine &amp; Artikel.<br><b>Tests:</b> Fragen aus allen Themen, für ein Niveau (A1–C1) oder gemischt. Dazu <b>Lückentext</b> &amp; <b>Text prüfen</b> (mit LanguageTool). <b>Gemerkt üben</b>: was du mit ♡ gemerkt hast.<br><b>Wörter:</b> Grammatikwörter, Redewendungen &amp; mehr.<br><b>Geschichte:</b> die deutsche Sprache auf einer Zeitleiste.<br><b>Hilfsmittel:</b> Wörterbücher &amp; Links.<br><b>Staunen</b> (Schalter oben): Zitate.<br><b>Selbst tippen:</b> im Spiel das fehlende Wort selbst schreiben statt wählen (unter „Modus“).</p><p class="ih">Einstellungen</p>';
  const nt0=1;
  const nt=document.createElement("p");nt.className="tline";nt.textContent="Bilder: überwiegend Wikipedia / Wikimedia Commons (freie Lizenz oder gemeinfrei), Autor & Lizenz stehen unter „Bildnachweise“ am Ende. Logos & Schriftzüge (z. B. Rat für deutsche Rechtschreibung) gehören ihren Inhabern & erscheinen hier nur zur Erläuterung. Der goldene Bilderrahmen stammt von Pixabay (Pixabay-Lizenz). Alle Links öffnen in einem neuen Fenster.";const lg=document.querySelector("footer.copy img"),cr=document.createElement("div");
  cr.innerHTML='<div class="ucr"><div class="bx">'+(lg?'<img src="'+lg.getAttribute("src")+'" alt="steux">':'steux')+'</div><span>App, Gestaltung &amp; Inhalte © Steuart JM HARRISON (steux)</span></div><div class="utl"><button type="button" id="updbtn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/></svg>Neu laden</button><button type="button" id="homebtn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/></svg>Start</button></div><p class="tline" style="margin-top:0">Neu laden holt die neueste Version, der Lernstand bleibt.</p>';
  B.appendChild(cr);B.appendChild(ih);B.appendChild(st);const nh=document.createElement("p");nh.className="ih";nh.textContent="Hinweise";B.appendChild(nh);B.appendChild(nt);
  $("homebtn").onclick=function(){location.replace(location.pathname);};
  const ih2=document.createElement("p");ih2.className="ih";ih2.id="impH";ih2.textContent="Impressum";B.appendChild(ih2);const im=document.createElement("p");im.className="tline";im.innerHTML="Medieninhaber, Herausgeber &amp; Verantwortlicher: Steuart JM Harrison, Wien. Privates, nicht kommerzielles Lernangebot ohne Werbung.";B.appendChild(im);{const rc=document.createElement("p");rc.className="tline";rc.innerHTML='Steuart JM Harrison bemüht sich sehr, alle Bild- &amp; Urheberrechte zu beachten. Sollte dennoch etwas fehlerhaft eingebunden sein, bitte kurz eine E-Mail an <a href="mailto:steux@steux.com">steux@steux.com</a>. Der Inhalt wird dann umgehend geprüft &amp; gegebenenfalls entfernt.';B.appendChild(rc);}
  {const dh=document.createElement("p");dh.className="ih";dh.textContent="Datenschutz";B.appendChild(dh);['Verantwortlich: Steuart JM Harrison, Wien, <a href="mailto:steux@steux.com">steux@steux.com</a>. Keine Cookies, keine Analyse, keine Werbung. Lernstand, Einstellungen &amp; Suchverlauf bleiben auf deinem Gerät.', 'Die App liegt bei GitHub Pages (GitHub Inc., USA). Beim Aufruf erhält GitHub technisch notwendige Daten wie die IP-Adresse. Rechtsgrundlage: berechtigtes Interesse am Betrieb der App (Art. 6 Abs. 1 lit. f DSGVO).', 'Bilder kommen von Wikipedia / Wikimedia; dabei sieht Wikimedia deine IP-Adresse. Bei „Text prüfen“ wird dein Text an LanguageTool gesendet.', 'Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung &amp; Widerspruch sowie auf Beschwerde bei der österreichischen Datenschutzbehörde (<a href="https://www.dsb.gv.at" target="_blank" rel="noopener">dsb.gv.at</a>).'].forEach(t=>{const p=document.createElement("p");p.className="tline";p.innerHTML=t;B.appendChild(p);});}
  const vm=document.querySelector('meta[name="app-version"]');if(vm){const v=document.createElement("p");v.className="tline";v.textContent="Version "+vm.content;B.appendChild(v);}
  
  function open(){if($("setpop").hidden){navPush("sets");$("setpop").hidden=false;const top=()=>{$("setb").scrollTop=0;};top();requestAnimationFrame(top);[60,250,700].forEach(ms=>setTimeout(top,ms));}}
  function close(){$("setpop").hidden=true;}
  $("cogb").onclick=open;
  $("setx").onclick=()=>{if(navState()==="sets")history.back();else close();};
  window.closeSetPop=close;
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("setpop").hidden)$("setx").click();});})();
/* which page are we in: the last bar that has left the bottom stack */
const isUp=b=>{const r=b.getBoundingClientRect(),R=SC.getBoundingClientRect();return r.bottom<R.bottom-parseFloat(b.style.bottom)-3;};
let BARS_PC=0;function curBar(){if(!BARS_PC){BARS_PC=1;BARS.forEach((b,k)=>b.setAttribute("data-pc",k%6));}let c=-1;BARS.forEach((b,k)=>{if(isUp(b))c=k;});const top0=SC.getBoundingClientRect().top;BARS.forEach((b,k)=>b.classList.toggle("on",k===c||(isUp(b)&&b.getBoundingClientRect().top>top0+parseFloat(b.style.top)+2)));HBODY.classList.toggle("inpg",c>=0);document.body.classList.toggle("introOn",c<0&&(!SC||SC.scrollTop<60));}
/* white backing behind both stacks, so no page shows through the empty half of a row */
function backs(){const R=SC.getBoundingClientRect();let tb=R.top,bt=R.bottom;
  BARS.forEach(b=>{const r=b.getBoundingClientRect(),t=parseFloat(b.style.top),bo=parseFloat(b.style.bottom);const st=r.top<=R.top+t+.5;b.classList.toggle('stt',st);if(st)tb=Math.max(tb,r.bottom);if(r.bottom>=R.bottom-bo-.5)bt=Math.min(bt,r.top);});
  $("sbt").style.top="0px";$("sbt").style.height=Math.max(0,tb-R.top)+"px";$("sbb").style.top=(bt-R.top)+"px";$("sbb").style.height=Math.max(0,R.bottom-bt)+"px";
  HBODY.classList.toggle("tstk",tb>R.top+1);HBODY.classList.toggle("bstk",bt<R.bottom-1);}
/* the last page can always scroll up into place */
function lastFit(){const H=SC.clientHeight,n=PAGES.length;
  /* the title page fills the screen: all six bars wait together at the bottom */
  $("p-title").style.minHeight=Math.max(300,H-ROWS*HB-15)+"px";
  /* every section is at least one screen: when it has arrived under its bar, the next bar still waits in its place at the bottom */
  PAGES.forEach((p,i)=>{const r=i>>1,next=i+1<n?((i+1)>>1):null;
    p.style.minHeight=(next===null?Math.max(0,H-ROWS*HB+1):0)+"px";});if(typeof capAll==="function")capAll();}
/* every section at most one screen (Steuart, 31 Oct): longer ones are cut at a row boundary, and a "mehr" row (⊕) opens the rest; "weniger" closes it again */
const MINUS='<svg class="pl" viewBox="-12 -12 24 24" aria-hidden="true"><circle class="c" r="8"/><path d="M-3.8 1.6L0 -2.4L3.8 1.6"/></svg>';
const CAPSKIP=new Set(["p-home"]);const CAPATOM=".hi,.qt,.rwi,a,button,li,p,h3,h4,label,input,select,img,svg,.tlw,.tls,.wchips,.box,.nt>div,.rows>div,.qsec";
/* free height under the section's bar: bars of later rows wait at the bottom, and so does the right-hand partner of a left-hand section */
function capAvail(i){return SC.clientHeight-(i*HB+24)-(SECS.length-1-i)*HB;}
function capOne(P,i){if(CAPSKIP.has(P.id))return;let m=P.nextElementSibling;
  if(!m||!m.classList.contains("mrow")){m=document.createElement("button");m.type="button";m.className="mrow capm "+P.id;P.after(m);
    m.onclick=()=>{const open=P.dataset.more!=="1";P.dataset.more=open?"1":"";capOne(P,i);if(!open)SC.scrollTo({top:secTop(i),behavior:"auto"});};}
  const name=SECS[i][1],av=capAvail(i)-44;P.style.maxHeight="";P.style.overflow="";
  m.style.minHeight="";if(P.scrollHeight<=av+46){m.hidden=true;return;}m.hidden=false;
  if(P.dataset.more==="1"){m.setAttribute("aria-label","Weniger "+name);m.innerHTML=MINUS+'<span class="mt"><span class="l1"><span class="cvt">weniger</span> <b>'+esc(name)+'</b></span></span>';dedupLine(m);return;}
  const T=P.getBoundingClientRect().top,R=e=>{const r=e.getBoundingClientRect();return [r.top-T,r.bottom-T];};
  const atoms=[...P.querySelectorAll(CAPATOM)].filter(e=>!e.closest("svg")||e.tagName==="svg").map(R).filter(r=>r[1]>r[0]);
  const leaves=[...P.querySelectorAll("*")].filter(e=>!e.children.length&&!e.closest("svg")).map(R).filter(r=>r[1]>r[0]);
  const all=atoms.concat(leaves),cands=all.map(r=>r[1]).concat(all.map(r=>r[0])).filter(y=>y<=av).sort((a,b)=>b-a);
  let y=av;for(const c of cands){if(!all.some(r=>r[0]<c-1&&r[1]>c+1)){y=c;break;}}
  /* never end on a lone heading */
  P.querySelectorAll("h3,h4").forEach(h=>{const r=R(h);if(r[1]<=y+1&&y-r[1]<14)y=Math.min(y,r[0]-4);});
  y=Math.max(60,Math.min(av,Math.ceil(y)));
  /* measure what is hidden before changing any style (scroll anchoring moves things afterwards) */
  const hid=[...P.querySelectorAll("h3,h4")].filter(h=>R(h)[0]>=y).map(h=>h.textContent.trim()).filter(Boolean),rows=[...P.querySelectorAll(".hi,.qt")].filter(e=>R(e)[0]>=y).length;
  P.style.maxHeight=y+"px";P.style.overflow="hidden";P.style.minHeight="0px";m.style.minHeight="";
  const hint=hid.length?hid.slice(0,3).join(" · ")+(hid.length>3?" …":""):rows?"+"+rows+" weitere":"";m.setAttribute("aria-label","Mehr "+name+(hint?": "+hint:""));m.innerHTML=PLUS+'<span class="mt"><span class="l1"><span class="cvt">mehr</span> <b>'+esc(name)+'</b></span>'+(hint?'<small>'+esc(hint)+'</small>':'')+'</span>';dedupLine(m);}
