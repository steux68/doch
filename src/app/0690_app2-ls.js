const LS={lv:null,id:null};
function ltParse(x){const P=[],re=/\{([^}]*)\}/g;let m,i=0,n=0;while((m=re.exec(x))){P.push({s:x.slice(i,m.index)});const f=m[1].split("|");P.push({g:n++,a:f[0].split("/"),h:f[1]||"",d:+f[2]||2,w:f[3]||""});i=re.lastIndex;}P.push({s:x.slice(i)});return P;}
const ltW=a=>{const L=Math.max(...a.map(s=>s.length));return L<=4?"6ch":L<=8?"9.5ch":"13ch";};
const escA=s=>esc(s).replace(/"/g,"&quot;");
/* 30.12.2026: nur #theo scrollen (scrollIntoView verschob die ganze App um 8 px); das Ergebnis beginnt unter dem Kopf */
const zumErgebnis=e=>{const t=$("theo");t.scrollTo({top:t.scrollTop+e.getBoundingClientRect().top-t.getBoundingClientRect().top-36,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});};
function renderLueck(){if(!LS.lv)LS.lv=store.ltlv||(LVLS.slice(0,5).includes(store.level)?store.level:"B1");
  const list=LT.filter(x=>x.lv===LS.lv);if(!list.find(x=>x.id===LS.id))LS.id=list[0].id;const T0=LT.find(x=>x.id===LS.id),P=ltParse(T0.x),G=P.filter(p=>p.a),sv=(store.lt||{})[T0.id]||{};
  $("theo").innerHTML='<div class="tc"><div class="wchips" id="llv">'+LVLS.slice(0,5).map(l=>'<button data-l="'+l+'" aria-pressed="'+(LS.lv===l)+'">'+l+'</button>').join("")+'</div>'+
   '<select id="ltask" class="fld" aria-label="Text">'+list.map(x=>{const o=(store.lt||{})[x.id];return '<option value="'+x.id+'"'+(x.id===T0.id?' selected':'')+'>'+esc(x.t)+(o&&o.done?'  ·  '+o.ok+' / '+ltParse(x.x).filter(p=>p.a).length:'')+'</option>';}).join("")+'</select>'+
   '<p class="tline">'+G.length+' Lücken, je ein Wort (selten zwei). In Klammern steht die Grundform. Etwa die Hälfte ist schwer, ein Fünftel mittel, der Rest leicht. Die Texte sind für diese App geschrieben.</p></div>'+
   '<div class="tc"><h3>'+esc(T0.t)+'</h3><div class="ltx" id="ltx" lang="de">'+P.map(p=>p.a?'<span class="lgap"><input class="lg fld" data-g="'+p.g+'" style="width:'+ltW(p.a)+'" placeholder="'+(p.g+1)+'" value="'+escA(sv.v&&sv.v[p.g]||"")+'" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="next" aria-label="Lücke '+(p.g+1)+(p.h?', Grundform '+escA(p.h):'')+'">'+(p.h?'<span class="lh">('+esc(p.h)+')</span>':'')+'<span class="lc" id="lc'+p.g+'"></span></span>':esc(p.s)).join("")+'</div>'+
   '<div class="lbtn"><button class="primary" id="lchk">Prüfen</button><button id="lnew">Leeren</button></div></div><div id="lres" role="status"></div>';
  $("theo").querySelectorAll("#llv button").forEach(b=>b.onclick=()=>{LS.lv=b.dataset.l;LS.id=null;store.ltlv=LS.lv;save();renderLueck();});
  $("ltask").onchange=e=>{LS.id=e.target.value;renderLueck();$("theo").scrollTop=0;};
  const ins=[...$("theo").querySelectorAll("input.lg")];
  ins.forEach((el,k)=>{el.oninput=()=>{const s=store.lt||(store.lt={}),o=s[T0.id]||(s[T0.id]={v:[]});o.v[+el.dataset.g]=el.value;save();};
    el.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();(ins[k+1]||$("lchk")).focus();}};});
  $("lchk").onclick=()=>ltCheck(T0,G,false);
  $("lnew").onclick=()=>{if(store.lt)delete store.lt[T0.id];save();renderLueck();};
  if(sv.done)ltCheck(T0,G,true);}
