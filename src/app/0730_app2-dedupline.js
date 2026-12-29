/* endet der Inhalt schon mit einer gepunkteten Linie, braucht die Leiste oben keine eigene (keine Doppellinie) */
function dedupLine(m){m.classList.remove("nl");const pv=m.previousElementSibling;if(!pv||m.hidden)return;const T=m.getBoundingClientRect().top;
  for(const e of pv.querySelectorAll("*")){const r=e.getBoundingClientRect();if(!r.height||r.bottom>T+1||r.bottom<T-9)continue;const cs=getComputedStyle(e);
    if(/gradient/.test(cs.backgroundImage)||(cs.borderBottomStyle!=="none"&&parseFloat(cs.borderBottomWidth)>0)){m.classList.add("nl");return;}}}
let capT=0;function capAll(){clearTimeout(capT);capT=setTimeout(()=>{PAGES.forEach((P,i)=>capOne(P,i));document.querySelectorAll(".mrow:not([hidden])").forEach(dedupLine);},60);}
PAGES.forEach(P=>{if(CAPSKIP.has(P.id))return;new MutationObserver(capAll).observe(P,{childList:true,subtree:true});P.addEventListener("load",capAll,true);});
window.addEventListener("resize",capAll);
/* N arrow at the foot: next page; at the end "nach oben"; pulsing rings at the very top */
const ALLP=[$("p-title")].concat(PAGES);const allTop=i=>i===0?0:secTop(i-1);
const curIdx=()=>{let i=0;ALLP.forEach((p,k)=>{if(k&&p.offsetTop-SC.scrollTop<=parseFloat(p.style.scrollMarginTop)+4)i=k;});return i;};
function arrowUpd(){const g=$("scrD");if(!g)return;const i=curIdx(),atTop=SC.scrollTop<4,atEnd=i===ALLP.length-1||SC.scrollTop+SC.clientHeight>=SC.scrollHeight-4;
  g.classList.toggle("top",atEnd);g.setAttribute("aria-label",atEnd?"nach oben":"nächste Seite");g.classList.toggle("go",i===0&&atTop);}
$("scrD").onclick=()=>{if($("scrD").classList.contains("top")){SC.scrollTo({top:0,behavior:reduceM?"auto":"smooth"});return;}const i=curIdx();if(ALLP[i+1])SC.scrollTo({top:allTop(i+1),behavior:reduceM?"auto":"smooth"});};
/* title page: pins open their section; dotted leaders run from each circle to its town; the map assembles itself on arrival */
const TP=$("p-title"),TST=$("tstage"),TMAP=$("tmap"),PINEL=[...TST.querySelectorAll(".pin")];
PINEL.forEach(b=>b.addEventListener("click",()=>tapGo(b,SECS.findIndex(x=>x[0]===b.dataset.k))));
function layoutPins(){const R=TST.getBoundingClientRect();if(!R.height)return;const m=TMAP.getScreenCTM();if(!m)return;const pt=TMAP.createSVGPoint();
  const dots=PINEL.map(b=>{pt.x=+b.dataset.x;pt.y=+b.dataset.y;const q=pt.matrixTransform(m);return {b,x:q.x-R.left,y:q.y-R.top,l:b.classList.contains("l")};});
  /* fixed rows, as on the beetle page: two near the top, the rest below the map, chosen so no two leaders cross */
  dots.forEach(d=>{d.py=R.height*(+d.b.dataset.row||.5);});
  let h="",g="";dots.forEach(d=>{d.b.style.top=d.py+"px";
    if(d.b.dataset.above){const sp=d.b.querySelector("span"),w=d.b.offsetWidth;d.b.style.flexDirection="column-reverse";d.b.style.left=Math.max(0,d.x-w/2)+"px";d.b.style.transform="translateY(-"+(11.5+4+(sp?sp.offsetHeight:0))+"px)";
      const c0=d.b.querySelector("b").getBoundingClientRect(),cx0=c0.left+c0.width/2-R.left,by=c0.bottom-R.top,dy0=d.y>by?1:-1;
      h+='<path d="M'+cx0+' '+by+'V'+(d.y-dy0*4.5)+'"/>';g+='<circle cx="'+d.x+'" cy="'+d.y+'" r="4.5"/>';return;}
    const c=d.b.querySelector("b").getBoundingClientRect(),cx=c.left+c.width/2-R.left,cy=d.py;
    const sx=d.x>cx?c.right-R.left+4:c.left-R.left-4,dy=d.y>cy?1:-1,r=4.5;
    h+=Math.abs(d.y-cy)<1?'<path d="M'+sx+' '+cy+'H'+(d.x+(d.x>cx?-r:r))+'"/>':'<path d="M'+sx+' '+cy+'H'+d.x+'V'+(d.y-dy*r)+'"/>';g+='<circle cx="'+d.x+'" cy="'+d.y+'" r="'+r+'"/>';});
  $("tleads").innerHTML=h+g;}
