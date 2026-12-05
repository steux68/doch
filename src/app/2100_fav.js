/* Favoriten: Herz bei Redewendungen & Zitaten, Liste „Meine Favoriten“ unter Hilfsmittel (30.11.2026) */
(function(){
 if(typeof store==="undefined")return;
 var SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.2-9.4C1.7 7.7 4 4.5 7.2 4.5c1.9 0 3.500 1 4.800 2.800 1.300-1.800 2.900-2.800 4.800-2.800 3.200 0 5.500 3.200 4.400 6.600-1.700 4.800-9.200 9.400-9.200 9.400z"/></svg>';
 function F(){return store.fav||(store.fav={});}
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
 function heart(k){var b=document.createElement("span");b.className="fvh";b.setAttribute("role","button");b.tabIndex=0;b.dataset.k=k;paint(b);b.innerHTML=SVG;return b;}
 function paint(b){var on=!!F()[b.dataset.k];b.setAttribute("aria-pressed",on?"true":"false");b.setAttribute("aria-label",on?"Aus Favoriten entfernen":"Zu Favoriten hinzufügen");b.title=b.getAttribute("aria-label");}
 function T(e){return e?e.textContent.trim():"";}
 /* Herz neben die Karte statt hinein (kein Knopf im Knopf/Link); die Hülle hält es an derselben Stelle */
 function huelle(a,h){var d=document.createElement("div");d.className="fvw";a.parentNode.insertBefore(d,a);d.appendChild(a);d.appendChild(h);}
 function deco(){
  document.querySelectorAll("#p-rede .rwi:not([data-fv])").forEach(function(r){r.dataset.fv="1";var p=T(r.querySelector(".rwp")),h=heart("r:"+p);h.dataset.t=p;h.dataset.s=T(r.querySelector(".rwd"));var w=r.querySelector(".rwr");if(w)w.insertBefore(h,w.firstChild);});
  document.querySelectorAll("#p-gram .gwz:not([data-fv])").forEach(function(a){a.dataset.fv="1";var w=T(a.querySelector("b")),h=heart("w:"+w);h.dataset.t=w;h.dataset.s=T(a.querySelector("small"));huelle(a,h);});
  document.querySelectorAll("#p-quotes a.qt:not([data-fv])").forEach(function(a){a.dataset.fv="1";var w=T(a.querySelector(".who")),q=T(a.querySelector("q")),h=heart("z:"+w+":"+q.slice(0,40));h.dataset.t="„"+q+"“";h.dataset.s=w;huelle(a,h);});}
 function list(){var L=document.getElementById("p-links");if(!L)return;var box=document.getElementById("favL");
  if(!box){box=document.createElement("div");box.className="tc df";box.id="favL";var f=L.querySelector(".tc");f?L.insertBefore(box,f):L.appendChild(box);}
  var ks=Object.keys(F()),h='<h3>Meine Favoriten</h3>';
  if(!ks.length)h+='<p class="memo">Tippe auf das Herz bei Redewendungen oder Zitaten. Deine Favoriten stehen dann hier und bleiben auf diesem Gerät.</p>';
  else{h+='<div class="rows">'+ks.map(function(k){var v=F()[k];return '<div><span>'+esc(v.t)+'</span><span><span class="fvn">'+esc(v.s||"")+'</span><span class="fvh" role="button" tabindex="0" data-k="'+esc(k)+'" aria-pressed="true" aria-label="Aus Favoriten entfernen" title="Aus Favoriten entfernen">'+SVG+'</span></span></div>';}).join("")+'</div>';}
  box.innerHTML=h;}
 function toggle(b){var k=b.dataset.k,f=F();if(f[k])delete f[k];else{var src=document.querySelector('.fvh[data-k="'+k.replace(/"/g,'\\"')+'"][data-t]');f[k]={t:(src&&src.dataset.t)||k.slice(2),s:(src&&src.dataset.s)||""};}
  try{save();}catch(e){}
  document.querySelectorAll(".fvh").forEach(function(x){if(x.dataset.k===k)paint(x);});list();}
 function on(e){var b=e.target.closest&&e.target.closest(".fvh");if(!b)return;if(e.type==="keydown"&&e.key!=="Enter"&&e.key!==" ")return;e.preventDefault();e.stopImmediatePropagation();toggle(b);}
 document.addEventListener("click",on,true);document.addEventListener("keydown",on,true);
 var raf=0,run=function(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;deco();});};
 ["p-rede","p-quotes","p-gram"].forEach(function(id){var n=document.getElementById(id);if(n)new MutationObserver(run).observe(n,{childList:true,subtree:true});});
 deco();list();setTimeout(function(){deco();list();},800);
})();
