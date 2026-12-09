function mount(){if(!P.opts.length)newOpts();draw();}
return{mount};})();
const _tgP=theoGallery;theoGallery=function(){_tgP();if(T==="pfall")PNEW.mount();};
/* ---------- Sehen · Fälle: Artikel, Präpositionen, Roller ---------- */
const SVA=[
[["der","das","die","die"],["den","das","die","die"],["dem","dem","der","den"],["des","des","der","der"]],
[["ein","ein","eine","–"],["einen","ein","eine","–"],["einem","einem","einer","–"],["eines","eines","einer","–"]],
[["kein","kein","keine","keine"],["keinen","kein","keine","keine"],["keinem","keinem","keiner","keinen"],["keines","keines","keiner","keiner"]]];
const SVAN=["der","ein","kein · mein"];
const SVAI=[
[["Gebrauch","Nur das Maskulinum ändert sich: der → den"],["Signale","Plural = wie Femininum, außer im Dativ: den"],["Achtung","der = NOM m · DAT f · GEN f + Pl."]],
[["Gebrauch","Endungen: -en, -em, -er, -es"],["Signale","Neutrum: NOM = AKK: ein Kind"],["Achtung","Kein Plural: man sagt keine / ohne Artikel"]],
[["Gebrauch","kein, mein, dein: wie ein"],["Signale","Auch im Plural: keine, meine, deine"],["Achtung","Dativ Plural: keinen Kindern (+n)"]]];
const SVQ={
A:{n:"Akkusativ",c:"#f0be83",l:["bis","durch","für","gegen","ohne","um"],
 s:{bis:["Ich bleibe {bis} [nächsten Montag]."],durch:["Wir gehen {durch} [den Park]."],"für":["Ich kaufe Blumen {für} [meine Mutter]."],gegen:["Er läuft {gegen} [die Wand]."],ohne:["Sie geht {ohne} [ihren Hund]."],um:["Wir sitzen {um} [den Tisch]."]},
 i:[["Gebrauch","Nur das Maskulinum ändert sich: den"],["Signale","FUDGEBO: für um durch gegen bis ohne"],["Achtung","entlang steht nach dem Nomen: den Fluss entlang"]]},
D:{n:"Dativ",c:"#c3ccfc",l:["ab","aus","außer","bei","gegenüber","mit","nach","seit","von","zu"],
 s:{ab:["{Ab} [dem ersten Mai] ist geschlossen."],aus:["Er kommt {aus} [dem Haus]."],"außer":["Alle kommen {außer} [dem Chef]."],bei:["Ich wohne {bei} [meiner Tante]."],"gegenüber":["Das Café liegt {gegenüber} [dem Bahnhof]."],mit:["Ich fahre {mit} [dem Bus]."],nach:["{Nach} [der Arbeit] gehe ich heim."],seit:["Ich lerne {seit} [einem Jahr] Deutsch."],von:["Das Buch ist {von} [der Lehrerin]."],zu:["Wir fahren {zu} [meinen Eltern]."]},
 i:[["Gebrauch","aus bei mit nach seit von zu = DAT"],["Signale","Das Nomen im Plural bekommt -n: mit den Kindern"],["Achtung","zu + dem = zum · bei + dem = beim"]]},
W:{n:"Wechsel",c:"linear-gradient(90deg,#f0be83 50%,#c3ccfc 50%)",l:["an","auf","hinter","in","neben","über","unter","vor","zwischen"],
 s:{an:["Das Bild hängt {an} [der Wand].","Ich hänge das Bild {an} [die Wand]."],auf:["Das Buch liegt {auf} [dem Tisch].","Ich lege das Buch {auf} [den Tisch]."],hinter:["Das Auto steht {hinter} [dem Haus].","Ich fahre das Auto {hinter} [das Haus]."],in:["Ich bin {in} [der Küche].","Ich gehe {in} [die Küche]."],neben:["Die Lampe steht {neben} [dem Sofa].","Ich stelle die Lampe {neben} [das Sofa]."],"über":["Die Lampe hängt {über} [dem Tisch].","Ich hänge die Lampe {über} [den Tisch]."],unter:["Die Katze liegt {unter} [dem Bett].","Die Katze kriecht {unter} [das Bett]."],vor:["Der Wagen steht {vor} [der Tür].","Ich stelle den Wagen {vor} [die Tür]."],zwischen:["Der Stuhl steht {zwischen} [den Fenstern].","Ich stelle den Stuhl {zwischen} [die Fenster]."]},
 i:[["Gebrauch","Wo? → DAT · Wohin? → AKK"],["Signale","stehen, liegen, sitzen → Wo?"],["Achtung","stellen, legen, setzen → Wohin?"]]},
G:{n:"Genitiv",c:"#a98ae0",l:["anstatt","außerhalb","diesseits","innerhalb","jenseits","oberhalb","trotz","unterhalb","während","wegen"],
 s:{anstatt:["{Anstatt} [des Autos] nehme ich das Rad."],"außerhalb":["Er wohnt {außerhalb} [der Stadt]."],diesseits:["{Diesseits} [des Flusses] liegt das Dorf."],innerhalb:["{Innerhalb} [einer Woche] ist es fertig."],jenseits:["{Jenseits} [der Grenze] beginnt Ungarn."],oberhalb:["{Oberhalb} [des Dorfes] steht eine Kirche."],trotz:["{Trotz} [des Regens] gehen wir spazieren."],unterhalb:["{Unterhalb} [der Brücke] liegt ein Café."],"während":["{Während} [des Films] schläft er ein."],wegen:["{Wegen} [des Wetters] bleiben wir zu Hause."]},
 i:[["Gebrauch","Formell und schriftlich: verlangt den Genitiv"],["Signale","Gesprochen: wegen dem Wetter (DAT)"],["Achtung","maskulines / neutrales Nomen nimmt -(e)s"]]}};

