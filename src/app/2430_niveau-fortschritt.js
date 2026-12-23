/* 16.12.: Fortschritt je Niveau (Alle, A1–C1) als Zahl unter der Niveau-Leiste, mit einer Nachkommastelle.
   Maß: Durchschnitt der besten Ergebnisse aller Themen, die zu diesem Niveau gehören (wie der % bei jedem Kapitel). */
(function(){
 if(typeof renderHome!=="function"||typeof GROUPS==="undefined")return;
 const r0=renderHome;
 function pct(L){const all=GROUPS.reduce((a,g)=>a.concat(g.t),[]);
  const ts=L==="all"?all:all.filter(t=>{const [a,b]=tRange(t),i=LVLS.indexOf(L);return i>=LVLS.indexOf(a)&&i<=LVLS.indexOf(b);});
  if(!ts.length)return 0;return 100*ts.reduce((s,t)=>s+(score(t)||0),0)/ts.length;}
 function zeige(){const lv=document.getElementById("lvs");if(!lv)return;
  /* 23.12. (Steuart): keine Nullen, solange nichts geübt ist */
  document.querySelectorAll(".grh .prog").forEach(e=>{const i=e.querySelector("i");e.classList.toggle("n0",!i||!(parseFloat(i.style.width)>0));});
  if(!(pct("all")>0)){const a=document.getElementById("lvp");if(a)a.remove();return;}
  let p=document.getElementById("lvp");if(!p){p=document.createElement("div");p.id="lvp";p.className="lvp";p.setAttribute("role","group");p.setAttribute("aria-label","Fortschritt je Niveau");(lv.closest(".lvsel")||lv).after(p);}
  const cur=(typeof store!=="undefined"&&store.level)||"all";
  p.innerHTML=["all"].concat(LVLS.slice(0,5)).map(l=>{const v=pct(l).toFixed(1).replace(".",",");return '<span data-l="'+l+'"'+(l===cur?' class="on"':'')+' aria-label="'+(l==="all"?"Alle":l)+': '+v+' Prozent">'+v+' %</span>';}).join("");}
 renderHome=function(){const x=r0.apply(this,arguments);try{zeige();}catch(e){}return x;};
 try{renderHome();}catch(e){}
})();
