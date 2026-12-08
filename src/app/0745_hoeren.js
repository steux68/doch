/* ---------- Hören: Satz wird vorgelesen, Text bleibt bis zur Antwort verborgen (8.12.2026) ---------- */
(function(){
const fill=q=>q.s.replace("___",q.o[q.c]).replace(/\[(.+?)\]/,"$1");
const on=q=>store.hoer&&q&&q.s&&q.s.includes("___")&&q.o&&q.o[q.c]!=null&&typeof speechSynthesis!=="undefined";
const baseR=mcRender,baseA=mcAnswer,baseT=mcTyped;
function reveal(){try{const q=MC.list[MC.i];if(MC.txh!=null&&$("tx")){$("tx").innerHTML=MC.txh;MC.txh=null;}}catch(e){}}
mcRender=function(){baseR.apply(this,arguments);try{const q=MC.list[MC.i];
  const row=$("btns2");
  if(row&&!ERRMODE){row.hidden=false;row.appendChild(btn("bHo",store.hoer?"Hören: an":"Hören: aus",store.hoer?"on":"",()=>{store.hoer=!store.hoer;save();MC=null;render();}));
    if(on(q))row.appendChild(btn("bHo2","▶ Nochmal",""  ,()=>speak(fill(q))));}
  if(on(q)&&!MC.done&&$("tx")){MC.txh=$("tx").innerHTML;$("tx").innerHTML='<span class="gap">&nbsp;</span> Hör zu und wähle, was fehlt.';setTimeout(()=>speak(fill(q)),250);}
}catch(e){}};
mcAnswer=function(){const r=baseA.apply(this,arguments);reveal();return r;};
mcTyped=function(){const r=baseT.apply(this,arguments);reveal();return r;};
})();
