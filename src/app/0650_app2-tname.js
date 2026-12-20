const TNAME={prep:"Präpositionen",art:"Artikel",pron:"Pronomen",gen:"Genitiv",fall:"Fälle",adj:"Adjektive"};
function score(t){if(t==="links"||t==="write"||t==="lueck"||t==="sehen")return null;if(t==="satz"){const n=SB.filter(x=>store["sb"+x.id]==="ok").length;return n?n/SB.length:null;}const b=(store.best||{})[t];return b==null?null:b;}
const GROUPS=[
 {n:"Satz",t:["satz","tekamolo","neg","mpart","konn","dopp","konn2","nebs","rel","zuinf"]},
 {n:"Nomen & Fälle",t:["art","fall","vkas","plural","gen"]},
 {n:"Adjektiv",t:["adj","komp"]},
 {n:"Präpositionen",t:["prep","pfall","zeit","vprep"]},
 {n:"Verb",t:["praes","refl","modal","perf","praet","pass","k2","k1"]},
 {n:"Stil · C1",t:["nvv","nom","indef"]},
 {n:"Wortschatz & Spaß",t:["oest","wortb","lang","zungen","fehler"]}];
const tInfo=t=>TOPICS.find(x=>x.t===t);
function tRange(t){const m=(tInfo(t).ds||"").match(/([ABC][12])(?:–([ABC][12]))?\s*$/);return m?[m[1],m[2]||m[1]]:["A1","C1"];}
function inLevel(t){const L=store.level;if(!L||L==="all")return true;const [a,b]=tRange(t),i=LVLS.indexOf(L);return i>=LVLS.indexOf(a)&&i<=LVLS.indexOf(b);}
const MNAME={learn:"Lernen",game:"Spiel",theo:"Theorie"};
function renderHome(){renderBars();
  if(store.grp==null){const last=store.last&&GROUPS.findIndex(g=>g.t.includes(store.last.t));store.grp=last>=0?last:0;}
  $("groups").innerHTML=GROUPS.map((g,gi)=>{const sc=g.t.map(t=>score(t)||0),avg=sc.reduce((a,b)=>a+b,0)/sc.length;
    const lo=g.t.map(t=>tRange(t)[0]).sort((a,b)=>LVLS.indexOf(a)-LVLS.indexOf(b))[0],hi=g.t.map(t=>tRange(t)[1]).sort((a,b)=>LVLS.indexOf(b)-LVLS.indexOf(a))[0];
    const open=store.grp===gi,shown=g.t.filter(inLevel).length;
    return '<div class="grp'+(open?' open':'')+'"><button class="grh" id="g'+gi+'" data-g="'+gi+'" aria-expanded="'+open+'"><span class="no">'+String(gi+1).padStart(2,"0")+'</span><span><b>'+esc(g.n)+'</b><small>'+g.t.filter(t=>score(t)!=null).length+' von '+g.t.length+' geübt · '+lo+(hi!==lo?'–'+hi:'')+(store.level&&store.level!=="all"?' · '+shown+' auf '+store.level:'')+'</small></span><span class="prog"><i style="width:'+Math.round(avg*100)+'%"></i></span><span class="pm" aria-hidden="true"><svg viewBox="-12 -12 24 24"><path d="M-5 -2.5L0 2.5L5 -2.5"/></svg></span></button>'+
    (open?'<div class="gl">'+g.t.map(t=>{const x=tInfo(t),s=score(t),[a,b]=tRange(t);return '<button class="tt'+(inLevel(t)?'':' dim')+'" id="t-'+t+'" data-t="'+t+'"><span class="r"><b>'+esc(x.n)+'</b><small>'+a+(b!==a?'–'+b:'')+'</small></span><span class="prog"><span class="pk"><i style="width:'+Math.round((s||0)*100)+'%"></i></span><em'+(Math.round((s||0)*100)?'':' class="n0"')+'>'+Math.round((s||0)*100)+' %</em></span></button>';}).join("")+(g.soon?'<span class="soonl">bald: '+esc(g.soon)+'</span>':'')+'</div>':'')+'</div>';}).join("");
  document.querySelectorAll(".grh").forEach(b=>b.onclick=()=>{const g=+b.dataset.g;store.grp=store.grp===g?-1:g;save();renderHome();});
  document.querySelectorAll(".tt").forEach(b=>b.onclick=()=>openTopic(b.dataset.t));
  const r=$("resume"),L=store.last;
  if(L&&tInfo(L.t)){const s=score(L.t);r.hidden=false;r.innerHTML='<span><small>Weiter geht’s</small><b>'+esc(tInfo(L.t).n)+' · '+MNAME[L.m]+'</b></span><b>'+'→</b>';r.onclick=()=>{openTopic(L.t);if(L.m!=="learn")setMode(L.m);};}else r.hidden=true;
  {const n=dueCount(),e=$("errc");e.hidden=!n;if(n){e.innerHTML='<span><small>Nochmal</small><b>'+n+' Fehler</b></span><b>→</b>';
    e.onclick=()=>{ERRMODE=true;openTopic("test");$("ttl").textContent="Fehler wiederholen";setMode("game");};}}
  const tb=$("tmr");tb.setAttribute("aria-pressed",!!store.timer);tb.textContent=store.timer?"an · 15 s":"aus";
  $("lvs").innerHTML=["all"].concat(LVLS.slice(0,5)).map(l=>'<button class="lvb" data-l="'+l+'" id="lv-'+l+'" aria-pressed="'+((store.level||"all")===l)+'">'+(l==="all"?"Alle":l)+'</button>').join("");
  document.querySelectorAll("#lvs .lvb").forEach(b=>b.onclick=()=>{store.level=b.dataset.l;save();renderHome();if(typeof renderTest==="function"&&$("p-test").firstChild)renderTest();});
  const ah=$("ahp");ah.setAttribute("aria-pressed",!!store.arthelp);ah.textContent=store.arthelp?"an":"aus";requestAnimationFrame(()=>{lastFit();stackUpd();});}
