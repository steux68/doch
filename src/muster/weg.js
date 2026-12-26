/* WEG (Probe, 25.12.2026). Nachschlagen geht waagrecht (Themen einer Stufe), der Weg geht senkrecht: eine Frage von A1 bis C1.
   Treppenverfahren: Eine Stufe gilt erst, wenn zwei verschiedene Wörter gestimmt haben, ohne offenen Fehler; dann geht es höher.
   Falsch = eine Stufe tiefer, oder noch ein Satz, wenn die Stufe darunter schon sicher ist. Ein Fehler stellt beide Wörter in Frage.
   (Geprüft mit 200 000 Gängen: Wer nur rät, kommt in etwa 3 von 100 Gängen bis C1.)
   Nach einem Fehler kommt nicht gleich die Lösung, sondern der Satz, in dem das gewählte Wort stimmt, & dann die Frage der Treppe.
   Daten: weg_daten.js · außen: weg.css · Zurück-Taste: weg_ebenen.js. Speicher: localStorage „doch_weg“. */
(function(){
"use strict";
const D=window.WEG_D,LV=["A1","A2","B1","B2","C1"],$=id=>document.getElementById(id);
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const kl1=w=>/^Letzt/.test(w)?w:w.charAt(0).toLowerCase()+w.slice(1);
const hv=s=>E(s).replace(/\*(.+?)\*/g,"<b>$1</b>");
const stelleIn=(e,q)=>({t:q&&q.t||e.t,r:q&&q.r!=null?q.r:q&&q.t?null:e.r});
const thema=t=>{const x=TOPICS.find(y=>y.t===t);return x?x.n:t;};
const ruhig=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
const LANG='<svg class="lp" viewBox="0 0 28 16" aria-hidden="true"><path d="M1 8h25M19.5 1.5L26 8l-6.5 6.5"/></svg>';

/* ---------- Stand ---------- */
let Z={s:{},i:{},n:{}};
try{const x=JSON.parse(localStorage.getItem("doch_weg")||"null");if(x&&x.s&&x.i&&x.n)Z=x;}catch(e){}
const sichern=()=>{try{localStorage.setItem("doch_weg",JSON.stringify(Z));}catch(e){}};
const st=(c,f,k)=>Z.s[c+"."+f+"."+k]||0;
const seiten=(c,f)=>D[c].e[f].w.map(w=>w[1]);
const ws=(c,f,k)=>seiten(c,f).includes(k)?k:seiten(c,f)[0];      /* „es“ teilt sich die Form mit „er“ (dessen) */
const recht=(c,f)=>seiten(c,f).filter(k=>st(c,f,k)===1).length;
const offen=(c,f)=>seiten(c,f).filter(k=>st(c,f,k)===-1);
const voll=(c,f)=>recht(c,f)>=2&&!offen(c,f).length;                    /* sicher: zwei Wörter richtig, keins offen */
const war=c=>!!Z.n[c];
const bis=c=>{for(let f=4;f>=0;f--)if(voll(c,f))return f;return -1;};
/* wo ein neuer Gang beginnt */
function anfang(c){if(!war(c))return 2;for(let f=0;f<5;f++)if(offen(c,f).length)return f;const b=bis(c);if(b<4)return b+1;for(let f=0;f<5;f++)if(!voll(c,f))return f;return 4;}
/* welche Treppe als Nächstes: erst jede einmal, dann die kürzeste */
function naechste(ohne){const L=D.map((d,c)=>c);const neu=L.filter(c=>!war(c)&&c!==ohne);if(neu.length)return neu[0];
 return L.filter(c=>c!==ohne).sort((a,b)=>bis(a)-bis(b)||a-b)[0];}

/* ---------- Aussehen: nur Werte aus RAHMEN_DESIGN_GEMEINSAM ---------- */
const CSS=`
:host{all:initial;display:block;font:400 14px/1.35 Carlito,Lato,Calibri,sans-serif;color:#1a1a1a;-webkit-text-size-adjust:100%;-webkit-tap-highlight-color:transparent}
*{box-sizing:border-box;margin:0;padding:0}
button{appearance:none;border:0;background:none;font:inherit;color:inherit;text-align:left;cursor:pointer;border-radius:0;-webkit-tap-highlight-color:transparent}
button:focus-visible{outline:2px solid #1a1a1a;outline-offset:-2px}
.le{font-family:CarlitoLeicht,Carlito,Lato,sans-serif;font-weight:400}
.et{font-size:12px;line-height:16px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#e30613}
.lp{width:28px;height:16px;flex:none;fill:none;stroke:#1a1a1a;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.pk{height:1.5px;background:repeating-linear-gradient(to right,#8a8a86 0 1px,transparent 1px 3px)}
/* Schnitt: 5 Fragen nebeneinander, 5 Stufen übereinander */
.pl{padding:0 8px}
.pl .z0,.pl .rz{display:grid;grid-template-columns:32px repeat(5,minmax(0,1fr))}
.pl .z0{border-bottom:1px dotted #8a8a86}
.pl .z0 button{position:relative;display:block}
.pl .z0 b{display:block;height:32px;line-height:32px;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#e30613;padding-left:4px}
.pl .z0 .fr{display:flex;flex-direction:column;justify-content:center;height:40px;padding-left:4px;font-size:12px;line-height:15px;color:#1a1a1a;white-space:nowrap}
.pl .z0 i{font-style:normal;font-size:14px;font-weight:700;color:#e30613;align-self:end;height:40px;line-height:40px;padding-left:8px}
.pl .z0 button::before,.pl .rz button::before{content:"";position:absolute;left:0;top:0;bottom:0;width:1px;background:repeating-linear-gradient(to bottom,#8a8a86 0 1px,transparent 1px 3px)}
.pl .z0 .hier b{position:relative;background:#cdff3e;color:#1a1a1a;box-shadow:0 2px 6px rgba(0,0,0,.28),0 0 0 1px rgba(0,0,0,.06);z-index:1}
.pl .rz:nth-child(even){background:#f4f4f2}
.pl .rz i{font-style:normal;font-size:12px;font-weight:700;color:#6e6e6a;align-self:center;padding-left:8px}
.pl .rz button{position:relative;height:44px;padding:0 0 0 4px;display:flex;flex-direction:column;justify-content:center;font-size:12px;line-height:15px;color:#6e6e6a;overflow:hidden;white-space:nowrap}
.pl .rz button.an{background:#fbf4d9}
.pl .rz button.da{background:#f3dd72;color:#3a3c37}
.w1{display:block}.w1.ok{font-weight:700;color:#1a1a1a}
.w1.no span{color:#e30613;font-weight:700;border-bottom:1.5px dashed #e30613}
@media (max-width:376px){.pl .z0,.pl .rz{grid-template-columns:24px repeat(5,minmax(0,1fr))}.pl .rz i,.pl .z0 i{padding-left:4px}}
.pl .rz:last-of-type{border-bottom:1px dotted #8a8a86}
.cap{display:flex;justify-content:space-between;gap:12px;padding:4px 8px 0;font-size:12px;line-height:16px;color:#6e6e6a}.cap b{color:#1a1a1a}.cap i{display:inline-block;width:12px;height:12px;margin:0 4px 0 0;vertical-align:-1px}.cap .ge{background:#f3dd72}.cap .he{background:#fbf4d9;box-shadow:inset 0 0 0 1px #e6dccb}.cap .ro{color:#e30613;border-bottom:1.5px dashed #e30613}
/* Hauptknopf */
.ha{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:56px;padding:8px 12px;background:#ebebeb;box-shadow:0 2px 6px rgba(0,0,0,.28),0 0 0 1px rgba(0,0,0,.06)}
.ha.neon{background:#cdff3e}
.ha small{display:block;font-size:12px;line-height:16px;letter-spacing:.12em;text-transform:uppercase;font-weight:400}
.ha b{display:block;font-size:16px;line-height:20px;font-weight:700}
.ha.k{min-height:48px;padding:0 18px}
.ka{padding:0 16px}
/* Seite */
.w{display:flex;flex-direction:column;height:100%;max-width:520px;margin:0 auto;background:#fff}
.kopf{flex:none;position:relative;margin:12px 8px 0;height:32px;display:flex;align-items:center;justify-content:space-between;padding:0 8px 0 44px}
.kopf::before,.kopf::after{content:"";position:absolute;left:0;right:0;height:1.5px;background:repeating-linear-gradient(to right,#8a8a86 0 1px,transparent 1px 3px)}
.kopf::before{top:0}.kopf::after{bottom:0}
.kopf .x{position:absolute;left:0;top:0;width:32px;height:32px;z-index:1;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.28),0 0 0 1px rgba(0,0,0,.06);display:grid;place-items:center}
.kopf .x::after{content:"";position:absolute;inset:-6px}
.kopf .x svg{width:20px;height:20px;fill:none;stroke:#1a1a1a;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.kopf h2{font-size:14px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#e30613}
.kopf h2:focus{outline:none}
.mi{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;display:flex;flex-direction:column}
.box{flex:none;margin:12px 8px 0;padding:4px 8px;border:1px dotted #8a8a86}
.box small{display:block;font-size:11px;line-height:14px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#e30613}
.box .fr{display:block;font-size:22px;line-height:26px}
.weil{flex:none;padding:8px 16px 0;font-size:14px;line-height:18px;color:#6e6e6a;text-align:center;min-height:26px}
.satz{flex:none;display:flex;align-items:center;justify-content:center;min-height:clamp(84px,15vh,132px);padding:8px 16px;font-size:22px;line-height:32px;text-align:center}
.satz small{font-size:14px;color:#6e6e6a}
.lk{display:inline-block;width:56px;height:22px;margin:0 4px;border-bottom:1.5px dotted #1a1a1a;vertical-align:baseline}
.lk.kurz{width:24px;margin:0}
.wo{padding:0 4px;font-weight:700;font-family:Carlito,Lato,sans-serif;background:#ebebeb;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.wo.eng{padding:0}
.wo.zn{background:#e4f7a0}.wo.zv{background:#e6dccb}.wo.dat{background:#c3ccfc}.wo.akk{background:#f0be83}
.wo.gm{background:#a9d3f0}.wo.gw{background:#f4b6c0}.wo.gs{background:#e4f7a0}
.wo.frei{background:none;outline:1.5px dotted #1a1a1a}
.vb{color:#e30613;font-weight:700;font-family:Carlito,Lato,sans-serif}
.an{flex:none}
.ant{flex:none;margin:4px 8px 0;border-top:1px dotted #8a8a86}
.ant>*{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:48px;padding:4px 8px;border-bottom:1px dotted #8a8a86;font-size:20px;line-height:26px}
.ant .ok{background:#ebebeb;font-weight:700;font-family:Carlito,Lato,sans-serif}
.ant .no{color:#e30613}
.ant .z i{font-style:normal}
.ant .z{font-size:16px;font-weight:700;font-family:Carlito,Lato,sans-serif}
.na{flex:none;padding:12px 16px 0}
.na .fo{font-size:16px;line-height:20px;font-weight:700}
.na .tx{font-size:16px;line-height:22px;color:#3a3c37}
.na .tx b{font-family:Carlito,Lato,sans-serif;color:#1a1a1a}
.na .et+*{margin-top:4px}.na .tx+.et{margin-top:12px}
.sd{display:grid;gap:4px;margin:4px -8px 0}
.sd.n2{grid-template-columns:repeat(2,minmax(0,1fr))}.sd.n3{grid-template-columns:repeat(3,minmax(0,1fr))}
.sd button{min-height:52px;padding:4px 8px;background:#ebebeb;box-shadow:0 2px 6px rgba(0,0,0,.18)}
.sd b{display:block;font-size:16px;line-height:20px}.sd small{display:block;font-size:12px;line-height:15px;color:#3a3c37}
.nl{position:relative;display:inline-flex;align-items:center;gap:8px;margin-top:8px;font-size:14px;line-height:20px;font-weight:700;border-bottom:1.5px dotted #e30613;color:#e30613}
.nl::after{content:"";position:absolute;inset:-12px -8px}
/* Treppe im Schnitt */
.tr{flex:1 0 128px;min-height:128px;max-height:212px;margin:auto 16px 0;position:relative}
.tr svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.tr text{font:400 12px Carlito,Lato,sans-serif;fill:#6e6e6a;text-anchor:middle}
.tr text.ok{font-weight:700;fill:#1a1a1a}.tr text.no{font-weight:700;fill:#e30613}
.tr text.lv{font-size:11px;font-weight:700}
.tr .pr{fill:none;stroke:#6e6e6a;stroke-width:1.2}
.mk{position:absolute;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;background:#cdff3e;box-shadow:0 2px 6px rgba(0,0,0,.28),0 0 0 1px rgba(0,0,0,.06);display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:700;transition:left .42s cubic-bezier(.3,.7,.3,1),top .42s cubic-bezier(.3,.7,.3,1)}
.fuss{flex:none;padding:12px 16px calc(16px + env(safe-area-inset-bottom));min-height:76px}
.fuss .ha+.ha{margin-top:8px}
/* Ergebnis */
.er{padding:12px 16px 12px}
.er h3{font-size:22px;line-height:28px;font-weight:700;margin-top:4px}
.er p.tx{font-size:16px;line-height:22px;color:#3a3c37;margin-top:4px}
.li{margin:4px 0 0}
.li button{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:48px;padding:8px 16px}
.li button:nth-child(odd){background:#f4f4f2}
.li b{display:block;font-size:14px;line-height:18px}.li .sa{display:block;font-size:16px;line-height:20px;color:#3a3c37}.li .sa b{display:inline;font-size:16px;line-height:20px;font-family:Carlito,Lato,sans-serif;color:#1a1a1a}.li small{display:block;font-size:12px;line-height:16px;color:#6e6e6a}
@media (max-height:690px){.tr{flex-basis:118px;min-height:118px}.satz{min-height:72px}.weil{padding-top:4px;min-height:22px}}
@media (prefers-reduced-motion:reduce){.mk{transition:none}}
`;
const haus=(el,cls)=>{const r=el.attachShadow({mode:"open"});r.innerHTML="<style>"+CSS+"</style><div class='"+cls+"'></div>";return r.lastChild;};

/* ---------- Schnitt (5 × 5) ---------- */
const wort=(c,f,w)=>{const z=st(c,f,w[1]);return '<span class="w1'+(z===1?" ok":z===-1?" no":"")+'"><span>'+E(w[0])+'</span></span>';};
function schnitt(hier){
 let h='<div class="pl"><div class="z0"><i aria-hidden="true">?</i>'+D.map((d,c)=>{const N=Object.keys(d.s).map(k=>d.s[k][0].replace("?",""));return '<button type="button" data-c="'+c+'"'+(c===hier?' class="hier"':'')+' aria-label="'+E(d.k+": "+d.f)+'"><b>'+E(d.k)+'</b><span class="fr">'+(N.length>2?'<span style="display:flex;gap:4px">'+N.map(n=>'<span>'+E(n)+'</span>').join("")+'</span>':N.map(n=>'<span>'+E(n)+'</span>').join(""))+'</span></button>';}).join("")+'</div>';
 for(let f=4;f>=0;f--){h+='<div class="rz"><i>'+LV[f]+'</i>'+D.map((d,c)=>{const b=bis(c),k=voll(c,f)?"da":f<=b?"an":"";
   const W=d.e[f].w,txt=W.length>2?'<span class="w1" style="display:flex;gap:4px">'+W.map(w=>wort(c,f,w).replace("w1","w1 i")).join("")+'</span>':W.map(w=>wort(c,f,w)).join("");
   return '<button type="button" class="'+k+'" data-c="'+c+'" data-f="'+f+'" aria-label="'+E(d.k+", "+LV[f]+": "+W.map(w=>w[0]).join(" oder "))+'">'+txt+'</button>';}).join("")+'</div>';}
 return h+'<p class="cap">'+(D.some((d,c)=>war(c))?'<span><i class="ge"></i> sicher &nbsp;<i class="he"></i> übersprungen &nbsp;<b class="ro">rot</b> offen</span>':'<span>5 Fragen, 5 Stufen</span><span>100 Sätze</span>')+'</p></div>';}
const schnittAn=(R,fn)=>R.querySelectorAll(".pl button").forEach(b=>b.onclick=()=>fn(+b.dataset.c,b.dataset.f==null?null:+b.dataset.f));

/* ---------- Seite ---------- */
const pop=document.createElement("div");pop.id="wgPop";pop.hidden=true;pop.setAttribute("role","dialog");pop.setAttribute("aria-label","Weg");pop.setAttribute("aria-modal","true");
pop.style.cssText="position:fixed;inset:0;z-index:300;background:#fff";document.body.appendChild(pop);
const S=haus(pop,"w");S.style.height="100%";
const zeigPop=an=>{pop.hidden=!an;pop.style.display=an?"block":"none";document.documentElement.classList.toggle("wgan",an);};zeigPop(false);
let G=null,ansicht="",alt=null;
const KOPF=r=>'<div class="kopf"><button type="button" class="x" aria-label="Zurück"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4M11 5l-7 7 7 7"/></svg></button><h2 tabindex="-1">Mein Weg'+(r?" · "+E(r):"")+'</h2></div>';

function los(c,f){const v=f==null?anfang(c):f;G={c,f:v,b:{},nr:0,x:{},fq:{},weil:f!=null?"Du beginnst hier":war(c)?(offen(c,v).length?"Hier war noch etwas offen":"Weiter, wo du warst"):"Du beginnst in der Mitte"};alt=null;zeigPop(true);neu();kopfFokus();}
function neu(){const c=G.c,f=G.f,e=D[c].e[f];let ges=Z.i[c+"."+f];if(!Array.isArray(ges)||ges.length>3)ges=[];
 /* zufällig, nur mit leichter Vorliebe für das noch nicht sichere Wort: sonst könnte man die Antwort ausrechnen. Schon gesehene Sätze zuletzt. */
 const rang=[0,1,2,3].map(i=>(G.b[f+"."+i]||0)*100+(ges.includes(i)?1:0)+(st(c,f,ws(c,f,e.q[i].o[0][1]))===1?.2:0)+Math.random());
 const i=[0,1,2,3].sort((x,y)=>rang[x]-rang[y])[0];G.b[f+"."+i]=(G.b[f+"."+i]||0)+1;Z.i[c+"."+f]=ges.filter(x=>x!==i).concat(i);G.nr++;stelle(e.q[i]);}
/* gemischt: sonst verrät der Platz (oben = noch, unten = vorbei) die Antwort */
function stelle(q){G.q=q;G.ph="wort";G.wahl=null;G.seite=null;
 G.o=q.o.map((o,j)=>({w:o[0],k:o[1],r:j===0,z:Math.random()})).sort((a,b)=>a.z-b.z);bild();}

const FARBE=(c,f,k)=>c===0?(k==="n"?"zn":"zv"):c===1?(D[c].e[f].g?"":k==="d"?"dat":"akk"):c===3?(k==="o"?"frei":""):c===4?"g"+k:"";
function satzHtml(fertig){const q=G.q,T=q.s.split("___"),kl=s=>E(s).replace(/\(([^)]+)\)/g,"<small>($1)</small>"),eng=/\p{L}$/u.test(T[0]);
 if(!fertig)return kl(T[0])+'<span class="lk'+(eng?" kurz":"")+'" role="img" aria-label="Lücke"></span>'+kl(T[1]);
 const r=q.o[0];let n=0;const vb=s=>{if(!q.v)return kl(s);let out="",rest=s;const re=new RegExp("(^|[^\\p{L}])("+q.v+")(?!\\p{L})","u");
   for(;;){const m=re.exec(rest);if(!m)return out+kl(rest);const a=m.index+m[1].length;out+=kl(rest.slice(0,a))+(n++===(q.i||0)?'<span class="vb">'+E(q.v)+'</span>':kl(q.v));rest=rest.slice(a+q.v.length);}};
 return vb(T[0])+'<span class="wo '+FARBE(G.c,G.f,r[1])+(eng?" eng":"")+'">'+vb(r[0])+'</span>'+vb(T[1]);}

/* was nach diesem Satz kommt */
function danach(){const c=G.c,f=G.f;if(G.nr>=10)return {ende:1};
 const noch={f,t:"Noch ein Satz",w:"Dieselbe Stufe, ein neuer Satz"};
 if(G.richtig){if(!voll(c,f))return noch;if(f===4)return {ende:1};let n=f+1;while(n<4&&voll(c,n))n++;if(voll(c,n))return {ende:1};
  return {f:n,t:"Eine Stufe höher",w:G.x[n]?"Wieder hinauf, mit einem neuen Satz":"Dieselbe Frage, eine Stufe höher"};}
 if(f===0||voll(c,f-1))return G.x[f]>=2?{ende:1}:noch;
 return {f:f-1,t:"Eine Stufe tiefer",w:"Dieselbe Frage, eine Stufe tiefer"};}

function bild(){ansicht="gang";const c=G.c,f=G.f,d=D[c],e=d.e[f],q=G.q,ph=G.ph,R=q.o[0],fer=ph==="fertig";
 const zeile=(o,z)=>'<div class="'+(z==="ok"?"ok":z==="no"?"no le":"le")+'"><span>'+E(o.w)+'</span><span class="z">'+(z==="ok"?'<i role="img" aria-label="richtig">✓</i>':z==="no"?'<i role="img" aria-label="falsch">✕</i>':"")+'</span></div>';
 let ant,na="";const eng=/\p{L}$/u.test(q.s.split("___")[0]),vor=o=>({w:(eng?"-":"")+o.w,k:o.k,r:o.r});
 if(ph==="wort")ant=G.o.map((o,i)=>'<button type="button" class="le" data-i="'+i+'"><span>'+E(vor(o).w)+'</span></button>').join("");
 else if(G.richtig)ant=G.o.map(o=>zeile(vor(o),o.r?"ok":"")).join("");
 else ant=zeile(vor(G.wahl),"no")+(fer?zeile(vor(G.o.find(o=>o.r)),"ok"):"");
 const sn=k=>d.s[k][0],kurz=w=>w.split(" ").length>2&&q.v?q.v:w; /* lange Antworten (A1 Verb): nur das Verb nennen */
 if(ph==="seite"){const bs=(q.b||{})[G.wahl.k]||e.b[G.wahl.k],K=(e.z||Object.keys(d.s));
  na='<p class="et">Deine Wahl</p><p class="fo">'+E(kl1(kurz(vor(G.wahl).w)))+' → '+E(sn(G.wahl.k))+'</p><p class="tx le">'+hv(bs)+'</p><p class="et">Und oben im Satz?</p><div class="sd n'+K.length+'">'+K.map(k=>'<button type="button" data-k="'+k+'"><b>'+E(sn(k))+'</b><small>'+E(d.s[k][1])+'</small></button>').join("")+'</div>';}
 if(fer){const er=G.richtig?"":G.seite===R[1]?"✓ ":"✕ "+E(sn(G.seite))+" · ✓ ";
  na='<p class="fo">'+er+E(sn(R[1]))+' → '+E(kl1(kurz((eng?"-":"")+R[0])))+'</p><p class="tx le">'+E(q.y)+'</p>'+(G.richtig?"":'<button type="button" class="nl"><span>Nachschlagen: '+E(thema(stelleIn(e,q).t))+'</span><span aria-hidden="true">→</span></button>');}
 const n=fer?danach():null;
 S.innerHTML=KOPF(d.k)+'<div class="mi"><div class="box"><small>Die Frage</small><span class="fr le">'+E(d.f)+'</span></div>'+
  '<p class="weil">'+(ph==="wort"?E(G.weil+": "+LV[f]):"&nbsp;")+'</p><div class="satz le" aria-live="polite"><span>'+satzHtml(fer)+'</span></div>'+
  '<p class="et an" style="padding:0 16px">'+(ph==="wort"?"Was passt?":"Antwort")+'</p><div class="ant">'+ant+'</div><div class="na" aria-live="polite">'+na+'</div><div class="tr"></div></div>'+
  '<div class="fuss">'+(n?'<button type="button" class="ha k'+'" data-w="1"><b>'+(n.ende?"Zum Ergebnis":n.t)+'</b>'+LANG+'</button>':"")+'</div>';
 S.querySelector(".x").onclick=zu;
 S.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>antwort(G.o[+b.dataset.i]));
 S.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{G.seite=b.dataset.k;G.ph="fertig";bild();fuss();});
 const w=S.querySelector("[data-w]");if(w)w.onclick=()=>{if(n.ende)return ende();G.f=n.f;G.weil=n.w;neu();S.querySelector(".mi").scrollTop=0;kopfFokus();};
 const nl=S.querySelector(".nl");if(nl)nl.onclick=()=>nachschlagen(stelleIn(e,q));
 treppe();}
