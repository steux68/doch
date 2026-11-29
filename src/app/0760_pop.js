/* Pfeile steuern die vorhandenen Knoepfe Zurueck/Weiter */
(function(){const $=id=>document.getElementById(id),r=$("btns1");if(!r)return;
function sync(){const z=$("bZ"),w=$("bW"),st=$("stage"),on=w&&st&&!st.hidden&&st.offsetParent!==null&&/^(Weiter|Ergebnis)/.test(w.textContent);
 [z,w].forEach(b=>{if(b)b.classList.toggle("popgone",!!on)});
 $("popA").hidden=!(on&&z);$("popE").hidden=!on;if(on){if(z)$("popA").disabled=z.disabled;$("popE").disabled=w.disabled;}}
$("popA").onclick=()=>{const z=$("bZ");if(z)z.click();};
$("popE").onclick=()=>{const w=$("bW");if(w)w.click();};
new MutationObserver(sync).observe(r,{childList:true,subtree:true,attributes:true});
new MutationObserver(sync).observe($("stage"),{attributes:true,childList:true});sync();})();
