/* ---------- Fehlerstatistik für Text prüfen: zählt über alle Prüfungen, welche Fehlerarten häufig sind (8.12.2026) ---------- */
(function(){
const baseS=showWrite;
const isErr=m=>!W_IGN.includes((m.rule||{}).issueType)&&!/^(STYLE|TYPOGRAPHY|REDUNDANCY|COLLOQUIALISMS|WIKIPEDIA)$/.test(((m.rule||{}).category||{}).id||"");
function kind(m){const t=wTopic(m);if(t)return {k:t[1],n:t[2],t:t[1]};
  const it=(m.rule||{}).issueType||"",cid=((m.rule||{}).category||{}).id||"";
  if(/misspell/i.test(it)||/TYPOS/i.test(cid))return {k:"_rs",n:"Rechtschreibung"};
  if(/GRAMMAR/i.test(cid)||/grammar/i.test(it))return {k:"_gr",n:"Grammatik, sonstige"};
  return {k:"_so",n:"Sonstiges"};}
showWrite=function(txt,all,T0){baseS.apply(this,arguments);try{
  const tl=store.wtally||(store.wtally={n:0,w:0,c:{}});tl.n++;tl.w+=wWords(txt);
  all.filter(isErr).forEach(m=>{const x=kind(m),c=tl.c[x.k]||(tl.c[x.k]={n:x.n,v:0,t:x.t||""});c.v++;});save();
  const rows=Object.entries(tl.c).sort((a,b)=>b[1].v-a[1].v).slice(0,6);if(!rows.length)return;
  const tot=Object.values(tl.c).reduce((s,c)=>s+c.v,0);
  const d=document.createElement("div");d.className="tc";
  d.innerHTML='<h3>Deine häufigsten Fehlerarten <small>'+tl.n+(tl.n===1?' Prüfung':' Prüfungen')+' · '+tl.w+' Wörter</small></h3><div class="rows">'+rows.map(([k,c])=>'<div><span>'+esc(c.n)+'</span><span>'+c.v+' von '+tot+(c.t?' · <button class="wup" data-t="'+c.t+'">Üben</button>':'')+'</span></div>').join("")+'</div><p class="tline">Gezählt über alle deine Prüfungen auf diesem Gerät. Fehlalarme sind möglich. <button id="wtreset" type="button">Zähler löschen</button></p>';
  $("wres").appendChild(d);
  d.querySelectorAll(".wup").forEach(b=>b.onclick=()=>{store.wtext=$("wtx").value;save();openTopic(b.dataset.t);});
  $("wtreset").onclick=()=>{store.wtally=null;save();d.remove();};
}catch(e){}};
})();