/* Wechsel-Roller: pro Präposition Rahmensatz (Wo?/Wohin?) und vier Nomen m / f / n / Plural */
const SVWN={
an:["Das Bild hängt {an} [NP].","Ich hänge das Bild {an} [NP].",["Schrank","Wand","Fenster","Wände"]],
auf:["Das Buch liegt {auf} [NP].","Ich lege das Buch {auf} [NP].",["Tisch","Bank","Sofa","Stühle"]],
hinter:["Das Auto steht {hinter} [NP].","Ich fahre das Auto {hinter} [NP].",["Baum","Garage","Haus","Bäume"]],
in:["Ich bin {in} [NP].","Ich gehe {in} [NP].",["Garten","Küche","Zimmer","Räume"]],
neben:["Die Lampe steht {neben} [NP].","Ich stelle die Lampe {neben} [NP].",["Schrank","Tür","Sofa","Stühle"]],
"über":["Die Lampe hängt {über} [NP].","Ich hänge die Lampe {über} [NP].",["Tisch","Couch","Bett","Tische"]],
unter:["Die Katze liegt {unter} [NP].","Die Katze kriecht {unter} [NP].",["Tisch","Bank","Bett","Stühle"]],
vor:["Der Wagen steht {vor} [NP].","Ich stelle den Wagen {vor} [NP].",["Baum","Tür","Haus","Bäume"]],
zwischen:["Der Stuhl steht {zwischen} [NP] und der Tür.","Ich stelle den Stuhl {zwischen} [NP] und die Tür.",["Tisch","Wand","Sofa","Tische"]]};
function svWS(w,wo,n){const d=SVWN[w];let no=d[2][n];if(!wo&&n===3&&!/[ns]$/.test(no))no+="n";return d[wo?1:0].replace("[NP]","["+SVW[n][wo?1:2]+" "+no+"]");}
function svSub(){const V=[["bsp","Sätze"],["bau","Satz bauen"],["a","Artikel"],["p","Präp."],["r","Roller"]],cur=SNEW.view();
 return '<div class="snctl snans"><div class="snc1 rich" style="flex:1"><label class="snl3" for="snans">Ansicht</label><div class="disp">'+V.filter(x=>x[0]==cur).map(x=>'<b>'+x[1]+'</b>').join('')+'</div><select id="snans">'+V.map(x=>'<option value="'+x[0]+'"'+(x[0]==cur?' selected':'')+'>'+x[1]+'</option>').join('')+'</select></div></div>';}
document.addEventListener("change",e=>{if(e.target&&e.target.id==="snans")SNEW.setView(e.target.value);});
function svFmt(t){return t.replace(/\{([^}]+)\}/g,(m,a)=>SVG_(a)).replace(/\[([^\]]+)\]/g,(m,a)=>SVY_(a));}
function svInfoH(t,fill,rows){return '<div class="svb svti" style="background:'+fill+'">'+esc(t)+'</div>'+rows.map(r=>'<div class="svr"><span>'+r[0]+'</span><span>'+esc(r[1])+'</span></div>').join('');}
function svTiles(g){const used=g.map(r=>r.map(()=>0)),T=[];
  for(let r=0;r<4;r++)for(let c=0;c<4;c++){if(used[r][c])continue;const w=g[r][c];let c2=c,r2=r;
    while(c2+1<4&&!used[r][c2+1]&&g[r][c2+1]===w)c2++;
    outer:while(r2+1<4){for(let k=c;k<=c2;k++)if(used[r2+1][k]||g[r2+1][k]!==w)break outer;r2++;}
    for(let i=r;i<=r2;i++)for(let k=c;k<=c2;k++)used[i][k]=1;T.push({w,r,c,r2,c2,a:(r2-r+1)*(c2-c+1)});}
  return T;}
function svAdj(a,b){const ro=a.r<=b.r2&&b.r<=a.r2,co=a.c<=b.c2&&b.c<=a.c2;return (ro&&(a.c2+1===b.c||b.c2+1===a.c))||(co&&(a.r2+1===b.r||b.r2+1===a.r));}
function svArtH(){const t=SV.at,g=SVA[t],tl=svTiles(g),fl=SVCFG.k.fills,cs=["NOM","AKK","DAT","GEN"];
  let h='<div class="svg" style="--n:3">'+SVAN.map((n,i)=>'<span role="button" tabindex="0" class="svb svo fr'+(t===i?' on':'')+'" data-at="'+i+'">'+n+'</span>').join('')+'</div><div style="height:6px"></div><div class="sag">';
  h+=["MASK","NEUT","FEM","PLUR"].map((x,c)=>'<span class="svb svl cc" style="grid-row:1;grid-column:'+(c+2)+'">'+x+'</span>').join('');
  h+=cs.map((x,r)=>'<span class="svb svl" style="grid-row:'+(r+2)+';grid-column:1;background:'+fl[r]+'">'+x+'</span>').join('');
  tl.forEach((q,i)=>{let top=q.r===0,left=q.c===0;
    if(q.r>0)for(let k=q.c;k<=q.c2;k++)if(g[q.r-1][k]!==q.w)top=true;
    if(q.c>0)for(let k=q.r;k<=q.r2;k++)if(g[k][q.c-1]!==q.w)left=true;
    const lay=[];if(top)lay.push("var(--df) left top/100% 1px no-repeat");if(left)lay.push("var(--dfv) left top/1px 100% no-repeat");
    const lab=!tl.some((u,j)=>j!==i&&u.w===q.w&&svAdj(q,u)&&(u.a>q.a||(u.a===q.a&&j<i))),dash=q.w==="–";
    h+='<span'+(dash?' class="sat nn"':' role="button" tabindex="0" class="sat'+(q.w.length>5?' lg':'')+(q.w===SV.aw?' on':'')+'" data-w="'+q.w+'"')+' style="grid-row:'+(q.r+2)+'/span '+(q.r2-q.r+1)+';grid-column:'+(q.c+2)+'/span '+(q.c2-q.c+1)+';background:'+(lay.join(",")||"none")+'">'+(lab?q.w:"")+'</span>';});
  return h+'</div><div class="svi" id="svi">'+svInfoH(["Bestimmter Artikel","Unbestimmter Artikel","kein · mein · dein"][t],"#ededeb",SVAI[t])+'</div>';}
