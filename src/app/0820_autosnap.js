/* rastet am Abschnittsanfang ein, wenn das Scrollen aufhoert und ein Anfang nah ist */
(function(){try{if(typeof SC==="undefined"||typeof allTop!=="function"||typeof ALLP==="undefined")return;
var last=SC.scrollTop,dir=0,timer=0,touching=false,busy=0;var lock=null;/*snap-lock*/
function open(){return !!document.querySelector(".tlpop:not([hidden]),dialog[open]");}
function pts(){return ALLP.map(function(_,i){return Math.round(allTop(i));});}
var seen=-1;function settle(){if(touching||open())return;var y0=SC.scrollTop;if(Math.abs(y0-seen)>1){seen=y0;clearTimeout(timer);timer=setTimeout(settle,350);return;}seen=-1;var y=SC.scrollTop,V=SC.clientHeight,P=pts(),best=null,bd=1e9,max=SC.scrollHeight-V;
 P.forEach(function(p){if(p>max+2)return;var d=p-y,a=Math.abs(d);if(a<3){lock=p;return;}if(p===lock&&a<.6*V)return;var lim=d>0?(dir>0?.45:0):(dir<0?.45:0);if(a<lim*V&&a<bd){bd=a;best=p;}});
 if(best===null)return;lock=best;busy=Date.now()+900;SC.scrollTo({top:best,behavior:(typeof reduceM!=="undefined"&&reduceM)?"auto":"smooth"});}
SC.addEventListener("scroll",function(){var y=SC.scrollTop;if(lock!==null&&Math.abs(y-lock)>.6*SC.clientHeight)lock=null;if(Math.abs(y-last)>0){dir=y>last?1:-1;last=y;}if(Date.now()<busy)return;clearTimeout(timer);timer=setTimeout(settle,600);},{passive:true});
SC.addEventListener("touchstart",function(){touching=true;clearTimeout(timer);},{passive:true});
SC.addEventListener("touchend",function(){touching=false;clearTimeout(timer);timer=setTimeout(settle,700);},{passive:true});
SC.addEventListener("touchcancel",function(){touching=false;},{passive:true});
window.__snapSettle=settle;}catch(e){}})();
