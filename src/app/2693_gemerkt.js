/* Gemerkt üben (29.12.): was mit ♡ gemerkt ist, wird zu einer Runde im Spiel. Zeile 05 im Kapitel Tests.
   Das Thema „merk“ gibt es nur, solange man darin ist: so landet nichts davon in Tests, Suche oder Fehlerliste. */
(function(){
 if(typeof store==="undefined"||typeof GT==="undefined")return;
 const tx=e=>e?e.textContent.trim():"",doc=document.documentElement;
 const misch=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
 /* drei Antworten: die richtige steht vorn, das Spiel mischt sie */
 const wahl=(r,alle)=>[r].concat(misch([...new Set(alle)].filter(x=>x&&x!==r)).slice(0,2));
 function fragen(){
  const F=store.fav||{},lv=(store.level&&store.level!=="all")?store.level:"B1",out=[];
  const karten=[...document.querySelectorAll("#p-gram article.fwc")],zitate=[...document.querySelectorAll("#p-quotes a.qt")];
  Object.keys(F).forEach(k=>{const art=k[0],name=k.slice(2),v=F[k];let q=null;
   if(art==="r"){const r=RW.find(x=>x[2]===name);if(r)q={s:r[2],o:wahl(r[3],RW.map(x=>x[3])),why:r[5]||r[3],hk:"Redewendung"};}
   else if(art==="w"){const a=karten.find(c=>tx(c.querySelector(".fwt b"))===name);if(a){const dt=[...a.querySelectorAll(".fwm span")].find(x=>tx(x)==="beispiel");
     q={s:tx(a.querySelector(".fwk")),o:wahl(name,karten.map(c=>tx(c.querySelector(".fwt b")))),why:dt?tx(dt.nextElementSibling):name,hk:"Welches Wort?"};}}
   else if(art==="z"){
     const wer=v.s,satz=v.t;if(wer)q={s:satz,o:wahl(wer,zitate.map(a=>tx(a.querySelector(".who")))),why:"",hk:"Wer sagt das?"};}
   if(q&&q.o.length===3)out.push(Object.assign(q,{c:0,lv}));});
  return out;}
 const zahl=()=>Object.keys(store.fav||{}).length;
 window.merkZeile=()=>zahl()?zahl()+" mit Herz":"noch nichts mit ♡";
 window.merkZahl=()=>{const s=document.querySelector("#goMerk small");if(s)s.textContent=merkZeile();};
 function weg(){if(!GT.merk)return;delete GT.merk;const i=TOPICS.findIndex(x=>x.t==="merk");if(i>=0)TOPICS.splice(i,1);doc.classList.remove("merk");MC=null;}
 const oT=window.openTopic,gH=window.goHome;
 window.openTopic=function(t){if(t!=="merk")weg();return oT.apply(this,arguments);};
 window.goHome=function(){weg();return gH.apply(this,arguments);};
 window.merkStart=function(){
  const q=fragen();
  if(!q.length){const b=[...document.querySelectorAll("nav button,.nav button")].find(x=>tx(x).startsWith("Wörter"));if(b)b.click();return;}
  GT.merk={name:"Gemerkt",badge:"Gemerkt",tip:"Tippe auf ♡, dann kommt mehr dazu.",src:[],lg:"",th:"",q,cards:[{b:"Gemerkt",st:"",tx:"",gt:""}]};
  if(!TOPICS.some(x=>x.t==="merk"))TOPICS.push({t:"merk",n:"Gemerkt",tag:"",ds:""});
  doc.classList.add("merk");MC=null;openTopic("merk");$("seg").hidden=true;setMode("game");};
 merkZahl();
})();