function ltCheck(T0,G,quiet){const ins=[...$("theo").querySelectorAll("input.lg")],nrm=s=>s.trim().replace(/\s+/g," ").replace(/[’']/g,"'");let ok=0;const by={1:[0,0],2:[0,0],3:[0,0]},bad=[],lab={3:"schwer",2:"mittel",1:"leicht"};
  G.forEach(p=>{const el=ins[p.g],v=nrm(el.value),hit=p.a.includes(v),near=!hit&&!!v&&p.a.some(a=>a.toLowerCase()===v.toLowerCase());by[p.d][1]++;if(hit){ok++;by[p.d][0]++;}
    el.classList.remove("ok","bad","near");el.classList.add(hit?"ok":near?"near":"bad");
    $("lc"+p.g).innerHTML=hit?'<i class="lok" aria-label="richtig">✓</i>':'<i class="lno" aria-label="falsch">✗</i><b>'+esc(p.a[0])+'</b>';
    if(!hit)bad.push({p,v,near});});
  const s=store.lt||(store.lt={}),o=s[T0.id]||(s[T0.id]={v:[]});o.done=true;o.ok=ok;save();
  $("lres").innerHTML='<div class="tc"><h3>Ergebnis <small>'+ok+' / '+G.length+' richtig</small></h3><p class="tline">'+[3,2,1].filter(d=>by[d][1]).map(d=>lab[d]+' '+by[d][0]+' / '+by[d][1]).join(' · ')+'</p>'+
   (bad.length?'<div class="lerr">'+bad.map(({p,v,near})=>'<div><b>'+(p.g+1)+'</b><span><span class="lans">'+esc(p.a.join(" / "))+'</span>'+(v?' <s>'+esc(v)+'</s>':' <i>(leer)</i>')+(near?'<small>Fast: nur Groß- &amp; Kleinschreibung.</small>':'')+'<small>'+lab[p.d]+(p.w?' · '+esc(p.w):'')+'</small></span></div>').join("")+'</div><p class="tline">Du kannst die roten Lücken ändern &amp; noch einmal prüfen.</p>':'<p>Alles richtig – sehr gut!</p>')+'</div>';
  if(!quiet)zumErgebnis($("lres"));}
function renderWrite(){const T0=WTASKS.find(x=>x.id===WS.id)||WTASKS[0];
  $("theo").innerHTML='<div class="tc"><h3>Aufgabe</h3><div class="wchips" id="wlv">'+["A1","A2","B1","B2","C1","Frei"].map(l=>'<button data-l="'+l+'" aria-pressed="'+(WS.lv===l)+'">'+l+'</button>').join("")+'</div>'+
   '<select id="wtask" aria-label="Aufgabe">'+WTASKS.filter(x=>x.lv===WS.lv).map(x=>'<option value="'+x.id+'"'+(x.id===T0.id?' selected':'')+'>'+esc(x.t)+'</option>').join("")+'</select>'+
   '<p class="wprompt" id="wprompt">'+esc(T0.p)+'</p><p class="tline" id="wmin">'+(T0.min?'Richtwert: mindestens '+T0.min+' Wörter ('+WLEN[T0.lv]+'). Die Aufgaben sind selbst geschrieben, ähnlich wie in ÖSD-Prüfungen.':'')+'</p></div>'+
   '<div class="tc"><h3>Dein Text</h3><textarea id="wtx" lang="de" rows="16" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" placeholder="Schreibe hier, ohne Hilfe …" aria-label="Dein Text"></textarea>'+
   '<div class="wrow"><span class="tline" id="wcnt">0 Wörter</span><label class="wfile">Textdatei laden (.txt)<input type="file" id="wfile" accept=".txt,text/plain" hidden></label></div>'+
   '<div class="wrow"><select id="wlang" aria-label="Sprachvariante"><option value="de-AT">Deutsch (Österreich)</option><option value="de-DE">Deutsch (Deutschland)</option><option value="de-CH">Deutsch (Schweiz)</option></select><button id="wgo" class="primary">Prüfen</button></div>'+
   '<p class="tline">Schreibe erst selbst, prüfe danach. Beim Prüfen wird der Text über das Internet an den freien Dienst <a href="https://languagetool.org/" target="_blank" rel="noopener">LanguageTool</a> gesendet &amp; dort ausgewertet; wie LanguageTool mit Texten umgeht, steht in der <a href="https://languagetool.org/privacy" target="_blank" rel="noopener">Datenschutzerklärung</a>. Höchstens 20 Prüfungen pro Minute, etwa 19 000 Zeichen je Text.</p></div><div id="wres" role="status"></div>';
  const tx=$("wtx"),cnt=()=>{const n=wWords(tx.value);$("wcnt").textContent=n+(n===1?" Wort":" Wörter")+(T0.min?" · Ziel "+T0.min:"");};
  try{tx.value=store.wtext||"";$("wlang").value=store.wlang||"de-AT";}catch(e){}cnt();
  let tm=null;tx.oninput=()=>{cnt();clearTimeout(tm);tm=setTimeout(()=>{store.wtext=tx.value;save();},700);};
  $("wlang").onchange=()=>{store.wlang=$("wlang").value;save();};
  document.querySelectorAll("#wlv button").forEach(b=>b.onclick=()=>{store.wtext=tx.value;WS.lv=b.dataset.l;WS.id=WTASKS.find(x=>x.lv===WS.lv).id;renderWrite();});
  $("wtask").onchange=()=>{store.wtext=tx.value;WS.id=$("wtask").value;renderWrite();};
  $("wfile").onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;if(f.size>200000){$("wres").innerHTML='<div class="tc"><p class="tline">Die Datei ist zu groß (höchstens ein einfacher Text).</p></div>';return;}
    const r=new FileReader();r.onload=()=>{tx.value=String(r.result||"");store.wtext=tx.value;save();cnt();};r.readAsText(f,"utf-8");};
  $("wgo").onclick=wCheck;}
const W_IGN=["style","typographical","whitespace","locale-violation"];
const W_BANDS=[[90,"sehr gut"],[75,"gut"],[60,"befriedigend"],[50,"genügend"],[0,"noch nicht genügend"]];
async function wCheck(){const txt=$("wtx").value;store.wtext=txt;save();const T0=WTASKS.find(x=>x.id===WS.id)||WTASKS[0],res=$("wres");
  if(wWords(txt)<15){res.innerHTML='<div class="tc"><p class="tline">Schreibe zuerst mindestens 15 Wörter.</p></div>';zumErgebnis(res);return;}
  if(txt.length>19000){res.innerHTML='<div class="tc"><p class="tline">Der Text ist zu lang für den kostenlosen Dienst (höchstens etwa 19 000 Zeichen).</p></div>';zumErgebnis(res);return;}
  $("wgo").disabled=true;res.innerHTML='<div class="tc"><p class="tline">Prüfe …</p></div>';
  try{const r=await fetch("https://api.languagetool.org/v2/check",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded",Accept:"application/json"},body:new URLSearchParams({text:txt,language:$("wlang").value,level:"default"})});
    if(!r.ok)throw new Error("HTTP "+r.status);const d=await r.json();showWrite(txt,d.matches||[],T0);}
  catch(e){res.innerHTML='<div class="tc"><h3>Keine Verbindung</h3><p class="tline">LanguageTool antwortet gerade nicht'+(e&&/^HTTP/.test(e.message)?' ('+esc(e.message)+')':'')+'. Prüfe deine Internetverbindung &amp; versuch es noch einmal. Oder öffne die Website:</p><div class="wrow"><button id="wopen" class="primary">Text kopieren &amp; LanguageTool öffnen</button></div></div>';
    zumErgebnis(res);$("wopen").onclick=()=>{try{navigator.clipboard&&navigator.clipboard.writeText(txt);}catch(e){}window.open("https://languagetool.org/","_blank","noopener");};}
  finally{$("wgo").disabled=false;}}
function showWrite(txt,all,T0){const words=wWords(txt);
  const err=all.filter(m=>!W_IGN.includes((m.rule||{}).issueType)&&!/^(STYLE|TYPOGRAPHY|REDUNDANCY|COLLOQUIALISMS|WIKIPEDIA)$/.test(((m.rule||{}).category||{}).id||"")),sty=all.filter(m=>!err.includes(m));
  const e100=words?err.length/words*100:0,pct=Math.max(0,Math.min(100,Math.round(100-7*e100))),band=W_BANDS.find(b=>pct>=b[0])[1];
  const sents=wSents(txt),ok=[];let nG=0,nR=0;
  const rows=sents.map(se=>{const end=se.off+se.len,hit=all.filter(m=>m.offset<end&&m.offset+m.length>se.off&&err.includes(m)),hs=all.filter(m=>m.offset<end&&m.offset+m.length>se.off&&!err.includes(m)).sort((x,y)=>x.offset-y.offset);
    let out="",pos=se.off;hit.concat(hs).sort((x,y)=>x.offset-y.offset).forEach(m=>{if(m.offset<pos)return;const e2=Math.min(m.offset+m.length,end);out+=esc(txt.slice(pos,m.offset))+'<mark class="'+(err.includes(m)?"er":"st")+'">'+esc(txt.slice(m.offset,e2))+'</mark>';pos=e2;});out+=esc(txt.slice(pos,end));
    if(!hit.length){nG++;return '<div class="ws g"><b aria-label="richtig">✓</b><span class="wtxt">'+out+'</span></div>';}
    nR++;const why=hit.slice(0,6).map(m=>{const rp=(m.replacements||[]).slice(0,3).map(x=>'<i>'+esc(x.value)+'</i>').join(""),tp=wTopic(m);
      return '<div class="wwhy"><span>'+esc(txt.substr(m.offset,m.length).slice(0,40)||"…")+' – '+esc(m.message||"")+'</span>'+(rp?'<span class="sg">'+rp+'</span>':'')+(tp?'<button class="wup" data-t="'+tp[1]+'">Üben: '+esc(tp[2])+'</button>':'')+'</div>';}).join("");
    return '<div class="ws r"><b aria-label="Fehler">✗</b><span class="wtxt">'+out+'</span>'+why+'</div>';}).join("");
  const lenTxt=T0.min?(words>=T0.min?'Länge: '+words+' Wörter – Richtwert erreicht.':'Länge: '+words+' von mindestens '+T0.min+' Wörtern – noch zu kurz.'):'Länge: '+words+' Wörter.';
  $("wres").innerHTML='<div class="tc"><h3>Ergebnis · Sprachrichtigkeit</h3><div class="wscore"><b>'+pct+' %</b><span>'+band+'</span></div>'+
   '<p class="tline">'+err.length+(err.length===1?' Fehler':' Fehler')+' in '+words+' Wörtern ('+e100.toFixed(1).replace(".",",")+' pro 100 Wörter)'+(sty.length?' · '+sty.length+' Stil- oder Schreibhinweise (zählen nicht)':'')+'. '+lenTxt+'</p>'+
   '<p class="tline">Das ist eine grobe Schätzung nur der Sprache (Rechtschreibung &amp; Grammatik). Aufgabenerfüllung, Aufbau &amp; Wortschatz prüft LanguageTool nicht, &amp; es meldet auch Fehlalarme, vor allem bei Namen &amp; Fachwörtern. Das ist kein ÖSD-Ergebnis.</p></div>'+
   '<div class="tc"><h3>Satz für Satz <small>'+nG+' ✓ · '+nR+' ✗</small></h3><p class="tline">✓ = keine Auffälligkeit, ✗ = mindestens ein Fehler (rot unterstrichen, darunter die Erklärung). Gepunktet unterstrichen sind Stilhinweise, die nicht zählen.</p><div class="wsl">'+(rows||'<p class="tline">Kein Satz erkannt.</p>')+'</div></div>'+
   '<div class="tc"><p class="tline">Geprüft mit <a href="https://languagetool.org/" target="_blank" rel="noopener">LanguageTool</a> (<a href="https://languagetool.org/privacy" target="_blank" rel="noopener">Datenschutz</a>).</p></div>';
  document.querySelectorAll("#wres .wup").forEach(b=>b.onclick=()=>{store.wtext=$("wtx").value;save();openTopic(b.dataset.t);});
  zumErgebnis($("wres"));}
/* ---------- Theorie as a gallery with pop-up (like the dasein-design projects) ---------- */
const GP={items:[],i:0,open:false};
const tiTitel=h=>h?h.childNodes[0].textContent.trim().replace(/^\d · /,"").replace(/^Warum\? (?=[a-zäöü])/,"Warum "):"";
/* 28.12.: Tabelle als Bildchen aus 4 × 4 Quadraten: Endungen dunkel = nicht -en, Fälle in ihrer Farbe. Nur Schmuck, darum aria-hidden */
function mini(el){const a=el.querySelector(".adjt"),b=el.querySelector(".box");let k=[];
  if(a)k=[...a.querySelectorAll("b")].map(x=>x.classList.contains("en")?"":"x");
  else if(b)b.querySelectorAll(".c").forEach(x=>{const [r,s,r2,s2]=x.style.gridArea.split("/").map(y=>parseInt(y)),f=["nom","akk","dat","gen"].find(y=>x.classList.contains(y))||"nom";for(let i=r;i<r2;i++)for(let j=s;j<s2;j++)k[(i-2)*4+j-2]=f;});
  return k.length===16?'<span class="tmini" aria-hidden="true">'+k.map(x=>'<u class="'+x+'"></u>').join("")+'</span>':"";}
function theoGallery(){GP.after=null;const tmp=document.createElement("div");tmp.innerHTML=TH[T]();GP.items=[...tmp.querySelectorAll(".tc")];
  $("theo").innerHTML='<div class="tlist">'+GP.items.map((el,i)=>{const h=el.querySelector("h3"),sm=h&&h.querySelector("small");
    /* 24.12.: eine Nummer reicht (01), und die Vorschau ist ein Satz: Zeile, Merksatz oder die erste Tabellenzeile */
    const title=tiTitel(h),c=el.cloneNode(true);c.querySelectorAll("h3,button,select,input,svg,.hd,.bh,.bl,.h").forEach(x=>x.remove());
    const glatt=x=>x.textContent.replace(/\s+/g," ").replace(/ ([.,;:!?])/g,"$1").trim(),kurz=c.querySelector(".tline")||c.querySelector(".memo");
    const reihe=[...c.querySelectorAll(".rows>div")].map(d=>[...d.children].map(glatt).map(x=>x.replace(/^\d /,"")).filter(Boolean).join(": ")).filter(Boolean);
    /* 28.12.: Bilder & Tabellen ergeben keinen Satz. Dort steht die Vorschau von Hand in data-pv; sonst der erste Absatz. mini = kleines Bild der Tabelle */
    c.querySelectorAll("p,div,li,td").forEach(x=>x.append(" "));const abs=c.querySelector("p");
    const pv=el.dataset.pv||(kurz&&glatt(kurz)||reihe.join(" · ")||abs&&glatt(abs)||glatt(c)).replace(/^[·=\s]+/,"").slice(0,90);
    return '<button class="tli" id="gt'+i+'" data-i="'+i+'"><span class="no">'+String(i+1).padStart(2,"0")+'</span><span><b>'+esc(title)+'</b><span class="pv">'+esc(pv)+'</span></span><small>'+mini(el)+(sm?esc(sm.textContent):"")+'</small></button>';}).join("")+'</div>';
  $("theo").querySelectorAll(".tli").forEach(b=>b.onclick=()=>openPop(+b.dataset.i));}
function openPop(i){if(!GP.items.length)return;if(!GP.open)navPush("pop");const n=GP.items.length;GP.i=(i+n)%n;GP.open=true;const el=GP.items[GP.i],h=el.querySelector("h3");
  $("pt").textContent=tiTitel(h);$("pc").textContent=(GP.i+1)+" / "+n;
  $("pb").innerHTML=el.innerHTML;$("pop").hidden=false;$("pb").scrollTop=0;arcsSoon($("pb"));if(T==="art")bindOwn();GP.after&&GP.after();}
function closePop(){GP.open=false;$("pop").hidden=true;$("pnav").hidden=false;}
function refreshTheo(){if(DR.open&&DR.k==="words"){renderDrawer();return;}const i=GP.i,o=GP.open;theoGallery();if(o)openPop(i);}
$("px").onclick=()=>{if(navState()==="pop")history.back();else closePop();};$("pp").onclick=()=>openPop(GP.i-1);$("pn").onclick=()=>openPop(GP.i+1);
document.addEventListener("keydown",e=>{if(!GP.open)return;if(e.key==="Escape")closePop();if(e.key==="ArrowRight")openPop(GP.i+1);if(e.key==="ArrowLeft")openPop(GP.i-1);});
(()=>{let x0=null,y0=0;const pb=$("pb");pb.addEventListener("touchstart",e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY;},{passive:true});
  pb.addEventListener("touchend",e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)openPop(GP.i+(dx<0?1:-1));},{passive:true});})();