const fuss=()=>{const b=S.querySelector(".fuss button")||S.querySelector("[data-k]");if(b)b.focus({preventScroll:true});const m=S.querySelector(".mi"),a=S.querySelector(".na");if(m&&a&&a.getBoundingClientRect().bottom>m.getBoundingClientRect().bottom)m.scrollTop=m.scrollHeight;};
const kopfFokus=()=>{const h=S.querySelector(".kopf h2");if(h)h.focus({preventScroll:true});};
function antwort(o){G.wahl=o;G.richtig=!!o.r;const k=ws(G.c,G.f,G.q.o[0][1]);
 G.vor={};seiten(G.c,G.f).forEach(x=>G.vor[x]=st(G.c,G.f,x));Z.s[G.c+"."+G.f+"."+k]=o.r?1:-1;
 /* ein Fehler stellt alle Wörter dieser Stufe in Frage */
 if(!o.r){seiten(G.c,G.f).forEach(x=>{if(x!==k&&st(G.c,G.f,x)===1)delete Z.s[G.c+"."+G.f+"."+x];});G.x[G.f]=(G.x[G.f]||0)+1;G.fq[G.f+k]=G.q;}
 sichern();G.ph=o.r?"fertig":"seite";bild();fuss();}

/* ---------- Treppe: derselbe Schnitt wie das Zimmer in „Wo oder wohin?“ ---------- */
/* Treppe: nur eine dünne Zickzacklinie, flach, ohne Körper & ohne Schraffur (Steuart, 26.12.2026) */
function treppe(){const T=S.querySelector(".tr");if(!T)return;const W=T.clientWidth,H=T.clientHeight;if(!W||!H)return;
 const c=G.c,d=D[c],n=5,tw=W/n,bo=H-4,kp=62,ri=Math.max(10,Math.min(16,(bo-kp)/(n-1))),y=i=>bo-ri*i,mx=i=>tw*(i+.5),my=i=>y(i)-46;
 let p="M0 "+y(0);for(let i=0;i<n;i++)p+=(i?"V"+y(i):"")+"H"+(tw*(i+1)).toFixed(1);
 let h='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Treppe '+E(d.k)+', du stehst auf '+LV[G.f]+'"><path class="pr" d="'+p+'"/>';
 for(let i=0;i<n;i++){const w=d.e[i].w,L=w.length>2?[w.slice(0,2),w.slice(2)]:w.map(x=>[x]);
  L.forEach((g,j)=>{const yy=y(i)-6-(L.length-1-j)*14;h+='<text x="'+mx(i).toFixed(1)+'" y="'+yy.toFixed(1)+'">'+g.map((x,m)=>{const z=G.ph==="seite"&&i===G.f?G.vor[x[1]]:st(c,i,x[1]);return '<tspan'+(z===1?' font-weight="700" fill="#1a1a1a"':z===-1?' font-weight="700" fill="#e30613" text-decoration="underline"':"")+'>'+(m?" ":"")+E(x[0])+'</tspan>';}).join("")+'</text>';});
  if(i!==G.f)h+='<text class="lv" x="'+mx(i).toFixed(1)+'" y="'+(my(i)+4).toFixed(1)+'">'+LV[i]+'</text>';}
 T.innerHTML=h+'</svg>';
 const m=document.createElement("i");m.className="mk";m.textContent=LV[G.f];m.setAttribute("aria-hidden","true");const v=alt==null?G.f:alt;m.style.left=mx(v)+"px";m.style.top=my(v)+"px";T.appendChild(m);
 if(v!==G.f){if(ruhig()){m.style.left=mx(G.f)+"px";m.style.top=my(G.f)+"px";}else requestAnimationFrame(()=>requestAnimationFrame(()=>{m.style.left=mx(G.f)+"px";m.style.top=my(G.f)+"px";}));}
 alt=G.f;}