function svPrepH(){const chip=(k,w)=>'<span role="button" tabindex="0" class="svb svk fr svw" data-g="'+k+'" data-w="'+w+'">'+w+'</span>';
  let h='<div class="svg" style="--n:3">'+[["A","Akkusativ"],["W","Wechsel"],["D","Dativ"]].map(x=>'<span class="svb svbn" style="background:'+SVQ[x[0]].c+'">'+x[1]+'</span>').join('')+'</div><div class="svg spc" style="--n:3;margin-top:3px">';
  ["A","W","D"].forEach(k=>{h+='<div class="spcol">'+SVQ[k].l.map(w=>chip(k,w)).join('')+'</div>';});
  return h+'</div><div class="svg" style="--n:1;margin-top:8px"><span class="svb svbn" style="background:'+SVQ.G.c+'">Genitiv</span></div><div class="svg" style="--n:4;margin-top:3px">'+SVQ.G.l.map(w=>chip("G",w)).join('')+'</div><div class="svx" id="svx"></div>';}
function svRollH(){const R=SV.rl,q=SVQ[R.g];
  let h='<div class="svg" style="--n:4">'+[["A","AKK"],["D","DAT"],["W","Wechsel"],["G","GEN"]].map(x=>'<span role="button" tabindex="0" class="svb svo fr'+(R.g===x[0]?' on':'')+'" data-rg="'+x[0]+'"'+(R.g===x[0]?' style="background:'+SVQ[x[0]].c+'"':'')+'>'+x[1]+'</span>').join('')+'</div>';
  h+=R.g==="W"?'<div class="svg" id="svrw" style="--n:2;margin-top:3px">'+["Wo? · Dativ","Wohin? · Akkusativ"].map((x,i)=>'<span role="button" tabindex="0" class="svb svo fr'+(R.wo===i?' on':'')+'" data-rw="'+i+'"'+(R.wo===i?' style="background:'+(i?"#f0be83":"#c3ccfc")+'"':'')+'>'+x+'</span>').join('')+'</div><div class="svg" id="svrn" style="--n:4;margin-top:3px">'+["der","die","das","Plural"].map((x,i)=>'<span role="button" tabindex="0" class="svb svo fr'+(R.n===i?' on':'')+'" data-rn="'+i+'">'+x+'</span>').join('')+'</div>'
    :'<div class="svg" style="--n:1;margin-top:3px"><span class="svb svbn" style="background:'+q.c+'">immer '+q.n+'</span></div>';
  h+='<div class="svg" id="svc" style="--n:5;margin-top:8px">'+q.l.map((w,i)=>'<span role="button" tabindex="0" class="svb svk fr svw" data-i="'+i+'">'+w+'</span>').join('')+'</div>';
  return h+'<div class="svt" id="svt"></div><div class="svi" id="svi"></div>';}
function renderSehenX(){const th=$("theo"),kp=SV.kp;
  let h='<div class="sv" id="sv"><div class="svg svtg" style="--n:2"><span role="button" tabindex="0" class="svb svo fr" data-tab="t">Zeiten</span><span role="button" tabindex="0" class="svb svo fr on" data-tab="k">Fälle</span></div><div class="sn">'+svSub()+'</div><div style="height:6px"></div>';
  h+='<div class="sn"><div class="snc snant">'+(kp==="a"?"Antippen · gleiche Formen leuchten":kp==="p"?"Antippen":"Wischen · antippen")+'</div></div>';
  h+=kp==="a"?svArtH():kp==="p"?svPrepH():svRollH();
  h+='</div>';
  th.innerHTML=h;const root=$("sv");svGlue();requestAnimationFrame(svGlue);let pg=()=>false;
  if(kp==="a"){pg=b=>{if(b.dataset.at!==undefined){SV.at=+b.dataset.at;const g=SVA[SV.at];if(!g.some(r=>r.includes(SV.aw)))SV.aw=g[0][0];renderSehenX();return true;}
    if(b.dataset.w){SV.aw=b.dataset.w;root.querySelectorAll(".sat").forEach(x=>x.classList.toggle("on",x.dataset.w===SV.aw));return true;}return false;};}
  if(kp==="p"){const fill=()=>{const P=SV.pp,q=SVQ[P.g],s=q.s[P.w];let x='<div class="svb svti" style="background:'+q.c+'">'+esc(P.w)+' + '+q.n+'</div><div class="svq">';
      x+=P.g==="W"?'<span>Wo? · Dativ</span><p class="svs">'+svFmt(s[0])+'</p><span>Wohin? · Akkusativ</span><p class="svs">'+svFmt(s[1])+'</p>':'<p class="svs">'+svFmt(s[0])+'</p>';
      $("svx").innerHTML=x+'</div>';
      root.querySelectorAll(".svw").forEach(c=>{const on=c.dataset.g===P.g&&c.dataset.w===P.w;c.classList.toggle("on",on);c.style.background=on?SVQ[c.dataset.g].c:"";});};
    fill();pg=b=>{if(b.dataset.w&&b.dataset.g){SV.pp={g:b.dataset.g,w:b.dataset.w};fill();return true;}return false;};}
  if(kp==="r"){const R=SV.rl,q=SVQ[R.g],L=q.l,trk=$("svt"),chips=$("svc"),info=$("svi");if(R.i>=L.length)R.i=0;
    const cw=()=>{const c=trk.querySelector(".svcol");return c?c.offsetWidth:1;};
    const sent=w=>R.g==="W"?svFmt(svWS(w,R.wo,R.n)):svFmt(q.s[w][0]);
    const marks=i=>{R.i=i;trk.querySelectorAll(".svcol").forEach((c,k)=>c.classList.toggle("on",k===i));
      const fill=R.g==="W"?(R.wo?"#f0be83":"#c3ccfc"):q.c,cn=R.g==="W"?(R.wo?"Akkusativ":"Dativ"):q.n;
      chips.querySelectorAll(".svk").forEach(c=>{const on=+c.dataset.i===i;c.classList.toggle("on",on);c.style.background=on?fill:"";});
      info.innerHTML=svInfoH(L[i]+" + "+cn,fill,q.i);};
    const cols=()=>{trk.innerHTML='<div class="svp"></div>'+L.map(w=>'<div class="svcol"><p class="svs">'+sent(w)+'</p></div>').join('')+'<div class="svp"></div>';marks(R.i);};
    const go=(i,sm)=>trk.scrollTo({left:i*cw(),behavior:sm?"smooth":"auto"});
    cols();let raf=0;
    trk.addEventListener("scroll",()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const i=Math.max(0,Math.min(L.length-1,Math.round(trk.scrollLeft/cw())));if(i!==R.i)marks(i);});});
    pg=b=>{if(b.dataset.rg){R.g=b.dataset.rg;R.i=0;renderSehenX();return true;}
      if(b.dataset.rw!==undefined){R.wo=+b.dataset.rw;root.querySelectorAll("[data-rw]").forEach(x=>{const on=+x.dataset.rw===R.wo;x.classList.toggle("on",on);x.style.background=on?(+x.dataset.rw?"#f0be83":"#c3ccfc"):"";});cols();go(R.i,false);return true;}
      if(b.dataset.rn!==undefined){R.n=+b.dataset.rn;root.querySelectorAll("[data-rn]").forEach(x=>x.classList.toggle("on",+x.dataset.rn===R.n));cols();go(R.i,false);return true;}
      if(b.dataset.i!==undefined){const i=+b.dataset.i;marks(i);go(i,true);return true;}return false;};
    requestAnimationFrame(()=>requestAnimationFrame(()=>go(R.i,false)));}
  root.addEventListener("click",e=>{const b=e.target.closest("[role=button]");if(!b||!root.contains(b))return;
    if(b.dataset.kp){SV.kp=b.dataset.kp;renderSehen();return;}
    if(b.dataset.tab){SV.tab=b.dataset.tab;renderSehen();return;}
    pg(b);});
  root.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.getAttribute("role")==="button"){e.preventDefault();e.target.click();}});}