function goHomeClose(){closePop();}


/* ---------- logo: 1 tap = flag colours, 3 taps = quotes ---------- */
const HORSE="https://de.wikipedia.org/wiki/Ich_spreche_Spanisch_zu_Gott,_Italienisch_zu_den_Frauen,_Franz%C3%B6sisch_zu_den_M%C3%A4nnern_und_Deutsch_zu_meinem_Pferd";
const QUOTES=[
 {sec:"Deutsch zu meinem Pferd"},
 {pic:"K V",w:["en:Charles_V,_Holy_Roman_Emperor"],who:"Karl V.",when:"überliefert 1601 von Girolamo Fabrizio · „ut audio“",
  q:"Spanisch mit Gott, Italienisch mit Freunden, Französisch zum Schmeicheln, Deutsch zum Drohen.",en:"Oldest record, second-hand, from the Latin. No horse yet.",u:HORSE},
 {pic:"J S",w:["en:Jonathan_Swift"],who:"Jonathan Swift",when:"Gulliver's Travels, 1726",
  q:"If he were to speak to his horse, it should be in High Dutch.",en:"Gulliver quotes Karl V. – the horse arrives.",u:"https://en.wikipedia.org/wiki/Gulliver%27s_Travels"},
 {pic:"GM",w:["en:The_Gentleman%27s_Magazine"],who:"The Gentleman's Magazine",when:"London, 1785",
  q:"Ich spreche Spanisch zu Gott, Italienisch zu den Frauen, Französisch zu den Männern und Deutsch zu meinem Pferd.",en:"The version everyone knows, plus English to the birds.",u:HORSE},
 {pic:"H O",w:["de:Heinrich_Gottfried_Ollendorff","fr:Heinrich_Gottfried_Ollendorff","en:Heinrich_Gottfried_Ollendorff"],who:"Heinrich G. Ollendorff",when:"Sprachlehrer · 1850",
  q:"Deutsch zu den Soldaten, Ungarisch zu den Pferden, Englisch zu den Gänsen, Böhmisch zum Teufel.",en:"A grammar-book version: German goes to the soldiers.",u:HORSE},
 {sec:"Zu kurz, zu lang, zu schwer"},
 {pic:"T P",w:["en:Thomas_Love_Peacock"],who:"Thomas Love Peacock",when:"Gryll Grange, 1860, Kap. 3",
  q:"Life is too short to learn German.",en:"Credited in the novel to the scholar Richard Porson – probably Peacock's own joke. Later pinned on Wilde and Twain.",u:"https://www.gutenberg.org/ebooks/21514"},
 {pic:"M T",w:["en:Mark_Twain"],who:"Mark Twain",when:"The Awful German Language, 1880",
  q:"… English in thirty hours, French in thirty days, and German in thirty years.",en:"What a gifted person ought to need, according to Twain.",u:"https://en.wikipedia.org/wiki/The_Awful_German_Language"},
 {pic:"M T",w:["en:Mark_Twain"],who:"Mark Twain",when:"The Awful German Language, 1880",
  q:"In German, a young lady has no sex, while a turnip has.",en:"das Mädchen (neutral) · die Rübe (feminin). Grammatical gender is not biology.",u:"https://en.wikipedia.org/wiki/The_Awful_German_Language"},
 {pic:"M T",w:["en:Mark_Twain"],who:"Mark Twain",when:"A Connecticut Yankee in King Arthur's Court, 1889",
  q:"Whenever the literary German dives into a sentence, that is the last you are going to see of him till he emerges on the other side of his Atlantic with his verb in his mouth.",en:"The Satzklammer, described by a fan who suffered.",u:"https://en.wikipedia.org/wiki/A_Connecticut_Yankee_in_King_Arthur%27s_Court"},
 {pic:"K F",w:["de:Karl_Farkas","en:Karl_Farkas"],who:"Karl Farkas",when:"Kabarett, Wien · oft Karl Kraus zugeschrieben",
  q:"Der Österreicher unterscheidet sich vom Deutschen durch die gemeinsame Sprache.",en:"Not in any of Kraus's texts; first documented in Farkas's cabaret programmes.",u:"https://www.derstandard.at/story/1794877/was-karl-kraus-so-wohl-nicht-gesagt-hat"},
 {pic:"M T",w:["en:Mark_Twain"],who:"Mark Twain",when:"The Awful German Language, 1880",
  q:"Some German words are so long that they have a perspective.",en:"His example: Freundschaftsbezeigungen. Today: Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz.",u:"https://en.wikipedia.org/wiki/The_Awful_German_Language"},
 {sec:"Ernsthaft"},
 {pic:"J G",w:["en:Johann_Wolfgang_von_Goethe"],who:"Johann Wolfgang von Goethe",when:"Maximen und Reflexionen",
  q:"Wer fremde Sprachen nicht kennt, weiß nichts von seiner eigenen.",en:"Whoever knows no foreign language knows nothing of their own.",u:"https://de.wikipedia.org/wiki/Maximen_und_Reflexionen"},
 {pic:"L W",w:["en:Ludwig_Wittgenstein"],who:"Ludwig Wittgenstein",when:"Tractatus logico-philosophicus 5.6, Wien 1921",
  q:"Die Grenzen meiner Sprache bedeuten die Grenzen meiner Welt.",en:"The limits of my language mean the limits of my world.",u:"https://de.wikipedia.org/wiki/Tractatus_logico-philosophicus"},
 {pic:"L W",w:["en:Ludwig_Wittgenstein"],who:"Ludwig Wittgenstein",when:"Philosophische Untersuchungen § 109, 1953",
  q:"Die Philosophie ist ein Kampf gegen die Verhexung unseres Verstandes durch die Mittel unserer Sprache.",en:"Philosophy is a battle against the bewitchment of our intelligence by means of our language.",u:"https://de.wikipedia.org/wiki/Philosophische_Untersuchungen"},
 {pic:"K K",w:["de:Karl_Kraus","en:Karl_Kraus_(writer)"],who:"Karl Kraus",when:"Die Fackel Nr. 288, Wien 1909",
  q:"Die Sprache ist die Mutter, nicht die Magd des Gedankens.",en:"Language is the mother, not the maid, of thought. – This one really is Kraus.",u:"https://quoteinvestigator.com/2025/05/15/language-thought/"},
 {pic:"K K",w:["de:Karl_Kraus","en:Karl_Kraus_(writer)"],who:"Karl Kraus",when:"Die Fackel Nr. 326–328, Wien 1911",
  q:"Je näher man ein Wort ansieht, desto ferner sieht es zurück.",en:"The closer you look at a word, the further away it looks back. Often misquoted as „Je länger man ein Wort anschaut …“.",u:"https://falschzitate.blogspot.com/2019/02/je-langer-man-ein-wort-anschaut-desto.html"},
 {pic:"H H",w:["de:Hugo_von_Hofmannsthal","en:Hugo_von_Hofmannsthal"],who:"Hugo von Hofmannsthal",when:"Ein Brief („Chandos-Brief“), Wien 1902",
  q:"… zerfielen mir im Munde wie modrige Pilze.",en:"The abstract words crumbled in my mouth like mouldy mushrooms – a fictional English lord of 1603 who can no longer trust language.",u:"https://de.wikipedia.org/wiki/Ein_Brief"},
 {pic:"I B",w:["de:Ingeborg_Bachmann","en:Ingeborg_Bachmann"],who:"Ingeborg Bachmann",when:"Rede zum Hörspielpreis der Kriegsblinden, Bonn, 17. März 1959",
  q:"Die Wahrheit nämlich ist dem Menschen zumutbar.",en:"For truth is something people can be expected to bear. Usually quoted without „nämlich“, as in the title of the speech.",u:"https://de.wikipedia.org/wiki/Ingeborg_Bachmann"},
 {pic:"K T",w:["de:Kurt_Tucholsky"],who:"Kurt Tucholsky",when:"titelgebend für seine Sprachglossen",
  q:"Sprache ist eine Waffe. Haltet sie scharf.",en:"Language is a weapon. Keep it sharp.",u:"https://de.wikipedia.org/wiki/Kurt_Tucholsky"},
 {pic:"H H",w:["de:Heinrich_Heine"],who:"Heinrich Heine",when:"Almansor, 1821",
  q:"Dort wo man Bücher verbrennt, verbrennt man auch am Ende Menschen.",en:"Written 112 years before the book burning of 1933. The line is now set in the memorial on Bebelplatz in Berlin.",u:"https://de.wikipedia.org/wiki/Almansor_(Heine)"},
 {pic:"T P",w:["img/gutes_deutsch_1913.jpg"],who:"Theodor Paul",when:"Muster-Aufsätze, Berlin um 1913, S. 42 · Kapitel „Gutes und reines Deutsch“",
  q:"Der Allgemeine Deutsche Sprachverein kämpft mit Energie gegen die beklagenswerte Fremdwörtersucht im deutschen Schrifttum an.",en:"A school essay book of about 1913, printed in Fraktur: the language society fights the „foreign-word mania“ with energy.",u:"https://commons.wikimedia.org/wiki/File:Musteraufs%C3%A4tze_1913_von_Theodor_Paul_-_Seite_042.jpg"},
 {sec:"Sprachwitz"},
 {pic:"K V",w:["de:Karl_Valentin"],who:"Karl Valentin",when:"Münchner Komiker · zugeschrieben",
  q:"Es ist schon alles gesagt, nur noch nicht von allen.",en:"Everything has been said already – just not by everyone.",u:"https://de.wikipedia.org/wiki/Karl_Valentin"},
 {pic:"J N",w:["de:Johann_Nestroy","en:Johann_Nestroy"],who:"Johann Nestroy",when:"Der Schützling, IV,10, Wien 1847",
  q:"Überhaupt hat der Fortschritt das an sich, daß er viel größer ausschaut, als er wirklich ist.",en:"Progress always looks much bigger than it really is. Wienerisch „ausschaut“; Wittgenstein made it the motto of his Philosophische Untersuchungen.",u:"https://de.wikipedia.org/wiki/Der_Sch%C3%BCtzling"},
 {pic:"B S",w:["de:Bastian_Sick"],who:"Bastian Sick",when:"Buchtitel, 2004",
  q:"Der Dativ ist dem Genitiv sein Tod.",en:"Deliberately wrong: correct would be „des Genitivs Tod“. The dative creeping into genitive phrases.",u:"https://de.wikipedia.org/wiki/Der_Dativ_ist_dem_Genitiv_sein_Tod"},
 {pic:"JFK",w:["en:Ich_bin_ein_Berliner","en:John_F._Kennedy"],who:"John F. Kennedy",when:"Rede in West-Berlin, 26. Juni 1963",
  q:"Ich bin ein Berliner.",en:"No, he did not call himself a doughnut: in Berlin that pastry is a Pfannkuchen. The grammar is fine.",u:"https://de.wikipedia.org/wiki/Ich_bin_ein_Berliner"}];