function enterMap(){const parts=[...TMAP.querySelectorAll(".co,.lt")];layoutPins();
  if(reduceM||!TMAP.animate){TP.classList.remove("enter");return;}
  TP.classList.add("enter");let max=0;
  parts.forEach((el,i)=>{const a=Math.random()*Math.PI*2,dist=260+Math.random()*160,d=i*140,dur=1100+Math.random()*300;max=Math.max(max,d+dur);
    el.animate([{transform:"translate("+Math.cos(a)*dist+"px,"+Math.sin(a)*dist+"px) rotate("+(Math.random()*240-120)+"deg) scale(.6)",opacity:0},{opacity:1,offset:.25},{transform:"none",opacity:1}],{duration:dur,delay:d,easing:"cubic-bezier(.2,.7,.2,1)",fill:"backwards"});});
  TMAP.querySelectorAll(".nb").forEach(el=>el.animate([{opacity:0},{opacity:1}],{duration:700,fill:"backwards"}));
  setTimeout(()=>{TP.classList.remove("enter");layoutPins();},max-200);}
TMAP.addEventListener("click",enterMap);
new ResizeObserver(layoutPins).observe(TST);
/* the logo takes you back to the title page */
function toTitle(){const go=()=>{SC.scrollTo({top:0,behavior:reduceM?"auto":"smooth"});setTimeout(enterMap,SC.scrollTop>40?500:0);};
  if(!$("topic").hidden){if(GP.open)closePop();if(navState()==="topic"||navState()==="pop")history.go(navState()==="pop"?-2:-1);else goHome();setTimeout(go,120);}else go();}
/* one line where bars meet: a bar hides its bottom line when another bar of the same half starts within a few pixels below it */
function seams(){const rs=BARS.map(b=>b.getBoundingClientRect());BARS.forEach((b,k)=>{const a=rs[k];b.classList.toggle("nb",rs.some((o,m)=>m!==k&&o.left<a.right-2&&o.right>a.left+2&&o.top>a.bottom-6&&o.top<a.bottom+8));});}
function stackUpd(){curBar();backs();seams();arrowUpd();}
function renderBars(){renderTest();lastFit();stackUpd();}
SC.addEventListener("scroll",()=>{if(SC.scrollLeft)SC.scrollLeft=0;stackUpd();},{passive:true});window.addEventListener("resize",()=>{lastFit();stackUpd();});
new ResizeObserver(()=>{lastFit();stackUpd();}).observe(SC);
/* ---------- multiple-choice engine (all Spiel modes except Satzbau) ---------- */
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function artQ(w){return {t:"art",lv:w[4]||"B1",s:"___ "+w[1],o:["der","die","das"],c:["der","die","das"].indexOf(w[0]),why:w[3]||"Keine Regel: lerne es mit dem Nomen.",noun:w[1],en:w[2]};}
const LVLS=["A1","A2","B1","B2","C1","C2"];
function byLevel(list){const L=store.level;if(!L||L==="all")return list;let i=LVLS.indexOf(L),out=list.filter(q=>q.lv===L);
  while(out.length<6&&i>0){i--;out=out.concat(list.filter(q=>q.lv===LVLS[i]));}return out.length?out:list;}
