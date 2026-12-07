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
})();
