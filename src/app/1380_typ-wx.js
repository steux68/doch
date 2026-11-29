(function(){var iv=setInterval(function(){if(typeof mcTyped!=="function"||typeof MC==="undefined"||mcTyped.__tw)return;var o=mcTyped;
mcTyped=function(){var q=MC&&MC.list&&MC.list[MC.i],was=MC&&MC.done;o.apply(this,arguments);if(was||!q||!window.WX)return;
var a=document.getElementById("ans"),inp=((a&&a.value)||"").trim().replace(/\s+/g," ");if(!inp||inp===String(q.o[q.c]))return;
var i=q.o.findIndex(function(x){return String(x).toLowerCase()===inp.toLowerCase()});if(i<0||i===q.c)return;var r=WX[q.s+"|"+q.o[i]];if(!r)return;
var res=document.getElementById("res");if(!res)return;var d=document.createElement("p");d.className="nr";d.textContent="Nicht „"+q.o[i]+"“. "+r;res.appendChild(d);};
mcTyped.__tw=1;clearInterval(iv)},300)})();