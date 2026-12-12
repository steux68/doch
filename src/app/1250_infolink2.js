/* [Impressum] auf der Titelseite öffnet das Fenster ohne den Block Einstellungen (Titel IMPRESSUM); das Zahnrad öffnet Info & Einstellungen (12.12.2026) */
(function(){var l=document.getElementById('infoLink'),cg=document.getElementById('cogb'),want=false;
function modus(imp){var t=document.getElementById('setpt'),b=document.getElementById('setb'),st=document.getElementById('sets');if(!t||!b)return;
 t.textContent=imp?'Impressum':'Info & Einstellungen';
 /* gleiche Reihenfolge wie in den anderen Apps: Logo, Neu laden/Start, Info & Anleitung, Hinweise, Impressum, Datenschutz, Bildnachweise, Version; nur der Block Einstellungen fehlt im Impressum-Fenster */
 [].slice.call(b.children).forEach(function(k){k.hidden=false;});
 if(st)st.hidden=!!imp;
 [].slice.call(b.querySelectorAll('p.ih')).forEach(function(h){if(/^Einstellungen$/i.test(h.textContent.trim()))h.hidden=!!imp;});}
function open(e){if(e){e.stopPropagation();e.preventDefault();}want=true;if(cg)cg.click();}
if(cg)cg.addEventListener('click',function(){var imp=want;want=false;modus(imp);[0,60,250,700].forEach(function(ms){setTimeout(function(){var b=document.getElementById('setb');if(b)b.scrollTop=0;},ms);});});
if(l){l.textContent='[Impressum]';l.onclick=open;}
var r=document.getElementById('implink');if(r)r.onclick=open;})();
