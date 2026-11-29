(function(){var l=document.getElementById('infoLink');
function open(e){if(e){e.stopPropagation();e.preventDefault();}var c=document.getElementById('cogb');if(c)c.click();
 requestAnimationFrame(function(){var b=document.getElementById('setb'),h=document.getElementById('impH');if(b&&h)b.scrollTop=h.getBoundingClientRect().top-b.getBoundingClientRect().top+b.scrollTop-8;});}
if(l){l.textContent='[Impressum]';l.onclick=open;}
var r=document.getElementById('implink');if(r)r.onclick=open;})();