addEventListener("resize",()=>{if(!pop.hidden&&ansicht==="gang")treppe();});

/* ---------- Ergebnis: genau ein nächster Schritt ---------- */
const ganz=q=>{const T=q.s.split("___"),k=x=>E(x).replace(/\s*\([^)]+\)/g,"");return k(T[0])+'<b>'+E(q.o[0][0])+'</b>'+k(T[1]);};
function ende(){ansicht="ende";const c=G.c,d=D[c],satzZu=f=>{const k=offen(c,f)[0];return G.fq[f+k]||d.e[f].q.find(q=>ws(c,f,q.o[0][1])===k);};Z.n[c]=(Z.n[c]||0)+1;sichern();const b=bis(c),nx=naechste(c);
 const off=[];for(let f=4;f>=0;f--)if(offen(c,f).length)off.push(f);
 const kopf=b===4?"Du kommst bis ganz oben: C1.":b<0?"Fang mit A1 an.":"Du kommst bis "+LV[b]+".";
 const tx=off.length?"Offen: "+off.map(f=>D[c].e[f].w.filter(w=>st(c,f,w[1])===-1).map(w=>w[0]).join(", ")+" ("+LV[f]+")").join(", ")+"."+(Array.isArray(store.ziel)&&store.ziel.length?" Das steht jetzt oben in „Mein Ziel“.":""):b===4?"Kein Wort ist offen.":"Geh die Treppe später weiter: Dann kommen andere Sätze.";
 const alle=D.every((x,i)=>war(i));
 S.innerHTML=KOPF(d.k)+'<div class="mi" style="display:block"><div class="er"><p class="et">'+E(d.f)+'</p><h3>'+kopf+'</h3><p class="tx le">'+E(tx)+'</p></div>'+schnitt(c)+
  (off.length?'<p class="et" style="padding:18px 16px 0">Nachschlagen</p><div class="li">'+off.slice(0,3).map(f=>{const q=satzZu(f);return '<button type="button" data-r="'+f+'"><span><b>'+E(d.e[f].w.map(w=>w[0].replace("?","")).join(" oder "))+'?</b><span class="sa le">'+ganz(q)+'</span><small>'+E(thema(stelleIn(d.e[f],q).t))+' · '+LV[f]+'</small></span>'+LANG+'</button>';}).join("")+'</div>':"")+'</div>'+
  '<div class="fuss"><button type="button" class="ha neon" data-n="'+nx+'"><span><small>'+(alle?"Deine kürzeste Treppe":"Nächste Frage")+'</small><b>'+E(D[nx].f)+'</b></span>'+LANG+'</button></div>';
 S.querySelector(".x").onclick=zu;schnittAn(S,los);
 S.querySelectorAll("[data-r]").forEach(x=>x.onclick=()=>{G.f=+x.dataset.r;nachschlagen(stelleIn(d.e[G.f],satzZu(G.f)));});
 S.querySelector("[data-n]").onclick=()=>los(nx);kopfFokus();tor();}
