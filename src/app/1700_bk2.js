(function(){
var EX={test:1,links:1,sehen:1,lueck:1,write:1};
function areas(){var o=[];try{TOPICS.forEach(function(x){if(!x||!x.t||EX[x.t])return;try{if(bank(x.t).length>0)o.push(x)}catch(e){}})}catch(e){}return o;}
function nameOf(t){var l=areas();for(var i=0;i<l.length;i++)if(l[i].t===t)return l[i].n;return "";}
function ov(){var o=document.getElementById("bkov");if(!o){o=document.createElement("div");o.id="bkov";o.hidden=true;o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-label","Bereich");o.addEventListener("keydown",function(e){if(e.key==="Escape"){e.stopPropagation();zuArea();}});document.body.appendChild(o);o.addEventListener("click",function(e){if(e.target===o)zuArea();});}return o;}
function zuArea(){document.getElementById("bkov").hidden=true;var b=document.querySelector("#p-test .bkb");if(b)b.focus({preventScroll:true});}
function openArea(){var o=ov(),cur=store.tarea||"";var h='<div class="bkp"><div class="bkh"><span>Bereich</span><button type="button" aria-label="Schließen" id="bkx">✕</button></div><div class="bkl2"><button type="button" data-t=""'+(cur?'':' class="on"')+'>Alle Bereiche</button>';
 areas().forEach(function(x){h+='<button type="button" data-t="'+x.t+'"'+(cur===x.t?' class="on"':'')+'></button>';});h+='</div></div>';o.innerHTML=h;
 var bs=o.querySelectorAll(".bkl2 button"),l=areas();for(var i=1;i<bs.length;i++)bs[i].textContent=l[i-1].n;
 o.querySelector("#bkx").onclick=zuArea;
 bs.forEach(function(b){b.onclick=function(){store.tarea=b.dataset.t||"";save();renderTest();zuArea();};b.setAttribute("aria-pressed",String(b.classList.contains("on")));});o.hidden=false;o.querySelector("#bkx").focus({preventScroll:true});}
function mk(cls,html){var d=document.createElement("div");d.className=cls;d.innerHTML=html;return d;}
function decorate(){var pt=document.getElementById("p-test"),tpg=pt&&pt.querySelector(".tpg");if(!tpg||tpg.querySelector(".bk"))return;
 var lv=tpg.querySelector(".lvsel"),gt=document.getElementById("goTest");if(!lv||!gt)return;
 var n=TLEN(),ar=store.tarea||"";if(ar&&!nameOf(ar)){ar="";store.tarea="";}
 var bk=mk("bk",""),L=function(t,r){var d=document.createElement("span");d.className="bkl";d.textContent=t;d.style.gridRow=r;return d;};
 bk.appendChild(L("Niveau",1));bk.appendChild(lv);bk.appendChild(L("Fragen",2));bk.appendChild(L("Bereich",3));
 [10,20,50].forEach(function(k,i){var b=document.createElement("button");b.type="button";b.textContent=k;b.style.gridRow="2";b.style.gridColumn=String(i+2);b.setAttribute("aria-pressed",n===k);b.onclick=function(){store.tlen=k;store.artn=k;save();renderTest();};bk.appendChild(b);});
 var bb=document.createElement("button");bb.type="button";bb.className="bkb";bb.innerHTML="<span></span><span>▾</span>";bb.firstChild.textContent=ar?nameOf(ar):"Alle Bereiche";bb.onclick=openArea;bk.appendChild(bb);
 var st=document.createElement("button");st.type="button";st.className="bks";st.textContent="Start";st.setAttribute("aria-label","Test starten");st.onclick=function(){gt.click();};bk.appendChild(st);
 tpg.insertBefore(bk,tpg.firstChild);
 /* 10.12.2026: Test ist eine Zeile wie Lückentext & Text prüfen; seit 29.12. davor 01 Heute üben */
 var hd=mk("tests rows2 eins",'<button type="button" class="tst wide" id="goTestRow"><span class="tl"><span class="no">02</span><b>Test</b></span><small>Fragen · A1–C1</small></button>');
 hd.firstChild.onclick=function(){gt.click();};tpg.insertBefore(hd,bk);
 var dy=mk("tests rows2",'<button type="button" class="tst wide" id="goDay"><span class="tl"><span class="no">01</span><b>Heute üben</b></span><small></small></button>');
 dy.firstChild.querySelector("small").textContent=tagZeile();
 dy.firstChild.onclick=function(){window.__dArm=1;ERRMODE=false;openTopic("test");$("ttl").textContent="Heute üben";setMode("game");};tpg.insertBefore(dy,hd);
 gt.onclick=function(){TESTLV=(store.level&&store.level!=="all")?store.level:"all";store.artn=TLEN();if(ar){openTopic(ar);setMode("game");}else openTopic("test");};}
/* die Tagesrunde nimmt höchstens 5 fällige Fehler (1420) */
window.tagZeile=function(){var n=Math.min(dueCount(),5);return "15 Fragen"+(n?" · "+n+" Fehler":"");};
var r=window.renderTest;if(typeof r==="function")window.renderTest=function(){var x=r.apply(this,arguments);try{decorate()}catch(e){}return x;};
try{if(document.getElementById("p-test").firstChild)renderTest();}catch(e){}
})();