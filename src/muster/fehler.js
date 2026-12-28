/* Muster „Typische Fehler“ (29.12.2026): ein Satz, korrigiert wie mit dem Rotstift. ~f falsch (rot, durchgestrichen), ~k ~d ~a richtig (Kasten, im Thema Fälle in der Farbe des Falls), ~x Grund.
   Der Bogen führt vom Grund zum richtigen Wort, sein Name ist die Regel. In Fälle ersetzt der Abschnitt die alten „Fallen“. Eigene Sätze, vom Experten zu prüfen. */
(function(){
const F={
 fall:["A2–B1",[
  ["helfen + Dativ","A2","Ich|helfe~x|dich~f|dir~d|.~p","1-3a:Dativ","auch danken, folgen, gefallen"],
  ["sein + Nominativ","A2","Das|ist~x|einen~f|ein~k|guter Plan|.~p","1-3a:Nominativ","auch werden & bleiben"],
  ["+ n am Nomen","A2","mit den~x|Kinder~f|Kindern~d","0-2a:Dativ Plural","nicht nach -s & -n: mit den Autos"],
  ["gehören ohne zu","B1","Der Plan|gehört~x|zu~f|mir~d|.~p","1-3a:Dativ","gehören zu: ein Teil davon sein"],
  ["Der Artikel zählt, nicht der Platz","B1","Der~f|Den~a|Plan|zeichnet~x|der Architekt|.~p","3-1a:Wen oder was?",""],
  ["+ n oder + en am Nomen","B1","Ich kenne~x|den|Architekt~f|Architekten~a|.~p","0-3a:Akkusativ","auch Kunde, Nachbar"]]],
 adj:["A2–B2",[
  ["Das Adjektiv zeigt es","A2","ein~x|alte~f|alter~k|Plan","0-2a:der, die, das?","ein alter Plan, ein altes Haus"],
  ["Endung nur vor dem Nomen","A2","Der Plan|ist~x|alter~f|alt~k|.~p","1-3a:ohne Endung","der alte Plan"],
  ["Einmal zeigen reicht","B1","mit|einem~x|altem~f|alten~k|Plan","1-3a:zeigt schon Dativ","dann -en"],
  ["Zwei Adjektive, eine Endung","B1","ein|großer~x|alte~f|alter~k|Tisch","1-3a:gleich",""],
  ["Ohne Endung","B2","ein|relatives~f|relativ~k|neues~x|Haus","3-2a:Wie neu?","relativ gehört zu neu, nicht zum Haus"],
  ["viele alte, alle alten","B2","viele~x|alten~f|alte~k|Häuser","0-2a:wie ohne Artikel","auch einige, mehrere"]]],
 nebs:["A2–C1",[
  ["Nach weil das Verb ans Ende","A2","…, weil~x|ich|bin~f|krank|bin~k|.~p","2-4a:ans Ende","auch dass, ob, wenn"],
  ["Zuerst der Nebensatz, dann das Verb","A2","Wenn du kommst~x|,~p|koche~k|ich|koche~f|.~p","4-2a:nach vorn",""],
  ["als, nicht wenn","B1","Wenn~f|Als~k|ich klein war~x|, …~p","2-1a:einmal, vorbei","wenn: jedes Mal, jetzt oder später"],
  ["ob, nicht wenn","B1","Ich weiß nicht~x|,~p|wenn~f|ob~k|er kommt|.~p","0-3a:ja oder nein?","Kommt er? Ich weiß es nicht."],
  ["dass-Satz","B1","Ich will~x|dich kommen~f|,~p|dass du kommst~k|.~p","0-3a:zwei Personen","eine Person: Ich will kommen."],
  ["Nach und bleibt es ein Nebensatz","C1","…, dass er kommt und~x|bleibt~f|hier|bleibt~k|.~p","1-3a:auch ans Ende",""]]]};
const S=(s)=>s.split("|").map(t=>t.split("~")).map(([w,k])=>k==="f"?'<s>'+w+'</s>':w).join(" ").replace(/ ([.,])/g,"$1");
const satz=(s,w)=>s.split("|").map(t=>t.split("~")).filter(([,k])=>w?!/^[kda]$/.test(k||""):k!=="f").map(x=>x[0]).join(" ").replace(/ ([.,])/g,"$1");
const block=t=>{const [st,L]=F[t];return '<div class="tc df" data-fehl="'+esc(S(L[0][2]))+'"><h3>Typische Fehler <small>'+st+'</small></h3><svg class="fehlp" width="0" height="0" aria-hidden="true"><marker id="fehlm" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="8" markerHeight="8" orient="auto"><path d="M1.5 1L4.5 4L1.5 7" fill="none" stroke="#6e6e6a"/></marker></svg><div class="fehl">'+L.map(([n,l,s,b,r])=>'<div class="fehlz"><small>'+l+'</small>'+D(s,b).replace('<div class="toks">','<div class="toks" role="img" aria-label="'+esc("Falsch: "+satz(s,1)+" Richtig: "+satz(s,0))+'">')+'<p><b>'+n+'</b>'+(r?'<span>'+r+'</span>':'')+'</p></div>').join("")+'</div></div>';};
Object.keys(F).forEach(t=>{const o=TH[t];TH[t]=()=>{let h=o();if(t==="fall")h=h.replace(/<div class="tc df"><h3>Fallen[\s\S]*?(?=<div class="tc df"><h3>)/,"");
  const i=h.indexOf('<div class="tc df"',h.indexOf("3 · Ausnahmen"));return h.slice(0,i)+block(t)+h.slice(i);};});
/* Vorschau in der Liste: der erste Fehler, gleich korrigiert; im Text für Vorlesen „falsch / richtig“ */
const g=theoGallery;window.theoGallery=function(){g();GP.items.forEach((el,i)=>{if(el.dataset.fehl){const b=document.querySelector("#gt"+i+" .pv");if(b)b.innerHTML=el.dataset.fehl;}});};
})();
