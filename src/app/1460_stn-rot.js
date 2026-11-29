/* Staunen title page: a different quote each time the page is opened, cycling through all of them (stride walk, so every quote comes once before any repeats) */
(function(){try{if(typeof DMODE==="undefined"||DMODE!=="s")return;var T=document.getElementById("stnT");if(!T||typeof QUOTES==="undefined")return;
var L=QUOTES.filter(function(x){return x&&!x.sec&&x.q;}),n=L.length;if(n<2)return;
var st=[7,5,3,11,13,17,19,23],k=3;for(var a=0;a<st.length;a++){var g=st[a],b=n;while(b){var t=g%b;g=b;b=t;}if(g===1){k=st[a];break;}}
var c=0;try{c=parseInt(localStorage.getItem("stnQ")||"-1",10);if(isNaN(c))c=-1;}catch(e){c=-1;}
c=c+1;try{localStorage.setItem("stnQ",String(c));}catch(e){}
var x=L[(c*k)%n],E=function(t){return String(t==null?"":t).replace(/[&<>"]/g,function(m){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m];});};
T.innerHTML='<a class="stq" href="'+E(x.u)+'" target="_blank" rel="noopener"><span class="pic" aria-hidden="true"><i>'+E(x.pic)+'</i>'+(x.w?'<img alt="" data-w="'+E(x.w.join("|"))+'">':'')+'</span><q>'+E(x.q)+'</q><b>'+E(x.who)+'</b><small>'+E(x.when)+' \u00b7 Wikipedia \u2197</small></a>';
try{loadPics(T)}catch(e){}}catch(e){}})();