let TESTLV=null;   /* level picked in the Tests section; null = the level chips decide */
function bank(t){
  if(GT[t])return shuffle(byLevel(GT[t].q.map(q=>Object.assign({c:0},q)))).slice(0,ARTN()).map(q=>Object.assign({t},q));
  if(t==="prep"){const P=byLevel(PQ);const a=P.filter(q=>!q.x),b=shuffle(P.filter(q=>q.x));return shuffle(a.concat(b.slice(0,Math.max(8,ARTN()-a.length)))).slice(0,ARTN()).map(q=>Object.assign({t:"prep"},q));}
  if(t==="art"){const pool=byLevel(ART.concat(ownList()).map(w=>Object.assign([],w,{lv:w[4]||"B1"}))).map(w=>w);const st=pool.filter(w=>starred(w[1]));return shuffle(st).concat(shuffle(pool.filter(w=>!starred(w[1])))).slice(0,ARTN()).map(artQ);}
  if(t==="pron")return shuffle(byLevel(PRON_Q)).slice(0,ARTN()).map(q=>Object.assign({t:"pron",c:0},q));
  if(t==="fall")return shuffle(shuffle(byLevel(FALL_Q)).slice(0,Math.round(ARTN()*2/3)).map(q=>Object.assign({t:"fall"},q)).concat(shuffle(byLevel(PRON_Q)).slice(0,ARTN()-Math.round(ARTN()*2/3)).map(q=>Object.assign({t:"pron",c:0},q))));
  if(t==="adj")return shuffle(byLevel(ADJ_Q)).slice(0,ARTN()).map(q=>Object.assign({t:"adj"},q));
  if(t==="gen")return shuffle(byLevel(GEN_Q)).slice(0,ARTN()).map(q=>Object.assign({t:"gen",c:0},q));
  const L=TESTLV||store.level;if(L&&L!=="all"){const all=[].concat(PQ.map(q=>Object.assign({t:"prep"},q)),ART.concat(ownList()).map(artQ),PRON_Q.map(q=>Object.assign({t:"pron",c:0},q)),GEN_Q.map(q=>Object.assign({t:"gen",c:0},q)),FALL_Q.map(q=>Object.assign({t:"fall"},q)),ADJ_Q.map(q=>Object.assign({t:"adj"},q)),...Object.keys(GT).map(k=>GT[k].q.map(q=>Object.assign({t:k,c:0},q))));
    /* mix (Steuart, 30 Oct): about 50 % hard = the level itself, 20 % medium = one level below, 30 % easy = further below; gaps are filled in that order */
    const k=LVLS.indexOf(L),N=TLEN(),at=shuffle(all.filter(q=>q.lv===L)),mid=shuffle(all.filter(q=>LVLS.indexOf(q.lv)===k-1)),easy=shuffle(all.filter(q=>LVLS.indexOf(q.lv)<k-1));
    const A=at.slice(0,Math.round(N*.5)),M=mid.slice(0,Math.round(N*.2)),E=easy.slice(0,N-A.length-M.length),rest=at.slice(A.length).concat(mid.slice(M.length),easy.slice(E.length));return shuffle(A.concat(M,E,rest).slice(0,N));}
  const pick=(a,n)=>shuffle(a).slice(0,n);const keys=shuffle(["prep","art","fall","pron","gen","adj"].concat(Object.keys(GT)));const N=TLEN(),per=Math.ceil(N/keys.length);return shuffle([].concat(...keys.map(k=>pick(bank(k),per)))).slice(0,N);}
