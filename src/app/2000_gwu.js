(function(){try{if(typeof DMODE==="undefined"||DMODE!=="s")return;var P=document.getElementById("p-gram");if(!P||P.querySelector(".gwu"))return;
var H=[].slice.call(P.querySelectorAll("h3.fwh"));if(!H.length)return;var n=0,rows="";
H.forEach(function(h){var b="";for(var e=h.nextElementSibling;e&&e.tagName!=="H3";e=e.nextElementSibling){if(!e.classList.contains("fwc"))continue;n++;e.id="gw"+n;
 var w=(e.querySelector(".fwt b")||{}).textContent||"",cc=e.style.getPropertyValue("--cc");
 b+='<button type="button" data-t="gw'+n+'"'+(cc?' style="--cc:'+cc+'"':'')+'>'+w.replace(/^(der|die|das) /,"")+'</button>';}
 rows+='<div class="r"><i>'+h.textContent+'</i><span>'+b+'</span></div>';});
var d=document.createElement("nav");d.className="gwu";d.setAttribute("aria-label","Überblick");
d.innerHTML='<p>Überblick · '+n+' Wörter in '+H.length+' Gruppen</p>'+rows;P.insertBefore(d,P.firstChild);
d.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var c=document.getElementById(b.dataset.t);if(!c)return;
 P.scrollTo({top:c.offsetTop-P.offsetTop-8,behavior:"smooth"});c.classList.remove("flash");void c.offsetWidth;c.classList.add("flash");});
}catch(e){}})();