/* ---------- Sehen: Zeiten und Fälle ---------- */
const SVP="#e6dccb",SVN="#e4f7a0",SVF="#a9d3f0";
const SVG_=x=>'<span class="g">'+x+'</span>',SVY_=x=>'<span class="y">'+x+'</span>';
const SV={tab:"t",sel:{t:[0,0],k:[0,0]},cur:{t:3,k:0},kp:"s",at:0,aw:"der",pp:{g:"W",w:"an"},rl:{g:"W",i:0,wo:0,n:0}};
const SVT=[
{n:"Plusquamperfekt",f:"hatte / war + Partizip II",u:"Vor einem anderen vergangenen Ereignis.",s:"nachdem, bevor, schon, vorher",a:"Nebensatz: gelernt hatte."},
{n:"Präteritum",f:"Stamm + -te (oder Ablaut)",u:"Schriftliche Vergangenheit, Erzählung.",s:"damals, als, einst",a:"Gesprochen: fast nur sein, haben, Modalverben."},
{n:"Perfekt",f:"habe / bin + Partizip II",u:"Gesprochene Vergangenheit; das Ergebnis zählt jetzt.",s:"schon, heute, gestern",a:"bin bei Bewegung oder Veränderung."},
{n:"Präsens",f:"Stamm + Endung",u:"Jetzt, immer, geplant.",s:"jetzt, immer, morgen",a:"Auch für die Zukunft, mit einer Zeitangabe."},
{n:"Futur I",f:"werden + Infinitiv",u:"Pläne, Versprechen, Vermutungen.",s:"bald, wohl, sicher",a:"Präsens + morgen ist häufiger."},
{n:"Futur II",f:"werden + Partizip II + haben/sein",u:"Bis zu einem Zeitpunkt in der Zukunft fertig; oder eine Vermutung.",s:"bis dann, bis Freitag",a:"Er wird schon gegangen sein."}];
const G=SVG_,Y=SVY_;
const SVS=[[
[G('Hatte')+' ich '+Y('gelernt')+'.','Nachdem ich '+Y('gelernt')+' '+G('hatte')+', ging ich heim.',G('Hattest')+' du schon '+Y('gelernt')+'?'],
['Ich '+G('lernte')+'.','Ich '+G('lernte')+', während sie kochte.','Warum '+G('lerntest')+' du nie?'],
['Ich '+G('habe')+' '+Y('gelernt')+'.','Ich weiß, dass ich viel '+Y('gelernt')+' '+G('habe')+'.',G('Hast')+' du heute '+Y('gelernt')+'?'],
['Ich '+G('lerne')+'.','Ich '+G('lerne')+', weil ich C1 will.',G('Lernst')+' du heute Abend?'],
['Ich '+G('werde')+' '+Y('lernen')+'.','Ich glaube, dass ich morgen '+Y('lernen')+' '+G('werde')+'.',G('Wirst')+' du '+Y('lernen')+'?'],
['Ich '+G('werde')+' '+Y('gelernt haben')+'.','Bis Freitag '+G('werde')+' ich alles '+Y('gelernt haben')+'.',G('Wirst')+' du es dann '+Y('gelernt haben')+'?']
],[
['Ich '+G('war')+' '+Y('gegangen')+'.','Nachdem er '+Y('gegangen')+' '+G('war')+', wurde es still.',G('Warst')+' du schon '+Y('gegangen')+'?'],
['Ich '+G('ging')+'.','Ich '+G('ging')+', als es regnete.','Wohin '+G('gingst')+' du?'],
['Ich '+G('bin')+' '+Y('gegangen')+'.','Ich weiß, dass sie '+Y('gegangen')+' '+G('ist')+'.',G('Bist')+' du schon '+Y('gegangen')+'?'],
['Ich '+G('gehe')+'.','Ich '+G('gehe')+', weil es spät ist.',G('Gehst')+' du mit?'],
['Ich '+G('werde')+' '+Y('gehen')+'.','Ich denke, dass wir morgen '+Y('gehen')+' '+G('werden')+'.',G('Wirst')+' du '+Y('gehen')+'?'],
['Ich '+G('werde')+' '+Y('gegangen sein')+'.','Bis du kommst, '+G('werde')+' ich '+Y('gegangen sein')+'.',G('Wird')+' er schon '+Y('gegangen sein')+'?']
]];
const SVKC=[
{n:"Nominativ",q:"wer / was?",f:"die Grundform",u:"Subjekt; nach sein, werden.",s:"sein, werden, bleiben",a:"Frage: Wer macht es?"},
{n:"Akkusativ",q:"wen / was?",f:"nur Maskulinum: der → den",u:"Objekt; für, durch, gegen, ohne.",s:"sehen, haben, kaufen · für, ohne",a:"die, das, die bleiben gleich."},
{n:"Dativ",q:"wem?",f:"dem / der / dem / den",u:"Indirektes Objekt; mit, bei, nach, von.",s:"helfen, danken, gehören · mit, bei",a:"Das Nomen im Plural bekommt -n: den Kindern."},
{n:"Genitiv",q:"wessen?",f:"des / der / des / der",u:"Besitz; wegen, trotz, während.",s:"wegen, trotz, während · Besitz",a:"Maskulinum / Neutrum: Nomen bekommt -(e)s."}];
const SVK=[
[['Der Mann '+'schläft.','Ich sehe, dass der Mann schläft.'],['Ich sehe den Mann.','Ich weiß, dass sie den Mann kennt.'],['Ich helfe dem Mann.','Ich glaube, dass sie dem Mann hilft.'],['Das ist das Auto des Mannes.','Sie fragt, wo das Auto des Mannes steht.']],
[['Die Frau schläft.','Ich sehe, dass die Frau schläft.'],['Ich sehe die Frau.','Ich weiß, dass er die Frau kennt.'],['Ich helfe der Frau.','Ich glaube, dass er der Frau hilft.'],['Das ist das Auto der Frau.','Sie fragt, wo das Auto der Frau steht.']],
[['Das Kind schläft.','Ich sehe, dass das Kind schläft.'],['Ich sehe das Kind.','Ich weiß, dass er das Kind kennt.'],['Ich helfe dem Kind.','Ich glaube, dass er dem Kind hilft.'],['Das ist das Auto des Kindes.','Sie fragt, wo das Auto des Kindes steht.']],
[['Die Kinder schlafen.','Ich sehe, dass die Kinder schlafen.'],['Ich sehe die Kinder.','Ich weiß, dass er die Kinder kennt.'],['Ich helfe den Kindern.','Ich glaube, dass er den Kindern hilft.'],['Das ist das Auto der Kinder.','Sie fragt, wo das Auto der Kinder steht.']]];
/* article green, noun yellow: marked in the sentence by the nouns/articles of each Wort */
const SVW=[["der","den","dem","des"],["die","die","der","der"],["das","das","dem","des"],["die","die","den","der"]];
const SVN_=[["Mann","Mann","Mann","Mannes"],["Frau","Frau","Frau","Frau"],["Kind","Kind","Kind","Kindes"],["Kinder","Kinder","Kindern","Kinder"]];
function svMark(w,c,txt){const art=SVW[w][c],no=SVN_[w][c],re=new RegExp('\\b('+art+'|'+art.charAt(0).toUpperCase()+art.slice(1)+') ('+no+')\\b');
  return txt.replace(re,(m,a,n)=>SVG_(a)+' '+SVY_(n));}