function baseOf(q){return q.n||q.h||(q.t==="art"?q.noun:"");}
function mix(q){if(q.t==="art"||q.k==="c")return q;const ord=shuffle(q.o.map((w,i)=>i));return Object.assign({},q,{o:ord.map(i=>q.o[i]),c:ord.indexOf(q.c)});}
const STAGE={
 fall:(q,rev)=>{if(q.k==="c"){const ph=(q.s.match(/\[(.+?)\]/)||[])[1]||"";$("stage").innerHTML='<div class="pict'+(rev?" fc-"+["nom","akk","dat","gen"][q.c]:" hide")+'"><b>'+esc(ph)+'</b><span class="case">'+(rev?q.o[q.c]:"Welcher Fall?")+'</span></div>';return;}
   $("stage").innerHTML='<div class="pict hide"><b>'+esc(q.n)+'</b><span class="case">→ '+esc(q.cs)+'</span></div>';},
 adj:(q,rev)=>{const w=q.s.match(/(\S*)___(\S*)/);$("stage").innerHTML='<div class="pict hide"><b>'+esc(w?w[1]:"")+'<span class="aend">'+(rev?"-"+esc(q.o[q.c]):"___")+'</span></b><span class="case">'+(rev?esc(q.why.split(":")[0]):"Welche Endung?")+'</span></div>';},
 prep:(q,rev)=>{if(q.x){$("stage").innerHTML='<div class="pict hide"><b>'+esc(rev?q.a:q.n)+'</b><span class="case">'+esc(q.w)+'</span></div>';return;}if(q.p){if(!rev)roomStage(q.p,q.m,false);else{const svg=$("stage").querySelector("svg");if(svg)svg.classList.remove("nomk");}}else if(q.v)verbStage(q,rev);else pictStage(PR.find(x=>x.p===q.f),rev);},
 art:(q,rev)=>{$("stage").innerHTML='<div class="noun"><button class="star'+(starred(q.noun)?" on":"")+'" id="star" aria-label="Merken">'+(starred(q.noun)?"★":"☆")+'</button><div class="nw"><span class="art'+(rev?" on":"")+'">'+(rev?q.o[q.c]:"___")+'</span> '+esc(q.noun)+'</div><button class="trb" id="trb">'+(rev?esc(q.en):"Übersetzung")+'</button></div>';
   $("trb").onclick=()=>{$("trb").textContent=q.en;};$("star").onclick=()=>toggleStar(q.noun);},
 pron:(q,rev)=>{$("stage").innerHTML='<div class="pict '+(rev?q.cs:"hide")+'"><b>'+esc(q.p)+(rev?" → "+esc(q.o[q.c]):"")+'</b><span class="case">'+(rev?(q.cs==="akk"?"Akkusativ":"Dativ"):"Akkusativ oder Dativ?")+'</span></div>';},
 gen:(q,rev)=>{$("stage").innerHTML='<div class="pict gen"><b>'+esc(rev?q.r:q.h)+'</b><span class="case">'+(rev?"Genitiv":"→ Genitiv?")+'</span></div>';}
};
const BADGE={fall:q=>q.k==="c"?"Welcher Fall?":"Artikel",adj:q=>"Endung",prep:q=>q.x?q.a.split(" ")[0].toLowerCase():q.p==="fenster"?"an":(q.p||q.f||q.v.split(" ").pop()),art:q=>"Artikel",pron:q=>"Pronomen",gen:q=>"Genitiv"};
const TIP={fall:"Frage nach dem Fall: Wer? Wen? Wem? Wessen? Die Antwort nennt den Fall.",adj:"Im Zweifel -en. Das deckt die meisten Felder ab.",prep:"Das Verb verrät den Fall: liegen, stehen, hängen → Dativ. legen, stellen, hängen → Akkusativ.",art:"Markiere schwere Wörter mit ☆. Sie kommen in der nächsten Runde zuerst.",pron:"helfen, danken, gefallen, gehören haben den Dativ: mir, dir, ihm.",gen:"des + -(e)s für Maskulinum und Neutrum, der für Femininum und Plural.",test:"Falsche Antworten kommen in der nächsten Runde zuerst wieder."};
/* ---------- mistakes list: every wrong answer is remembered; it comes back at the start of the next rounds
   and leaves the list after it has been answered right on two different days ---------- */
const today=()=>new Date().toISOString().slice(0,10);
const qKey=q=>q.t+"|"+q.s;
function mistakes(){return store.mist||(store.mist={});}
const plusDays=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);const GAPS=[1,3];function isDue(m){return !m.due||m.due<=today();}function dueCount(){const M=mistakes();return Object.keys(M).filter(k=>isDue(M[k])).length;}
function noteResult(q,ok){const M=mistakes(),k=qKey(q),m=M[k],d=today();
  if(!ok){M[k]={t:q.t,w:d,n:0,last:null,due:d};}
  else if(m&&m.last!==d){m.n++;m.last=d;if(m.n>=3)delete M[k];else m.due=plusDays(GAPS[m.n-1]||3);}
  save();}
function fullPool(t){const T_=x=>q=>Object.assign({t:x,c:0},q);
  if(GT[t])return GT[t].q.map(T_(t));
  return ({prep:()=>PQ.map(q=>Object.assign({t:"prep"},q)),art:()=>ART.concat(ownList()).map(artQ),pron:()=>PRON_Q.map(T_("pron")),gen:()=>GEN_Q.map(T_("gen")),
    fall:()=>FALL_Q.map(q=>Object.assign({t:"fall"},q)).concat(PRON_Q.map(T_("pron"))),adj:()=>ADJ_Q.map(q=>Object.assign({t:"adj"},q))}[t]||(()=>[]))();}
const ALLT=()=>["prep","art","pron","gen","fall","adj"].concat(Object.keys(GT));
function mistQs(t){const M=mistakes(),ks=Object.keys(M);if(!ks.length)return [];const seen={},out=[];
  (t==="test"||t==="err"?ALLT():[t]).forEach(x=>fullPool(x).forEach(q=>{const k=qKey(q);if(M[k]&&isDue(M[k])&&!seen[k]){seen[k]=1;out.push(q);}}));return shuffle(out);}
