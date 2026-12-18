/* Pfeile & Wischen in allen Abschnitten (10.12.2026): Bausteine bekommt Pfeile & Wischen, Sehen das Wischen auf der ganzen Seite */
(function(){if(!window.AppSwipe)return;const $=id=>document.getElementById(id),da=e=>!!e&&e.getClientRects().length>0;
 const P=$('p-bau'),Z=$('bzZeit'),TK=$('bzTkml'),ES=$('bzEin'),pop=$('bzPop');
 const knopf=(d,tun)=>{const a=document.createElement('span');a.setAttribute('role','button');a.tabIndex=0;a.className='svar '+(d<0?'l':'r');
  a.setAttribute('aria-label',d<0?'Voriger Satz':'Nächster Satz');
  a.innerHTML='<svg class="ar" viewBox="-12 -12 24 24" aria-hidden="true"><path class="dt"'+(d<0?' transform="rotate(180)"':'')+' d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/></svg>';
  a.onclick=()=>tun(d);a.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tun(d);}};return a;};
 [['bzN',P],['zzN',Z],['tkN',TK],['esN',ES]].forEach(([id,o])=>{const n=$(id);if(!n||!o||!o.bzSchritt)return;const z=n.parentElement;z.classList.add('wpz');
  z.prepend(knopf(-1,d=>o.bzSchritt(d)));z.append(knopf(1,d=>o.bzSchritt(d)));});
 function bau(d){if(ES&&da($('esC')))return ES.bzSchritt(d);if(TK&&da($('tkN')))return TK.bzSchritt&&TK.bzSchritt(d);if(Z&&da($('zzN')))return Z.bzSchritt&&Z.bzSchritt(d);if(da($('bzN')))return P&&P.bzSchritt&&P.bzSchritt(d);
  const a=document.querySelector('#fzHero .'+(d<0?'l':'r'));if(da(a))a.click();}
 if(pop)AppSwipe(pop,{next:()=>bau(1),prev:()=>bau(-1),ignore:'button,select,input,.svar,.schiebt'});
 const T=$('topic'),pf=k=>[].find.call(T.querySelectorAll('.sv .svar.'+k),da);
 if(T)AppSwipe(T,{when:()=>!!pf('r'),next:()=>pf('r').click(),prev:()=>{const a=pf('l');if(a)a.click();},ignore:'.schiebt,.snh,.svar,select,#seg,#tabar'});
})();