const SVCFG={
t:{N:6,L:1,rows:[{l:"Satz",o:[["kurz",2],["+ Nebensatz",2],["Frage",1]]},{l:"Verb",o:[["lernen (haben)",3],["gehen (sein)",2]]}],
 bands:[["Vergangenheit",3,SVP],["Jetzt",1,SVN],["Zukunft",2,SVF]],chips:["Plusq.","Prät.","Perf.","Präs.","Fut. I","Fut. II"],cs:1,
 fills:[SVP,SVP,"linear-gradient(90deg,"+SVP+" 50%,"+SVN+" 50%)",SVN,SVF,"linear-gradient(90deg,"+SVF+" 50%,"+SVP+" 50%)"],
 sent:(i,sel)=>SVS[sel[1]][i][sel[0]],info:i=>SVT[i],title:i=>SVT[i].n},
k:{N:20,L:4,rows:[{l:"Satz",o:[["kurz",8],["+ Nebensatz",8]]},{l:"Wort",o:[["der Mann",4],["die Frau",4],["das Kind",4],["Plural",4]]}],
 bands:[["Subjekt",5,"#ededeb"],["Objekt",10,"linear-gradient(90deg,#f0be83 50%,#c3ccfc 50%)"],["Besitz",5,"#a98ae0"]],chips:["Nom.","Akk.","Dat.","Gen."],cs:5,
 fills:["#ededeb","#f0be83","#c3ccfc","#a98ae0"],
 sent:(i,sel)=>svMark(sel[1],i,SVK[sel[1]][i][sel[0]]),info:i=>SVKC[i],title:i=>SVKC[i].n+" · "+SVKC[i].q}};
const SGT=[["der",1,1,1,1],["den",2,2,1,1],["das",1,2,2,2],["die",1,2,3,4],["dem",3,3,1,2],["des",4,4,1,2],["",3,3,3,3,"nb","sgL"],["den",3,3,4,4],["der",4,4,3,4,"","sgL"]];
function svGridHTML(row,col){const R=["Nom","Akk","Dat","Gen"],C=["M","N","F","Pl"],F=SVCFG.k.fills;
  return '<div class="sgw"><div></div><div class="sgh">'+C.map((c,i)=>'<span class="'+(i+1===col?"on":"")+'">'+c+'</span>').join('')+'</div>'
   +'<div class="sgr">'+R.map((r,i)=>'<span class="'+(i+1===row?"on":"")+'" style="background:'+(i+1===row?F[i]:"#fff")+'">'+r+'</span>').join('')+'</div>'
   +'<div class="sgt">'+SGT.map((t,i)=>{const g=t[6]||("i"+i),on=SGT.some((u,j)=>(u[6]||("i"+j))===g&&row>=u[1]&&row<=u[2]&&col>=u[3]&&col<=u[4]);return '<div class="'+(on?"hit":"")+(t[5]?" "+t[5]:"")+(t[6]?" "+t[6]:"")+'" style="grid-row:'+t[1]+'/'+(t[2]+1)+';grid-column:'+t[3]+'/'+(t[4]+1)+'">'+t[0]+'</div>';}).join('')+'</div></div>';}
function sehLine(){const sv=document.getElementById("sv"),pa=document.getElementById("svpath");if(!sv||!pa)return;
  const on=sv.querySelector(".svk.on"),w=sv.querySelector(".sns .end")||sv.querySelector(".sns .g")||sv.querySelector(".sns .np");if(!on||!w){pa.setAttribute("d","");return;}
  const W=sv.getBoundingClientRect(),c=on.getBoundingClientRect(),r=w.getBoundingClientRect();
  const x1=c.left+c.width/2-W.left,y1=c.bottom-W.top+2,x2=r.left+r.width/2-W.left,y2=r.top-W.top-3,ym=y1+Math.min(14,(y2-y1)/2);
  pa.setAttribute("d","M"+x1+" "+y1+" V"+ym+" H"+x2+" V"+y2);}
