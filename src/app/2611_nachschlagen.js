/* 2611 Nachschlagen (24.12.2026, Steuart: „the new ideas, fine“). Ein Wort eintippen: Fall in Farbe, Sätze aus den Fragen der App, Weg zum Thema.
   Liegt oben im Seitenmenü. Die Erklärungen stehen unten in E(…): [Etikett, Fall-Farbe, Erklärung, Themen]. Zurück: beide Teile aus teile.json nehmen. */
(function(){
function index(){if(window.FIND)return;const s=[],da={},auf=(L,t)=>L.forEach(x=>{if(!x.o||!x.s.includes("___"))return;const a=x.o[x.c||0],z=x.s.replace("___",a).replace(/\s*\([^)]*\)/g,"").replace(/<[^>]+>/g,"").trim();if(z.includes("___")||z.length>110||da[z])return;da[z]=1;s.push([z,t,x.lv||"",a]);});
 Object.keys(GT).forEach(t=>{if(!["fehler","zungen","oest"].includes(t))auf(GT[t].q,t);});auf(PQ,"prep");auf(GEN_Q,"gen");auf(ADJ_Q,"adj");auf(FALL_Q,"fall");
 const T={};GROUPS.forEach(g=>g.t.forEach(t=>{const x=TOPICS.find(y=>y.t===t);if(x)T[t]=x.n;}));window.FIND={t:T,s};}
const F={n:"#ededeb",a:"#f0be83",d:"#c3ccfc",g:"#a98ae0"},
D={}; const E=(w,...r)=>w.split(" ").forEach(x=>D[x]=r);
/* [Etikett, Farbe, Erklärung, Themen] */
E("der",["Nominativ","n","maskulin: der Mann","art fall"],["Dativ","d","feminin: mit der Frau","fall pfall"],["Genitiv","g","feminin & Plural: das Haus der Frau, der Kinder","gen"]);
E("die",["Nominativ","n","feminin & Plural: die Frau, die Kinder","art fall"],["Akkusativ","a","feminin & Plural, gleiche Form: ich sehe die Frau","fall"]);
E("das",["Nominativ","n","neutrum: das Kind","art fall"],["Akkusativ","a","neutrum, gleiche Form: ich sehe das Kind","fall"]);
E("dem",["Dativ","d","maskulin & neutrum: dem Mann, dem Kind","fall pfall"]);
E("den",["Akkusativ","a","maskulin: ich sehe den Mann","fall"],["Dativ","d","Plural: mit den Kindern","fall plural"]);
E("des",["Genitiv","g","maskulin & neutrum: des Mannes, des Kindes","gen"]);
E("denen",["Dativ","d","Plural im Relativsatz: die Leute, denen ich helfe","rel"]);
E("dessen",["Genitiv","g","maskulin & neutrum im Relativsatz: der Mann, dessen Auto","rel"]);
E("deren",["Genitiv","g","feminin & Plural im Relativsatz: die Frau, deren Auto","rel"]);
E("mir dir ihm ihnen",["Dativ","d","Pronomen: Wem?","fall"]);
E("mich dich ihn",["Akkusativ","a","Pronomen: Wen?","fall"]);
E("sich",["Reflexiv","","Das Pronomen zeigt auf das Subjekt zurück: er wäscht sich","refl"]);
E("zu",["Dativ","d","Präposition: zu dem = zum, zu der = zur","pfall"],["zu + Infinitiv","","Ich versuche, zu kommen","zuinf"]);
E("mit nach bei seit von aus gegenüber",["Dativ","d","Diese Präposition steht immer mit Dativ","pfall"]);
E("für durch gegen ohne um",["Akkusativ","a","Diese Präposition steht immer mit Akkusativ","pfall"]);
E("in an auf über unter vor hinter neben zwischen",["Wo?","d","kein Wechsel des Orts: Dativ","prep"],["Wohin?","a","Ziel einer Bewegung: Akkusativ","prep"]);
E("wegen trotz statt innerhalb außerhalb",["Genitiv","g","So in der Schrift: wegen des Regens. Mündlich oft Dativ","gen"]);
E("weil dass obwohl wenn damit falls bevor nachdem sobald",["Verb ans Ende","","Leitet einen Nebensatz ein. Das konjugierte Verb geht ans Ende","nebs konn"]);
E("und aber oder sondern denn",["Position 0","","Steht außerhalb des Satzes. Danach normale Wortstellung","konn"]);
E("deshalb deswegen trotzdem dennoch außerdem",["Verb folgt direkt","","Steht selbst im Satz. Am Anfang kommt gleich danach das Verb","konn"]);
E("hätte wäre würde könnte müsste dürfte",["Konjunktiv II","","unwirklich, höflich oder vorsichtig","k2"]);
E("sei",["Konjunktiv I","","indirekte Rede: Er sagt, er sei krank","k1"],["Imperativ","","du-Form von sein: Sei still!","imperativ"]);
E("wurde wurden",["Präteritum","","von werden: Sie wurde Ärztin","praet"],["Passiv","","Das Haus wurde gebaut","pass"]);
E("worden",["Passiv im Perfekt","","Das Haus ist gebaut worden","pass"]);
E("nicht kein keine keinen",["Verneinung","","kein vor Nomen ohne bestimmten Artikel, sonst meist nicht","neg"]);
E("doch ja mal halt eben",["Modalpartikel","","ändert den Ton, nicht den Inhalt","mpart"]);
E("muss kann darf soll will mag",["Modalverb","","ich und er haben dieselbe Form, ohne -t. Der Infinitiv steht am Ende","modal"]);
/* Fachwörter: So sagt es die Schule, so heißt es in DOCH! */
E("perfekt vergangenheit partizip",["Zeitform","","haben oder sein + Partizip II am Ende: ich habe gewartet, ich bin gegangen","perf praet"]);
E("präteritum",["Zeitform","","die geschriebene Vergangenheit: ich wartete, ich ging","praet"]);
E("plusquamperfekt",["Zeitform","","vor der Vergangenheit: hatte oder war + Partizip II","perf"]);
E("futur zukunft",["Zeitform","","werden + Infinitiv: ich werde kommen","praet"]);
E("präsens gegenwart",["Zeitform","","Stamm + Endung: ich mache, du machst","praes"]);
E("nominativ",["Wer? Was?","n","der Fall des Subjekts: Der Mann kommt","fall art"]);
E("akkusativ",["Wen? Was?","a","der Fall des direkten Objekts: Ich sehe den Mann","fall vkas pfall"]);
E("dativ",["Wem?","d","Ich helfe dem Mann. Auch nach mit, nach, bei, seit, von, zu, aus","fall vkas pfall prep"]);
E("genitiv",["Wessen?","g","das Auto des Mannes","gen"]);
E("fall fälle kasus deklination",["Vier Fälle","","Nominativ, Akkusativ, Dativ, Genitiv","fall vkas pfall gen"]);
E("wechselpräposition wechselpräpositionen",["Wo oder wohin?","","in, an, auf, über, unter, vor, hinter, neben, zwischen","prep"]);
E("präposition präpositionen",["Präposition","","Jede hat ihren Fall","pfall prep vprep"]);
E("wortstellung satzstellung verbposition",["Wortstellung","","Im Hauptsatz steht das Verb an Stelle 2, im Nebensatz am Ende","satz nebs felder tekamolo"]);
E("nebensatz nebensätze konjunktion konjunktionen",["Verb ans Ende","","weil, dass, wenn, obwohl: Das Verb geht ans Ende","nebs konn"]);
E("adjektiv adjektive endung endungen",["Adjektiv","","Schau zuerst auf das Wort davor","adj komp"]);
E("komparativ superlativ steigerung vergleich",["Vergleich","","schön, schöner, am schönsten","komp"]);
E("konjunktiv",["Konjunktiv","","II: hätte, wäre, würde. I: Er sagt, er sei krank","k2 k1"]);
E("aktiv passiv",["Passiv","","werden + Partizip II: Das Haus wird gebaut","pass pers"]);
E("befehl imperativ",["Befehl oder Bitte","","Komm! Kommt! Kommen Sie!","imperativ"]);
E("verneinung negation",["Verneinung","","kein oder nicht?","neg"]);
E("artikel genus geschlecht",["der, die, das","","Lerne jedes Nomen mit seinem Artikel","art"]);
E("plural mehrzahl",["Plural","","Der Artikel ist immer die","plural"]);
E("relativsatz relativpronomen",["Relativsatz","","Er beschreibt ein Nomen: der Mann, der dort steht","rel"]);
E("komma",["Komma","","trennt Satzteile mit eigenem Verb","komma"]);
E("trennbar trennbare vorsilbe",["Trennbares Verb","","Die Vorsilbe geht ans Ende: ich rufe an","praes"]);
E("reflexiv",["Reflexiv","","ich wasche mich","refl"]);
E("modalverb modalverben",["Modalverb","","können, müssen, dürfen, sollen, wollen, mögen","modal modsub"]);
E("man jemand niemand etwas nichts jeder",["Indefinitpronomen","","meint niemanden Bestimmten: Man sagt, … Das Verb steht wie bei er","indef"]);
E("infinitiv",["Infinitiv","","mit zu: Ich versuche, zu kommen. Nach Modalverben ohne zu","zuinf modal"]);
const e=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const RE=w=>new RegExp("(^|[^\\p{L}])("+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")(?![\\p{L}])","iu");
window.nachschlagen=function(host,open){
 host.classList.add("ns");
 host.innerHTML='<label class="nsf"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L20 20"/></svg><input id="nsin" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Wort nachschlagen" aria-label="Wort nachschlagen"></label><div class="nsr" aria-live="polite"></div>';
 const I=host.querySelector("input"),R=host.querySelector(".nsr");
 const leer=()=>{R.innerHTML='<div class="nsc">'+["dem","wegen","obwohl","hätte"].map(w=>'<button type="button" data-w="'+w+'">'+w+'</button>').join("")+'</div>';};
 function los(){index();const roh=I.value.trim(),w=roh.toLowerCase();host.classList.toggle("an",!!w);if(!w){leer();return;}
  const T=window.FIND.t,r=D[w]||[],re=RE(w),S=window.FIND.s.filter(x=>re.test(x[0])).sort((a,b)=>(b[3].toLowerCase()===w)-(a[3].toLowerCase()===w));
  const th=[...new Set(r.flatMap(x=>x[3].split(" ")))];
  if(!th.length){const z={};S.forEach(x=>z[x[1]]=(z[x[1]]||0)+1);Object.keys(z).sort((a,b)=>z[b]-z[a]).slice(0,3).forEach(t=>th.push(t));}
  if(w.length>3)Object.keys(T).forEach(t=>{if((' '+T[t].toLowerCase()).includes(' '+w)&&!th.includes(t))th.unshift(t);});
  const seen={},B=S.filter(x=>x[0].length<74&&!/→|…|\//.test(x[0])&&!seen[x[1]+x[3]]&&(seen[x[1]+x[3]]=1)).slice(0,3);
  R.innerHTML='<p class="nsw">'+e(roh)+'</p>'+
   (r.length?'<div class="nsz">'+r.map(x=>'<div><b'+(x[1]?' style="background:'+F[x[1]]+'"':'')+'>'+e(x[0])+'</b><span>'+e(x[2])+'</span></div>').join("")+'</div>':"")+
   (B.length?'<h4>Im Satz</h4><div class="nss">'+B.map(x=>'<p>'+e(x[0]).replace(re,(m,a,b)=>a+"<b>"+b+"</b>")+'</p>').join("")+'</div>':"")+
   (th.length?'<h4>Thema öffnen</h4><div class="nst">'+th.slice(0,4).map(t=>'<button type="button" data-t="'+t+'"><span>'+e(T[t]||t)+'</span><i aria-hidden="true">→</i></button>').join("")+'</div>':"")+
   (!r.length&&!B.length&&!th.length?'<p class="nsn">Zu „'+e(roh)+'“ steht hier keine Grammatik. Vielleicht hilft das Wörterbuch: Hilfsmittel, Duden & DWDS.</p>':"");}
 I.addEventListener("input",los);
 host.addEventListener("click",v=>{const b=v.target.closest("button");if(!b)return;if(b.dataset.w){I.value=b.dataset.w;los();}else if(b.dataset.t&&open)open(b.dataset.t);});
 leer();window.nsSuche=w=>{I.value=w;los();};
};
function einbauen(){const w=document.querySelector("#bmP .bmw");if(!w){setTimeout(einbauen,300);return;}if(document.getElementById("nsin"))return;
 const d=document.createElement("div");w.after(d);nachschlagen(d,t=>{const b=document.querySelector('#bmP .bmt[data-t="'+t+'"]');if(b)b.click();else openTopic(t);});
 new MutationObserver(()=>d.parentElement.classList.toggle("ns-auf",d.classList.contains("an"))).observe(d,{attributes:true,attributeFilter:["class"]});
 document.getElementById("bmG").addEventListener("click",()=>{const i=document.getElementById("nsin");if(i.value){i.value="";i.dispatchEvent(new Event("input"));}},true);}
einbauen();
})();
