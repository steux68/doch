/* [Impressum] auf der Titelseite öffnet das Fenster nur mit Impressum, Datenschutz & Version; das Zahnrad öffnet Info & Einstellungen (12.12.2026) */
(function(){var l=document.getElementById('infoLink'),cg=document.getElementById('cogb'),want=false;
function modus(imp){var t=document.getElementById('setpt'),b=document.getElementById('setb'),h=document.getElementById('impH');if(!t||!b||!h)return;
 t.textContent=imp?'Impressum':'Info & Einstellungen';
 var kids=[].slice.call(b.children),ver=kids.filter(function(k){return /^Version\s/.test(k.textContent.trim());})[0];
 kids.forEach(function(k){var vor=!!(k.compareDocumentPosition(h)&Node.DOCUMENT_POSITION_FOLLOWING),nach=!!(ver&&ver!==k&&(ver.compareDocumentPosition(k)&Node.DOCUMENT_POSITION_FOLLOWING));k.hidden=imp&&(vor||nach);});
 if(imp)h.hidden=true;else h.hidden=false;}
function open(e){if(e){e.stopPropagation();e.preventDefault();}want=true;if(cg)cg.click();}
if(cg)cg.addEventListener('click',function(){var imp=want;want=false;modus(imp);[0,60,250,700].forEach(function(ms){setTimeout(function(){var b=document.getElementById('setb');if(b)b.scrollTop=0;},ms);});});
if(l){l.textContent='[Impressum]';l.onclick=open;}
var r=document.getElementById('implink');if(r)r.onclick=open;})();