addEventListener("resize",()=>{try{sehLine()}catch(e){}});
function svGlue(){const sv=document.getElementById("sv");if(!sv)return;const S=sv.getBoundingClientRect(),cs=[...sv.querySelectorAll(".fr")];
  const R=cs.map(c=>c.getBoundingClientRect()),ov=(a,b,c,d)=>Math.min(b,d)-Math.max(a,c)>1;
  cs.forEach((c,i)=>{const r=R[i];let up=false,lf=false;R.forEach((q,j)=>{if(i===j)return;if(Math.abs(q.bottom-r.top)<1.6&&ov(q.left,q.right,r.left,r.right))up=true;if(Math.abs(q.right-r.left)<1.6&&ov(q.top,q.bottom,r.top,r.bottom))lf=true;});
   c.classList.toggle("ft",!up);c.classList.toggle("fl",!lf&&r.left>S.left+2);c.classList.toggle("fnr",r.right>=S.right-2);});}
function renderSehenOld(){if(SV.tab==="k"&&SV.kp&&SV.kp!=="s")return renderSehenX();const th=$("theo"),cfg=SVCFG[SV.tab],sel=SV.sel[SV.tab];let cur=SV.cur[SV.tab];
  let h='<div class="sv'+(SV.tab==="k"?' svk2':'')+'" id="sv"><div class="svg" style="--n:2"><span role="button" tabindex="0" class="svb svo fr'+(SV.tab==="t"?' on':'')+'" data-tab="t">Zeiten</span><span role="button" tabindex="0" class="svb svo fr'+(SV.tab==="k"?' on':'')+'" data-tab="k">Fälle</span></div'+(SV.tab==="k"?svSub():"")+'<div style="height:6px"></div>';
  cfg.rows.forEach((r,ri)=>{h+='<div class="svg" style="--n:'+cfg.N+'"><span class="svb svl" style="grid-column:span '+cfg.L+'">'+r.l+'</span>'+r.o.map((o,oi)=>'<span role="button" tabindex="0" class="svb svo fr'+(sel[ri]===oi?' on':'')+'" data-r="'+ri+'" data-o="'+oi+'" style="grid-column:span '+o[1]+'">'+o[0]+'</span>').join('')+'</div>';});
  h+='<div class="svg svbd" style="--n:'+cfg.N+'">'+cfg.bands.map(b=>'<span class="svb" style="grid-column:span '+b[1]+';background:'+b[2]+'">'+b[0]+'</span>').join('')+'</div>';
  h+='<div class="svg" id="svc" style="--n:'+cfg.N+'">'+cfg.chips.map((c,i)=>'<span role="button" tabindex="0" class="svb svk fr" data-i="'+i+'" style="grid-column:span '+cfg.cs+'">'+c+'</span>').join('')+'</div>';
  h+='<div class="svsw">'+'<span role="button" tabindex="0" class="svar l" data-st="-1" aria-label="Zurück">'+'<svg class="ar" viewBox="-12 -12 24 24" aria-hidden="true"><path class="rg" d="M-7.88 -5.31A9.5 9.5 0 1 1 -7.88 5.31"/><path class="dt" transform="rotate(180)" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/></svg></span>'+'<div class="svt svt1" id="svt"></div>'+'<span role="button" tabindex="0" class="svar r" data-st="1" aria-label="Weiter">'+'<svg class="ar" viewBox="-12 -12 24 24" aria-hidden="true"><path class="rg" d="M7.88 5.31A9.5 9.5 0 1 1 7.88 -5.31"/><path class="dt" transform="rotate(0)" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/></svg></span>'+'</div><div class="svnb" id="svnb"></div><div class="svi" id="svi"></div>'+(SV.tab==="k"?'<div class="sgq" id="sgq"></div>':'')+'<p class="svh"'+(SV.tab==="k"?' style="display:none"':'')+'>wischen · Kasten antippen</p><svg class="svln" aria-hidden="true"><path id="svpath" fill="none" stroke="#b8b8b8" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="0.5 2.5"/></svg></div>';
  th.innerHTML=h;
  const root=$("sv"),trk=$("svt"),chips=$("svc"),info=$("svi");
  const cw=()=>{const c=trk.querySelector(".svcol");return c?c.offsetWidth:1;};
  const line=()=>{const on=chips.querySelector(".svk.on");if(!on||!trk.isConnected)return;const W=root.getBoundingClientRect(),c=on.getBoundingClientRect(),r=trk.getBoundingClientRect();
    const x1=c.left+c.width/2-W.left,y1=c.bottom-W.top+3,x2=r.left+r.width*.11+18-W.left,y2=r.top-W.top+16,ym=y1+(y2-y1)/2;$("svpath").setAttribute("d","M"+x1+" "+y1+" V"+ym+" H"+x2+" V"+y2);};
  const marks=i=>{cur=SV.cur[SV.tab]=i;
    trk.querySelectorAll(".svcol").forEach((c,k)=>c.classList.toggle("on",k===i));
    chips.querySelectorAll(".svk").forEach(c=>{const on=+c.dataset.i===i;c.classList.toggle("on",on);c.style.background=on?cfg.fills[i]:"";});
    root.querySelectorAll(".svar").forEach(a=>{const k=i+(+a.dataset.st);if(k<0||k>=cfg.chips.length)a.setAttribute("data-off","");else a.removeAttribute("data-off");});
    const nb=$("svnb");if(nb){const pl=t=>String(t).replace(/<[^>]*>/g,"");const one=(k,cls,ar)=>k<0||k>=cfg.chips.length?'<span></span>':'<span role="button" tabindex="0" class="'+cls+'" data-i="'+k+'"><span class="nr">'+esc(cfg.chips[k])+'</span><span class="nt">'+esc(pl(cfg.sent(k,sel)))+'</span></span>';nb.innerHTML=one(i-1,"nv",-1)+one(i+1,"nn",1);}
    const gq=$("sgq");if(gq)gq.innerHTML=svGridHTML(i+1,[1,3,2,4][sel[1]]);
    const x=cfg.info(i);info.innerHTML='<div class="svb svti" style="background:'+cfg.fills[i]+'">'+esc(cfg.title(i))+'</div><div class="svr"><span>Bildung</span><span>'+esc(x.f)+'</span></div><div class="svr"><span>Gebrauch</span><span>'+esc(x.u)+'</span></div><div class="svr"><span>Signale</span><span>'+esc(x.s)+'</span></div><div class="svr"><span>Achtung</span><span>'+esc(x.a)+'</span></div>';line();};
  const fitGrid=()=>{const g=$("sgq"),t=$("theo");if(!g||!t)return;g.style.display="";if(t.scrollHeight>t.clientHeight+1)g.style.display="none";};
  const setNb=()=>{const nb=$("svnb");if(!nb||!nb.isConnected)return;const pr=document.createElement("div");pr.className="svnb";pr.style.cssText="position:absolute;left:0;right:0;top:0;visibility:hidden;min-height:0;margin:0";pr.innerHTML='<span class="nv" style="display:block;padding:2px 0"></span><span class="nn" style="display:block;padding:2px 0"></span>';root.appendChild(pr);
    let mx=44;const pl=t=>String(t).replace(/<[^>]*>/g,"");cfg.chips.forEach((c,k)=>{[0,1].forEach(j=>{pr.children[j].innerHTML='<span class="nr">'+esc(c)+'</span><span class="nt">'+esc(pl(cfg.sent(k,sel)))+'</span>';mx=Math.max(mx,pr.children[j].offsetHeight);});});
    root.removeChild(pr);nb.style.minHeight=Math.ceil(mx)+"px";fitGrid();};
  const cols=()=>{trk.innerHTML='<div class="svp"></div>'+cfg.chips.map((c,i)=>'<div class="svcol"><p class="svs">'+cfg.sent(i,sel)+'</p></div>').join('')+'<div class="svp"></div>';marks(cur);setNb();};
  const go=(i,sm)=>trk.scrollTo({left:i*cw(),behavior:sm?"smooth":"auto"});
  cols();
  let raf=0;trk.addEventListener("scroll",()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const i=Math.max(0,Math.min(cfg.chips.length-1,Math.round(trk.scrollLeft/cw())));if(i!==cur)marks(i);});});
  root.addEventListener("click",e=>{const b=e.target.closest("[role=button]");if(!b||!root.contains(b))return;
    if(b.dataset.kp){SV.kp=b.dataset.kp;renderSehen();return;}if(b.dataset.tab){SV.tab=b.dataset.tab;renderSehen();return;}
    if(b.dataset.st){const i=cur+(+b.dataset.st);if(i>=0&&i<cfg.chips.length){marks(i);go(i,true);}return;}
    if(b.classList.contains("svk")||b.closest("#svnb")){const i=+b.dataset.i;marks(i);go(i,true);return;}
    if(b.dataset.r!==undefined){sel[+b.dataset.r]=+b.dataset.o;root.querySelectorAll('.svo[data-r="'+b.dataset.r+'"]').forEach(x=>x.classList.toggle("on",x===b));cols();go(cur,false);}});
  root.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.getAttribute("role")==="button"){e.preventDefault();e.target.click();}});
  window.addEventListener("resize",()=>{line();setNb();});
  svGlue();requestAnimationFrame(()=>requestAnimationFrame(()=>{go(cur,false);line();fitGrid();svGlue();}));}

