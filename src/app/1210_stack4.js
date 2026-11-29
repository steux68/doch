(function(){
const $=id=>document.getElementById(id);
function go2(m){try{sessionStorage.setItem("dochMode",m);}catch(e){}location.reload();}
const old=$("dsw");if(old){const t=document.createElement("button");t.type="button";t.id="dsw4";t.dataset.m=DMODE;t.setAttribute("role","switch");t.setAttribute("aria-checked",String(DMODE==="s"));t.setAttribute("aria-label","Studieren oder Staunen");
 t.innerHTML='<span class="t1">Studieren</span><span class="pill"><i class="knob"></i></span><span class="t2">Staunen</span>';
 t.onclick=()=>go2(DMODE==="s"?"d":"s");old.parentNode.insertBefore(t,old);}
const AR='<svg viewBox="0 0 18 10" width="18" height="10" aria-hidden="true" style="flex:none"><path d="M0 5H16M12 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',AL='<svg viewBox="0 0 18 10" width="18" height="10" aria-hidden="true" style="flex:none"><path d="M18 5H2M6 1L2 5l4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const lb=document.querySelectorAll("#hscroll>.hb")[DMODE==="s"?4:3];if(lb){const b=lb.querySelector("b");if(b)b.innerHTML=DMODE==="s"?AL+"<span>Studieren</span>":"<span>Staunen</span>"+AR;}
if(DMODE==="s"){const bs=[].slice.call(document.querySelectorAll("#hscroll>.hb")),sec=["quotes","rede","gram","hist"],sc=$("hscroll");
 function pick(i){sc.setAttribute("data-sec",sec[i]);bs.slice(0,4).forEach((b,k)=>b.classList.toggle("sel",k===i));[$("p-quotes"),$("p-rede"),$("p-hist"),$("p-gram")].forEach(e=>e&&(e.scrollTop=0));}
 bs.slice(0,4).forEach((b,i)=>{b.style.bottom="auto";b.addEventListener("click",e=>{e.stopImmediatePropagation();pick(i);},true);});
 let t0=0;try{t0=+(sessionStorage.getItem("dochTarget")||0);}catch(e){}pick(t0>=0&&t0<4?t0:0);}
function row(sec,label,m){if(!sec)return;const w=document.createElement("div");w.className="endblk enter";const b=document.createElement("button");b.type="button";b.className="enterrow";b.innerHTML="<b>"+label+"</b><small>\u2192</small>";b.onclick=()=>go2(m);w.appendChild(b);sec.appendChild(w);}
row($("p-study"),"Studieren öffnen","d");
})();