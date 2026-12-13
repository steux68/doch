/* 13.12. Grundgerüst (siehe 2398_grundgeruest.css) */
(function(){
 const $=id=>document.getElementById(id),sehb=$('sehb');if(!sehb||sehb.querySelector('.ggk'))return;
 const h=document.createElement('h3');h.className='ggk';h.textContent='Grundgerüst';sehb.prepend(h);
 /* Bausteine: TeKaMoLo sichtbar im Streifen; Tipp auf TE…LO öffnet gleich den Reiter TeKaMoLo */
 const bz=$('bzTile');
 if(bz){const i=bz.querySelector('i');
  i.innerHTML='<s style="background:#ededeb">ICH</s><s style="background:#fff;box-shadow:inset 0 0 0 1.5px #e30613;color:#e30613;font-weight:700">GEBE</s>'+['TE','KA','MO','LO'].map(x=>'<s data-m="t" style="background:#ebebeb">'+x+'</s>').join('');
  bz.setAttribute('aria-label','Bausteine: Sätze bauen, Fälle, Zeiten, TeKaMoLo');
  i.addEventListener('click',e=>{if(e.target.closest('s[data-m="t"]'))setTimeout(()=>{const t=document.querySelector('#bzPop [role="tab"][data-m="t"]');if(t)t.click();},0);});}
})();
