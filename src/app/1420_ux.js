(function(){
/* ---- Sehen: variant rows behind "mehr" ---- */
var openMore=false,pend=0;
function fix(){pend=0;return;var th=document.getElementById("theo");if(!th)return;var root=th.querySelector("#sv");if(!root||root.querySelector(".xmore"))return;
 var rows=[].slice.call(root.children).filter(function(c){return c.classList.contains("svg")});
 var sec=rows.filter(function(r){var t=(r.innerText||"").trim().toUpperCase();return /^KURZ(\s|$)/.test(t)||/^LERNEN \(HABEN\)/.test(t)});
 if(!sec.length)return;
 var need=sec.some(function(r){var on=r.querySelector(".svo.on"),f=r.querySelector(".svo");return on&&f&&on!==f});
 var open=need||openMore;
 var t=document.createElement("div");t.className="svg xmore";t.style.setProperty("--n","1");
 var b=document.createElement("span");b.setAttribute("role","button");b.tabIndex=0;b.className="svb svo fr";t.appendChild(b);
 function paint(){sec.forEach(function(r){r.classList.toggle("xh",!open)});b.textContent=open?"weniger ▴":"mehr: Nebensatz · Frage · gehen ▾"}
 function tog(){open=!open;openMore=open;paint()}
 b.onclick=tog;b.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();tog()}};
 sec[0].parentNode.insertBefore(t,sec[0]);paint();}
function sched(){if(!pend){pend=1;requestAnimationFrame(fix)}}
function boot(){var th=document.getElementById("theo");if(!th){setTimeout(boot,300);return}new MutationObserver(sched).observe(th,{childList:true,subtree:true});sched()}
boot();
/* ---- Heute üben ---- */
function ready(){return typeof openTopic==="function"&&typeof mcStart==="function"&&typeof fullPool==="function"&&typeof ALLT==="function"&&typeof mistQs==="function"&&typeof mix==="function"&&typeof qKey==="function"&&typeof store!=="undefined"}
function inst(){if(!ready()){setTimeout(inst,300);return}
 var oT=openTopic;openTopic=function(t){window.__daily=!!window.__dArm;window.__dArm=0;return oT.apply(this,arguments)};
 var oS=mcStart;mcStart=function(t){if(!window.__daily||ERRMODE)return oS.apply(this,arguments);
  var seen={},list=[],mq=mistQs("err").slice(0,5);mq.forEach(function(q){seen[qKey(q)]=1;list.push(q)});
  var best=store.best||{},tops=ALLT().filter(function(x){try{return fullPool(x).length>3}catch(e){return false}}).map(function(x){var b=best[x];return {t:x,s:(b==null?0.4:b)+Math.random()*0.05}}).sort(function(a,b){return a.s-b.s}).slice(0,3);
  var need=15-list.length,per=Math.ceil(need/tops.length);
  tops.forEach(function(tp){var pool=fullPool(tp.t).filter(function(q){return q.k!=="c"&&!seen[qKey(q)]}),k=0;shuffle(pool);pool.forEach(function(q){if(k<per&&list.length<15){seen[qKey(q)]=1;list.push(q);k++}})});
  shuffle(list);MC={t:t,list:list.map(mix),i:0,score:0,done:false,per:{},old:mq.length};};
 var rcb=document.querySelector(".rcb");if(rcb&&!document.getElementById("dayb")){var b=document.createElement("button");b.id="dayb";b.className="dayb";b.type="button";
  b.innerHTML='<span><small>Heute üben</small><b>15 Fragen</b></span><b>→</b>';
  b.onclick=function(){window.__dArm=1;ERRMODE=false;openTopic("test");var tt=document.getElementById("ttl");if(tt)tt.textContent="Heute üben";setMode("game")};rcb.insertBefore(b,rcb.firstChild)}}
inst();})();