/* ---------- Sehen neu (2026-11-21): der Satz ist der Regler [sehen-neu] ---------- */
const SNEW=(function(){
const st={nn:0,fv:0,fvc:-1,p:0,zl:0,v:0,fl:0,fm:"bsp",rat:false,ans:null,r:"B",vb:0,g:0,pk:[{i:0,pl:0},{i:0,pl:0},{i:0,pl:0}],opts:[]};
const PR=["ich","du","er","wir","ihr","sie"],CAP=s=>s.charAt(0).toUpperCase()+s.slice(1);
const HAB=["habe","hast","hat","haben","habt","haben"],HATT=["hatte","hattest","hatte","hatten","hattet","hatten"],WERD=["werde","wirst","wird","werden","werdet","werden"],WILL=["will","willst","will","wollen","wollt","wollen"],SEIN=["bin","bist","ist","sind","seid","sind"],WAR=["war","warst","war","waren","wart","waren"];
const PE=["e","st","t","en","t","en"];
/* [sehen-verben] Verb-Vorrat, nach Gruppen (gr) in der Auswahl sortiert. o = Ergänzung, pr = unregelmäßige Präsensformen (Text = ganzes Wort, [Stamm,Endung] = Endung) */
const VZ=[
 {gr:"regelmäßig",inf:"lernen",s:"lern",ps:"lern",pte:["te","test","te","ten","tet","ten"],pp:"gelernt",a:HAB,a0:HATT,fi:"haben",ns:"die Prüfung bestehen",nv:WILL},
 {gr:"regelmäßig",inf:"machen",s:"mach",ps:"mach",pte:["te","test","te","ten","tet","ten"],pp:"gemacht",a:HAB,a0:HATT,fi:"haben",ns:"die Prüfung bestehen",nv:WILL,o:"Hausaufgaben"},
 {gr:"regelmäßig",inf:"arbeiten",s:"arbeit",ps:"arbeit",pte:["ete","etest","ete","eten","etet","eten"],pp:"gearbeitet",a:HAB,a0:HATT,fi:"haben",ns:"Geld verdienen",nv:WILL,pr:[null,["arbeit","est"],["arbeit","et"],null,["arbeit","et"],null]},
 {gr:"regelmäßig",inf:"spielen",s:"spiel",ps:"spiel",pte:["te","test","te","ten","tet","ten"],pp:"gespielt",a:HAB,a0:HATT,fi:"haben",ns:"Zeit",nv:HAB,o:"Fußball"},
 {gr:"regelmäßig",inf:"kaufen",s:"kauf",ps:"kauf",pte:["te","test","te","ten","tet","ten"],pp:"gekauft",a:HAB,a0:HATT,fi:"haben",ns:"Hunger",nv:HAB,o:"Brot"},
 {gr:"regelmäßig",inf:"kochen",s:"koch",ps:"koch",pte:["te","test","te","ten","tet","ten"],pp:"gekocht",a:HAB,a0:HATT,fi:"haben",ns:"Hunger",nv:HAB,o:"Suppe"},
 {gr:"regelmäßig",inf:"wohnen",s:"wohn",ps:"wohn",pte:["te","test","te","ten","tet","ten"],pp:"gewohnt",a:HAB,a0:HATT,fi:"haben",ns:"Arbeit",nv:HAB,o:"in Wien"},
 {gr:"regelmäßig",inf:"fragen",s:"frag",ps:"frag",pte:["te","test","te","ten","tet","ten"],pp:"gefragt",a:HAB,a0:HATT,fi:"haben",ns:"neugierig",nv:SEIN,o:"den Lehrer"},
 {gr:"regelmäßig",inf:"suchen",s:"such",ps:"such",pte:["te","test","te","ten","tet","ten"],pp:"gesucht",a:HAB,a0:HATT,fi:"haben",ns:"nach Hause gehen",nv:WILL,o:"den Schlüssel"},
 {gr:"regelmäßig",inf:"hören",s:"hör",ps:"hör",pte:["te","test","te","ten","tet","ten"],pp:"gehört",a:HAB,a0:HATT,fi:"haben",ns:"gute Laune",nv:HAB,o:"Musik"},
 {gr:"regelmäßig",inf:"brauchen",s:"brauch",ps:"brauch",pte:["te","test","te","ten","tet","ten"],pp:"gebraucht",a:HAB,a0:HATT,fi:"haben",ns:"krank",nv:SEIN,o:"Hilfe"},
 {gr:"regelmäßig",inf:"lachen",s:"lach",ps:"lach",pte:["te","test","te","ten","tet","ten"],pp:"gelacht",a:HAB,a0:HATT,fi:"haben",ns:"glücklich",nv:SEIN},
 {gr:"regelmäßig",inf:"tanzen",s:"tanz",ps:"tanz",pte:["te","test","te","ten","tet","ten"],pp:"getanzt",a:HAB,a0:HATT,fi:"haben",ns:"glücklich",nv:SEIN,pr:[null,["tanz","t"],null,null,null,null]},
 {gr:"regelmäßig",inf:"warten",s:"wart",ps:"wart",pte:["ete","etest","ete","eten","etet","eten"],pp:"gewartet",a:HAB,a0:HATT,fi:"haben",ns:"nach Hause fahren",nv:WILL,o:"auf den Bus",pr:[null,["wart","est"],["wart","et"],null,["wart","et"],null]},
 {gr:"regelmäßig",inf:"reisen",s:"reis",ps:"reis",pte:["te","test","te","ten","tet","ten"],pp:"gereist",a:SEIN,a0:WAR,fi:"sein",ns:"Urlaub",nv:HAB,o:"nach Graz",pr:[null,["reis","t"],null,null,null,null]},
 {gr:"unregelmäßig",inf:"sehen",s:"seh",ps:"sah",pte:["","st","","en","t","en"],pp:"gesehen",a:HAB,a0:HATT,fi:"haben",ns:"neugierig",nv:SEIN,o:"den Film",pr:[null,"siehst","sieht",null,null,null]},
 {gr:"unregelmäßig",inf:"geben",s:"geb",ps:"gab",pte:["","st","","en","t","en"],pp:"gegeben",a:HAB,a0:HATT,fi:"haben",ns:"ihm helfen",nv:WILL,o:"ihm das Buch",pr:[null,"gibst","gibt",null,null,null]},
 {gr:"unregelmäßig",inf:"essen",s:"ess",ps:"aß",pte:["","t","","en","t","en"],pp:"gegessen",a:HAB,a0:HATT,fi:"haben",ns:"Hunger",nv:HAB,o:"Brot",pr:[null,"isst","isst",null,null,null]},
 {gr:"unregelmäßig",inf:"trinken",s:"trink",ps:"trank",pte:["","st","","en","t","en"],pp:"getrunken",a:HAB,a0:HATT,fi:"haben",ns:"Durst",nv:HAB,o:"Wasser"},
 {gr:"unregelmäßig",inf:"lesen",s:"les",ps:"las",pte:["","t","","en","t","en"],pp:"gelesen",a:HAB,a0:HATT,fi:"haben",ns:"Zeit",nv:HAB,o:"ein Buch",pr:[null,"liest","liest",null,null,null]},
 {gr:"unregelmäßig",inf:"schreiben",s:"schreib",ps:"schrieb",pte:["","st","","en","t","en"],pp:"geschrieben",a:HAB,a0:HATT,fi:"haben",ns:"Zeit",nv:HAB,o:"einen Brief"},
 {gr:"unregelmäßig",inf:"sprechen",s:"sprech",ps:"sprach",pte:["","st","","en","t","en"],pp:"gesprochen",a:HAB,a0:HATT,fi:"haben",ns:"in Wien",nv:SEIN,o:"Deutsch",pr:[null,"sprichst","spricht",null,null,null]},
 {gr:"unregelmäßig",inf:"nehmen",s:"nehm",ps:"nahm",pte:["","st","","en","t","en"],pp:"genommen",a:HAB,a0:HATT,fi:"haben",ns:"nach Hause fahren",nv:WILL,o:"den Zug",pr:[null,"nimmst","nimmt",null,null,null]},
 {gr:"unregelmäßig",inf:"finden",s:"find",ps:"fand",pte:["","est","","en","et","en"],pp:"gefunden",a:HAB,a0:HATT,fi:"haben",ns:"eine Karte",nv:HAB,o:"den Weg",pr:[null,["find","est"],["find","et"],null,["find","et"],null]},
 {gr:"unregelmäßig",inf:"schlafen",s:"schlaf",ps:"schlief",pte:["","st","","en","t","en"],pp:"geschlafen",a:HAB,a0:HATT,fi:"haben",ns:"müde",nv:SEIN,o:"lange",pr:[null,"schläfst","schläft",null,null,null]},
 {gr:"unregelmäßig",inf:"helfen",s:"helf",ps:"half",pte:["","st","","en","t","en"],pp:"geholfen",a:HAB,a0:HATT,fi:"haben",ns:"Zeit",nv:HAB,o:"dem Kind",pr:[null,"hilfst","hilft",null,null,null]},
 {gr:"unregelmäßig",inf:"treffen",s:"treff",ps:"traf",pte:["","st","","en","t","en"],pp:"getroffen",a:HAB,a0:HATT,fi:"haben",ns:"frei",nv:HAB,o:"Freunde",pr:[null,"triffst","trifft",null,null,null]},
 {gr:"unregelmäßig",inf:"bringen",s:"bring",ps:"brach",pte:["te","test","te","ten","tet","ten"],pp:"gebracht",a:HAB,a0:HATT,fi:"haben",ns:"nett",nv:SEIN,o:"Blumen"},
 {gr:"unregelmäßig",inf:"denken",s:"denk",ps:"dach",pte:["te","test","te","ten","tet","ten"],pp:"gedacht",a:HAB,a0:HATT,fi:"haben",ns:"müde",nv:SEIN,o:"an morgen"},
 {gr:"unregelmäßig",inf:"wissen",s:"wiss",ps:"wuss",pte:["te","test","te","ten","tet","ten"],pp:"gewusst",a:HAB,a0:HATT,fi:"haben",ns:"klug",nv:SEIN,o:"die Antwort",pr:["weiß","weißt","weiß",null,null,null]},
 {gr:"mit sein",inf:"gehen",s:"geh",ps:"ging",pte:["","st","","en","t","en"],pp:"gegangen",a:SEIN,a0:WAR,fi:"sein",ns:"müde",nv:SEIN},
 {gr:"mit sein",inf:"kommen",s:"komm",ps:"kam",pte:["","st","","en","t","en"],pp:"gekommen",a:SEIN,a0:WAR,fi:"sein",ns:"Zeit",nv:HAB},
 {gr:"mit sein",inf:"bleiben",s:"bleib",ps:"blieb",pte:["","st","","en","t","en"],pp:"geblieben",a:SEIN,a0:WAR,fi:"sein",ns:"krank",nv:SEIN},
 {gr:"mit sein",inf:"fahren",s:"fahr",ps:"fuhr",pte:["","st","","en","t","en"],pp:"gefahren",a:SEIN,a0:WAR,fi:"sein",ns:"müde",nv:SEIN,o:"nach Hause",pr:[null,"fährst","fährt",null,null,null]},
 {gr:"mit sein",inf:"laufen",s:"lauf",ps:"lief",pte:["","st","","en","t","en"],pp:"gelaufen",a:SEIN,a0:WAR,fi:"sein",ns:"spät dran",nv:SEIN,o:"nach Hause",pr:[null,"läufst","läuft",null,null,null]},
 {gr:"Hilfsverben",inf:"sein",s:"",ps:"war",pte:["","st","","en","t","en"],pp:"gewesen",a:SEIN,a0:WAR,fi:"sein",ns:"lange gearbeitet",nv:HAB,o:"müde",pr:["bin","bist","ist","sind","seid","sind"]},
 {gr:"Hilfsverben",inf:"haben",s:"hab",ps:"hat",pte:["te","test","te","ten","tet","ten"],pp:"gehabt",a:HAB,a0:HATT,fi:"haben",ns:"frei",nv:SEIN,o:"Zeit",pr:[null,"hast","hat",null,null,null]},
 {gr:"Hilfsverben",inf:"werden",s:"werd",ps:"wurd",pte:["e","est","e","en","et","en"],pp:"geworden",a:SEIN,a0:WAR,fi:"sein",ns:"lange gearbeitet",nv:HAB,o:"müde",pr:[null,"wirst","wird",null,["werd","et"],null]}];
const G=x=>'<span class="g">'+x+'</span>',Y=x=>'<span class="y">'+x+'</span>';
const BLANKN='<span class="g bk">&nbsp;</span>';
const BLANK='<span class="g" style="padding:0 22px">&nbsp;</span>';
const ARL='<svg class="ar" viewBox="-12 -12 24 24" aria-hidden="true"><path class="dt" transform="rotate(180)" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/></svg>',ARR='<svg class="ar" viewBox="-12 -12 24 24" aria-hidden="true"><path class="dt" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/></svg>';
/* ----- Zeiten ----- */
function form(v,t,p){
 if(t==3){const r=v.pr&&v.pr[p];if(r)return typeof r=="string"?{fin:r,rest:"",irr:1}:{st:r[0],en:r[1],rest:""};return{st:v.s,en:PE[p],rest:""};}
 if(t==1)return{st:v.ps,en:v.pte[p],rest:""};
 if(t==0)return{fin:v.a0[p],rest:v.pp};
 if(t==2)return{fin:v.a[p],rest:v.pp};
 if(t==4)return{fin:WERD[p],rest:v.inf};
 return{fin:WERD[p],rest:v.pp+" "+v.fi};}
const plain=f=>(f.st!==undefined?f.st+f.en:f.fin)+(f.rest&&f.st===undefined?" "+f.rest:"");
function finH(f,cap){let a=f.st!==undefined?f.st:f.fin;if(cap)a=CAP(a);return f.st!==undefined?a+(f.en?'<span class="end">'+f.en+'</span>':''):a;}
function zSent(t,p,hide){
 const v=VZ[st.v],f=form(v,t,p),L=st.zl,o=v.o?' '+v.o:'',yr=(f.rest&&f.st===undefined)?' '+Y(f.rest):'';let main,ns="";
 if(L==2){main=(hide?BLANKN:G(finH(f,true)))+' '+PR[p]+o+(hide?'':yr)+'?';}
 else{const vg=hide?BLANKN+o:(f.st!==undefined?G(finH(f,false))+o:G(f.fin)+o+yr);main=CAP(PR[p])+' '+vg+(L==1?',':'.');}
 if(L==1)ns='weil '+PR[p]+' '+v.ns+' <span class="vf">'+v.nv[p]+'</span>.';
 return{main,ns};}
const FILL=()=>SVCFG.t.fills;
const mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
function newOpts(){
 if(SV.tab==="t"){const v=VZ[st.v],t=SV.cur.t,c=plain(form(v,t,st.p));const o=[0,1,2,3,4,5].filter(k=>k!=t).map(k=>plain(form(v,k,st.p))).filter(x=>x!=c);st.opts=mix([c,...mix([...new Set(o)]).slice(0,2)]);}
 else{const c=SVA[0][SV.cur.k][st.g],o=[...new Set(SVA[0].map(r=>r[st.g]))].filter(x=>x!=c);st.opts=mix([c,...mix(o).slice(0,2)]);}
 st.ans=null;st.cw=null;}
/* ----- Fälle ----- */
const CN=["NOM","AKK","DAT","GEN"],CNn=["Nom.","Akk.","Dat.","Gen."],GN=["M","N","F","PL"],GL=["der Mann","das Kind","die Frau","Plural"];
const CC=()=>SVCFG.k.fills;
const ART=[["der","das","die","die"],["den","das","die","die"],["dem","dem","der","den"],["des","des","der","der"]];
const NO=[["Mann","Mann","Mann","Mannes"],["Kind","Kind","Kind","Kindes"],["Frau","Frau","Frau","Frau"],["Kinder","Kinder","Kindern","Kinder"]];
const GRP=[[1,2,3,3],[4,2,3,3],[5,5,6,7],[8,8,6,6]];
const LAB={1:[0,0,1,1],2:[0,1,2,1],3:[0,2,2,2],4:[1,0,1,1],5:[2,0,1,2],6:[3,2,1,2],7:[2,3,1,1],8:[3,0,1,2]};
const QW=["wer / was?","wen / was?","wem?","wessen?"];
/* [sehen-nomen] Satzrahmen je Fall (Name, Satz, optional Nebensatz). Bitte Deutsch prüfen. */
const VN=(l,a,b,r)=>[l,(n,pl)=>n+" "+(pl?b:a)+(r?" "+r:"")];
const VA=(l,f)=>[l,n=>"Ich "+f+" "+n];
const FRM=[
 [VN("schlafen","schläft","schlafen"),VN("ist hier","ist","sind","hier"),VN("kommt","kommt","kommen","heute"),VN("lachen","lacht","lachen"),VN("warten","wartet","warten","hier"),VN("wohnen","wohnt","wohnen","hier"),VN("arbeiten","arbeitet","arbeiten","heute"),VN("spielen","spielt","spielen","draußen"),VN("bleiben","bleibt","bleiben","zu Hause"),VN("lernen","lernt","lernen","viel")],
 [VA("sehen","sehe"),VA("kennen","kenne"),VA("besuchen","besuche"),VA("treffen","treffe"),VA("finden","finde"),VA("suchen","suche"),VA("brauchen","brauche"),VA("mögen","mag"),VA("fragen","frage"),VA("rufen","rufe")],
 [VA("helfen","helfe"),VA("danken","danke"),VA("antworten","antworte"),["gehören",n=>"Das Buch gehört "+n],["gefallen",n=>"Das Buch gefällt "+n],VA("glauben","glaube"),VA("folgen","folge"),["zuhören",n=>"Ich höre "+n+" zu"],VA("vertrauen","vertraue"),VA("gratulieren","gratuliere")],
 [["das Auto",n=>"Das ist das Auto "+n,"das ich gestern gesehen <span class=\"vf\">habe</span>."],["das Fahrrad",n=>"Das ist das Fahrrad "+n,"das ich gestern gesehen <span class=\"vf\">habe</span>."],["der Garten",n=>"Das ist der Garten "+n,"den ich gestern gesehen <span class=\"vf\">habe</span>."],["das Buch",n=>"Das ist das Buch "+n,"das ich gestern gelesen <span class=\"vf\">habe</span>."],["die Tasche",n=>"Das ist die Tasche "+n,"die ich gestern gesehen <span class=\"vf\">habe</span>."],["das Zimmer",n=>"Das ist das Zimmer "+n,"das ich gestern gesehen <span class=\"vf\">habe</span>."],["der Name",n=>"Das ist der Name "+n,"den ich gestern gehört <span class=\"vf\">habe</span>."],["die Meinung",n=>"Das ist die Meinung "+n,"die ich gestern gehört <span class=\"vf\">habe</span>."],["wegen",n=>"Wegen "+n+" bleibe ich hier","weil es <span class=\"vf\">regnet</span>."],["trotz",n=>"Trotz "+n+" gehe ich raus","obwohl es dunkel <span class=\"vf\">ist</span>."]]];
