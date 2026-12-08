(function(){const $=id=>document.getElementById(id),app=document.querySelector(".app"),g=$("gqpop");if(!app||!g)return;
const row=document.createElement("div");row.id="srow";g.parentNode.insertBefore(row,g);
let best=0,streak=0,last=null,seen={};try{best=+localStorage.getItem("doch-best")||0}catch(e){}
function upd(){if(app.dataset.mode!=="game"||typeof MC==="undefined"||!MC||!MC.list){row.innerHTML="";return;}
 const key=MC.list.length+":"+(MC.t&&MC.t.t||"");if(MC.i===0&&MC.score===0&&Object.keys(seen).length){seen={};streak=0;}
 const body=$("cardbody"),ans=body&&body.querySelector(".opt.ok,.opt.bad,.answer .ok,.answer .bad");
 if(ans&&!seen[MC.i]){seen[MC.i]=1;if(body.querySelector(".opt.bad,.bad"))streak=0;else{streak++;if(streak>best){best=streak;try{localStorage.setItem("doch-best",best)}catch(e){}}}}
 const st=$("stage"),n=(st&&st.classList.contains("res"))?MC.list.length:Object.keys(seen).length;
 const nb=$("artNbar"),has=nb&&!nb.hidden&&nb.querySelector("button[data-n]"),cur=(typeof ARTN==="function"?ARTN():20);
 let h="";if(has)h+='<span class="gl">Fragen</span>'+[10,20,50].map((k,i)=>'<button type="button" class="gc" data-n="'+k+'" style="grid-column:'+(i+2)+'" aria-pressed="'+(cur===k)+'">'+k+'</button>').join("");
 h+='<span class="gl" style="grid-row:'+(has?2:1)+'">Stand</span><span class="gs">Punkte <b>'+MC.score+'</b> / '+n+' \u00b7 Serie <b>'+streak+'</b> \u00b7 Beste <b>'+best+'</b></span><button type="button" class="gn">Neu</button>';
 row.className=has?"two":"one";row.innerHTML=h;
 row.querySelector(".gn").onclick=()=>{const r=$("bR");if(r)r.click();};
 row.querySelectorAll(".gc").forEach(b=>b.onclick=()=>{const x=document.querySelector('#artNbar button[data-n="'+b.dataset.n+'"]');if(x)x.click();});}
let t=0;const q=()=>{if(!t)t=setTimeout(()=>{t=0;upd()},0)};
new MutationObserver(q).observe(g,{childList:true,subtree:true,attributes:true,characterData:true});
new MutationObserver(q).observe(app,{attributes:true,attributeFilter:["data-mode"]});upd();})();