/* ---------- Eingangsseite von „Mein Weg“: die Tafel (wie der Plan bei „Mein Ziel“) ---------- */
const stufen=()=>D.reduce((n,d,c)=>n+bis(c)+1,0);
function tafel(){ansicht="tafel";const n=naechste(),an=D.some((d,c)=>war(c)),off=D.some((d,c)=>LV.some((x,f)=>offen(c,f).length));
 S.innerHTML=KOPF("")+'<div class="mi" style="display:block"><div class="er"><p class="et">Wo stehe ich?</p><h3>'+(an?stufen()+" von 25 Stufen.":"Fünf Fragen, von A1 bis C1.")+'</h3><p class="tx le">'+(!an?"Sie kommen auf jeder Stufe wieder. Du beginnst in der Mitte, auf B1.":off?"Rot ist noch offen: antippen, oder einfach weitergehen.":"Kein Wort ist offen.")+'</p></div>'+schnitt(n)+'</div>'+
  '<div class="fuss"><button type="button" class="ha neon" data-n="'+n+'"><span><small>'+(an?"Weiter":"Losgehen")+'</small><b>'+E(D[n].f)+'</b></span>'+LANG+'</button></div>';
 S.querySelector(".x").onclick=zu;schnittAn(S,los);S.querySelector("[data-n]").onclick=()=>los(n);zeigPop(true);kopfFokus();}

