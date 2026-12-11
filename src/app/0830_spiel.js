/* Spiel: misst pro Runde alle Hoehen vorab und reserviert sie, damit nichts springt */
(function(){const $=id=>document.getElementById(id),app=document.querySelector(".app");
if(typeof mcRender!=="function"||!app)return;
const base=mcRender,VARS=["--hx","--ho","--hl","--sh","--sk"],H=e=>e.getBoundingClientRect().height,P=(k,v)=>app.style.setProperty(k,v);
function lock(){const st=$("stage"),cb=$("cardbody"),tx=$("tx"),gt=$("gt"),nf=$("nf"),lg=$("lg"),card=document.querySelector("#panel .card"),top=card&&card.querySelector(".top");
 if(!MC||!MC.list||!st||!cb||!tx||!gt||!nf||!lg||!card)return;
 const cur=MC.list[MC.i];if(!cur)return;MC.lw=innerWidth;VARS.forEach(v=>app.style.removeProperty(v));
 const sTx=tx.innerHTML,sGt=gt.textContent,sNf=nf.innerHTML,sLg=lg.innerHTML;let hx=0,ho=0,hg=0,hn=0,hl=0,hs=0;st.classList.add("meas");
 try{MC.list.forEach(q=>{
  const t0=esc(q.s).replace(/\[(.+?)\]/,'<mark class="fm">$1</mark>');
  tx.innerHTML=t0.replace("___",'<span class="gap">&nbsp;</span>');hx=Math.max(hx,H(tx));
  tx.innerHTML=t0.replace("___",'<span class="gap">'+esc(q.o[q.c])+'</span>');hx=Math.max(hx,H(tx));
  if(!canType(q)){const t=document.createElement("div");t.className="opts"+(q.o.every(w=>w.length<=8)?" reihe n"+q.o.length:" long")+(q.t==="art"?" gen":"");t.style.visibility="hidden";
   t.innerHTML=q.o.map(w=>'<button class="opt ok">'+esc(w)+'</button>').join("");cb.appendChild(t);ho=Math.max(ho,H(t));cb.removeChild(t);}
  gt.textContent="Nicht ganz. "+q.why;hg=Math.max(hg,H(gt));
  if(baseOf(q)&&q.t!=="art"){nf.innerHTML="Grundform: <b>x</b>";hn=Math.max(hn,H(nf));}
  if(q.t==="prep")prLegend(false);else lg.innerHTML=LG[q.t]||(GT[q.t]&&GT[q.t].lg)||"";hl=Math.max(hl,H(lg));
  [false,true].forEach(rev=>{try{(STAGE[q.t]||gStage)(q,rev);hs=Math.max(hs,H(st));}catch(e){}});});}catch(e){}
 tx.innerHTML=sTx;gt.textContent=sGt;nf.innerHTML=sNf;
 if(cur.t==="prep")prLegend(false);else lg.innerHTML=sLg;
 try{(STAGE[cur.t]||gStage)(cur,false);if(MC.done)(STAGE[cur.t]||gStage)(cur,true);}catch(e){}
 st.classList.remove("meas");
 const cap=Math.max(150,Math.round(innerHeight*.4));hs=Math.max(84,Math.min(Math.ceil(hs)+4,cap));
 [["--hx",hx],["--ho",ho],["--hl",hl]].forEach(a=>P(a[0],(Math.ceil(a[1]*100)/100)+"px"));P("--sh",hs+"px");P("--sk","1");
 /* Platz fuer die Erklaerung (hoechstens drei Zeilen) und Grundform: sonst wird der Inhalt der Buehne verkleinert */
 const need=Math.min(hg+hn,76),sh0=hs;
 for(let n=0;n<3;n++){const used=H(cb)+(top?H(top):0)+16,avail=document.getElementById("panel").clientHeight-(document.getElementById("gnav")?H(document.getElementById("gnav")):0)-52,free=Math.max(card.clientHeight,avail)-used-H(gt)-H(nf),d=need-free;
  if(d<=1)break;const nh=Math.max(Math.round(sh0*.7),hs-Math.ceil(d));if(nh>=hs)break;hs=nh;P("--sh",hs+"px");P("--sk",(hs/sh0).toFixed(3));}}
mcRender=function(){base.apply(this,arguments);try{if(MC&&MC.lw!==innerWidth)lock();}catch(e){}};
let rt=0;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{try{if(MC&&app.dataset.mode==="game"&&MC.lw!==innerWidth)lock();}catch(e){}},200);});})();
