/* Nomen: g = Spalte der Tabelle (0 M, 1 N, 2 F, 3 Pl); f = Nom, Akk, Dat, Gen */
const NL=[
 {g:0,f:["Mann","Mann","Mann","Mannes"]},{g:0,f:["Hund","Hund","Hund","Hundes"]},{g:0,f:["Student","Studenten","Studenten","Studenten"],n:1},{g:0,f:["Lehrer","Lehrer","Lehrer","Lehrers"]},
 {g:1,f:["Kind","Kind","Kind","Kindes"]},{g:1,f:["Mädchen","Mädchen","Mädchen","Mädchens"]},
 {g:2,f:["Frau","Frau","Frau","Frau"]},{g:2,f:["Katze","Katze","Katze","Katze"]},
 {g:3,f:["Kinder","Kinder","Kindern","Kinder"]},{g:3,f:["Freunde","Freunde","Freunden","Freunde"]}];

function nounH(c,g,col,hide,first){
 const A=ART[c][g],nz=NL[st.nn],Nn=nz.f[c],B=nz.f[0],a=hide?"____":(first?CAP(A):A);
 const suf=(Nn.length>B.length&&Nn.indexOf(B)==0)?Nn.slice(B.length):"";
 return '<span class="np" style="background:'+(hide?'none;border-bottom:1px solid #222':col)+'">'+a+'</span> '+(hide?B:suf?B+'<span class="np" style="background:'+col+'">'+suf+'</span>':Nn);}
function fSent(c,g,hide){
 if(st.fvc!==c){st.fv=0;st.fvc=c;}
 const np=nounH(c,g,CC()[c],hide,c==0);
 const pl=g==3,fr=FRM[c][Math.min(st.fv,FRM[c].length-1)],main=fr[1](np,pl);
 const ns=[ 'weil '+['er','es','sie','sie'][g]+' müde <span class="vf">'+(pl?'sind':'ist')+'</span>.','obwohl es dunkel <span class="vf">ist</span>.','weil es <span class="vf">regnet</span>.','das ich gestern gesehen <span class="vf">habe</span>.'][c];
 const nsx=(c==3&&fr[2])?fr[2]:ns;
 return st.fl?{main:main+',',ns:nsx}:{main:main+'.',ns:""};}
/* ----- Satz bauen: Nomen und Verben (eigene Formulierung, bitte prüfen) ----- */
const NN={
 mann:{g:0,s:"Mann",p:"Männer",d:"Männern"},lehrer:{g:0,s:"Lehrer",p:"Lehrer",d:"Lehrern"},frau:{g:2,s:"Frau",p:"Frauen",d:"Frauen"},freundin:{g:2,s:"Freundin",p:"Freundinnen",d:"Freundinnen"},kind:{g:1,s:"Kind",p:"Kinder",d:"Kindern"},mädchen:{g:1,s:"Mädchen",p:"Mädchen",d:"Mädchen"},
 apfel:{g:0,s:"Apfel",p:"Äpfel",d:"Äpfeln"},hund:{g:0,s:"Hund",p:"Hunde",d:"Hunden"},tasche:{g:2,s:"Tasche",p:"Taschen",d:"Taschen"},katze:{g:2,s:"Katze",p:"Katzen",d:"Katzen"},buch:{g:1,s:"Buch",p:"Bücher",d:"Büchern"},auto:{g:1,s:"Auto",p:"Autos",d:"Autos"},
 haus:{g:1,s:"Haus",p:"Häuser",d:"Häusern"},stadt:{g:2,s:"Stadt",p:"Städte",d:"Städten"},garten:{g:0,s:"Garten",p:"Gärten",d:"Gärten"},schule:{g:2,s:"Schule",p:"Schulen",d:"Schulen"},
 tisch:{g:0,s:"Tisch",p:"Tische",d:"Tischen"},stuhl:{g:0,s:"Stuhl",p:"Stühle",d:"Stühlen"},bett:{g:1,s:"Bett",p:"Betten",d:"Betten"},bank:{g:2,s:"Bank",p:"Bänke",d:"Bänken"}};
