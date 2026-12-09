(function(){const $=id=>document.getElementById(id),app=document.querySelector(".app"),g=$("gqpop");if(!app||!g)return;
const row=document.createElement("div");row.id="srow";g.parentNode.insertBefore(row,g);
let best=0,streak=0,last=null,seen={};try{best=+localStorage.getItem("doch-best")||0}catch(e){}
function upd(){if(app.dataset.mode!=="game"||typeof MC==="undefined"||!MC||!MC.list){row.innerHTML="";return;}
 const key=MC.list.length+":"+(MC.t&&MC.t.t||"");if(MC.i===0&&MC.score===0&&Object.keys(seen).length){seen={};streak=0;}
 const body=$("cardbody"),ans=body&&body.querySelector(".opt.ok,.opt.bad,.answer .ok,.answer .bad");
 if(ans&&!seen[MC.i]){seen[MC.i]=1;if(body.querySelector(".opt.bad,.bad"))streak=0;else{streak++;if(streak>best){best=streak;try{localStorage.setItem("doch-best",best)}catch(e){}}}}
 const st=$("stage"),n=(st&&st.classList.contains("res"))?MC.list.length:Object.keys(seen).length;
 const nb=$("artNbar"),has=nb&&!nb.hidden&&nb.querySelector("button[data-n]"),cur=(typeof ARTN==="function"?ARTN():20);
 /* 10.12.2026: ein Block: Farben, Fragen, Modus, Stand */
 const lg=$("lg"),modes=[["bT","Ergänzen",!!store.typ],["bHo","Hören",!!store.hoer]].filter(m=>$(m[0]));
 const L=x=>'<span class="gl">'+x+'</span>',neu='<button type="button" class="gn">Neu</button>';
 let h="";
 if(lg&&lg.textContent.trim()){const art=lg.textContent.replace(/\s/g,"")==="der·die·das";
  h+=L("Farben")+(art?'<div class="gf art3"><b>der</b><b>die</b><b>das</b></div>':'<div class="gf lg">'+lg.innerHTML+'</div>');}
 if(has)h+=L("Fragen")+'<div class="gw">'+[10,20,50].map(k=>'<button type="button" class="gc" data-n="'+k+'" aria-pressed="'+(cur===k)+'">'+k+'</button>').join("")+neu+'</div>';
 if(modes.length)h+=L("Modus")+'<div class="gw">'+modes.map(m=>'<button type="button" class="gm" data-b="'+m[0]+'" aria-pressed="'+m[2]+'">'+m[1]+'</button>').join("")+(has?"":neu)+'</div>';
 h+=L("Stand")+'<div class="gw"><span class="gs">Punkte <b>'+MC.score+'</b> / '+n+' \u00b7 Serie <b>'+streak+'</b> \u00b7 Beste <b>'+best+'</b></span>'+(has||modes.length?"":neu)+'</div>';
 row.className="kopf";if(row.dataset.h===h&&row.firstChild)return;row.dataset.h=h;row.innerHTML=h;
 row.querySelector(".gn").onclick=()=>{const r=$("bR");if(r)r.click();};
 row.querySelectorAll(".gc").forEach(b=>b.onclick=()=>{const x=document.querySelector('#artNbar button[data-n="'+b.dataset.n+'"]');if(x)x.click();});
 row.querySelectorAll(".gm").forEach(b=>b.onclick=()=>{const x=$(b.dataset.b);if(x)x.click();});}
let t=0;const q=()=>{if(!t)t=setTimeout(()=>{t=0;upd()},0)};
new MutationObserver(q).observe(g,{childList:true,subtree:true,attributes:true,characterData:true});
new MutationObserver(q).observe(app,{attributes:true,attributeFilter:["data-mode"]});upd();})();