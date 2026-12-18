(function(){try{var T=document.getElementById("stnT"),SC=document.getElementById("hscroll");if(!T||!SC)return;
function wrap(){var a=T.querySelector(":scope>a.stq");if(!a)return null;var h=document.createElement("div");h.className="hang";
 h.innerHTML='<svg class="wire" viewBox="0 0 100 170" preserveAspectRatio="none" aria-hidden="true"><path d="M20 168 L50 6 L80 168" fill="none" stroke="#55585c" stroke-width="1.4" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg><span class="nail" aria-hidden="true"></span><div class="gf"><span class="tap" aria-hidden="true"></span></div>';
 T.insertBefore(h,a);h.querySelector(".gf").appendChild(a);a.setAttribute("aria-label","Nächstes Zitat");a.title="Antippen: nächstes Zitat";return h;}
var H=wrap();if(!H)return;var A=H.querySelector(".stq");
function fit(){var W=T.clientWidth,Ht=T.clientHeight;if(!W||!Ht)return;var w=Math.min(W*.72,330,(Ht-130)/1.508);w=Math.max(w,200);H.style.width=Math.round(w)+"px";
 var f=Math.min(18,w/18);A.style.setProperty("--fz",f+"px");if(A.clientHeight<40)return;A.classList.remove("tight");var n=0;function need(){var c=A.children;return c[c.length-1].getBoundingClientRect().bottom-c[0].getBoundingClientRect().top;}
 while(need()>A.clientHeight-4&&f>9&&n++<40){f-=.5;if(f<12.5)A.classList.add("tight");A.style.setProperty("--fz",f+"px");}}
fit();requestAnimationFrame(fit);setTimeout(fit,300);addEventListener("resize",fit);new MutationObserver(fit).observe(SC,{attributes:true,attributeFilter:["data-n"]});
var im=A.querySelector("img");if(im)im.addEventListener("load",fit);
var RM=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var th=0,om=0,run=0,last=0,K=20,C=1.1,MAX=7;
function step(t){var dt=Math.min(.04,(t-last)/1000||.016);last=t;om+=(-K*th-C*om)*dt;th+=om*dt;
 if(th>MAX){th=MAX;om=-om*.3}else if(th<-MAX){th=-MAX;om=-om*.3}
 H.style.transform="rotate("+th.toFixed(3)+"deg)";
 if(Math.abs(th)<.03&&Math.abs(om)<.05){th=0;om=0;H.style.transform="";run=0;return;}requestAnimationFrame(step);}
function kick(v){if(RM||(SC.getAttribute("data-n")||"0")!=="0"||!H.getClientRects().length)return;om+=v;if(om>60)om=60;if(om<-60)om=-60;if(!run){run=1;last=performance.now();requestAnimationFrame(step);}}
var y=0,x=0,sgn=1;
SC.addEventListener("touchstart",function(e){var t=e.touches[0];y=t.clientY;x=t.clientX;},{passive:true});
SC.addEventListener("touchmove",function(e){var t=e.touches[0],dy=t.clientY-y,dx=t.clientX-x;y=t.clientY;x=t.clientX;
 kick(Math.abs(dx)>Math.abs(dy)*.5?dx*1.2:-dy*.9);},{passive:true});
SC.addEventListener("wheel",function(e){kick(-e.deltaY*.08*(sgn=-sgn));},{passive:true});
setTimeout(function(){kick(14)},450);
var E=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(m){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m];});};
function nextQ(){if(typeof QUOTES==="undefined")return;var L=QUOTES.filter(function(x){return x&&!x.sec&&x.q;}),n=L.length;if(n<2)return;
 var st=[7,5,3,11,13,17,19,23],k=3;for(var a=0;a<st.length;a++){var g=st[a],b=n;while(b){var r=g%b;g=b;b=r;}if(g===1){k=st[a];break;}}
 var c=0;try{c=parseInt(localStorage.getItem("stnQ")||"0",10)||0;}catch(e){}c++;try{localStorage.setItem("stnQ",String(c));}catch(e){}
 var x=L[(c*k)%n];A.style.opacity=0;setTimeout(function(){A.href=x.u;A.innerHTML='<span class="pic" aria-hidden="true"><i>'+E(x.pic)+'</i>'+(x.w?'<img alt="" data-w="'+E(x.w.join("|"))+'">':'')+'</span><q>'+E(x.q)+'</q><b>'+E(x.who)+'</b><small>'+E(x.when)+' · Wikipedia ↗</small>';
 try{loadPics(A)}catch(e){}var im=A.querySelector("img");if(im)im.addEventListener("load",fit);fit();A.style.opacity=1;},220);}
H.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("small"))return;e.preventDefault();kick((Math.random()<.5?-1:1)*34);nextQ();});
}catch(e){}})();