const PERS=["mann","lehrer","frau","freundin","kind","mädchen"],THING=["apfel","hund","tasche","katze","buch","auto"],PORT=["apfel","tasche","buch"],GIFT=["apfel","tasche","buch","auto"],LOC=["haus","stadt","garten","schule"],SURF=["tisch","stuhl","bett","bank"],ALL=PERS.concat(THING);
const who={c:0,p:PERS,w:"wer etwas tut"};
const VB=[
 {n:"sehen",gr:"Akkusativ",f:["sieht","sehen"],sl:[who,{c:1,p:ALL,w:"sehen verlangt den Akkusativ"}],tip:"sehen, kaufen, finden: Was man sieht, kauft oder findet, steht im Akkusativ."},
 {n:"kaufen",gr:"Akkusativ",f:["kauft","kaufen"],sl:[who,{c:1,p:THING,w:"kaufen verlangt den Akkusativ"}],tip:"Was man kauft, steht immer im Akkusativ."},
 {n:"finden",gr:"Akkusativ",f:["findet","finden"],sl:[who,{c:1,p:ALL,w:"finden verlangt den Akkusativ"}],tip:"Akkusativ: die Sache oder Person, die man findet."},
 {n:"helfen",gr:"Dativ",f:["hilft","helfen"],sl:[who,{c:2,p:PERS,w:"helfen verlangt immer den Dativ"}],tip:"Diese Dativ-Verben lernt man als Gruppe: helfen, danken, antworten, gehören, gefallen."},
 {n:"danken",gr:"Dativ",f:["dankt","danken"],sl:[who,{c:2,p:PERS,w:"danken verlangt immer den Dativ"}],tip:"Man dankt jemandem: Dativ, nie Akkusativ."},
 {n:"antworten",gr:"Dativ",f:["antwortet","antworten"],sl:[who,{c:2,p:PERS,w:"antworten verlangt den Dativ"}],tip:"Man antwortet jemandem: Dativ."},
 {n:"gehören",gr:"Dativ",f:["gehört","gehören"],sl:[{c:0,p:THING,w:"was jemandem gehört"},{c:2,p:PERS,w:"gehören verlangt den Dativ"}],tip:"Etwas gehört jemandem: Der Besitzer steht im Dativ."},
 {n:"gefallen",gr:"Dativ",f:["gefällt","gefallen"],sl:[{c:0,p:THING,w:"was gefällt"},{c:2,p:PERS,w:"gefallen verlangt den Dativ"}],tip:"Die Sache ist das Subjekt, die Person, der sie gefällt, steht im Dativ."},
 {n:"geben",gr:"Dativ + Akkusativ",f:["gibt","geben"],sl:[who,{c:2,p:PERS,w:"wer etwas bekommt → Dativ"},{c:1,p:GIFT,w:"was man gibt → Akkusativ"}],tip:"Zwei Objekte: Person = Dativ, Sache = Akkusativ. Die Person steht zuerst."},
 {n:"zeigen",gr:"Dativ + Akkusativ",f:["zeigt","zeigen"],sl:[who,{c:2,p:PERS,w:"wem man etwas zeigt → Dativ"},{c:1,p:GIFT,w:"was man zeigt → Akkusativ"}],tip:"Gleiches Muster wie bei geben."},
 {n:"schenken",gr:"Dativ + Akkusativ",f:["schenkt","schenken"],sl:[who,{c:2,p:PERS,w:"wer das Geschenk bekommt → Dativ"},{c:1,p:GIFT,w:"das Geschenk → Akkusativ"}],tip:"Gleiches Muster wie bei geben."},
 {n:"legen",gr:"Wechsel: Wohin? (Akk)",f:["legt","legen"],sl:[who,{c:1,p:PORT,w:"das, was hingelegt wird → Akkusativ"},{c:1,p:SURF,pre:"auf",w:"auf + Bewegung (Wohin?) → Akkusativ"}],tip:"legen = flach hinlegen: Wohin? Also Akkusativ."},
 {n:"stellen",gr:"Wechsel: Wohin? (Akk)",f:["stellt","stellen"],sl:[who,{c:1,p:PORT,w:"was man hinstellt → Akkusativ"},{c:1,p:SURF,pre:"auf",w:"auf + Bewegung (Wohin?) → Akkusativ"}],tip:"stellen = irgendwohin stellen: Wohin? Also Akkusativ."},
 {n:"liegen",gr:"Wechsel: Wo? (Dat)",f:["liegt","liegen"],sl:[{c:0,p:PORT,w:"was liegt"},{c:2,p:SURF,pre:"auf",w:"auf + Ort (Wo?) → Dativ"}],tip:"liegen = irgendwo liegen: Wo? Also Dativ. Vergleiche legen."},
 {n:"stehen",gr:"Wechsel: Wo? (Dat)",f:["steht","stehen"],sl:[{c:0,p:PORT,w:"was steht"},{c:2,p:SURF,pre:"auf",w:"auf + Ort (Wo?) → Dativ"}],tip:"stehen = irgendwo stehen: Wo? Also Dativ. Vergleiche stellen."},
 {n:"wohnen",gr:"Ort und Richtung",f:["wohnt","wohnen"],sl:[who,{c:2,p:LOC,pre:"in",w:"in + Ort (Wo?) → Dativ"}],tip:"Keine Bewegung, man ist nur irgendwo: Dativ."},
 {n:"gehen",gr:"Ort und Richtung",f:["geht","gehen"],sl:[who,{c:1,p:LOC,pre:"in",w:"in + Bewegung (Wohin?) → Akkusativ"}],tip:"Bewegung zu einem Ort: Akkusativ."},
 {n:"warten",gr:"Feste Präposition",f:["wartet","warten"],sl:[who,{c:1,p:PERS,pre:"auf",w:"warten auf + Akkusativ"}],tip:"warten auf ist ein festes Paar, immer mit Akkusativ."},
 {n:"denken",gr:"Feste Präposition",f:["denkt","denken"],sl:[who,{c:1,p:PERS,pre:"an",w:"denken an + Akkusativ"}],tip:"denken an ist ein festes Paar, immer mit Akkusativ."},
 {n:"sprechen",gr:"Feste Präposition",f:["spricht","sprechen"],sl:[who,{c:2,p:PERS,pre:"mit",w:"mit verlangt immer den Dativ"}],tip:"mit steht immer mit Dativ, egal welches Verb."},
 {n:"sein",gr:"Nominativ",f:["ist","sind"],sl:[who,{c:0,p:PERS,w:"nach sein → Nominativ (nicht Akkusativ!)"}],tip:"sein, werden, bleiben: derselbe Fall vor und nach dem Verb."}];
function phrase(sl,k){
 const n=NN[sl.p[k.i]],g=k.pl?3:n.g,w=k.pl?(sl.c==2?n.d:n.p):n.s,a=ART[sl.c][g];
 if(sl.pre=="in"){
  if(sl.c==2)return{pre:"",txt:(g<2)?"im "+w:"in "+a+" "+w,g};
  return{pre:"",txt:(g==1)?"ins "+w:"in "+a+" "+w,g};}
 if(sl.pre)return{pre:sl.pre+" ",txt:a+" "+w,g};
 return{pre:"",txt:a+" "+w,g};}