let ERRMODE=false;   /* a round made only of your mistakes */
function mcStart(t){let list;
  if(ERRMODE)list=mistQs("err").slice(0,15);
  else{const base=bank(t),old=mistQs(t).slice(0,4),have={};old.forEach(q=>have[qKey(q)]=1);list=old.concat(base.filter(q=>!have[qKey(q)])).slice(0,Math.max(base.length,old.length));}
  MC={t,list:list.map(mix),i:0,score:0,done:false,per:{},old:ERRMODE?list.length:Math.min(4,mistQs(t).length)};}
/* ---------- Ergänzen: type the gap yourself, with the phone's autocorrect, suggestions and spellcheck switched off ---------- */
const sameWords=q=>{const k=o=>o.split(/\s+/).sort().join(" ");return q.o.every(x=>k(x)===k(q.o[0]));};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#artNbar button[data-n]");if(!b)return;store.artn=+b.dataset.n;save();MC=null;render();});
const ARTN=()=>[10,20,50].includes(store.artn)?store.artn:20;
const canType=q=>store.typ&&q.s.includes("___")&&q.k!=="c"&&q.o[q.c].length<=24&&!sameWords(q)&&q.t!=="tekamolo"&&!q.o.every(w=>/^((d(er|ie|as|en|em|es))|((ein|kein|mein|dein|sein|ihr|unser|euer|dies|jed|welch)(e|en|em|er|es)?))$/i.test(w));
const deU=w=>w.replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/Ä/g,"Ae").replace(/Ö/g,"Oe").replace(/Ü/g,"Ue").replace(/ß/g,"ss");
function lev(a,b){const d=[];for(let i=0;i<=a.length;i++){d[i]=[i];for(let j=1;j<=b.length;j++)d[i][j]=i?Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)):j;}return d[a.length][b.length];}
function judge(inp,ans,wrong){const a=inp.trim().replace(/\s+/g," "),b=ans;if(!a)return ["no",""];if(a===b)return ["ok",""];
  if(wrong&&wrong.some(w=>w.trim().replace(/\s+/g," ")===a))return ["no",""]; /* Audit 27.11., Punkt 6: eine der falschen Antworten getippt = Grammatikfehler, kein Tippfehler */
  if(a.toLowerCase()===b.toLowerCase())return ["near","Groß- und Kleinschreibung beachten."];
  if(deU(a)===deU(b)||deU(a).toLowerCase()===deU(b).toLowerCase())return ["near","Mit Umlaut oder ß schreiben: "+b+"."];
  if(b.length>=4&&lev(a.toLowerCase(),b.toLowerCase())===1)return ["near","Ein Buchstabe stimmt nicht."];return ["no",""];}
function markDiff(a,b){let i=0;while(i<a.length&&i<b.length&&a[i]===b[i])i++;let j=0;while(j<a.length-i&&j<b.length-i&&a[a.length-1-j]===b[b.length-1-j])j++;
  return esc(a.slice(0,i))+'<u>'+esc(a.slice(i,a.length-j)||"·")+'</u>'+esc(a.slice(a.length-j));}
function mcTyped(){if(!MC||MC.done)return;const q=MC.list[MC.i],inp=$("ans").value,[r,why]=judge(inp,q.o[q.c],q.o.filter((x,k)=>k!==q.c));MC.done=true;(MC.hist||(MC.hist={}))[MC.i]={ty:inp};
  const ok=r==="ok";if(!MC.rp){if(ok)MC.score++;const p=MC.per[q.t]||(MC.per[q.t]=[0,0]);p[1]++;if(ok)p[0]++;if(q.t!=="merk")noteResult(q,ok);}
  {const g=$("gap");if(g)g.textContent=q.o[q.c];}{const u=document.querySelector(".uml");if(u)u.hidden=true;}$("ans").disabled=true;$("ans").classList.add(ok?"ok":r==="near"?"near":"bad");
  $("res").innerHTML=ok?"":r==="near"?'<p class="nr"><b>Fast richtig.</b> Du: '+markDiff(inp.trim(),q.o[q.c])+' · richtig: <b>'+esc(q.o[q.c])+'</b>. '+why+'</p>':'<p class="nr bad">Richtig: <b>'+esc(q.o[q.c])+'</b></p>';
  $("gt").textContent=q.why;mcCount();(STAGE[q.t]||gStage)(q,true);$("bW").className="primary";if(MC.i===MC.list.length-1)$("bW").textContent="Ergebnis →";}
