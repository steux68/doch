(function(){
const NAMES={home:"grammatik · tests usw...",wow:"zitate · redewendungen · grammatikwörter usw..."};
const bars=[].slice.call(document.querySelectorAll("#hscroll>.hb"));
const keys=SECS.map(x=>x[0]);
bars.forEach((b,i)=>{b.setAttribute("data-k",keys[i]);});
if(DMODE==="s")bars.slice(0,4).forEach((b,i)=>{const sm=b.querySelector("small");if(sm)sm.textContent="["+"ABCD"[i]+"]";});
const LI=DMODE==="s"?4:3,last=bars[LI],lk=keys[LI];
if(last){const sm=last.querySelector("small");if(sm)sm.textContent=lk==="wow"?"zitate · redewendungen · grammatikwörter usw...":"grammatik · tests usw...";
  last.addEventListener("click",()=>go(lk==="wow"?"s":"d"));}
function go(m){try{sessionStorage.setItem("dochMode",m);}catch(e){}location.reload();}
const fb=document.getElementById("markb"),sw=document.getElementById("dsw");
if(fb&&sw){sw.insertBefore(fb,sw.children[1]);fb.classList.remove("on");fb.onclick=()=>go(DMODE==="s"?"d":"s");}

if(sw){[].forEach.call(sw.querySelectorAll("button[data-m]"),b=>{b.setAttribute("aria-pressed",String(b.dataset.m===DMODE));b.onclick=()=>{if(b.dataset.m!==DMODE)go(b.dataset.m);};});}
try{if(sessionStorage.getItem("dochSwitched")==="1"){sessionStorage.removeItem("dochSwitched");
  const run=()=>{let k=0;try{k=+(sessionStorage.getItem("dochTarget")||0);}catch(e){}SC.scrollTo({top:secTop(k),behavior:"auto"});};setTimeout(run,350);setTimeout(run,1000);setTimeout(()=>{try{sessionStorage.removeItem("dochTarget");}catch(e){}},1300);}}catch(e){}
})();