const nomLabel=k=>ART[0][NN[k].g]+" "+NN[k].s;
function build(){
 const v=VB[st.vb],pl=!!st.pk[0].pl;let html="",rows=[];
 v.sl.forEach((sl,i)=>{const ph=phrase(sl,st.pk[i]);let t=ph.txt;if(i==0)t=CAP(t);
  const span=ph.pre+'<span class="np" style="background:'+CC()[sl.c]+'">'+t+'</span>';
  if(i==0)html+=span+' '+G(v.f[pl?1:0]);else html+=' '+span;
  rows.push({c:sl.c,g:ph.g,t:ph.pre+ph.txt,w:sl.w});});
 return{html:html+".",rows};}
/* ----- Bausteine ----- */
const seg=(labels,cur,key,fills)=>'<div class="svg" style="--n:'+labels.length+'">'+labels.map((l,i)=>'<span role="button" tabindex="0" class="svb svo fr'+(cur==i?' on':'')+'" data-a="'+key+':'+i+'"'+(cur==i&&fills?' style="background:'+fills[i]+'"':'')+'>'+l+'</span>').join('')+'</div>';
function hero(sent,off,canL,canR){
 return '<div class="snh"><span role="button" tabindex="0" class="svar l" data-a="st:-1" aria-label="Zurück"'+(canL?'':' data-off')+'>'+ARL+'</span><div class="sns">'+sent.main+'</div>'
  +(sent.ns?'<div class="snn">'+sent.ns+'</div><div class="snl">'+(sent.nl||'Nebensatz · Verb ans Ende')+'</div>':'')
  +'<span role="button" tabindex="0" class="svar r" data-a="st:1" aria-label="Weiter"'+(canR?'':' data-off')+'>'+ARR+'</span></div>';}
function optsH(c){
 if(!st.rat)return"";
 return '<div class="svg" style="--n:3">'+st.opts.map(o=>{let cl="svb svo fr sno";if(st.ans!=null){if(o==c)cl+=" ok";else if(o==st.ans)cl+=" bad";}
  return '<span role="button" tabindex="0" class="'+cl+'" data-a="o:'+o+'">'+(st.ans!=null&&o==c?"✓ ":"")+(st.ans!=null&&o==st.ans&&o!=c?"✗ ":"")+o+'</span>';}).join('')+'</div>';}
function foot(){return '<div class="svg" style="--n:3;margin-top:6px"><span role="button" tabindex="0" class="svb svo fr'+(st.rat?' on':'')+'" data-a="rat"'+(st.rat?' style="background:#cdff3e"':'')+'>Raten</span><span class="svb" style="grid-column:span 2;text-transform:none;letter-spacing:0;color:#6e6e6a">Satz wischen oder Pfeil</span></div>';}
function acc(x){
 const rows=[["G","Gebrauch",x.u],["S","Signale",x.s],["A","Achtung",x.a]];
 return rows.map(r=>'<div role="button" tabindex="0" class="svr" data-a="r:'+r[0]+'"><span>'+r[1]+'</span><span>'+esc(r[2])+'</span></div>').join('');}
function table(c0,g0,hide){
 let c=c0,g=g0;const ag=hide?-1:GRP[c][g];let h='<div class="snt" style="--cc:'+CC()[c]+'"><span></span>'+GN.map((x,i)=>'<span role="button" tabindex="0" class="tn'+(g==i&&!hide?' on':'')+'" data-a="gc:'+i+'">'+x+'</span>').join("");
 for(let r=0;r<4;r++){
  h+='<span role="button" tabindex="0" class="tn'+(c==r&&!hide?' on':'')+'" data-a="cr:'+r+'">'+CN[r]+'</span>';
  for(let k=0;k<4;k++){
   const q=GRP[r][k],ln=[];
   if(r==0)ln.push("var(--df) left top/100% 1px no-repeat");if(k==0)ln.push("var(--dfv) left top/1px 100% no-repeat");
   if(k==3||GRP[r][k+1]!=q)ln.push("var(--dfv) right top/1px 100% no-repeat");
   if(r==3||GRP[r+1][k]!=q)ln.push("var(--df) left bottom/100% 1px no-repeat");
   const L=LAB[q];let lab="";
   if(L[0]==r&&L[1]==k)lab='<span class="tz" style="width:'+(L[3]*100)+'%;height:'+(L[2]*100)+'%">'+ART[r][k]+'</span>';
   h+='<span role="button" tabindex="0" class="tq'+(q==ag?(r==c&&k==g?' sel':' grp'):'')+'" data-a="cell:'+r+':'+k+'">'+lab+'<i style="background:'+ln.join(",")+'"></i></span>';}}
 return h+'</div>';}
/* ----- Seiten ----- */
const SOL=t=>SVCFG.t.bands[t<3?0:t==3?1:2][2];
const MK=(x,col)=>'<span class="hl" style="background:'+col+'">'+x+'</span>';
function bildH(label,html){return '<div class="snbl"><div class="snbh"><span class="snc">'+(SV.en&&SV.tab==="t"?'Form':'Bildung')+' · '+esc(label)+'</span><span role="button" tabindex="0" class="snrat'+(st.rat?' on':'')+'" data-a="rat">'+(SV.en&&SV.tab==="t"?'Guess':'Raten')+'</span></div><span class="snf">'+html+'</span></div>';}
function bildT(t,hide){
 const v=VZ[st.v],p=st.p,f=form(v,t,p),col=SOL(t),x=SVT[t];let fo,lab=x.f;
 if(hide)fo="…";
 else if(t==3){
  if(f.fin!==undefined){lab="unregelmäßig";fo=v.inf+" → "+MK(f.fin,col);}
  else fo=f.st+" + "+MK(f.en,col);}
 else if(t==1){const e=f.en,m=/^e?te/.exec(e);
  if(m)fo=f.st+" + "+MK(m[0],col)+(e.length>m[0].length?" + "+MK(e.slice(m[0].length),col):"");
  else fo=MK(f.st,col)+(e?" + "+MK(e,col):"");}
 else if(t==0||t==2||t==4)fo=MK(f.fin,col)+" + "+MK(f.rest,col);
 else{const q=f.rest.split(" ");fo=MK(f.fin,col)+" + "+MK(q[0],col)+" + "+MK(q[1],col);}
 if(v.de&&!hide&&(t==0||t==2||t==5))fo+=' <span class="notiz">[in Deutschland: '+(t==0?HATT[p]:t==2?HAB[p]:'haben')+']</span>';
 return bildH(lab,fo);}