/* ---------- Hin & zurück zwischen Weg & Nachschlagen ---------- */
let weg=false;const ZB=$("mzZ");
function nachschlagen(e){weg=true;zeigPop(false);openTopic(e.t);const r=e.r;
 if(typeof r==="number"){idx=r;render();}else if(r){setMode("theo");setTimeout(()=>{if(weg)openPop(+r.slice(1));},350);}
 if(ZB){ZB.firstChild.textContent="← Mein Weg";ZB.lastChild.textContent=G?LV[G.f]:"";ZB.classList.add("da");document.documentElement.classList.add("mzan");}}
const gh=goHome;goHome=function(){const v=weg,x=gh.apply(this,arguments);if(v){weg=false;if(ZB){ZB.classList.remove("da");ZB.firstChild.textContent="← Mein Ziel";}document.documentElement.classList.remove("mzan");zeigPop(true);if(ansicht==="gang")treppe();kopfFokus();}return x;};
/* eine Ebene zurück: Satz oder Ergebnis → Tafel → Titelseite. Von „Mein Ziel“ oder einer Themenseite aus geöffnet: direkt dorthin zurück. */
let heim=null;
function zu(){if(heim){const h=heim;heim=null;zeigPop(false);tor();h();return;}if(ansicht!=="tafel"){tafel();return;}zeigPop(false);tor();}
window.wgAuf=()=>!pop.hidden;window.wgTief=()=>pop.hidden?0:heim||ansicht==="tafel"?1:2;window.wgZu=zu;window.wgLos=(c,f,nach)=>{heim=nach||null;los(c,f);};
window.wgProbe=(c,f,i)=>{Z={s:{},i:{},n:{}};los(c,f);stelle(D[c].e[f].q[i]);};   /* nur für die Prüfung: ein bestimmter Satz */
addEventListener("keydown",e=>{if(e.key==="Escape"&&!pop.hidden)zu();});

