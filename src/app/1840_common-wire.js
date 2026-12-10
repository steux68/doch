/* Audit 27.11., Punkte 7 & 8: Ebenen für die Zurück-Taste (oberste zuerst) und Wischen auf der Lernkarte (common.js) */
(function(){if(!window.AppBack||!window.AppSwipe)return;const $=id=>document.getElementById(id),open=id=>{const e=$(id);return !!e&&!e.hidden;},P=AppCommon.press;
 const SC=$("hscroll"),app=document.querySelector(".app");let toTop=false,quiet=0;
 AppBack
  .add({open:()=>open("mvPop"),close:()=>P("mvX")})
  .add({open:()=>open("bkov"),close:()=>{$("bkov").hidden=true;}})
  .add({open:()=>open("setpop"),close:()=>{if(!P("setx"))window.closeSetPop&&closeSetPop();}})
  .add({open:()=>open("qpop"),close:()=>{if(!P("qx"))$("qpop").hidden=true;}})
  .add({open:()=>open("tlpop"),close:()=>{if(!P("tlx"))typeof tlClose==="function"&&tlClose();}})
  .add({open:()=>typeof GP!=="undefined"&&!!GP.open,close:()=>{if(!P("px"))closePop();}})
  .add({open:()=>open("topic"),close:()=>{quiet=Date.now()+500;P("back");}})
  /* Titelseite: weiter unten gescrollt → zuerst nach oben (wie PASSAGE) */
  .add({open:()=>{if(!SC||open("topic")||Date.now()<quiet)return false;if(toTop){if(SC.scrollTop<60)toTop=false;return false;}return SC.scrollTop>=60;},
        close:()=>{toTop=true;SC.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});}})
  .init();
 if(SC)SC.addEventListener("scroll",()=>{if(toTop&&SC.scrollTop<60)toTop=false;},{passive:true});
 /* Lernkarte (01 / 30): waagrecht wischen = Pfeil links/rechts; senkrecht scrollt weiter */
 AppSwipe($("topic"),{when:()=>app&&app.dataset.mode==="learn"&&!(typeof GP!=="undefined"&&GP.open),
  prev:()=>P("bZ"),next:()=>P("bW"),ignore:".schiebt,#seg,.snh,.svar,.svt,#sehb"});
})();