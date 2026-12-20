/* Pfeile steuern die vorhandenen Knoepfe Zurueck/Weiter */
(function(){const $=id=>document.getElementById(id),r=$("btns1");if(!r)return;
/* 21.12.2026: nur schreiben, wenn sich etwas ändert – sonst stoßen sich die Beobachter endlos gegenseitig an */
const put=(e,k,v)=>{if(e&&e[k]!==v)e[k]=v;};
function sync(){const z=$("bZ"),w=$("bW"),st=$("stage"),on=w&&st&&!st.hidden&&st.offsetParent!==null&&/^(Weiter|Ergebnis)/.test(w.textContent);
 [z,w].forEach(b=>{if(b&&b.classList.contains("popgone")!==!!on)b.classList.toggle("popgone",!!on)});
 put($("popA"),"hidden",!(on&&z));put($("popE"),"hidden",!on);if(on){if(z)put($("popA"),"disabled",z.disabled);put($("popE"),"disabled",w.disabled);}}
$("popA").onclick=()=>{const z=$("bZ");if(z)z.click();};
$("popE").onclick=()=>{const w=$("bW");if(w)w.click();};
new MutationObserver(sync).observe(r,{childList:true,subtree:true,attributes:true});
new MutationObserver(sync).observe($("stage"),{attributes:true,childList:true});sync();})();