function mcCount(){const q=MC.list[MC.i];$("ct").innerHTML=(q&&q.lv?'<span class="lv">'+q.lv+'</span> ':"")+(MC.i+1)+" / "+MC.list.length+" · "+MC.score+" richtig";}
function mcRender(){if(!MC||MC.t!==T)mcStart(T);clearTimeout(MC.tm);$("stage").classList.remove("res");{const w=$("wNew");if(w)w.remove();}const q=MC.list[MC.i];MC.done=false;const typed=canType(q);document.querySelector(".app").classList.toggle("typ",!!typed);
  if(q.t==="prep")prLegend(false);else $("lg").innerHTML=LG[q.t]||(GT[q.t]&&GT[q.t].lg)||"";
    (STAGE[q.t]||gStage)(q,false);$("bd").textContent=(BADGE[q.t]||(q=>GT[q.t].badge))(q);mcCount();
  {const need=(["art","fall","prep","adj","pron","gen"].includes(T)||(typeof GT!=="undefined"&&GT[T]))&&!ERRMODE;let bar=$("artNbar");
    if(need){if(!bar){bar=document.createElement("div");bar.id="artNbar";$("lg").insertAdjacentElement("afterend",bar);}bar.hidden=false;
      bar.innerHTML='<b class="lgx">Fragen</b><span class="tlen2">'+[10,20,50].map(k=>'<button type="button" data-n="'+k+'" aria-pressed="'+(ARTN()===k)+'">'+k+'</button>').join("")+"</span>";}
    else if(bar)bar.hidden=true;}
  $("cardbody").innerHTML='<p id="tx">'+esc(q.s).replace("___",'<span class="gap" id="gap">&nbsp;</span>').replace(/\[(.+?)\]/,'<mark class="fm">$1</mark>')+'</p>'+(typed?'<div class="answer typ"><input id="ans" data-gramm="false" data-gramm_editor="false" data-enable-grammarly="false" type="text" lang="de" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="Was fehlt?" aria-label="Deine Antwort"><button class="primary" id="chk">Prüfen</button></div><div id="res"></div>':'<div class="opts'+(q.o.every(w=>w.length<=8)?" reihe n"+q.o.length:" long")+(q.t==="art"?" gen":"")+'">'+q.o.map((w,i)=>'<button class="opt" id="o'+i+'" data-i="'+i+'">'+esc(w)+'</button>').join("")+'</div>')+(store.timer&&!typed?'<div class="tbar"><i id="tbi"></i></div>':'')+'<p id="gt"></p><p class="nf" id="nf">'+(store.arthelp&&baseOf(q)&&q.t!=="art"?'Grundform: <b>'+esc(baseOf(q))+'</b>':'')+'</p>';
  document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>mcAnswer(+b.dataset.i));
  if(typed){const a=$("ans");$("chk").onclick=mcTyped;a.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();MC.done?mcNext():mcTyped();}};
    document.querySelectorAll(".uml button").forEach(b=>b.onclick=()=>{if(a.disabled)return;const p=a.selectionStart??a.value.length;a.value=a.value.slice(0,p)+b.dataset.c+a.value.slice(a.selectionEnd??p);a.focus();a.setSelectionRange(p+1,p+1);});
    setTimeout(()=>a.focus(),60);}
  const old=MC.i<MC.old;if(old)$("bd").textContent="↻ Wiederholung · "+$("bd").textContent;$("bd").textContent+=" · Frage "+(MC.i+1)+" / "+MC.list.length;
  setBtns("btns1",[btn("bW","Weiter →","",mcNext),btn("bR","Neu starten","",()=>{MC=null;render()})]);
  setBtns("btns2",ERRMODE?[]:[btn("bT",store.typ?"Ergänzen: an":"Ergänzen: aus",store.typ?"on":"",()=>{store.typ=!store.typ;save();MC=null;render();})]);
  if(store.timer&&!typed){const el=$("tbi");el.style.width="100%";setTimeout(()=>{el.style.transition="width 15s linear";el.style.width="0%";},30);MC.tm=setTimeout(()=>mcAnswer(-1),15000);}}
function mcAnswer(i){if(!MC||MC.done)return;MC.done=true;clearTimeout(MC.tm);const q=MC.list[MC.i];const tb=$("tbi");if(tb){tb.style.transition="none";tb.style.width=getComputedStyle(tb).width;}
  document.querySelectorAll(".opt").forEach((b,k)=>{if(k===q.c)b.classList.add("ok");else if(k===i)b.classList.add("bad");});
  {const g=$("gap");if(g)g.textContent=q.o[q.c];}const ok=i===q.c;(MC.hist||(MC.hist={}))[MC.i]={c:i};if(!MC.rp){if(ok)MC.score++;const p=MC.per[q.t]||(MC.per[q.t]=[0,0]);p[1]++;if(ok)p[0]++;if(q.t!=="merk")noteResult(q,ok);}
  $("gt").textContent=(i<0?"Zeit ist um. ":"")+q.why;mcCount();if(baseOf(q)&&q.t!=="art")$("nf").innerHTML="Grundform: <b>"+esc(baseOf(q))+"</b>";
  (STAGE[q.t]||gStage)(q,true);$("bW").className="primary";if(MC.i===MC.list.length-1)$("bW").textContent="Ergebnis →";}
