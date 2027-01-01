/* 2614 Kacheln auf der Grammatik-Seite (01.01.2027, Steuart): das Bild aus 2605 statt des Nummernkreises, Themen direkt darunter. Zurück: Branch vor-baum.
   grZeig(i): die Übersicht (2611) führt hierher; die Gruppe steht dann offen bündig unter dem Kopf. */
(function(){const P=document.getElementById("groups"),SC=document.getElementById("hscroll");if(!P||!SC||typeof renderHome!=="function"||!window.KBILD)return;
 const ruhig=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
 function zeige(){[...P.children].forEach((g,i)=>{const G=GROUPS[i],b=g.querySelector(".grh");if(!G||!b)return;if(i>=GROUPS.seite){g.remove();return;}
  g.style.setProperty("--z",i>>1);const n=b.querySelector(".no"),s=b.querySelector("small"),L=store.level&&store.level!=="all"?store.level:"",da=G.t.filter(inLevel).length,ue=G.t.filter(t=>score(t)!=null).length;
  if(n&&KBILD[G.n])n.outerHTML=KBILD[G.n];b.classList.toggle("leer",!da);
  /* halbe Breite: eine kurze Angabe. Beispielwörter, sonst was geübt ist, mit Niveau-Filter die Zahl der Themen */
  if(s&&(L||ue)){s.textContent=L?(da?da+" auf "+L:"nichts auf "+L):ue+" von "+G.t.length+" geübt";s.classList.add("kw");}});}
 const r=renderHome;renderHome=function(){const x=r.apply(this,arguments);try{zeige();}catch(e){}return x;};renderHome();
 const unten=()=>{const n=document.querySelector("nav.tabA"),r=SC.getBoundingClientRect().bottom;return n&&n.offsetHeight?Math.min(r,n.getBoundingClientRect().top):r;};
 /* Die getippte Kachel bleibt unter dem Finger; was aufklappt, kommt ins Bild */
 let y=null;P.addEventListener("click",e=>{const b=e.target.closest(".grh");y=b?[b.id,b.getBoundingClientRect().top]:null;},true);
 P.addEventListener("click",()=>{if(!y)return;const b=document.getElementById(y[0]);if(!b){y=null;return;}SC.scrollTop+=b.getBoundingClientRect().top-y[1];y=null;b.focus({preventScroll:true});
  const l=b.nextElementSibling;if(!l)return;const d=Math.min(l.getBoundingClientRect().bottom+12-unten(),b.getBoundingClientRect().top-SC.getBoundingClientRect().top);
  if(d>0)SC.scrollBy({top:d,behavior:ruhig()?"auto":"smooth"});});
 /* Kommt man aus einem Thema oder aus Staunen, ordnet sich die Seite erst noch (Zurück stellt die alte Stelle wieder her): darum gleich springen & nachfassen, bis der Finger kommt */
 let uhr=[];addEventListener("pointerdown",()=>{uhr.forEach(clearTimeout);uhr=[];},true);
 window.grZeig=(i,gleich)=>{store.grp=i;save();renderHome();const weg=()=>{const b=document.getElementById("g"+i);return b?b.getBoundingClientRect().top-SC.getBoundingClientRect().top:0;};
  const hin=w=>{const d=weg();if(Math.abs(d)>2)SC.scrollTo({top:SC.scrollTop+d,behavior:w&&!ruhig()?"smooth":"auto"});};
  uhr.forEach(clearTimeout);hin(!gleich);uhr=(gleich?[60,160,320,600,1000]:[900,1300]).map(t=>setTimeout(hin,t,false));};
})();
