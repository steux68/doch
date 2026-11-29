function verbMsg(tk){const c=tk.clause,w="„"+tk.w+"“";
  if(c.k==="sub"){const ein=c.seg.find(x=>x[0]==="ein")[1].toLowerCase();return "Nach „"+ein+"“ steht "+w+" ganz am Ende.";}
  if(tk.type==="v2")return w+" schließt die Verbklammer: Es steht am Ende des Satzes.";
  const vf=c.seg.find(x=>x[0]==="vf")[1];
  if(c.ref)return w+" steht direkt nach dem Komma: Der Nebensatz ist das Vorfeld.";
  if(!vf)return w+" steht zuerst: In einer Ja/Nein-Frage ist das Vorfeld leer.";
  return w+" ist das konjugierte Verb: Position 2, direkt nach „"+vf+"“.";}
function sbCheck(){const it=sbCur(),raw=$("ans").value.trim();if(!raw){$("ans").focus();return;}
  const t=sbTokens(it),tn=t.map(x=>x.n),rawW=raw.split(/\s+/).filter(w=>norm1(w)),u=rawW.map(norm1),msgs=[];let ok=false;
  if(eq(u,tn))ok=true;else if(it.alt&&it.alt.some(a=>eq(normS(a),u))){ok=true;msgs.push("Richtiges Deutsch. Diese Übung beginnt mit „"+t[0].w+"“: Probiere auch diese Version.");}
  const used=t.map(()=>false),form=u.map(()=>false);let um=u.map(w=>{const i=t.findIndex((x,j)=>!used[j]&&x.n===w);if(i>=0)used[i]=true;return i;});
  if(!ok){const fm=[];um=um.map((m,k)=>{if(m>=0)return m;let b=-1,bd=99;t.forEach((x,j)=>{if(used[j])return;const d=lev(u[k],x.n);if(d<bd){bd=d;b=j}});
      if(b>=0&&bd<=Math.max(2,Math.floor(t[b].n.length/3))){used[b]=true;form[k]=true;fm.push("„"+rawW[k]+"“ → „"+t[b].w+"“");return b;}return -1;});
    for(let vi=0;vi<t.length;vi++){if(t[vi].type!=="v1"&&t[vi].type!=="v2")continue;const p=um.indexOf(vi);if(p<0)continue;
      const bef=new Set(um.slice(0,p).filter(m=>m>=0)),exp=new Set(um.filter(m=>m>=0&&m<vi));if(bef.size!==exp.size||[...exp].some(x=>!bef.has(x))){msgs.push(verbMsg(t[vi]));break;}}
    if(fm.length)msgs.push("Form: "+fm.join(", "));
    const miss=t.filter((x,j)=>!used[j]).map(x=>x.w);if(miss.length)msgs.push("Fehlt: "+miss.join(", "));
    const ex=rawW.filter((w,k)=>um[k]<0);if(ex.length)msgs.push("Nicht in diesem Satz: "+ex.join(", "));
    if(!msgs.length)msgs.push("Richtige Wörter, andere Reihenfolge. Vergleiche mit dem Rahmen.");}
  sbLegend();$("res").innerHTML='<div class="mine">'+rawW.map((w,k)=>'<span class="w '+(um[k]>=0?t[um[k]].type:"unk")+(form[k]?" form":"")+'">'+esc(w)+'</span>').join("")+'</div>'+(ok?"":frameHTML(it));
  $("cardbody").innerHTML='<p class="status '+(ok?"ok":"no")+'">'+(ok?"Richtig! "+esc(sbGerman(it)):"Fast. Zuerst das:")+'</p>'+(msgs.length?'<ul class="msgs">'+msgs.map(m=>'<li>'+esc(m)+'</li>').join("")+'</ul>':"");
  if(ok)store["sb"+it.id]="ok";else if(store["sb"+it.id]!=="ok")store["sb"+it.id]="try";save();
  $("ct").innerHTML='<span class="lv">'+it.lvl+'</span> '+(gi%sbList().length+1)+" / "+sbList().length+" · "+SB.filter(x=>store["sb"+x.id]==="ok").length+" richtig";
  if(ok)$("bW").className="primary",$("bP").className="";}
