/* Zitate: Antippen oeffnet ein Popup im Look von Geschichte */
(function(){const $=id=>document.getElementById(id),QO={i:0,open:false},sec0=$("p-quotes");if(!sec0)return;
const E=t=>String(t==null?"":t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const W='<svg class="ar" width="28" height="28" viewBox="-12 -12 24 24" aria-hidden="true"><circle class="tr" r="9.5"/><path class="rg" d="M-7.88 -5.31A9.5 9.5 0 1 1 -7.88 5.31"/><path class="dt" transform="rotate(180)" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/><text x="-9.50" y="0">W</text></svg>',EE='<svg class="ar" width="28" height="28" viewBox="-12 -12 24 24" aria-hidden="true"><circle class="tr" r="9.5"/><path class="rg" d="M7.88 5.31A9.5 9.5 0 1 1 7.88 -5.31"/><path class="dt" transform="rotate(0)" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/><text x="9.50" y="0">E</text></svg>',X='<svg viewBox="-12 -12 24 24" aria-hidden="true"><circle class="rg" r="9.5"/><path class="xx" d="M-3.6 -3.6L3.6 3.6M3.6 -3.6L-3.6 3.6"/></svg>';
const p=document.createElement("div");p.className="tlpop";p.id="qpop";p.hidden=true;p.setAttribute("role","dialog");p.setAttribute("aria-modal","true");p.setAttribute("aria-labelledby","qk");
p.innerHTML='<div class="tlcard qv2"><div class="tltop"><span class="qvc"><span class="count" id="qc"></span></span><button type="button" class="tlx" id="qx" aria-label="Schließen">'+X+'</button></div><span class="qsr" id="qk">Zitat</span><div class="qvimg" id="qv" aria-hidden="true"></div><div class="qvw"><div class="tlbody" id="qb"></div><div class="qsl" id="qvsl" aria-hidden="true"><i></i></div></div></div>';
document.body.appendChild(p);QO.upd=window.qSlider?window.qSlider($("qb"),$("qvsl")):null;
const items=()=>Array.prototype.slice.call(document.querySelectorAll("#p-quotes a.qt"));
function show(i){const L=items(),n=L.length;if(!n)return;i=(i%n+n)%n;QO.i=i;const a=L[i],g=(sel)=>{const x=a.querySelector(sel);return x?x.textContent:"";};
 let sec="",el=(a.closest(".fvw")||a).previousElementSibling;while(el){if(el.classList.contains("qsec")){sec=el.textContent;break;}el=el.previousElementSibling;}
 if(!sec){const c=document.querySelector('#qchips button[aria-pressed="true"]');if(c&&c.dataset.f!=="Alle")sec=c.dataset.f;}
 const im=a.querySelector("img[data-w]"),wimg=im?im.dataset.w:"",qv=$("qv");
 qv.classList.remove("has");qv.innerHTML='<i>'+E(g(".pic i"))+'</i>'+(wimg?'<img alt="" data-w="'+E(wimg)+'">':'');qv.insertAdjacentHTML("beforeend",'<button type="button" class="tlar pw" id="qw" aria-label="Zurück">'+W+'</button><button type="button" class="tlar pe" id="qe" aria-label="Weiter">'+EE+'</button>');$("qw").onclick=()=>show(QO.i-1);$("qe").onclick=()=>show(QO.i+1);
 let more=[];try{more=a.dataset.more?JSON.parse(decodeURIComponent(a.dataset.more)):[];}catch(e){}
 if(!more.length)$("qb").innerHTML='<h4>'+E(g(".who"))+'</h4><p class="qq">„'+E(g("q"))+'“</p><p class="qen2">'+E(g(".qen"))+'</p><dl class="qd"><dt>Quelle</dt><dd>'+E(g("small"))+' <a class="wk" href="'+E(a.href)+'" target="_blank" rel="noopener" aria-label="Quelle öffnen: '+E(g(".who"))+'">mehr ↗</a></dd>'+(sec?'<dt>Thema</dt><dd>'+E(sec)+'</dd>':'')+'<dt>Bild</dt><dd><span class="bc">Wikipedia / Wikimedia Commons</span></dd></dl>';
 else{const all=[{when:g("small"),q:g("q"),en:g(".qen"),u:a.href}].concat(more);
  $("qb").innerHTML='<h4>'+E(g(".who"))+'</h4>'+all.map((m,k)=>'<div class="qmq'+(k?' n':'')+'"><p class="qq">„'+E(m.q)+'“</p><p class="qen2">'+E(m.en)+'</p><p class="qsrc">'+E(m.when)+' <a class="wk" href="'+E(m.u)+'" target="_blank" rel="noopener" aria-label="Quelle öffnen: '+E(g(".who"))+'">mehr ↗</a></p></div>').join("")+'<dl class="qd">'+(sec?'<dt>Thema</dt><dd>'+E(sec)+'</dd>':'')+'<dt>Bild</dt><dd><span class="bc">Wikipedia / Wikimedia Commons</span></dd></dl>';}
 if(typeof loadPics==="function")loadPics(qv);if(window.bildCred)bildCred(qv.querySelector("img"),$("qb").querySelector(".bc"));
 $("qc").innerHTML='Zitate <b>'+(i+1)+'</b> / '+n;$("qb").scrollTop=0;if(QO.upd)QO.upd();}
function open(i){if(!QO.open){QO.open=true;navPush("qt");p.hidden=false;}show(i);}
function close(){QO.open=false;p.hidden=true;}
function back(){if(navState()==="qt")history.back();else close();}
sec0.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a.qt");if(!a)return;e.preventDefault();open(items().indexOf(a));});
$("qx").onclick=back;p.addEventListener("click",e=>{if(e.target===p)back();});
document.addEventListener("keydown",e=>{if(!QO.open)return;if(e.key==="Escape")back();if(e.key==="ArrowRight")show(QO.i+1);if(e.key==="ArrowLeft")show(QO.i-1);});
let x0=null,y0=0;const tb=p;tb.addEventListener("touchstart",e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY;},{passive:true});
tb.addEventListener("touchend",e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)show(QO.i+(dx<0?1:-1));},{passive:true});})();
