/* Typische Fehler (seit 29.12.2026): ein Satz, korrigiert wie mit dem Rotstift. ~f falsch (rot, durchgestrichen), ~k ~d ~a richtig (Kasten, im Thema Fälle in der Farbe des Falls), ~x Grund.
   Der Bogen führt vom Grund zum richtigen Wort, sein Name ist die Regel. Eigene Sätze. */
(function(){
const F={
 art:["A2–C1",[
  ["Beruf ohne Artikel","A2","Ich|bin~x|ein~f|Architekt~k|.~p","1-3a:Beruf","aber: ein guter Architekt"],
  ["mit dem Zug","A2","Ich fahre|mit~x|Zug~f|dem Zug~k|.~p","1-3a:Womit?","auch mit dem Auto, mit der Bahn"],
  ["Die Endung entscheidet","A2","die~f|das~k|Mädchen~x","2-1a:-chen: immer das","auch das Häuschen, das Brötchen"],
  ["Der letzte Teil zählt","B1","die~f|der~k|Handschuh~x","2-1a:der Schuh","die Hand + der Schuh"],
  ["Zuerst ein, dann der, die, das","B1","… ein Haus~x|.~p|Ein~f|Das~k|Haus ist alt|.~p","0-3a:schon bekannt",""],
  ["in Kraft, ohne Artikel","C1","Das Gesetz|tritt~x|in die~f|in Kraft~k|.~p","1-3a:feste Verbindung","auch in Frage stellen"]]],
 prep:["A2–B2",[
  ["Wohin? in + Akkusativ","A2","Ich|gehe~x|im~f|ins~a|Kino|.~p","1-3a:Wohin?","Wo? Ich bin im Kino."],
  ["nach Hause, zu Hause","A2","Ich|gehe~x|zu~f|nach~k|Hause|.~p","1-3a:Wohin?","Wo? Ich bin zu Hause."],
  ["in die Schweiz","A2","Ich fahre|nach~f|in die~a|Schweiz~x|.~p","3-2a:Land mit Artikel","auch in die Türkei, in die USA"],
  ["warten auf + Akkusativ","B1","Ich|warte~x|für~f|auf~k|den Bus|.~p","1-3a:gehört zum Verb","auch sich freuen auf"],
  ["seit + Präsens","B1","Seit 2010~x|wohnte~f|wohne~k|ich hier|.~p","0-2a:noch heute",""],
  ["darauf, dass …","B2","Ich warte|auf~f|darauf~k|,~p|dass~x|er kommt|.~p","4-2a:ein Satz folgt","auch darüber, dafür, damit"]]],
 perf:["A2–B2",[
  ["Bewegung: sein","A2","Ich|habe~f|bin~k|nach Graz|gefahren~x|.~p","4-2a:von A nach B","mit Objekt: Ich habe das Auto gefahren."],
  ["bleiben + sein","A2","Ich|habe~f|bin~k|zu Hause|geblieben~x|.~p","4-2a:immer sein","auch passieren: Es ist passiert."],
  ["Kein ge- nach be-","A2","bezahlen~x|:~p|habe|gebezahlt~f|bezahlt~k","0-4a:be- bleibt vorn","auch ver-, er-, ent- & -ieren: studiert"],
  ["ge in der Mitte","A2","aufräumen~x|:~p|geaufräumt~f|aufgeräumt~k","0-3a:auf + räumen","auch angerufen, eingekauft"],
  ["nachdem + Plusquamperfekt","B1","Er|ging~x|,~p|nachdem er gegessen|hat~f|hatte~k|.~p","1-5a:noch früher",""],
  ["müssen, nicht gemusst","B2","Ich habe|arbeiten~x|gemusst~f|müssen~k|.~p","1-3a:Infinitiv davor","allein: Ich habe gemusst."]]]};
const S=(s)=>s.split("|").map(t=>t.split("~")).map(([w,k])=>k==="f"?'<s>'+w+'</s>':w).join(" ").replace(/ ([.,:])/g,"$1");
const satz=(s,w)=>s.split("|").map(t=>t.split("~")).filter(([,k])=>w?!/^[kda]$/.test(k||""):k!=="f").map(x=>x[0]).join(" ").replace(/ ([.,:])/g,"$1");
const block=t=>{const [st,L]=F[t];return '<div class="tc df" data-fehl="'+esc(S(L[0][2]))+'"><h3>Typische Fehler <small>'+st+'</small></h3><svg class="fehlp" width="0" height="0" aria-hidden="true"><marker id="fehlm" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="8" markerHeight="8" orient="auto"><path d="M1.5 1L4.5 4L1.5 7" fill="none" stroke="#6e6e6a"/></marker></svg><div class="fehl">'+L.map(([n,l,s,b,r])=>'<div class="fehlz"><small>'+l+'</small>'+D(s,b).replace('<div class="toks">','<div class="toks" role="img" aria-label="'+esc("Falsch: "+satz(s,1)+" Richtig: "+satz(s,0))+'">')+'<p><b>'+n+'</b>'+(r?'<span>'+r+'</span>':'')+'</p></div>').join("")+'</div></div>';};
Object.keys(F).forEach(t=>{const o=TH[t];TH[t]=()=>{let h=o();const i=h.indexOf('<div class="tc df"',Math.max(0,h.indexOf(({art:"Fünf Fragen",prep:"Die 25 häufigsten"})[t]||"3 · Ausnahmen")));return h.slice(0,i)+block(t)+h.slice(i);};});
/* Vorschau in der Liste: der erste Fehler, gleich korrigiert; im Text für Vorlesen „falsch / richtig“ */
const g=theoGallery;window.theoGallery=function(){g();GP.items.forEach((el,i)=>{if(el.dataset.fehl){const b=document.querySelector("#gt"+i+" .pv");if(b)b.innerHTML=el.dataset.fehl;}});};
})();
