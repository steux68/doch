(function(){/* 28.11.: Balken-Zusatz „… usw...“ – passt er nicht in den Balken, fällt das letzte Wort weg (z. B. bei 320 px) */
var mo;function obs(){document.querySelectorAll(".hb small").forEach(function(sm){mo.observe(sm,{childList:true,characterData:true,subtree:true});});}
function fit(){mo.disconnect();document.querySelectorAll(".hb small").forEach(function(sm){if(!/usw\.\.\.$/.test(sm.textContent))return;var b=sm.closest(".hb");
 if(sm.dataset.short!==sm.textContent)sm.dataset.full=sm.textContent;sm.textContent=sm.dataset.full;
 var it=sm.dataset.full.replace(/ usw\.\.\.$/,"").split(" · ");while(b.scrollWidth>b.clientWidth+1&&it.length>1){it.pop();sm.textContent=it.join(" · ")+" usw...";}
 sm.dataset.short=sm.textContent;});obs();}
mo=new MutationObserver(function(){setTimeout(fit,0);});addEventListener("resize",fit);setTimeout(fit,300);setTimeout(fit,1500);})();
