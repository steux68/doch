(function(){
function T(){return typeof today==="function"?today():new Date().toISOString().slice(0,10)}
function Y(){return new Date(Date.now()-864e5).toISOString().slice(0,10)}
function S(){return store.dser||(store.dser={last:null,n:0})}
function cur(){var d=S();return (d.last===T()||d.last===Y())?d.n:0}
function paint(){var b=document.getElementById("dayb");if(!b)return;var d=S(),n=cur(),done=d.last===T(),k=n%7||(n?7:0),c="";
 for(var i=0;i<7;i++)c+='<i class="'+(i<k?"on":"")+'"></i>';
 b.innerHTML='<span><small>Heute üben'+(n?' · '+n+(n===1?' Tag':' Tage')+' in Folge':'')+(done?' · <span class="ok">✓ erledigt</span>':'')+'</small><b>15 Fragen</b><span class="ser" aria-hidden="true">'+c+'</span></span><b>→</b>';}
function mark(){var d=S(),t=T();if(d.last===t)return;d.n=(d.last===Y())?d.n+1:1;d.last=t;save();paint()}
function watch(){var bd=document.getElementById("bd");if(!bd||!document.getElementById("dayb")){setTimeout(watch,400);return}
 paint();
 new MutationObserver(function(){if(window.__daily&&/^Ergebnis/.test(bd.textContent||""))mark()}).observe(bd,{childList:true,characterData:true,subtree:true});
 var h=document.getElementById("home");if(h)new MutationObserver(function(){if(!h.hidden)paint()}).observe(h,{attributes:true,attributeFilter:["hidden"]});}
watch();})();