function bildF(c,g,hide){
 const base=ART[0][g]+" "+NL[st.nn].f[0],x=SVKC[c];
 if(hide)return bildH(x.f,"…");
 return bildH(x.f,c==0?base:base+" → "+nounH(c,g,CC()[c],false,false));}
const NSEL=NL.map(n=>ART[0][n.g]+" "+n.f[0]);
function sel1(id,label,opts,cur,flex){return '<div class="snc1" style="flex:'+flex+'"><label class="snl3" for="'+id+'">'+label+'</label><select id="'+id+'">'+opts.map((o,i)=>'<option value="'+i+'"'+(i==cur?' selected':'')+'>'+o+'</option>').join("")+'</select></div>';}
function selV(){const gr=[...new Set(VZ.map(v=>v.gr))];return '<div class="snc1 snvb" style="flex:1.5"><label class="snl3" for="snzv">Verb</label><select id="snzv">'+gr.map(g=>'<optgroup label="'+g+'">'+VZ.map((v,i)=>v.gr===g?'<option value="'+i+'"'+(i==st.v?' selected':'')+'>'+v.inf+'</option>':'').join("")+'</optgroup>').join("")+'</select></div>';}
function selR(id,label,opts,cur,flex){return '<div class="snc1 rich" style="flex:'+flex+'"><label class="snl3" for="'+id+'">'+label+'</label><div class="disp"><b>'+opts[cur]+'</b></div><select id="'+id+'">'+opts.map((o,i)=>'<option value="'+i+'"'+(i==cur?' selected':'')+'>'+o+'</option>').join("")+'</select></div>';}
/* [zeiten-en] dieselbe Seite auf Englisch, gleiche Bauteile, gleicher Platz */
function zE(){
 const t=SV.cur.t,v=ZEN.VE[st.v];if(!v.ing)st.ec=0;
 const c=st.ec,p=st.p,L=st.zl,q=L==2,hide=st.rat&&st.ans==null,x=ZEN.parts(v,t,c,p,q),f=FILL(),col=SOL(t),who=ZEN.PR[p],o=v.o?' '+v.o:'',ye=x.r.map(Y).join(' ');
 const one=w=>{const s=ZEN.split(w,v.b);return s?s[0]+' + '+MK(s[1],col):MK(w,col);},sp=x.one&&!q&&ZEN.split(x.f,v.b);
 const main=q?(hide?BLANKN:G(CAP(x.f)))+' '+who+(x.r.length?' '+(hide?BLANKN:ye):'')+o+'?':CAP(who)+' '+(hide?BLANKN:(sp?G(sp[0]+'<span class="end">'+sp[1]+'</span>'):G(x.f))+(ye?' '+ye:''))+o+(L==1?'':'.');
 let fo=hide?'…':x.one?(x.f===v.b?MK(x.f,col):ZEN.split(x.f,v.b)?one(x.f):v.b+' → '+MK(x.f,col)):[MK(x.f,col),...x.r.map(w=>w===v.ing?one(w):MK(w,col))].join(' + ');
 if(v.n&&!hide&&!c&&!x.sup&&(t==0||t==2||t==5||(t==1&&v.b=="learn")))fo+=' <span class="notiz">'+v.n+'</span>';
 const lab=x.sup?(t==1?'did':'do / does')+' + base form':v.b=="be"&&x.one?(t==1?'was / were':'am / is / are'):ZEN.RULE[t][c],I=ZEN.INFO[t][c];
 let h='<div class="svg svbd" style="--n:6">'+[["Past",3],["Now",1],["Future",2]].map((b,i)=>'<span class="svb" style="grid-column:span '+b[1]+';background:'+SVCFG.t.bands[i][2]+'">'+b[0]+'</span>').join("")+'</div>';
 h+='<div class="svg" style="--n:6">'+ZEN.CHIP.map((k,i)=>'<span role="button" tabindex="0" class="svb svk fr'+(t==i?' on':'')+'" data-a="t:'+i+'"'+(t==i?' style="background:'+f[i]+'"':'')+'>'+k+'</span>').join("")+'</div>';
 h+='<div class="snhw" style="--hl:'+col+'">'+hero({main,ns:L==1?ZEN.clause(v,t,p):"",nl:'Clause · same word order'},0,t>0,t<5)+'</div>'+optsH(ZEN.words(x,q));
 h+=bildH(lab,fo);
 const g=v=>!v.ing?"State verbs · no continuous":ZEN.split(v.p,v.b)?"Regular":"Irregular";
 const vs='<div class="snc1 snvb" style="flex:1.2"><label class="snl3" for="snzv">Verb</label><select id="snzv">'+["Regular","Irregular","State verbs · no continuous"].map(n=>'<optgroup label="'+n+'">'+ZEN.VE.map((y,i)=>g(y)===n?'<option value="'+i+'"'+(i==st.v?' selected':'')+'>'+y.b+(y.o.startsWith("called")?' called':y.b=="do"||y.b=="be"?' ('+VZ[i].inf+')':'')+'</option>':'').join("")+'</optgroup>').join("")+'</select></div>';
 h+='<div class="snctl">'+sel1("snzp","Person",ZEN.PO.map((x,i)=>i==p?ZEN.PR[i]:x),p,.8)+vs+sel1("snec","Form",["Simple","Continuous"],c,1.75).replace('<option value="1"','<option value="1"'+(v.ing?'':' disabled'))+sel1("snzl","Sentence",["Short","+ Clause","Question"],L,1.4)+'</div>';
 h+='<div class="snc snant">All tenses · '+(c?'continuous':'simple')+'</div><div class="zall">'+ZEN.NAME.map((nm,k)=>{const on=k==t&&!hide;
  return '<div role="button" tabindex="0" class="zr'+(on?' on':'')+'" data-a="t:'+k+'"'+(on?' style="background-color:'+SOL(k)+'"':'')+'><span class="zl">'+nm+'</span><span class="zf">'+(hide?'…':who+' '+ZEN.words(ZEN.parts(v,k,c,p,false)))+'</span></div>';}).join("")+'</div>';
 return h+[["Use",I[0]],["Signals",I[1]],["Watch out",!v.ing&&t==3?CAP(v.b)+': a state verb, no continuous form.':I[2]],["Deutsch",I[3]]].map(r=>'<div class="svr"><span>'+r[0]+'</span><span>'+esc(r[1])+'</span></div>').join('');}