/* ---------- Eingang: nur der Banner. Leiste, Karte & „Tests“ bleiben wie in der App ---------- */
const TI='<svg viewBox="0 0 44 46" aria-hidden="true"><path d="M1 42.5H12V32.5H22V22.5H32V12.5H43" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="37.5" cy="5" r="5" fill="#e30613"/></svg>';
/* Titelseite: zwei Hälften in EINEM Banner (Steuart, 26.12.): links „Mein Weg: Wo stehe ich?“, rechts „Mein Ziel: Wohin will ich?“. Außenmaß des Banners unverändert. */
let TB=null;
function tor(){const C=$("szC");if(!C)return false;
 if(!TB){C.classList.add("paar");TB=document.createElement("button");TB.type="button";TB.className="szgo we";TB.innerHTML='<span class="szbaum">'+TI+'</span><span class="szt"></span>';C.appendChild(TB);TB.onclick=()=>{heim=null;tafel();};}
 const h=stufen(),an=D.some((d,c)=>war(c)),p=h/25*100;
 TB.querySelector(".szt").innerHTML='<b>Mein Weg</b>'+(an?'<small>'+h+' von 25 Stufen</small><span class="mzstr'+(h?" an":"")+'" aria-hidden="true"><i style="left:calc('+p+'% - '+(p/100*8)+'px)"></i></span>':'<i>Wo stehe ich?</i>');return true;}
