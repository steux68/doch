/* Stufe erreicht: pro Thema & Stufe zählen, ab 5 Antworten und 80 % richtig = erreicht (30.11.2026) */
(function(){
 if(typeof noteResult!=="function"||typeof store==="undefined")return;
 var MIN=5,PCT=.8,ORD=["A1","A2","B1","B2","C1"];
 var _nr=noteResult;
 noteResult=function(q,ok){try{if(q&&q.t&&q.lv&&ORD.indexOf(q.lv)>=0){var L=store.lvl||(store.lvl={}),T=L[q.t]||(L[q.t]={}),c=T[q.lv]||(T[q.lv]=[0,0]);c[1]++;if(ok)c[0]++;}}catch(e){}return _nr.apply(this,arguments);};
 function reached(t,l){var c=((store.lvl||{})[t]||{})[l];return !!c&&c[1]>=MIN&&c[0]/c[1]>=PCT;}
 function chips(){var G=document.getElementById("groups");if(!G)return;
  G.querySelectorAll("button.tt[data-t]").forEach(function(b){if(b.querySelector(".lvs"))return;var t=b.dataset.t,r;try{r=tRange(t)}catch(e){return}
   var a=ORD.indexOf(r[0]),z=ORD.indexOf(r[1]);if(a<0||z<0)return;var h="";
   for(var k=a;k<=z;k++){var ok=reached(t,ORD[k]),c=((store.lvl||{})[t]||{})[ORD[k]]||[0,0];h+='<i class="'+(ok?"ok":"")+'" title="'+ORD[k]+': '+c[0]+' von '+c[1]+' richtig" aria-label="'+ORD[k]+(ok?" erreicht":" noch nicht erreicht")+'">'+(ok?"✓ ":"")+ORD[k]+"</i>";}
   var s=document.createElement("span");s.className="lvs";s.innerHTML=h;b.appendChild(s);});}
 var G=document.getElementById("groups");if(G){new MutationObserver(function(){chips();}).observe(G,{childList:true,subtree:true});}
 chips();setTimeout(chips,600);
})();