function loadPics(root){const cache=store.pics2||(store.pics2={});root.querySelectorAll("img[data-w]").forEach(im=>{const list=im.dataset.w.split("|"),key=list.join("|"),show=u=>{im.onload=()=>im.parentNode.classList.add("has");im.src=u;};
  const go=()=>{if(list[0].indexOf("img/")===0){show(list[0]);return;}
  if(cache[key]===-1)return;if(cache[key]){show(cache[key]);return;}
  const next=(i,bad)=>{if(i>=list.length){if(!bad){cache[key]=-1;save();}return;}const [lg,t]=list[i].split(":");
    fetch("https://"+lg+".wikipedia.org/api/rest_v1/page/summary/"+t).then(r=>r.ok?r.json():r.status===404?null:Promise.reject(r.status)).then(j=>{const u=j&&(j.thumbnail&&j.thumbnail.source||j.originalimage&&j.originalimage.source);if(u){cache[key]=u;save();show(u);}else next(i+1,bad);},()=>next(i+1,1));};
  next(0);};
  /* Bild erst holen, wenn es in die Nähe des Bildschirms kommt */
  if(!window.IntersectionObserver){go();return;}
  const o=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){o.disconnect();go();}},{rootMargin:"200px"});o.observe(im.parentNode);});}
/* Zitate (Steuart, 30 Oct): one striped list, grey / white, a single dotted line between quotes; filter chips by topic (like the Wonder categories of dasein-design); in "Alle" the first 8, then "mehr" */
const QS={f:"Alle",all:false};
const PLUS='<svg class="pl" viewBox="-12 -12 24 24" aria-hidden="true"><circle class="r1" r="8"/><circle class="r2" r="8"/><circle class="c" r="8"/><path d="M-3.8 -1.6L0 2.4L3.8 -1.6"/></svg>';
function quotesHTML(){const secs=QUOTES.filter(x=>x.sec).map(x=>x.sec);let sec="",qi=0,n=0,hid=0;const items=[];
  /* one row per person and section; further quotes of the same person go into data-more (shown together in the pop-up) */
  const QG=[],seenQ={};let gs="";QUOTES.forEach(x=>{if(x.sec){gs=x.sec;QG.push(x);return;}const k=gs+"|"+x.who;if(seenQ[k]){seenQ[k].more.push({when:x.when,q:x.q,en:x.en,u:x.u});return;}const c=Object.assign({},x,{more:[]});seenQ[k]=c;QG.push(c);});
  QG.forEach(x=>{if(x.sec){sec=x.sec;qi=0;return;}if(QS.f!=="Alle"&&sec!==QS.f)return;
    if(qi===0&&QS.f==="Alle")items.push('<h4 class="qsec">'+esc(sec)+'</h4>');n++;
    items.push('<a class="qt'+(qi++%2?' alt':'')+'" href="'+x.u+'" target="_blank" rel="noopener"'+(x.more.length?' data-more="'+encodeURIComponent(JSON.stringify(x.more))+'"':'')+'><span class="pic" aria-hidden="true"><i>'+x.pic+'</i>'+(x.w?'<img alt="" loading="lazy" data-w="'+x.w.join("|")+'">':'')+'</span><span class="qb"><b class="who">'+esc(x.who)+'</b><small>'+esc(x.when)+'</small><q>'+esc(x.q)+'</q><span class="qen">'+esc(x.en)+'</span>'+(x.more.length?'<span class="qplus">+'+x.more.length+(x.more.length>1?' weitere Zitate':' weiteres Zitat')+'</span>':'')+'</span></a>');});
  return '<div class="wchips qchips" id="qchips">'+["Alle"].concat(secs).map(f=>'<button data-f="'+esc(f)+'" aria-pressed="'+(QS.f===f)+'">'+esc(f==="Deutsch zu meinem Pferd"?"Pferd":f==="Zu kurz, zu lang, zu schwer"?"Zu schwer":f)+'</button>').join("")+'</div>'+
   '<div class="qbw"><div class="qbs" tabindex="0" role="region" aria-label="Zitate"><div class="qlist">'+items.join("")+'</div></div><div class="qsl" aria-hidden="true"><i></i></div></div>'+(hid?'<button class="mrow" id="qmore">'+PLUS+'<span class="mt"><span class="l1"><span class="cvt">mehr</span> <b>Zitate</b></span><small>+'+hid+' weitere</small></span></button>':'');}