function mcNext(){if(!MC.done){if($("ans")&&!$("ans").disabled){mcTyped();return;}mcAnswer(-1);return;}if(MC.i<MC.list.length-1){MC.i++;mcRender();return;}
  const n=MC.list.length,s=MC.score,b=store.best||(store.best={});if(!ERRMODE&&MC.t!=="merk"&&(b[MC.t]==null||s/n>b[MC.t]))b[MC.t]=s/n;save();
  const per=Object.entries(MC.per).map(([t,[a,m]])=>'<div><span>'+(TNAME[t]||GT[t].name)+'</span><span>'+a+' / '+m+'</span></div>').join("");
  $("lg").innerHTML="";$("stage").classList.add("res");$("stage").innerHTML='<p class="en big">'+s+' von '+n+' richtig</p><p class="en">'+(s/n>=.85?"Sehr gut!":s/n>=.6?"Gut. Noch eine Runde?":"Schau dir Lernen und Theorie noch einmal an.")+'</p>'+(MC.t==="test"?'<div class="rows" style="max-width:320px;margin:0 auto;width:100%">'+per+'</div>':'')+(Object.keys(mistakes()).length?'<p class="en">Deine Fehler: '+Object.keys(mistakes()).length+'. Sie kommen in den nächsten Runden wieder.</p>':'');
  $("bd").textContent="Ergebnis"+((TESTLV||store.level)&&(TESTLV||store.level)!=="all"?" · "+(TESTLV||store.level):"");$("cardbody").innerHTML='<p id="tx">Runde fertig</p><p id="gt">'+esc(TIP[MC.t]||(GT[MC.t]&&GT[MC.t].tip)||"")+'</p>';{const w=document.createElement("button");w.type="button";w.id="wNew";w.className="wbig";w.innerHTML='<span>Noch eine Runde</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12H22M17 7l5 5-5 5"/></svg>';w.onclick=()=>{const r=$("bR");if(r)r.click()};const alt=$("wNew");if(alt)alt.remove();$("cardbody").after(w)}
  setBtns("btns1",[btn("bR","Noch eine Runde","primary",()=>{MC=null;render()}),btn("bL",MC.t==="test"||MC.t==="merk"?"Start":"Zu Lernen","",()=>MC.t==="test"||MC.t==="merk"?goHome():setMode("learn"))]);}

/* ---------- Satzbau ---------- */
function sbTokens(it){const t=[];it.clauses.forEach(c=>c.seg.forEach(([ty,tx])=>{if(!tx)return;tx.split(" ").forEach(w=>t.push({w,n:norm1(w),type:ty,clause:c}))}));return t;}
function sbGerman(it){const s=it.clauses.map(c=>c.seg.map(x=>x[1]).filter(Boolean).join(" ")).join(", ")+it.p;return s.charAt(0).toUpperCase()+s.slice(1);}
function frameHTML(it){return '<div class="frame">'+it.clauses.map(c=>{const L=c.k==="main"?{vf:"Vorfeld",v1:"Verb 1",mf:"Mittelfeld",v2:"Verb 2"}:{ein:"Einleitung",mf:"Mittelfeld",v2:"Verbende"};
  return '<div class="clause"><span class="ctag">'+(c.k==="main"?"Hauptsatz":"Nebensatz")+'</span><div class="grid'+(c.k==="sub"?" subc":"")+'">'+
   c.seg.map(([ty,tx])=>'<div class="cell '+ty+'"><small>'+L[ty]+'</small>'+(tx?'<span>'+esc(tx)+'</span>':'<span class="empty">'+(ty==="vf"?(c.ref?"↑ Nebensatz":"leer"):"–")+'</span>')+'</div>').join("")+'</div></div>';}).join("")+'</div>';}