function sbReveal(){const it=sbCur();sbLegend();$("res").innerHTML=frameHTML(it);
  $("cardbody").innerHTML='<p id="tx">'+esc(sbGerman(it))+'</p><p id="gt">'+esc(it.note)+'</p>';}

/* ---------- Präpositionen ---------- */
function prLegend(learn){$("lg").innerHTML=learn?'<button id="lgWo" aria-pressed="'+(caseMode==="wo")+'">● Wo? = Dativ</button><button id="lgWohin" aria-pressed="'+(caseMode==="wohin")+'">→ Wohin? = Akkusativ</button>'
  :'<span class="lgc dat">Wo? = Dativ</span><span class="lgc akk">Wohin? = Akkusativ</span>';
  if(learn){$("lgWo").onclick=()=>{caseMode="wo";render()};$("lgWohin").onclick=()=>{caseMode="wohin";render()};}}
function roomStage(p,m,showMk){$("stage").innerHTML=ROOM;const svg=$("stage").querySelector("svg");
  svg.classList.add(m);if(p)svg.classList.add("dim");if(!showMk)svg.classList.add("nomk");
  svg.querySelectorAll("[data-p]").forEach(g=>g.classList.toggle("sel",g.dataset.p===p));return svg;}
function pictStage(it,reveal){$("stage").innerHTML='<div class="pict '+(reveal?it.c:"hide")+'"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">'+ICON[it.p]+'</svg><b>'+esc(it.p)+'</b><span>'+esc(it.en)+'</span>'+(reveal?'<span class="case">immer '+(it.c==="akk"?"Akkusativ":"Dativ")+'</span>':"")+'</div>';$("stage").onclick=null;}
function verbStage(q,reveal){$("stage").innerHTML='<div class="pict '+(reveal?q.cs:"hide")+'"><b style="font-size:2.1rem">'+esc(q.v)+' + '+(reveal?(q.cs==="akk"?"Akk":"Dat"):"?")+'</b><span>Verb mit fester Präposition</span></div>';$("stage").onclick=null;}
function prLearn(){prLegend(true);const it=PR[idx];
  $("bd").textContent=it.p;$("ct").textContent=(idx+1)+" / "+PR.length;
  if(it.k==="room"){const svg=roomStage(it.o||it.p,caseMode,true);
    svg.querySelectorAll(".obj").forEach(g=>g.addEventListener("click",()=>{const j=PR.findIndex(x=>(x.o||x.p)===g.dataset.p);if(j>=0){idx=j;render();}}));
    $("cardbody").innerHTML='<p id="tx" style="'+(caseMode==="wo"?"":"opacity:.5")+'">'+mk(it.wo,"d")+'</p><p id="gt" style="font-size:16px;color:var(--fg);'+(caseMode==="wohin"?"":"opacity:.5")+'">'+mk(it.wohin,"a")+'</p>';}
  else{pictStage(it,true);$("cardbody").innerHTML='<p id="tx">'+mk(it.ex,it.c==="akk"?"a":"d")+'</p><p id="gt">'+esc(it.en)+' · immer '+(it.c==="akk"?"Akkusativ":"Dativ")+'</p>';}
  setBtns("btns1",[btn("bZ","← Zurück","",()=>{idx=(idx-1+PR.length)%PR.length;render()}),btn("bW","Weiter →","primary",()=>{idx=(idx+1)%PR.length;render()})]);
  setBtns("btns2",[it.k==="room"?btn("bC",caseMode==="wo"?"Zeig: Wohin?":"Zeig: Wo?","",()=>{caseMode=caseMode==="wo"?"wohin":"wo";render()}):btn("bC","Alle Präpositionen","",()=>{idx=0;render()}),
    btn("bH","Anhören","",()=>speak(plain(it.k==="room"?it[caseMode]:it.ex)))]);}
try{speechSynthesis.getVoices();}catch(e){}
/* Zurück-Taste: seit Audit 27.11. über common.js (AppBack, Skript common-wire am Ende). Pop-up → Thema → Titelseite → App verlassen. */
function navState(){return null;}
function navPush(v){}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-go]");if(!b||!tInfo(b.dataset.go))return;const t=b.dataset.go;
  if(GP.open&&navState()==="pop"){history.back();setTimeout(()=>openTopic(t),80);}else{closePop();openTopic(t);}});
renderHome();
requestAnimationFrame(()=>{lastFit();stackUpd();enterMap();capAll();});
