(function(){const $=id=>document.getElementById(id),w=$("stagew"),bar=document.createElement("div");bar.id="gbar";bar.innerHTML='<span id="gk"></span>';
w.insertBefore(bar,w.firstChild);bar.insertBefore($("popA"),$("gk"));bar.appendChild($("popE"));
/* Weiter / Zurück als Pfeil mit Wort unten (Steuart, 2 Nov): im Spiel und im Test liegen sie über der Fusszeile, in Daumenreichweite; die Pfeile oben bleiben nur als Zünder */
{const nv=document.createElement("div");nv.id="gnav";nv.innerHTML='<span id="gchip"></span><button type="button" id="gnA" aria-label="Zurück" hidden>'+$("popA").innerHTML+'<span>Zurück</span></button><button type="button" id="gnE" hidden><span>Weiter</span>'+$("popE").innerHTML+'</button>';
 const pn=$("panel");pn.insertBefore(nv,pn.firstChild);
 const mir=()=>{[["popA","gnA"],["popE","gnE"]].forEach(([s,d])=>{let h=$(s).hidden;if(d==="gnA"&&typeof MC!=="undefined"&&MC&&MC.i>0&&$("popA").hidden)h=false;if($(d).hidden!==h)$(d).hidden=h;if($(d).disabled!==$(s).disabled)$(d).disabled=$(s).disabled;});};
 $("gnA").onclick=()=>{if(!$("popA").hidden)$("popA").click();else if(MC&&MC.i>0){MC.i--;mcRender();}};$("gnE").onclick=()=>$("popE").click();
 [$("popA"),$("popE")].forEach(b=>new MutationObserver(mir).observe(b,{attributes:true,attributeFilter:["hidden","disabled"]}));mir();window.gnMir=mir;}
const two=n=>String(n).padStart(2,"0"),base=mcRender;
function upd(){try{const n=(TOPICS.find(x=>x.t===T)||{}).n||"Test";$("gk").innerHTML=(T==="test"?"Test":n.split(" ")[0])+' <b>'+two(MC.i+1)+'</b> / '+two(MC.list.length);}catch(e){}}
mcRender=function(){base.apply(this,arguments);upd();try{const h=MC.hist&&MC.hist[MC.i];if(h){MC.rp=true;if(h.ty!==undefined){$("ans").value=h.ty;mcTyped();}else mcAnswer(h.c);MC.rp=false;}}catch(e){MC&&(MC.rp=false);}window.gnMir&&window.gnMir();};})();