function sbLegend(){$("lg").innerHTML='<span><i class="sw" style="background:var(--grey)"></i>Vorfeld</span><span><i class="sw" style="background:var(--mkey)"></i>Satzklammer</span><span><i class="sw" style="box-shadow:inset 0 0 0 1px var(--dot)"></i>Mittelfeld</span><span><i class="sw" style="background:var(--cream);box-shadow:inset 0 0 0 1px var(--line)"></i>Einleitung</span>';}
function sbLearn(){sbLegend();const it=SB[idx];
  $("stage").innerHTML='<p class="en">'+esc(it.en)+'</p><div id="fr" class="'+(self?"masked":"")+'">'+frameHTML(it)+'</div>';
  $("stage").onclick=()=>{const f=$("fr");if(f)f.classList.remove("masked");};
  $("bd").textContent=it.lvl;$("ct").textContent=(idx+1)+" / "+SB.length;
  $("cardbody").innerHTML='<p id="tx">'+esc(it.topic)+'</p><p id="gt">'+esc(it.note)+'</p>';
  setBtns("btns1",[btn("bZ","← Zurück","",()=>{idx=(idx-1+SB.length)%SB.length;render()}),btn("bW","Weiter →","primary",()=>{idx=(idx+1)%SB.length;render()})]);
  setBtns("btns2",[btn("bS","Selbsttest: "+(self?"an":"aus"),"",()=>{self=!self;render()}),btn("bH","Anhören","",()=>speak(sbGerman(it)))]);}
const MIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
let rec=null;
function sbCur(){const L=sbList();return L[gi%L.length];}
function sbList(){return byLevel(SB.map(x=>Object.assign({lv:x.lvl},x)));}
function sbHint(){const it=sbCur(),t=sbTokens(it);const e=$("tip");if(e)e.innerHTML='Beginne mit „<b>'+esc(t[0].w)+'</b>“ · '+esc(it.topic);}
function sbGame(){$("lg").innerHTML="";const L=sbList();const it=sbCur();const nw=sbTokens(it).length;
  $("stage").innerHTML='<div class="sbq"><div class="sbtag"><span>Übersetze ins Deutsche</span><i>'+nw+' Wörter</i></div><p class="sben">'+esc(it.en)+'</p><div class="answer"><input id="ans" data-gramm="false" data-gramm_editor="false" data-enable-grammarly="false" type="text" lang="de" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="done" placeholder="Dein Satz …" aria-label="Deine Antwort"><button class="mic" id="mic" aria-label="Sprechen">'+MIC+'</button></div><p class="tip" id="tip"></p><div id="res"></div></div>';
  $("stage").onclick=null;
  $("bd").textContent=it.topic;$("ct").innerHTML='<span class="lv">'+it.lvl+'</span> '+(gi%L.length+1)+" / "+L.length+" · "+SB.filter(x=>store["sb"+x.id]==="ok").length+" richtig";
  $("cardbody").innerHTML='<p id="gt" class="sbnote">Schreibe oder sprich den ganzen Satz. Satzzeichen und Großschreibung sind egal.</p>';
  $("ans").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();sbCheck();}});
  $("mic").onclick=micGo;
  setBtns("btns1",[btn("bP","Prüfen","primary",sbCheck),btn("bW","Weiter →","",()=>{gi=(gi+1)%sbList().length;render()})]);
  setBtns("btns2",[btn("bTp","Tipp","",sbHint),btn("bL","Lösung","",sbReveal),btn("bH","Anhören","",()=>speak(sbGerman(it)))]);
  /* 11.12.: Zaehler & Weiter ganz unten wie in allen Quizzen */
  const q=$("gqpop");if(q){let n=$("sbnav");if(!n){n=document.createElement("div");n.id="sbnav";n.innerHTML='<span></span><button type="button">Weiter</button>';q.appendChild(n);}
    n.firstChild.textContent=(gi%L.length+1)+" / "+L.length;n.lastChild.onclick=()=>{gi=(gi+1)%sbList().length;render()};}}
function micGo(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  const fail=()=>{$("tip").textContent="Spracheingabe ist hier gesperrt. Nutze das Mikrofon der Tastatur.";};
  if(!SR){fail();$("ans").focus();return;} if(rec){rec.stop();return;}
  try{rec=new SR();rec.lang="de-AT";rec.interimResults=true;
    rec.onresult=e=>{let s="";for(const r of e.results)s+=r[0].transcript;$("ans").value=s;if(e.results[e.results.length-1].isFinal)sbCheck();};
    rec.onerror=fail;rec.onend=()=>{rec=null;const m=$("mic");if(m)m.classList.remove("on");};rec.start();$("mic").classList.add("on");}catch(e){rec=null;fail();}}