/* Schalter DE | EN im Kopf, nur auf Sehen · Zeiten */
function lang(){
 const tb=document.querySelector("#topic .titlebar");if(!tb)return;let d=$("zlang");
 if(!d){d=document.createElement("div");d.id="zlang";d.setAttribute("role","group");d.setAttribute("aria-label","Sprache · language");
  d.innerHTML='<button type="button" data-l="" aria-label="DE – Deutsch">DE</button><i></i><button type="button" data-l="1" aria-label="EN – English">EN</button>';tb.appendChild(d);
  d.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||!!b.dataset.l==!!SV.en)return;e.stopPropagation();SV.en=!!b.dataset.l;newOpts();render();});}
 d.classList.toggle("an",SV.tab==="t");
 d.querySelectorAll("button").forEach(b=>{const on=!!b.dataset.l==!!SV.en;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);});}
function zH(){
 if(SV.en)return zE();
 const t=SV.cur.t,hide=st.rat&&st.ans==null,s=zSent(t,st.p,hide),x=SVT[t],f=FILL();
 let h='<div class="svg svbd" style="--n:6">'+SVCFG.t.bands.map(b=>'<span class="svb" style="grid-column:span '+b[1]+';background:'+b[2]+'">'+b[0]+'</span>').join("")+'</div>';
 h+='<div class="svg" style="--n:6">'+SVCFG.t.chips.map((c,i)=>'<span role="button" tabindex="0" class="svb svk fr'+(t==i?' on':'')+'" data-a="t:'+i+'"'+(t==i?' style="background:'+f[i]+'"':'')+'>'+c+'</span>').join("")+'</div>';
 h+='<div class="snhw" style="--hl:'+SOL(t)+'">'+hero(s,0,t>0,t<5)+'</div>'+optsH(plain(form(VZ[st.v],t,st.p)));
 h+=bildT(t,hide);
 h+='<div class="snctl">'+sel1("snzp","Person",PR,st.p,.7)+selV()+selR("snzl","Satz",["Kurz","+ Nebensatz","Frage"],st.zl,2.3)+'</div>';
 h+='<div class="snc snant">Alle Zeiten</div>'+zAll(t,hide)+acc(x);
 return h;}
const ZNAME=["Plusquamperfekt","Präteritum","Perfekt","Präsens","Futur I","Futur II"];
function zAll(t,hide){const v=VZ[st.v];
 return '<div class="zall">'+ZNAME.map((nm,k)=>{const on=k==t,sh=hide;
  return '<div role="button" tabindex="0" class="zr'+(on&&!hide?' on':'')+'" data-a="t:'+k+'"'+(on&&!hide?' style="background-color:'+SOL(k)+'"':'')+'><span class="zl">'+nm+'</span><span class="zf">'+(sh?'…':PR[st.p]+' '+plain(form(v,k,st.p)))+'</span></div>';}).join("")+'</div>';}
