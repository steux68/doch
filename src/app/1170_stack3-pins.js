(function(){
const M={home:["d",0],test:["d",1],links:["d",2],quotes:["s",0],rede:["s",1],gram:["s",2],hist:["s",3]},L={quotes:"A",rede:"B",gram:"C",hist:"D"};
document.querySelectorAll("#tstage .pin").forEach(b=>{const k=b.dataset.k,m=M[k];if(!m)return;
 if(L[k]){const n=b.querySelector("b");if(n)n.textContent=L[k];b.setAttribute("aria-label",(b.getAttribute("aria-label")||"").replace(/\[0\d\]/,"["+L[k]+"]"));}
 if(m[0]!==DMODE)b.addEventListener("click",e=>{e.stopImmediatePropagation();try{sessionStorage.setItem("dochMode",m[0]);sessionStorage.setItem("dochSwitched","1");sessionStorage.setItem("dochTarget",String(m[1]));}catch(x){}location.reload();},true);});
const lb=document.querySelectorAll("#hscroll>.hb")[DMODE==="s"?4:3];if(lb){const t=lb.querySelector("b");if(t)t.textContent+=" \u2192";}
})();