/* was gerade offen ist, höchste drei: steht in „Mein Ziel“ ganz oben */
window.wgOffen=()=>{const o=[];D.forEach((d,c)=>{for(let f=0;f<5;f++)if(offen(c,f).length){const k=offen(c,f)[0],q=d.e[f].q.find(q=>ws(c,f,q.o[0][1])===k);o.push({c,f,l:LV[f],wort:d.e[f].w.map(w=>w[0].replace("?","")).join(" oder ")+"?",thema:thema(stelleIn(d.e[f],q).t)});}});return o.sort((x,y)=>x.f-y.f).slice(0,3);};
/* Zeile „Weg“ auf den Themenseiten: so findet auch das Nachschlagen zurück zur Treppe */
const WP=document.createElement("div");WP.id="wgpre";WP.hidden=true;
function zeile(){const t=typeof T!=="undefined"?T:null,tp=$("topic"),pre=$("pre");if(!tp||!pre)return;const L=[];if(t&&!tp.hidden)D.forEach((d,c)=>d.e.forEach((e,f)=>{if(e.t===t)L.push([c,f]);}));
 if(!L.length){WP.hidden=true;return;}if(WP.previousElementSibling!==pre)pre.after(WP);const k=t;if(WP.dataset.k!==k){WP.dataset.k=k;const je={};L.forEach(([c,f])=>(je[c]=je[c]||[]).push(f));
  WP.innerHTML='<span class="pl">Mein Weg</span>'+Object.keys(je).map((c,i)=>(i?'<span class="ps">·</span>':"")+'<button type="button" data-c="'+c+'" data-f="'+je[c][0]+'">'+E(Object.keys(je).length>1?D[c].k:D[c].f)+' '+je[c].map(f=>LV[f]).join(", ")+' →</button>').join("");
  WP.querySelectorAll("button").forEach(b=>b.onclick=()=>{heim=()=>{};los(+b.dataset.c,+b.dataset.f);});}WP.hidden=false;}
setInterval(zeile,300);
(function an(n){if(!tor()&&n<80)setTimeout(()=>an(n+1),100);})(0);
})();
