(function(){
const M={home:["d",0],test:["d",1],links:["d",2],quotes:["s",0],rede:["s",1],gram:["s",2],hist:["s",3]},L={home:"01",test:"02",gram:"03",hist:"04",links:"05",quotes:"A",rede:"B"};/* 12.12.: Nummern 01–05 = Reihenfolge der Tab-Leiste, Buchstaben nur für die Extras (Zitate, Redewendungen) */
const SL={home:["l",.1],test:["r",.1],gram:["r",.435],hist:["r",.66],links:["r",.80],quotes:["l",.80],rede:["l",.56]};/* 16.12.: im Uhrzeigersinn ab links oben: 01–05, danach die Buchstaben */
document.querySelectorAll("#tstage .pin").forEach(b=>{const k=b.dataset.k,m=M[k];if(!m)return;
 const TG={home:[35.1,434,"Brüssel"],test:[611.9,268,"Berlin"],gram:[364.4,805,"Vaduz"],hist:[801.2,699,"Wien"],links:[481.3,870,"Bozen"],quotes:[232.7,825,"Bern"],rede:[148.5,559,"Luxemburg"]};/* 16.12.: fünf, sieben, nur Hauptstädte, keine Punkte mitten in Deutschland, keine Linienkreuzungen */
 const tg=TG[k];if(tg){b.dataset.x=String(tg[0]);b.dataset.y=String(tg[1]);b.setAttribute("aria-label",(b.getAttribute("aria-label")||"").replace(/ – .*$/," – "+tg[2]));}
 if(k==="home")b.dataset.above="1";/* 16.12.: 01 Grammatik – Wort über dem Kreis, Linie gerade von der Unterseite */
 const sl=SL[k];if(sl){b.classList.remove("l","r");b.classList.add(sl[0]);b.dataset.row=String(sl[1]);}
 if(L[k]){const n=b.querySelector("b");if(n)n.textContent=L[k];b.setAttribute("aria-label",(b.getAttribute("aria-label")||"").replace(/\[[0-9A-D]+\]/,"["+L[k]+"]"));if(k==="gram"){const sp=b.querySelector("span");if(sp)sp.textContent="Wörter";b.setAttribute("aria-label",(b.getAttribute("aria-label")||"").replace("Grammatikwörter","Wörter"));}}
 if(m[0]!==DMODE)b.addEventListener("click",e=>{e.stopImmediatePropagation();try{sessionStorage.setItem("dochMode",m[0]);sessionStorage.setItem("dochSwitched","1");sessionStorage.setItem("dochTarget",String(m[1]));}catch(x){}location.reload();},true);});
const lb=document.querySelectorAll("#hscroll>.hb")[DMODE==="s"?4:3];if(lb){const t=lb.querySelector("b");if(t)t.textContent+=" \u2192";}
})();