document.querySelectorAll("#sehb .sehk[data-sv]").forEach(b=>{const go=e=>{const sg=e&&e.target&&e.target.closest&&e.target.closest("s");SV.tab=b.dataset.sv;SV.kp="s";if(sg&&sg.dataset.i!==undefined)SV.cur[SV.tab]=+sg.dataset.i;openTopic("sehen");};b.addEventListener("click",go);b.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go();}});});
(()=>{const b=$("goArtH");if(!b)return;const go=()=>{openTopic("art");setMode("game");};b.addEventListener("click",go);b.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go();}});})();
/* ---------- navigation ---------- */
let T=null,mode="learn",idx=0,self=false,caseMode="wo",gi=0,MC=null;
function openTopic(t){navPush("topic");{const nb=$("artNbar");if(nb)nb.hidden=true;}T=t;idx=0;gi=0;MC=null;$("home").hidden=true;$("topic").hidden=false;
  $("ttl").textContent=TOPICS.find(x=>x.t===t).n;$("seg").hidden=t==="test"||t==="links"||t==="write"||t==="lueck"||t==="sehen";setMode(t==="test"?"game":(t==="links"||t==="write"||t==="lueck"||t==="sehen")?"theo":"learn");}
function goHome(){TESTLV=null;ERRMODE=false;document.querySelector(".app").classList.remove("typ");closePop();delete document.querySelector(".app").dataset.mode;$("topic").hidden=true;$("home").hidden=false;renderHome();}
/* the Start button (house) goes back to the title page; the phone's back button returns to where you were */
$("back").onclick=()=>{if(navState()==="topic")history.back();else goHome();setTimeout(()=>{if(window.chBack)chBack();else{$("hscroll").scrollTop=0;typeof enterMap==="function"&&enterMap();}},90);};
$("tmr").onclick=()=>{store.timer=!store.timer;save();renderHome();};
$("ahp").onclick=()=>{store.arthelp=!store.arthelp;save();renderHome();};
function setMode(m){closePop();mode=m;if(m!=="game")document.querySelector(".app").classList.remove("typ");document.querySelector(".app").dataset.mode=m;$("mLearn").setAttribute("aria-pressed",m==="learn");$("mGame").setAttribute("aria-pressed",m==="game");$("mTheo").setAttribute("aria-pressed",m==="theo");
  const th=m==="theo";$("theo").hidden=!th;$("lg").hidden=th;$("stage").hidden=th;$("panel").hidden=th;
  if(m==="game"){gi=0;MC=null;}if(T&&T!=="test"&&T!=="links"&&T!=="write"&&T!=="lueck"&&T!=="sehen"){store.last={t:T,m};save();}tabarUpd();render();}
/* arrow bar at the foot of a topic page: on to the next mode; after the last one (or where there is only one) back to the title page */
function tabarUpd(){const b=$("tNext");if(!b)return;const nx=$("seg").hidden?null:mode==="learn"?"Spiel":mode==="game"?"Theorie":null;
  $("tnw").textContent=nx||(window.chName?chName():"Start");b.classList.toggle("zur",!nx&&T==="sehen");b.setAttribute("aria-label",nx?"weiter zu "+nx:"zurück zu "+(window.chName?chName():"Start"));}
$("tNext").onclick=()=>{if(!$("seg").hidden){if(mode==="learn")return setMode("game");if(mode==="game")return setMode("theo");}$("back").onclick();};
$("mLearn").onclick=()=>setMode("learn");$("mTheo").onclick=()=>setMode("theo");$("mGame").onclick=()=>setMode("game");
const TH={satz:()=>TH_SATZ+srcCard("satz"),prep:()=>TH_PREP+srcCard("prep"),art:()=>TH_ART+ownHTML()+srcCard("art"),pron:()=>TH_PRON+srcCard("pron"),gen:()=>TH_GEN+srcCard("gen"),fall:()=>TH_FALL+srcCard("fall"),adj:()=>TH_ADJ+srcCard("adj"),links:()=>TH_LINKS};

