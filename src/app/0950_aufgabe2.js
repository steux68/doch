(function(){
var AUX=/^(sind|bin|ist|habe|hat|haben|hatte|hatten|werde|wurde|wird|war|waren|wären|hätte|hätten)$/;
function lab(q){var a=String(q.o[q.c]||""),k=q.t,sx=q.s||"",hasInf=/\(\w+\)\s*$/.test(sx);
if(k==="anprep")return /^bezahl/.test(a)?"bezahlbar + Endung":/^auf Hilfe/.test(a)?"angewiesen & auf Hilfe, richtig geordnet":/^de/.test(a)?"Artikel im richtigen Fall":/^dar/.test(a)?"da(r) + Präposition":"Präposition";if(k==="vprep"||k==="prep")return "Präposition";if(k==="pfall")return "Präposition oder Artikel";if(k==="vkas")return "Artikel oder Pronomen im richtigen Fall";
if(k==="art")return "Artikel";if(k==="mpart")return "Modalpartikel";if(k==="fokus")return /\.$/.test(a)?"Satz mit der Partikel am richtigen Platz":"Fokuspartikel";if(k==="dopp")return "Bindewort oder Verb";if(k==="konn2")return "Konnektor oder Verbstellung";if(k==="plural")return "Pluralform oder Artikel";if(k==="komp")return "Steigerungsform oder Vergleichswort";if(k==="zeit")return "Präposition oder Zeitwort";if(k==="indef")return "Indefinitpronomen oder Partikel";if(k==="praet")return "Verbform im Präteritum oder Futur";if(k==="lang")return "Artikel oder Fuge";if(k==="oest")return "Österreichisches Wort";if(k==="wortb")return "Endung, Vorsilbe oder Artikel";if(k==="zungen")return "Welches Wort?";if(k==="fehler")return "Wo steckt der Fehler? Tippe die falsche Stelle.";if(k==="refl")return "Reflexivpronomen oder Präposition";if(k==="nebs")return "Konjunktion, Verb oder Satzstellung";
if(k==="rel")return "Relativpronomen";
if(k==="praes"){if(/^(an|auf|aus|ein|ab|um|zu|vor|mit|nach)$/.test(a))return "Vorsilbe des trennbaren Verbs";return "Verb in der richtigen Form";}
if(k==="modal")return "Modalverb in der richtigen Form";
if(k==="perf")return AUX.test(a)?"Hilfsverb":"Partizip oder Verbform";
if(k==="pass"){if(/^(von|durch|mit)$/.test(a))return "Präposition";if(a==="zu")return "Wort vor dem Infinitiv";return "Form von werden / Verbform";}
if(k==="k1"||k==="k2")return "Verb im Konjunktiv";
if(k==="konn")return hasInf?"Hilfsverb":"Bindewort";
if(k==="neg"){if(/^(nicht|kein\w*)$/.test(a))return "nicht oder kein (richtige Form)";if(/^(sondern|noch)$/.test(a))return "Bindewort";if(a==="nichts")return "Verneinungswort";if(a==="Doch")return "Antwortwort";return "Verneinung";}
if(k==="zuinf"){if(/^(um|damit|ohne|statt|darauf)$/i.test(a))return "Wort vor dem Infinitiv";return "Infinitiv (mit oder ohne zu)";}
if(k==="nom"){if(/^(Wegen|Trotz|Während|Bei)$/.test(a))return "Präposition";if(/^[A-ZÄÖÜ]/.test(a))return "Nomen";return "Partizip als Adjektiv (mit Endung)";}
if(k==="nvv")return /^[A-ZÄÖÜ]/.test(a)?"Nomen":"Verb in der richtigen Form";
return "fehlendes Wort";}
setInterval(function(){var a=document.getElementById("ans");if(!a)return;if(document.querySelector(".sbq")){var o=document.getElementById("task");if(o)o.remove();return;}var w=a.closest(".answer")||a.parentNode,t=document.getElementById("task"),q;try{q=MC.list[MC.i];}catch(e){}var txt="fehlendes Wort";try{if(q)txt=lab(q);}catch(e){}var h="Ergänze: <b>"+txt+"</b>";if(!t){t=document.createElement("div");t.id="task";w.parentNode.insertBefore(t,w);}if(t.innerHTML!==h)t.innerHTML=h;},150);})();