/* 07.12. Bildnachweis: Autor und Lizenz des angezeigten Wikipedia-Bildes live von Wikimedia Commons holen (gemerkt in store.cred) */
(function(){
 const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 function parse(src){
  const m=/^https:\/\/upload\.wikimedia\.org\/wikipedia\/(commons|[a-z]+)\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^\/]+)/.exec(src||"");
  if(!m)return null;
  let n;try{n=decodeURIComponent(m[2]);}catch(e){return null;}
  return {host:m[1]==="commons"?"commons.wikimedia.org":m[1]+".wikipedia.org",name:n};
 }
 function plain(h){const d=document.createElement("div");d.innerHTML=h||"";return (d.textContent||"").replace(/\s+/g," ").trim();}
 function lookup(p){
  const cache=store.cred||(store.cred={}),key=p.host+"|"+p.name;
  if(cache[key])return Promise.resolve(cache[key]);
  const url="https://"+p.host+"/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=extmetadata&titles="+encodeURIComponent("File:"+p.name);
  return fetch(url).then(r=>r.ok?r.json():Promise.reject(r.status)).then(j=>{
   const pg=j&&j.query&&j.query.pages,f=pg&&pg[Object.keys(pg)[0]],x=f&&f.imageinfo&&f.imageinfo[0]&&f.imageinfo[0].extmetadata;
   if(!x)return null;
   const c={a:plain(x.Artist&&x.Artist.value)||plain(x.Credit&&x.Credit.value),l:plain(x.LicenseShortName&&x.LicenseShortName.value),
    u:"https://"+p.host+"/wiki/File:"+encodeURIComponent(p.name.replace(/ /g,"_"))};
   if(c.a.length>80)c.a=c.a.slice(0,77)+"…";
   if(!c.a&&!c.l)return null;
   cache[key]=c;try{save();}catch(e){}return c;});
 }
 window.bildCred=function(im,el){
  if(!im||!el)return;
  let last="";
  const go=()=>{
   const p=parse(im.currentSrc||im.src);if(!p)return;
   const k=p.host+p.name;if(k===last)return;last=k;
   lookup(p).then(c=>{
    if(!c||!el.isConnected||last!==k)return;
    el.innerHTML="Bild: "+(c.a?E(c.a)+" · ":"")+(c.l?E(c.l)+" · ":"")+'<a class="wk" href="'+E(c.u)+'" target="_blank" rel="noopener" aria-label="Bildquelle öffnen">Original ↗</a>';
   }).catch(()=>{});
  };
  im.addEventListener("load",go);
  if(im.complete&&im.src)go();
 };

 /* 07.12. Steuart: Bildnachweise nicht mehr in den Pop-ups, sondern gesammelt am Ende des Info-Fensters (nach Datenschutz).
    Beim Öffnen des Fensters werden die Bilder der Seiten aufgelöst & Autor/Lizenz gesammelt von Wikimedia Commons geholt (gemerkt in store.cred). */
 function credOf(x){
  const c={a:plain(x.Artist&&x.Artist.value)||plain(x.Credit&&x.Credit.value),l:plain(x.LicenseShortName&&x.LicenseShortName.value)};
  if(c.a.length>80)c.a=c.a.slice(0,77)+"…";
  return (c.a||c.l)?c:null;
 }
 function batch(host,names){
  const url="https://"+host+"/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=extmetadata&titles="+names.map(n=>encodeURIComponent("File:"+n)).join("%7C");
  return fetch(url).then(r=>r.ok?r.json():Promise.reject(r.status)).then(j=>{
   const q=j&&j.query;if(!q||!q.pages)return;
   const norm={},byT={},cache=store.cred||(store.cred={});
   (q.normalized||[]).forEach(x=>{norm[x.from]=x.to;});
   Object.keys(q.pages).forEach(id=>{byT[q.pages[id].title]=q.pages[id];});
   names.forEach(n=>{const t0="File:"+n,pg=byT[norm[t0]||t0],x=pg&&pg.imageinfo&&pg.imageinfo[0]&&pg.imageinfo[0].extmetadata;if(!x)return;
    const c=credOf(x);if(c){c.u="https://"+host+"/wiki/File:"+encodeURIComponent(n.replace(/ /g,"_"));cache[host+"|"+n]=c;}});
   try{save();}catch(e){}
  });
 }
 function resolveOne(key){
  const cache=store.pics2||(store.pics2={});
  if(cache[key]!==undefined)return Promise.resolve();
  const list=key.split("|");
  const next=i=>{
   if(i>=list.length)return Promise.resolve();
   const lt=list[i].split(":");
   return fetch("https://"+lt[0]+".wikipedia.org/api/rest_v1/page/summary/"+lt[1]).then(r=>r.ok?r.json():null).then(j=>{
    const u=j&&(j.thumbnail&&j.thumbnail.source||j.originalimage&&j.originalimage.source);
    if(u){cache[key]=u;try{save();}catch(e){}return;}
    return next(i+1);
   },()=>next(i+1));
  };
  return next(0);
 }
 const queue=(items,n,fn)=>new Promise(done=>{let i=0,run=0;const pump=()=>{if(i>=items.length&&!run)return done();while(run<n&&i<items.length){const it=items[i++];run++;Promise.resolve(fn(it)).catch(()=>{}).then(()=>{run--;pump();});}};pump();});
 function rows(){
  const pics=store.pics2||{},cred=store.cred||{},seen={},out=[];
  Object.keys(pics).forEach(k=>{const u=pics[k];if(!u||u===-1)return;const p=parse(u);if(!p)return;const id=p.host+"|"+p.name;if(seen[id])return;seen[id]=1;
   out.push({label:k.split("|")[0].replace(/^[a-z]+:/,"").replace(/_/g," "),id:id,c:cred[id]});});
  out.sort((a,b)=>a.label.localeCompare(b.label,"de"));
  return out;
 }
 /* 09.12. Bilder, die lokal in img/ liegen: Nachweis fest eingetragen (von Wikimedia Commons) */
 const LOKAL=[["Muster-Aufsätze, S. 42","Theodor Paul","Musteraufsätze_1913_von_Theodor_Paul_-_Seite_042.jpg"],
  ["Rat für deutsche Rechtschreibung (Logo)","Rat für deutsche Rechtschreibung","Rat_für_deutsche_Rechtschreibung_-_Logo.png"],
  ["Regeln für die deutsche Rechtschreibung 1902","Merker Berlin","RWS_1902_PAF1.jpg"],
  ["Sendbrief vom Dolmetschen 1530","Martin Luther","Sendbrief_vom_Dolmetschen,_Martin_Luther,_02.jpg"]]
  .map(x=>({label:x[0],c:{a:x[1],l:"Public domain",u:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(x[2])}}))
  /* 15.12. Sprachbaum-Symbol (Hier anfangen): Vecteezy, kostenlose Lizenz mit Namensnennung */
  .concat([{label:"Symbol „Sprachbaum“ (Baum mit Gehirn, nachgezeichnet & umgefärbt)",c:{a:"MD Masud Rana · Circuit Tree Vectors by Vecteezy",l:"Vecteezy Free License, Namensnennung",u:"https://www.vecteezy.com/free-vector/circuit-tree"}}]);
 function render(status){
  const el=document.getElementById("bnList");if(!el)return;
  const r=rows().concat(LOKAL).sort((a,b)=>a.label.localeCompare(b.label,"de"));
  const line=x=>E(x.label)+": "+(x.c?(x.c.a?E(x.c.a)+" · ":"")+(x.c.l?E(x.c.l)+" · ":"")+'<a href="'+E(x.c.u)+'" target="_blank" rel="noopener" aria-label="Bildquelle öffnen: '+E(x.label)+'">Original ↗</a>':"Wikipedia / Wikimedia Commons");
  el.innerHTML=r.map(line).join("<br>")+(status?(r.length?"<br>":"")+'<span class="bnst">'+E(status)+'</span>':"");
 }
 let bnRun=false;
 function bnLoad(){
  if(bnRun||!navigator.onLine)return;bnRun=true;
  render("Lädt …");
  const keys={};document.querySelectorAll("img[data-w]").forEach(im=>{const k=im.dataset.w;if(k&&k.indexOf("img/")!==0&&/^[a-z]+:/.test(k))keys[k]=1;});
  queue(Object.keys(keys),3,resolveOne).then(()=>{
   render("Lädt …");
   const cred=store.cred||{},byHost={};
   rows().forEach(x=>{if(x.c)return;const i=x.id.indexOf("|");(byHost[x.id.slice(0,i)]=byHost[x.id.slice(0,i)]||[]).push(x.id.slice(i+1));});
   const jobs=[];Object.keys(byHost).forEach(h=>{const L=byHost[h];for(let i=0;i<L.length;i+=25)jobs.push([h,L.slice(i,i+25)]);});
   return queue(jobs,2,j=>batch(j[0],j[1]));
  }).then(()=>{render("");bnRun=false;},()=>{render("");bnRun=false;});
 }
 function bnBuild(){
  const B=document.getElementById("setb");if(!B||document.getElementById("bnH"))return;
  const dh=[].slice.call(B.querySelectorAll("p.ih")).filter(p=>p.textContent==="Datenschutz")[0];if(!dh)return;
  let last=dh;while(last.nextElementSibling&&!/^Version /.test(last.nextElementSibling.textContent))last=last.nextElementSibling;
  const dt=document.createElement("details");dt.className="bnd";dt.id="bnD";
  const h=document.createElement("summary");h.className="ih";h.id="bnH";h.textContent="Bildnachweise";
  const t=document.createElement("p");t.className="tline";t.textContent="Bilder: Wikipedia / Wikimedia Commons. Autor und Lizenz stehen hier, wie auf Wikimedia Commons angegeben. „Original“ öffnet die Bildseite.";
  const l=document.createElement("p");l.className="tline";l.id="bnList";
  dt.append(h,t,l);last.after(dt);
  render("");
  const sp=document.getElementById("setpop");
  if(sp)new MutationObserver(()=>{if(!sp.hidden)bnLoad();}).observe(sp,{attributes:true,attributeFilter:["hidden"]});
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bnBuild);else bnBuild();
 setTimeout(bnBuild,600);
})();