function fH(){
 let h=svSub();
 if(st.fm=="bsp"){
  if(NL[st.nn].g!==st.g)st.nn=NL.findIndex(n=>n.g==st.g);
  const c=SV.cur.k,g=st.g,hide=st.rat&&st.ans==null,f=CC(),x0=SVKC[c],x=(NL[st.nn].n&&c>0)?Object.assign({},x0,{a:"n-Deklination: "+NL[st.nn].f[0]+" → -en in allen Fällen außer Nom."}):x0;
  h+='<div class="svg svbd" style="--n:4">'+QW.map((q,i)=>'<span class="svb" style="background:'+f[i]+'">'+q+'</span>').join("")+'</div>';
  h+='<div class="svg" style="--n:4">'+CNn.map((n,i)=>'<span role="button" tabindex="0" class="svb svk fr'+(c==i&&!hide?' on':'')+(st.cw===i?' sno bad':'')+'" data-a="c:'+i+'"'+(c==i&&!hide?' style="background:'+f[i]+'"':'')+'>'+(st.cw===i?'✗ ':'')+n+'</span>').join("")+'</div>';
  h+='<div class="snhw">'+hero(fSent(c,g,hide),0,c>0,c<3)+'</div>'+optsH(ART[c][g]);
  h+=bildF(c,g,hide);
  h+='<div class="snctl">'+sel1("snfn","Nomen",NSEL,st.nn,1.1)+sel1("snfv","Satz",FRM[c].map(y=>y[0]),Math.min(st.fv,FRM[c].length-1),1.1)+selR("snff","Form",["Kurz","+ Nebensatz"],st.fl,1.3)+'</div>';
  h+='<div class="snc snant">Alle Artikel</div>'+table(c,g,hide)+acc(x);return h;}
 const v=VB[st.vb],b=build(),gr=[];
 VB.forEach((y,i)=>{let q=gr.find(z=>z.n==y.gr);if(!q){q={n:y.gr,it:[]};gr.push(q);}q.it.push([y.n,i]);});
 h+='<div class="snb snsel"><select id="snv" aria-label="Verb">'+gr.map(q=>'<optgroup label="'+q.n+'">'+q.it.map(y=>'<option value="'+y[1]+'"'+(y[1]==st.vb?' selected':'')+'>'+y[0]+'</option>').join("")+'</optgroup>').join("")+'</select></div>';
 v.sl.forEach((sl,i)=>{h+='<div class="snrow"><span class="svb snch" style="background:'+CC()[sl.c]+'">'+(sl.pre?sl.pre+' ':'')+CN[sl.c]+'</span><div class="snb snsel"><select data-sel="'+i+'" aria-label="'+CN[sl.c]+'">'+sl.p.map((k,j)=>'<option value="'+j+'"'+(st.pk[i].i==j?' selected':'')+'>'+nomLabel(k)+'</option>').join("")+'</select></div><span role="button" tabindex="0" class="snb snpl'+(st.pk[i].pl?' on':'')+'" data-a="pl:'+i+'">Pl</span></div>';});
 h+='<div class="sncard">'+b.html+'</div><div class="snm"><span class="snl2">Gebrauch</span> '+esc(v.tip)+'</div>';
 const c=SV.cur.k;
 h+=table(c,st.g);
 h+=b.rows.map(r=>'<div role="button" tabindex="0" class="snr" data-a="np:'+r.c+':'+r.g+'"><div><span class="svb snch" style="background:'+CC()[r.c]+'">'+CN[r.c]+'</span> <b>'+r.t+'</b> <span class="snq">· '+QW[r.c]+'</span></div><div class="snw">'+esc(r.w)+'</div></div>').join("");
 return h+'<p class="svh">Jeder Satz wird aus geprüften Regeln gebaut, deshalb ist er immer richtig.</p>';}
function step(d){
 if(SV.tab==="t")SV.cur.t=Math.max(0,Math.min(5,SV.cur.t+d));else SV.cur.k=Math.max(0,Math.min(3,SV.cur.k+d));
 newOpts();render();}
function render(){
 const th=$("theo");
 const top='<div class="svg svtg" style="--n:2"><span role="button" tabindex="0" class="svb svo fr'+(SV.tab==="t"?' on':'')+'" data-tab="t">Zeiten</span><span role="button" tabindex="0" class="svb svo fr'+(SV.tab==="k"?' on':'')+'" data-tab="k">Fälle</span></div>';
 lang();
 th.innerHTML='<div class="sv sn'+(SV.en&&SV.tab==="t"?' sven" lang="en':'')+'" id="sv">'+top+(SV.tab==="t"?zH():fH())+'<svg class="svln" aria-hidden="true"><path id="svpath" fill="none" stroke="#b8b8b8" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="0.5 2.5"/></svg></div>';
 const root=$("sv");svGlue();requestAnimationFrame(svGlue);sehLine();requestAnimationFrame(sehLine);setTimeout(sehLine,250);
 let x0=null;
 root.addEventListener("click",e=>{const b=e.target.closest("[role=button]");if(!b||!root.contains(b))return;
  if(b.dataset.tab){SV.tab=b.dataset.tab;SV.kp="s";st.rat=false;newOpts();render();return;}
  if(b.dataset.kp){SV.kp=b.dataset.kp;renderSehen();return;}
  const a=b.dataset.a;if(!a)return;
  if(a.startsWith("st:"))step(+a.slice(3));
  else if(a.startsWith("p:")){st.p=+a.slice(2);newOpts();render();}
  else if(a.startsWith("t:")){SV.cur.t=+a.slice(2);newOpts();render();}
  else if(a.startsWith("zl:")){st.zl=+a.slice(3);render();}
  else if(a.startsWith("v:")){st.v=+a.slice(2);newOpts();render();}
  else if(a.startsWith("cr:")){if(st.rat&&st.ans==null)return;SV.cur.k=+a.slice(3);newOpts();render();}
  else if(a.startsWith("gc:")){if(st.rat&&st.ans==null)return;st.g=+a.slice(3);newOpts();render();}
  else if(a.startsWith("fl:")){st.fl=+a.slice(3);render();}
  else if(a.startsWith("fm:")){st.fm=a.slice(3)=="0"?"bsp":"bau";st.rat=false;newOpts();render();}
  else if(a.startsWith("c:")){const i=+a.slice(2);if(st.rat&&st.ans==null){if(i==SV.cur.k)st.ans=ART[i][st.g];else{st.cw=i;st.ans="~";}render();return;}SV.cur.k=i;newOpts();render();}
  else if(a.startsWith("g:")){st.g=+a.slice(2);newOpts();render();}
  else if(a.startsWith("cell:")&&st.rat&&st.ans==null&&st.fm=="bsp"){const q=a.split(":");st.ans=ART[+q[1]][+q[2]];if(st.ans!=ART[SV.cur.k][st.g]&&+q[1]!=SV.cur.k)st.cw=+q[1];render();}
  else if(a.startsWith("cell:")){const q=a.split(":");SV.cur.k=+q[1];st.g=+q[2];newOpts();render();}
  else if(a.startsWith("np:")){const q=a.split(":");SV.cur.k=+q[1];st.g=+q[2];render();}
  else if(a.startsWith("pl:")){const i=+a.slice(3);st.pk[i].pl=st.pk[i].pl?0:1;const sl=VB[st.vb].sl[i];SV.cur.k=sl.c;st.g=phrase(sl,st.pk[i]).g;render();}
  else if(a.startsWith("r:")){st.r=a[2];render();}
  else if(a=="rat"){st.rat=!st.rat;newOpts();render();}
  else if(a.startsWith("o:")){if(st.ans==null){st.ans=a.slice(2);render();}}});
 root.addEventListener("change",e=>{const t=e.target;
  if(t.id=="snzp"){st.p=+t.value;newOpts();render();}
  else if(t.id=="snzv"){st.v=+t.value;newOpts();render();}
  else if(t.id=="snec"){st.ec=+t.value;newOpts();render();}
  else if(t.id=="snzl"){st.zl=+t.value;if(SV.en)newOpts();render();}
  else if(t.id=="snfn"){st.nn=+t.value;st.g=NL[st.nn].g;newOpts();render();}
  else if(t.id=="snfv"){st.fv=+t.value;render();}
  else if(t.id=="snff"){st.fl=+t.value;render();}
  else if(t.id=="snv"){st.vb=+t.value;st.pk=[{i:0,pl:0},{i:0,pl:0},{i:0,pl:0}];const v=VB[st.vb],k=v.sl.length-1,sl=v.sl[k];SV.cur.k=sl.c;st.g=phrase(sl,st.pk[k]).g;render();}
  else if(t.dataset.sel!==undefined){const i=+t.dataset.sel;st.pk[i].i=+t.value;const sl=VB[st.vb].sl[i];SV.cur.k=sl.c;st.g=phrase(sl,st.pk[i]).g;render();}});
 root.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.getAttribute("role")==="button"){e.preventDefault();e.target.click();}});
 root.addEventListener("pointerdown",e=>{if(e.target.closest(".snh")&&!e.target.closest(".svar"))x0=e.clientX;});
 root.addEventListener("pointerup",e=>{if(x0!=null){const d=e.clientX-x0;x0=null;if(Math.abs(d)>40)step(d<0?1:-1);}});}
