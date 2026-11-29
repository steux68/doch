/* Staunen: am Ende einer Liste weiterwischen / -scrollen oeffnet den naechsten Abschnitt (Leiste wandert wie beim Antippen); am Anfang nach unten = voriger */
(function(){if(typeof DMODE==="undefined"||DMODE!=="s")return;const sc=document.getElementById("hscroll");if(!sc)return;const SEC=["quotes","rede","gram","hist"];
function bars(){return [].slice.call(sc.querySelectorAll(":scope>.hb")).slice(0,4);}
function cur(){return SEC.indexOf(sc.getAttribute("data-sec"));}
function prim(){const P=document.getElementById("p-"+sc.getAttribute("data-sec"));if(!P)return null;if(/auto|scroll/.test(getComputedStyle(P).overflowY)&&P.scrollHeight>P.clientHeight+2)return P;const q=P.querySelector(".qbs");return q&&q.scrollHeight>q.clientHeight+2?q:P;}
function edge(){const e=prim();if(!e||e.scrollHeight<=e.clientHeight+2)return{top:true,end:true};return{top:e.scrollTop<=2,end:e.scrollTop+e.clientHeight>=e.scrollHeight-3};}
let busy=0,y0=0,x0=0,t0=0,E=null,wl=0;
function go(d){const B=bars();if(sc.getAttribute("data-n")==="0"){if(d>0&&B[0]&&Date.now()>=busy){busy=Date.now()+900;B[0].click();}return;}const i=cur(),j=i+d;if(i<0||j<0||j>3||!B[j]||Date.now()<busy)return;busy=Date.now()+900;B[j].click();}
sc.addEventListener("touchstart",e=>{const t=e.touches[0];y0=t.clientY;x0=t.clientX;t0=Date.now();E=edge();},{passive:true});
sc.addEventListener("touchend",e=>{e.stopImmediatePropagation();if(!E)return;const t=e.changedTouches[0],dy=t.clientY-y0,dx=t.clientX-x0,En=E;E=null;
 if(Math.abs(dy)<60||Math.abs(dx)>Math.abs(dy)*.6||Date.now()-t0>900)return;
 if(e.target.closest&&e.target.closest("input,textarea,select,.hb,.tlpop"))return;
 const n=edge();if(dy<0&&En.end&&n.end)go(1);else if(dy>0&&En.top&&n.top)go(-1);},{passive:true,capture:true});
sc.addEventListener("wheel",e=>{e.stopImmediatePropagation();const gap=Date.now()-wl;wl=Date.now();if(Math.abs(e.deltaY)<40||gap<250)return;const n=edge();if(e.deltaY>0&&n.end)go(1);else if(e.deltaY<0&&n.top)go(-1);},{passive:true,capture:true});
})();