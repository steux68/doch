(function(){if(typeof DMODE==="undefined"||DMODE!=="s")return;var sc=document.getElementById("hscroll");if(!sc)return;
var T=document.getElementById("stnT");sc.insertBefore(T,sc.firstChild);try{loadPics(T)}catch(e){}
var bars=function(){return [].slice.call(sc.querySelectorAll(":scope>.hb")).slice(0,4)},rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
var tg=0;try{tg=+(sessionStorage.getItem("dochTarget")||0)}catch(e){}
sc.setAttribute("data-n",tg>0?String(Math.min(4,tg+1)):"0");
var DUR=700,EASE="cubic-bezier(.4,.1,.2,1)",PN=["p-quotes","p-rede","p-gram","p-hist"];
function flip(fn,pi){var bs=bars(),a=bs.map(function(b){return b.getBoundingClientRect().top});fn();var dd=0;
 if(rm)return;bs.forEach(function(b,i){var d=a[i]-b.getBoundingClientRect().top;if(i===pi)dd=d;if(!d)return;b.style.transition="none";b.style.transform="translateY("+d+"px)";b.getBoundingClientRect();b.style.transition="transform "+DUR+"ms "+EASE;b.style.transform="";setTimeout(function(){b.style.transition=""},DUR+60)});
 if(dd>0)setTimeout(function(){var P=document.getElementById(PN[pi]);if(P&&P.animate)P.animate([{transform:"translateY("+dd+"px)"},{transform:"none"}],{duration:DUR,easing:EASE})},0);}
sc.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".hb");if(!b||b.parentNode!==sc)return;var i=bars().indexOf(b);if(i<0)return;
 var n=+sc.getAttribute("data-n");
 if(n>0&&b.classList.contains("sel")&&i===n-1){e.stopPropagation();flip(function(){sc.setAttribute("data-n","0")},-1);return;}
 if(n!==i+1){flip(function(){sc.setAttribute("data-n",String(i+1))},i);}
},true);})();