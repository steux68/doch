(function(){const $=id=>document.getElementById(id),app=document.querySelector(".app");if(!app||!$("tabar")||!$("seg"))return;
const bar=document.createElement("div");bar.id="obar";$("seg").after(bar);
const bar2=document.createElement("div");bar2.id="obar2";$("tabar").parentNode.insertBefore(bar2,$("tabar"));
function cell(c,h,fn,d){const b=document.createElement("button");b.type="button";b.className=c;b.innerHTML=h;b.disabled=!!d;if(fn)b.onclick=fn;if(c==="ob-a")b.setAttribute("aria-label",/rotate\(180\)/.test(h)?"zurück":"weiter");return b;}
let t=0;function build(){t=0;bar.innerHTML="";bar2.innerHTML="";if(app.dataset.mode!=="learn")return;
 const z=$("bZ"),w=$("bW"),c=$("ct"),m=/(\d+)\s*\/\s*(\d+)/.exec(c?c.textContent:"");
 bar.appendChild(cell("ob-a","<svg class='ar' width='30' height='30' viewBox='-12 -12 24 24' aria-hidden='true'><path class='dt' transform='rotate(180)' d='M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z'/></svg>",z?()=>z.click():null,z?z.disabled:true));
 const n=document.createElement("div");n.className="ob-n";n.innerHTML=m?"<b>"+("0"+m[1]).slice(-2)+"</b>\u2009/\u2009"+m[2]:"";bar.appendChild(n);
 bar.appendChild(cell("ob-a","<svg class='ar' width='30' height='30' viewBox='-12 -12 24 24' aria-hidden='true'><path class='dt' d='M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z'/></svg>",w?()=>w.click():null,w?w.disabled:true));
 [].forEach.call($("btns2").querySelectorAll("button"),x=>{if(/Anh|Spiel/.test(x.textContent))return;bar2.appendChild(cell("ob-t",x.textContent,()=>x.click(),x.disabled));});}
function q(){if(!t)t=setTimeout(build,0);}
const mo=new MutationObserver(q);[$("btns1"),$("btns2"),$("ct")].forEach(e=>e&&mo.observe(e,{childList:true,subtree:true,characterData:true,attributes:true}));
mo.observe(app,{attributes:true,attributeFilter:["data-mode"]});build();})();