/* ---------- "Warum?": the story behind each rule, the first Lernen card of every topic ---------- */
const WHY={"neg": ["nicht = ni + wiht", "Althochdeutsch, um 800", "Warum endet nicht auf -t?", "Im Althochdeutschen bedeutete niwiht „nicht ein Ding“ – es ist dasselbe Wort wie englisch „not a whit“. Früher kam noch ein zweites ni dazu, ähnlich wie im Französischen bei ne … pas; das kleine ni fiel weg, und nicht übernahm die ganze Aufgabe. kein folgt derselben Idee: ni + ein, „nicht ein“."], "art": ["das Mädchen", "Mark Twain, 1880", "Warum ist ein Mädchen sächlich?", "Wegen -chen, nicht wegen des Mädchens: Jedes Wort auf -chen und -lein ist sächlich, was es auch bedeutet. Twain beklagte, im Deutschen habe ein junges Mädchen kein Geschlecht, eine Rübe aber schon. Das Genus gehört zum Wort, nicht zur Sache: der Löffel, die Gabel, das Messer."], "fall": ["se · þone · þæm", "Altenglisch: der · den · dem", "Warum hat das Deutsche noch vier Fälle?", "Das Englische hatte sie früher auch: Altenglisch sagte se, þone, þæm für „der“. Das Englische hat die Endungen verloren und verlässt sich auf die Wortstellung; übrig sind nur he/him und who/whom. Das Deutsche hat sie im Artikel behalten – deshalb ist Den Plan zeichnet der Architekt völlig klar."], "gen": ["Der Dativ ist dem Genitiv sein Tod", "Bastian Sick, 2004", "Stirbt der Genitiv?", "Gesprochen weicht er zurück: wegen dem Regen, das Auto von meinem Bruder. Bastian Sicks Bestseller macht den Witz sogar in der „falschen“ Grammatik. In Texten ist er sehr lebendig, und in festen Wendungen lebt er weiter: eines Tages, meines Wissens, guten Mutes."], "adj": ["stark · schwach", "Jacob Grimm, Deutsche Grammatik, 1819", "Warum ändern sich die Endungen?", "Jacob Grimm nannte die zwei Gruppen von Endungen stark und schwach. Die Regel dahinter ist Sparsamkeit: Ein Wort muss den Fall zeigen. Zeigt der oder dem ihn schon, nimmt das Adjektiv das schwache -e oder -en. Zeigt ihn nichts, übernimmt das Adjektiv die Aufgabe selbst: frischer Kaffee."], "konn": ["weil ich hab keine Zeit", "gesprochenes Deutsch", "Warum sagen Leute weil mit dem Verb an zweiter Stelle?", "In der gesprochenen Sprache nähert sich weil dem denn an: „weil ich hab keine Zeit“, mit einer kleinen Pause nach weil, ist heute üblich. In der Schrift und in der Prüfung ist es weiterhin falsch. Die Regel zum Merken: weil, dass, ob, wenn schicken das Verb ans Ende; und, aber, oder, denn nicht."], "rel": ["der Mann, der dort steht", "aus dem alten Zeigwort der", "Warum sehen Relativpronomen wie Artikel aus?", "Sie sind aus dem alten Zeigwort der, „jener“, entstanden. Der Mann, der dort steht, heißt wörtlich: „der Mann – jener steht dort“. Nur dessen, deren und denen zeigen, dass sie etwas Eigenes sind: Genitiv und Dativ Plural haben längere Formen bekommen."], "perf": ["ich bin gegangen", "Präteritumschwund", "Warum benutzt man in Österreich kaum das Präteritum?", "Im Süden des deutschen Sprachraums – Bayern, Österreich, Schweiz – ist das Präteritum in den letzten Jahrhunderten aus der gesprochenen Sprache fast verschwunden; im Schweizerdeutschen fehlt es praktisch ganz. Man sagt ich bin gegangen, nicht ich ging. Nur war, hatte und die Modalverben bleiben. Im Norden und in der Schriftsprache lebt das Präteritum."], "vprep": ["warten auf · Angst vor", "feste Paare", "Warum auf und nicht für?", "Diese Präpositionen sind durch die Geschichte festgelegt, nicht durch Logik. Das Deutsche denkt oft räumlich: warten auf (man blickt darauf zu), Angst vor (es steht vor einem), denken an (man berührt es in Gedanken). Lerne Verb und Präposition wie ein Wort."], "pass": ["Hier wird getanzt.", "ein Passiv ohne Subjekt", "Was kann das deutsche Passiv, das das Englische nicht kann?", "Das Deutsche kann ein Passiv ganz ohne Subjekt bilden: Hier wird nicht geraucht. Sonntags wird gearbeitet. Das Englische braucht „there is no smoking here“. Es nennt eine Tätigkeit, ohne zu sagen, wer sie ausführt – sehr nützlich für Regeln, Berichte und Baubeschreibungen."], "k2": ["ich hülfe · ich stürbe", "die alten Formen", "Warum sagen alle würde?", "Der alte Konjunktiv II vieler Verben sieht aus wie die Vergangenheit oder klingt altmodisch: ich hülfe, ich stürbe, ich würfe. Deshalb weicht man auf würde + Infinitiv aus. Einige kurze Formen sind lebendig geblieben und werden täglich benutzt: wäre, hätte, könnte, müsste, sollte, wüsste, käme, ginge."], "k1": ["Er sagte, er sei krank.", "die Sprache der Nachrichten", "Warum sagen die Nachrichten er sei?", "Der Konjunktiv I kennzeichnet die indirekte Rede: Der Sprecher gibt weiter, was jemand gesagt hat, ohne dafür zu bürgen. Journalisten halten damit Abstand – er sei krank heißt: Er sagt, er sei krank. Im Alltag nimmt man stattdessen den Indikativ oder würde."], "nvv": ["zur Anwendung kommen", "Kanzleisprache", "Warum sagen Behörden zur Anwendung kommen?", "Seit den Kanzleien des späten Mittelalters liebt das Amtsdeutsch Nomen: ein Nomen plus ein fast leeres Verb wie kommen, stellen, nehmen. zur Anwendung kommen heißt einfach angewendet werden. Es klingt förmlich und genau – gut in Briefen und Berichten, anstrengend, wenn man es übertreibt."], "tekamolo": ["TE · KA · MO · LO", "eine Eselsbrücke aus dem DaF-Unterricht", "Ist TEKAMOLO eine Regel?", "Es ist eine Gedächtnisstütze, kein Gesetz. Es beschreibt die neutrale Reihenfolge, die du immer verwenden kannst. Muttersprachler verschieben Teile zur Betonung: Je neuer oder wichtiger die Information, desto weiter hinten steht sie. Lerne TEKAMOLO als sicheren Standard und beobachte dann, wie echte Texte davon abweichen."], "nom": ["Donaudampfschifffahrt", "Mark Twain, 1880", "Warum liebt das Deutsche lange Nomen?", "Das Deutsche klebt Wörter zusammen: ein Wort für eine ganze Wendung. Twain scherzte, manche deutschen Wörter seien so lang, dass sie eine Perspektive hätten. Der Nominalstil packt einen Satz in ein Nomen: die Planung des Neubaus statt dass man den Neubau plant."], "praes": ["er reiste … ab", "Mark Twain, 1880", "Warum läuft die Vorsilbe ans Ende?", "Ein trennbares Verb besteht aus einem Verb und einem kleinen Adverb, und im Hauptsatz wartet das Adverb am Ende der Verbklammer. Twain machte sich über einen Roman lustig, in dem der Held packt, Mutter und Schwestern küsst und erst viele Wörter später endlich „reiste … ab“. Das Gute daran: Am Ende eines deutschen Satzes wartet immer eine Überraschung."]};
/* ===== Modalverben (30 Oct) ===== */
GT.modal={name:"Modalverben",badge:"Modalverb",tip:"Modalverb an Position 2, Infinitiv am Ende – ohne zu. ich und er haben dieselbe Form: ich kann, er kann.",src:["dudenk","dg20","grammis"],
 lg:'<span><b class="wt v lgk">Verb</b> Satzklammer</span><span><b class="wt ng lgk">nicht</b> Verneinung</span>',
 cards:[
 {b:"Satzklammer",st:D("Ich~s|muss~v|morgen|den Plan~a|zeichnen~v|.~p","1-4a:Modalverb … Infinitiv"),tx:"Modalverb an Position 2, Infinitiv am Ende",gt:"Das Modalverb wird konjugiert; das Vollverb wartet am Ende als einfacher Infinitiv, <b>ohne zu</b>: Ich muss den Plan zeichnen.",say:"Ich muss morgen den Plan zeichnen."},
 {b:"Formen",st:D("Er~s|kann~v|gut|zeichnen~v|.~p","1-3a:er kann – ohne -t"),tx:"ich kann · er kann – keine Endung",gt:"ich und er/sie/es haben dieselbe Form und keine Endung. Die meisten wechseln den Vokal im Singular: können → <b>kann</b>, dürfen → <b>darf</b>, müssen → <b>muss</b>, wollen → <b>will</b>, mögen → <b>mag</b>. Nur sollen behält sein o.",say:"Er kann gut zeichnen."},
 {b:"nicht müssen",st:D("Du~s|musst~v|das|nicht~ng|machen~v|.~p","1-4a:nicht müssen"),tx:"nicht müssen ≠ nicht dürfen",gt:"<b>Du musst nicht</b> = du brauchst nicht. <b>Du darfst nicht</b> = es ist dir verboten. Die klassische Falle für Englischsprachige. Statt nicht müssen kannst du <b>nicht brauchen zu</b> sagen: Du brauchst das nicht zu machen.",say:"Du musst das nicht machen."},
 {b:"möchte",st:D("Ich~s|möchte~v|einen Kaffee~a|.~p"),tx:"möchte = höflicher Wunsch",gt:"<b>möchte</b> ist der Konjunktiv II von mögen und wird als höfliches Präsens benutzt: Ich möchte zahlen. ich mag = etwas gern haben. Ein Modalverb kann ohne Infinitiv stehen, wenn die Bedeutung klar ist: Ich kann Deutsch.",say:"Ich möchte einen Kaffee."},
 {b:"Nebensatz",st:D("…, weil~k|ich|morgen|arbeiten~v|muss~v|.~p","0-4a:Modalverb ans Ende"),tx:"Im Nebensatz steht das Modalverb zuletzt",gt:"weil ich morgen arbeiten <b>muss</b>: erst der Infinitiv, dann das konjugierte Modalverb.",say:"…, weil ich morgen arbeiten muss."},
 {b:"Perfekt",st:D("Ich~s|habe~v|länger|arbeiten müssen~v|.~p","1-3a:haben … zwei Infinitive"),tx:"Ersatzinfinitiv: müssen, nicht gemusst",gt:"Mit einem zweiten Verb steht im Perfekt der Infinitiv des Modalverbs: Ich habe arbeiten <b>müssen</b>. Ohne zweites Verb steht das Partizip: Das habe ich nicht <b>gewollt</b>. In der gesprochenen Sprache ist das Präteritum üblich: Ich musste arbeiten.",say:"Ich habe länger arbeiten müssen."},
 {b:"Nebensatz · Perfekt",st:D("…, dass~k|er|hat~v|kommen müssen~v|.~p","2-3a:hat vor die Infinitive"),tx:"dass er hat kommen müssen (C1)",gt:"Die einzige Ausnahme von „Verb am Ende“: Bei zwei Infinitiven springt <b>hat</b> vor sie. dass er hat kommen müssen, ob sie hat bleiben dürfen.",say:"…, dass er hat kommen müssen."},
 {b:"Vermutung",st:D("Er~s|dürfte~v|recht|haben~v|.~p","1-3a:wahrscheinlich"),tx:"Wie sicher bin ich?",gt:"Modalverben zeigen auch, wie sicher sich der Sprecher ist: <b>muss</b> = fast sicher, <b>dürfte</b> = wahrscheinlich, <b>kann / könnte</b> = möglich, <b>kann nicht</b> = unmöglich. Vergangenheit: Er muss es vergessen <b>haben</b>.",say:"Er dürfte recht haben."},
 {b:"Behauptung",st:D("Er~s|soll~v|sehr reich|sein~v|.~p","1-3a:man sagt"),tx:"soll = man sagt · will = er behauptet",gt:"<b>Er soll reich sein</b>: Das sagen die Leute. <b>Er will nichts gewusst haben</b>: Das behauptet er – und ich zweifle daran. Typisch für Zeitungen und C1-Texte.",say:"Er soll sehr reich sein."}],
 q:[
 {s:"Ich ___ gut schwimmen. (können)",o:["kann","kanne","kannst"],why:"ich kann – keine Endung, genau wie er kann.",lv:"A1"},
 {s:"Er ___ heute lange arbeiten. (müssen)",o:["muss","musst","müsst"],why:"er muss: keine Endung, Vokal ü → u im Singular.",lv:"A1"},
 {s:"___ du mir bitte helfen? (können)",o:["Kannst","Kann","Könnt"],why:"du kannst. Die Frage beginnt mit dem Verb.",lv:"A1"},
 {s:"Ich ___ einen Kaffee, bitte. (mögen)",o:["möchte","möchten","mag"],why:"Höflich bestellen: ich möchte.",lv:"A1"},
 {s:"Hier ___ man nicht rauchen. (dürfen)",o:["darf","dürfen","darfst"],why:"man nimmt die er-Form: man darf.",lv:"A1"},
 {s:"Wir ___ morgen ins Kino gehen. (wollen)",o:["wollen","will","wollt"],why:"wir wollen – der Plural behält den Vokal des Infinitivs.",lv:"A1"},
 {s:"Wenn du keine Zeit hast, ___ du nicht kommen. (müssen)",o:["musst","darfst","sollst"],why:"Keine Pflicht: du musst nicht = du brauchst nicht. darfst nicht würde es verbieten.",lv:"A2"},
 {s:"Im Museum ___ man nicht fotografieren. Es ist verboten. (dürfen)",o:["darf","muss","will"],why:"verboten → nicht dürfen.",lv:"A2"},
 {s:"Ich ___ keinen Fisch. (mögen)",o:["mag","möchte","magst"],why:"mögen als Vollverb = gern haben: ich mag.",lv:"A2"},
 {s:"Der Arzt sagt, ich ___ mehr Wasser trinken. (sollen)",o:["soll","will","darf"],why:"Die Anweisung eines anderen: sollen.",lv:"A2"},
 {s:"Gestern ___ ich nicht kommen, ich war krank. (können)",o:["konnte","kann","könnte"],why:"Präteritum von können: konnte, ohne Umlaut.",lv:"A2"},
 {s:"Als Kind ___ er Pilot werden. (wollen)",o:["wollte","will","wolle"],why:"Präteritum: er wollte.",lv:"A2"},
 {s:"Ich muss dich morgen ___.",o:["anrufen","rufen an","angerufen"],why:"Nach einem Modalverb bleibt das trennbare Verb am Ende in einem Stück.",lv:"A2"},
 {s:"Wenn du willst, ___ du gern mitkommen. (können)",o:["kannst","musst","sollst"],why:"Erlaubnis oder Möglichkeit: können.",lv:"A2"},
 {s:"Ich gehe früh schlafen, weil ich morgen um fünf aufstehen ___. (müssen)",o:["muss","müssen","gemusst"],why:"Nebensatz: Das konjugierte Modalverb steht am Ende.",lv:"B1"},
 {s:"Ich weiß nicht, ob er morgen kommen ___. (können)",o:["kann","können","gekonnt"],why:"ob-Satz: Das konjugierte Verb (kann) steht am Ende.",lv:"B1"},
 {s:"Gestern habe ich länger arbeiten ___. (müssen)",o:["müssen","gemusst","musste"],why:"Zwei Infinitive im Perfekt: arbeiten müssen (Ersatzinfinitiv).",lv:"B1"},
 {s:"___ Sie bitte das Fenster schließen? (können)",o:["Könnten","Konnten","Kannten"],why:"Höfliche Bitte: Konjunktiv II könnten, mit Umlaut.",lv:"B1"},
 {s:"Du ___ mehr schlafen. Du siehst müde aus. (sollen)",o:["solltest","sollst","solltet"],why:"Rat: Konjunktiv II von sollen, du solltest.",lv:"B1"},
 {s:"Du ___ nicht zu warten, ich komme allein. (brauchen)",o:["brauchst","musst","darfst"],why:"Mit zu geht nur brauchen: nicht brauchen zu = nicht müssen.",lv:"B1"},
 {s:"Das neue Museum ___ im Juni eröffnet werden. (sollen)",o:["soll","will","mag"],why:"Ein Plan, den andere gemacht haben: sollen.",lv:"B1"},
 {s:"„Wolltest du das?“ – „Nein, das habe ich nicht ___.“ (wollen)",o:["gewollt","wollen","wollte"],why:"Kein zweites Verb → normales Partizip II: gewollt.",lv:"B2"},
 {s:"Wir haben das Haus nicht verkaufen ___. (wollen)",o:["wollen","gewollt","wollten"],why:"Zweites Verb vorhanden → Ersatzinfinitiv: verkaufen wollen.",lv:"B2"},
 {s:"Er ist nicht im Büro. Er ___ krank sein – er fehlt nie. (müssen)",o:["muss","soll","will"],why:"Fast sichere Schlussfolgerung: müssen.",lv:"B2"},
 {s:"Bis Linz ___ es etwa zwei Stunden sein – genau weiß ich es nicht. (dürfen)",o:["dürfte","darf","durfte"],why:"Wahrscheinlichkeit: dürfte (Konjunktiv II von dürfen).",lv:"B2"},
 {s:"Laut Zeitung ___ der Minister von dem Vertrag gewusst haben. (sollen)",o:["soll","will","muss"],why:"Von anderen berichtet: sollen.",lv:"B2"},
 {s:"Er ___ den Unfall nicht gesehen haben – das behauptet er jedenfalls. (wollen)",o:["will","soll","muss"],why:"Seine eigene Behauptung, an der der Sprecher zweifelt: wollen.",lv:"B2"},
 {s:"Das Dach muss dringend repariert ___.",o:["werden","worden","wird"],why:"Modalverb + Passiv: Partizip II + werden.",lv:"B2"},
 {s:"Ich weiß, dass er gestern länger ___.",o:["hat arbeiten müssen","arbeiten müssen hat","arbeiten gemusst hat"],why:"Nebensatz mit zwei Infinitiven: hat steht davor.",lv:"C1"},
 {s:"Er ist nicht gekommen. Er muss den Termin vergessen ___. (haben)",o:["haben","hat","gehabt"],why:"Vermutung über die Vergangenheit: Modalverb + Partizip II + haben.",lv:"C1"},
 {s:"Sie soll schon gestern abgereist ___. (sein)",o:["sein","haben","ist"],why:"abreisen bildet das Perfekt mit sein: abgereist sein.",lv:"C1"},
 {s:"Er war die ganze Zeit hier. Er ___ den Brief nicht geschrieben haben. (können)",o:["kann","will","darf"],why:"Logisch unmöglich: kann nicht.",lv:"C1"},
 {s:"Er hätte den Fehler früher bemerken ___. (müssen)",o:["müssen","gemusst","muss"],why:"Konjunktiv II Vergangenheit mit Modalverb: hätte + zwei Infinitive.",lv:"C1"},
 {s:"___ er auch reich sein – glücklich ist er nicht. (mögen)",o:["Mag","Muss","Darf"],why:"mögen + auch = Zugeständnis: so reich er auch sein mag.",lv:"C1"}],
 th:`<div class="tc df"><h3>1 · Die einfache Regel <small>A1</small></h3><p class="memo">Modalverben (<b>können, müssen, dürfen, sollen, wollen, mögen</b>) stehen an Position 2. Das zweite Verb steht als <b>Infinitiv am Ende</b>.</p><p class="tline">Ich kann schwimmen.</p></div>
<div class="tc df"><h3>2 · Schritt für Schritt <small>A2</small></h3><div class="rows"><div><span>1 Modalverb</span><span>kann (Position 2)</span></div><div><span>2 Rest des Satzes</span><span>Ich kann gut</span></div><div><span>3 Infinitiv ans Ende</span><span>Ich kann gut <b>schwimmen</b>.</span></div></div></div>
<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>B1</small></h3><div class="rows"><div><span>ich/er</span><span>ich kann · er kann (ohne -t)</span></div><div><span>nicht müssen</span><span>Du musst nicht kommen = Du brauchst nicht zu kommen.</span></div><div><span>Nebensatz</span><span>…, weil ich schwimmen können will (Modalverb ganz am Ende).</span></div><div><span>Perfekt</span><span>Ich habe schwimmen können. oder: Ich konnte schwimmen.</span></div></div></div>
<div class="tc df"><h3>Die sechs Modalverben <small>A1–A2</small></h3><p class="tline">Sechs Verben, ein Muster: Modalverb an Position 2, Infinitiv am Ende, kein zu.</p>
<div class="nt" style="--nc:4.4em 3.2em 4.2em minmax(0,1fr)"><div class="hd"><span>Verb</span><span>ich, er</span><span>Prät.</span><span>Bedeutung</span></div>
<div><span class="k">können</span><span>kann</span><span>konnte</span><span>can, be able to</span></div>
<div><span class="k">dürfen</span><span>darf</span><span>durfte</span><span>may, be allowed</span></div>
<div><span class="k">müssen</span><span>muss</span><span>musste</span><span>must, have to</span></div>
<div><span class="k">sollen</span><span>soll</span><span>sollte</span><span>should, be told to</span></div>
<div><span class="k">wollen</span><span>will</span><span>wollte</span><span>want (≠ will)</span></div>
<div><span class="k">mögen</span><span>mag</span><span>mochte</span><span>like · möchte = would like</span></div></div>
<p class="tline">Plural und Präteritum: kein Umlaut – wir können, ich konnte. Konjunktiv II: mit Umlaut – könnte, dürfte, müsste, möchte.</p></div>
<div class="tc df"><h3>Wo steht was? <small>A2–C1</small></h3><p class="tline">Hauptsatz, Nebensatz, Perfekt, Passiv – wo das Modalverb steht.</p>${D("Ich~s|muss~v|morgen|arbeiten~v|.~p","1-3a:Satzklammer")}
<div class="nt" style="--nc:7.6em minmax(0,1fr)"><div class="hd"><span>Satz</span><span>Beispiel</span></div>
<div><span>Hauptsatz</span><span>Ich <b>muss</b> morgen arbeiten.</span></div>
<div><span>Nebensatz</span><span>…, weil ich morgen arbeiten <b>muss</b>.</span></div>
<div><span>Perfekt</span><span>Ich habe arbeiten <b>müssen</b>.</span></div>
<div><span>ohne 2. Verb</span><span>Das habe ich nicht <b>gewollt</b>.</span></div>
<div><span>Nebensatz Perfekt</span><span>…, dass ich <b>habe</b> arbeiten müssen.</span></div>
<div><span>Passiv</span><span>Das <b>muss</b> repariert werden.</span></div></div></div>
<div class="tc df"><h3>Wie sicher? <small>B2–C1</small></h3><p class="tline">Dieselben Verben zeigen, wie sicher sich der Sprecher ist. Vergangenheit: + Partizip II + haben / sein.</p>
<div class="nt" style="--nc:5em 6.6em minmax(0,1fr)"><div class="hd"><span>Verb</span><span>sicher?</span><span>Beispiel</span></div>
<div><span class="k">muss</span><span>fast sicher</span><span>Er <b>muss</b> krank sein.</span></div>
<div><span class="k">dürfte</span><span>wahrscheinlich</span><span>Das <b>dürfte</b> stimmen.</span></div>
<div><span class="k">kann · könnte</span><span>möglich</span><span>Er <b>könnte</b> im Stau stehen.</span></div>
<div><span class="g">kann nicht</span><span>unmöglich</span><span>Er <b>kann</b> es nicht gewesen sein.</span></div>
<div><span class="g">soll</span><span>man sagt</span><span>Er <b>soll</b> reich sein.</span></div>
<div><span class="g">will</span><span>er sagt</span><span>Er <b>will</b> nichts gewusst haben.</span></div></div></div>`};

