/* 28.11.: Kapitel-Kopf. Merkt beim Öffnen eines Themas Abschnitt und Scrollstelle; Zurück kehrt genau dorthin zurück */
(function(){const $=id=>document.getElementById(id),S=$('hscroll'),bk=$('back'),tt=$('ttl');if(!S||!bk||!tt)return;
 const SEC={'p-home':['Grammatik','#cfe2f9'],'p-test':['Tests','#f2e2b0'],'p-links':['Hilfsmittel','#8db5e8']};
 const ST=['Staunen','#f2c14e'];
 let pos=0,sec=null,dl=0;const top=id=>{const P=$(id);return P?P.offsetTop-parseFloat(getComputedStyle(P).scrollMarginTop||0):0;};
 S.addEventListener('click',e=>{const p=e.target.closest&&e.target.closest('#hscroll > section');pos=S.scrollTop;sec=p?p.id:null;dl=sec?pos-top(sec):0;},true);
 const cur=()=>SEC[sec]||(sec&&sec!=='p-title'?ST:['Start','#e8e8e8']);window.chName=()=>cur()[0];
 function label(){const v=cur();
  const txt=bk.lastChild;if(txt&&txt.nodeType===3)txt.textContent='\u2190\u2002'+v[0];else bk.append('\u2190\u2002'+v[0]);
  bk.setAttribute('aria-label','Zurück zu '+v[0]);$('topic').style.setProperty('--chc',v[1]);}
 new MutationObserver(()=>{if(!$('topic').hidden)label();}).observe($('topic'),{attributes:true,attributeFilter:['hidden']});
 window.chBack=function(){if(!sec||sec==='p-title'){S.scrollTop=0;if(typeof enterMap==='function')enterMap();return;}
  /* zuletzt von knapp darunter herauf setzen: das Einrasten der Startseite sieht dann „rückwärts“ und schiebt nicht zum nächsten Abschnitt weiter */
  const go=()=>{if($('home').hidden)return;const y=Math.max(0,top(sec)+dl);S.scrollTop=y+6;requestAnimationFrame(()=>{S.scrollTop=y;});};[0,120,400].forEach(t=>setTimeout(go,t));};
 /* Tipp auf die Titelleiste führt nicht mehr zurück, nur der Link */
 tt.addEventListener('click',e=>e.stopPropagation());
 label();
})();