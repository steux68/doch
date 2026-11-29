(function(){
const app=document.querySelector(".app"),vv=window.visualViewport,ct=document.getElementById("ct"),sp=document.querySelector(".titlebar .spacer");
function cnt(){if(!sp)return;if(app.dataset.mode!=="game"||!ct){sp.textContent="";return;}const lv=ct.querySelector(".lv"),r=ct.textContent.replace(lv?lv.textContent:"","").replace(/\s*richtig/,"").trim();sp.textContent=(lv?lv.textContent+" · ":"")+r+" ✓";}
if(ct){new MutationObserver(cnt).observe(ct,{childList:true,characterData:true,subtree:true});}
new MutationObserver(cnt).observe(app,{attributes:true,attributeFilter:["data-mode"]});cnt();
function kb(){const a=document.activeElement,typing=a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA")&&!a.disabled&&app.dataset.mode==="game";
 const h=vv?vv.height:innerHeight,open=!!typing&&h<innerHeight*.8;
 document.documentElement.style.setProperty("--vvh",Math.round(h)+"px");app.classList.toggle("kbo",open);if(open)scrollTo(0,0);}
if(vv)vv.addEventListener("resize",kb);
addEventListener("focusin",()=>setTimeout(kb,350));addEventListener("focusout",()=>setTimeout(kb,350));
})();