function open(){if(!st.opts.length)newOpts();if(SV.tab==="k"&&(!st.g&&st.g!==0))st.g=0;render();}
function setView(v){SV.tab="k";if(v=="bsp"||v=="bau"){SV.kp="s";st.fm=v;st.rat=false;newOpts();}else SV.kp=v;renderSehen();}
const view=()=>(SV.kp&&SV.kp!=="s")?SV.kp:(st.fm=="bau"?"bau":"bsp");
return{render:open,setView,view,U:{seg,hero,table,ART,CC,CAP,G,mix}};})();
function renderSehen(){if(SV.tab==="k"&&SV.kp&&SV.kp!=="s")return renderSehenX();return SNEW.render();}
/* ---------- Präpositionen neu (Testfassung praep2.html): Satz als Regler [praep-neu] ---------- */
const PNEW=(function(){
const U=SNEW.U,ART=U.ART,CC=U.CC,CAP=U.CAP,G=U.G,mix=U.mix;
const GN=["M","N","F","PL"];
const PG=[
 {n:"Akkusativ",c:1,fill:"#f0be83",m:"für, durch, gegen, ohne, um, bis: immer Akkusativ. Nur das Maskulinum ändert sich.",p:[
  {w:"für",f:["Das Geschenk ist [für] [NP]."],n:["Lehrer","Kind","Freundin","Kinder"]},
  {w:"durch",f:["Wir gehen [durch] [NP]."],n:["Park","Dorf","Stadt","Straßen"]},
  {w:"ohne",f:["Er geht [ohne] [NP] aus dem Haus."],n:["Hund","Kind","Tasche","Schlüssel"]}]},
 {n:"Dativ",c:2,fill:"#c3ccfc",m:"aus, bei, mit, nach, seit, von, zu: immer Dativ. Das Nomen im Plural bekommt -n.",p:[
  {w:"mit",f:["Ich fahre [mit] [NP]."],n:["Bus","Auto","Bahn","Freunde"]},
  {w:"bei",f:["Ich bin [bei] [NP]."],n:["Arzt","Kind","Tante","Eltern"]},
  {w:"zu",f:["Wir gehen [zu] [NP]."],n:["Arzt","Haus","Schule","Freunde"]}]},
 {n:"Wechsel",c:-1,fill:"linear-gradient(90deg,#f0be83 50%,#c3ccfc 50%)",m:"Wo? → Dativ · Wohin? → Akkusativ. Neun Präpositionen: an, auf, in, …",p:[
  {w:"in",f:["Er ist [in] [NP].","Er geht [in] [NP]."],n:["Garten","Haus","Stadt","Räume"]},
  {w:"auf",f:["Das Buch liegt [auf] [NP].","Ich lege das Buch [auf] [NP]."],n:["Tisch","Sofa","Bank","Stühle"]},
  {w:"an",f:["Das Bild hängt [an] [NP].","Ich hänge das Bild [an] [NP]."],n:["Schrank","Fenster","Wand","Wände"]}]},
 {n:"Genitiv",c:3,fill:"#a98ae0",m:"wegen, trotz, während: formell und schriftlich. Maskulinum / Neutrum: Nomen bekommt -(e)s.",p:[
  {w:"wegen",f:["[Wegen] [NP] bleiben wir zu Hause."],n:["Regens","Wetters","Krankheit","Kinder"]},
  {w:"trotz",f:["[Trotz] [NP] gehen wir spazieren."],n:["Lärms","Wetters","Kälte","Probleme"]},
  {w:"während",f:["[Während] [NP] schläft er ein."],n:["Films","Spiels","Sitzung","Ferien"]}]}];
const P={g:1,i:0,gd:0,wo:0,rat:false,ans:null,opts:[]};
const dpl=w=>/[ns]$/.test(w)?w:w+"n";
const cur=()=>{const g=PG[P.g],pr=g.p[P.i],c=g.c<0?(P.wo?1:2):g.c;return{g,pr,c};};
function np(c,gd,hide){const {pr}=cur();let w=pr.n[gd];if(c==2&&gd==3)w=dpl(w);const a=hide?"____":ART[c][gd];return{art:ART[c][gd],txt:a+" "+w};}
function sent(hide){const {g,pr,c}=cur(),f=pr.f[g.c<0?(P.wo?1:0):0],n=np(c,P.gd,hide);
 return f.replace(/\[NP\]/,'<span class="np" style="background:'+CC()[c]+'">'+n.txt+'</span>').replace(/\[([^\]]+)\]/,(m,a)=>G(a));}
function newOpts(){const {c}=cur(),k=ART[c][P.gd],o=[...new Set(ART.map(r=>r[P.gd]))].filter(x=>x!=k);P.opts=mix([k,...mix(o).slice(0,2)]);P.ans=null;}
function optsH(){if(!P.rat)return"";const {c}=cur(),k=ART[c][P.gd];
 return '<div class="svg" style="--n:3">'+P.opts.map(o=>{let cl="svb svo fr sno";if(P.ans!=null){if(o==k)cl+=" ok";else if(o==P.ans)cl+=" bad";}
  return '<span role="button" tabindex="0" class="'+cl+'" data-a="o:'+o+'">'+(P.ans!=null&&o==k?"✓ ":"")+(P.ans!=null&&o==P.ans&&o!=k?"✗ ":"")+o+'</span>';}).join("")+'</div>';}
function html(){
 const {g,pr,c}=cur(),hide=P.rat&&P.ans==null;
 let h='<div class="svg" style="--n:4">'+PG.map((x,i)=>'<span role="button" tabindex="0" class="svb svo fr'+(P.g==i?' on':'')+'" data-a="g:'+i+'"'+(P.g==i?' style="background:'+x.fill+'"':'')+'>'+x.n+'</span>').join("")+'</div>';
 h+='<div class="svg" style="--n:3">'+g.p.map((x,i)=>'<span role="button" tabindex="0" class="svb svk fr'+(P.i==i?' on':'')+'" data-a="i:'+i+'"'+(P.i==i?' style="background:'+g.fill+'"':'')+'>'+x.w+'</span>').join("")+'</div>';
 if(g.c<0)h+='<div class="svg" style="--n:2"><span role="button" tabindex="0" class="svb svo fr'+(!P.wo?' on':'')+'" data-a="w:0"'+(!P.wo?' style="background:#c3ccfc"':'')+'>Wo? · Dativ</span><span role="button" tabindex="0" class="svb svo fr'+(P.wo?' on':'')+'" data-a="w:1"'+(P.wo?' style="background:#f0be83"':'')+'>Wohin? · Akkusativ</span></div>';
 h+=U.hero({main:sent(hide),ns:""},0,true,true)+optsH();
 h+='<div class="snm"><span class="snl2">Gebrauch</span> '+g.m+'</div>';
 h+=U.table(c,P.gd);
 h+='<div class="svg" style="--n:3;margin-top:6px"><span role="button" tabindex="0" class="svb svo fr'+(P.rat?' on':'')+'" data-a="rat"'+(P.rat?' style="background:#cdff3e"':'')+'>Raten</span><span class="svb" style="grid-column:span 2;text-transform:none;letter-spacing:0;color:#6e6e6a">Satz wischen: M · N · F · PL</span></div>';
 return '<div class="sv sn" id="sv">'+h+'</div>';}
function step(d){P.gd=(P.gd+d+4)%4;newOpts();draw();}
function draw(){const old=document.getElementById("sv"),box=document.createElement("div");box.innerHTML=html();const el=box.firstChild;
 if(old)old.replaceWith(el);else $("theo").prepend(el);
 svGlue();requestAnimationFrame(svGlue);let x0=null;
 el.addEventListener("click",e=>{const b=e.target.closest("[role=button]");if(!b||!el.contains(b))return;const a=b.dataset.a;if(!a)return;
  if(a.startsWith("st:"))step(+a.slice(3));
  else if(a.startsWith("g:")){P.g=+a.slice(2);P.i=0;newOpts();draw();}
  else if(a.startsWith("i:")){P.i=+a.slice(2);newOpts();draw();}
  else if(a.startsWith("w:")){P.wo=+a.slice(2);newOpts();draw();}
  else if(a.startsWith("cell:")){P.gd=+a.split(":")[2];newOpts();draw();}
  else if(a=="rat"){P.rat=!P.rat;newOpts();draw();}
  else if(a.startsWith("o:")){if(P.ans==null){P.ans=a.slice(2);draw();}}});
 el.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.getAttribute("role")==="button"){e.preventDefault();e.target.click();}});
 el.addEventListener("pointerdown",e=>{if(e.target.closest(".snh")&&!e.target.closest(".svar"))x0=e.clientX;});
 el.addEventListener("pointerup",e=>{if(x0!=null){const d=e.clientX-x0;x0=null;if(Math.abs(d)>40)step(d<0?1:-1);}});}
