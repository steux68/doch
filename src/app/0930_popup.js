(function(){const sw=document.getElementById("stagew"),pn=document.getElementById("panel");if(!sw||!pn||document.getElementById("gqpop"))return;const q=document.createElement("div");q.id="gqpop";sw.parentNode.insertBefore(q,sw);q.append(sw,pn);{const nv=document.getElementById("gnav");if(nv)q.insertBefore(nv,sw);}
const g=i=>document.getElementById(i);
let wired=false;
function sync(){const bW=g("bW"),gE=g("gnE"),pE=g("popE");if(!bW||!gE||!pE)return;
if(!wired){wired=true;const oc=gE.onclick;gE.onclick=function(e){return g("popE").hidden?g("bW").click():oc&&oc.call(gE,e);};}
{const s=gE.querySelector("span");if(s&&typeof MC!=="undefined"&&MC){const t=MC.i===MC.list.length-1?"Ergebnis":"Weiter";if(s.textContent!==t)s.textContent=t;}}
{const c=g("gchip");if(c&&typeof MC!=="undefined"&&MC&&MC.list){const t=(MC.i<MC.old?"↻ ":"")+(MC.i+1)+" / "+MC.list.length;if(c.textContent!==t)c.textContent=t;}}
if(!pE.hidden)return;const ready=bW.classList.contains("primary");if(gE.hidden)gE.hidden=false;if(gE.disabled===ready)gE.disabled=!ready;}
setInterval(sync,120);})();