(function(){const $=id=>document.getElementById(id),sb=$("setb");if(!sb)return;
const cr=sb.querySelector(".ucr"),imp=$("impH");
const tl=[].slice.call(sb.querySelectorAll("p.tline"));

function fnd(re){return tl.filter(p=>re.test(p.textContent))[0];}
/* Einstieg: hinter dem STAUNEN-Balken die drei Eintraege des anderen Modus, hinter dem STUDIEREN-Balken ebenso */
function enter(sec,m,list){if(!sec)return;const w=document.createElement("div");w.className="endblk enter";
 list.forEach((n,i)=>{const b=document.createElement("button");b.type="button";b.className="enterrow";b.innerHTML="<b>"+n[0]+"</b><small>"+n[1]+"</small>";
  b.onclick=()=>{try{sessionStorage.setItem("dochMode",m);sessionStorage.setItem("dochSwitched","1");sessionStorage.setItem("dochTarget",String(i));}catch(e){}location.reload();};w.appendChild(b);});
 sec.appendChild(w);}
})();