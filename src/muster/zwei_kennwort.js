/* Testseite „zwei“ (01.01.2027): Kopie von 2613 mit Änderungen für hohe Spalten & zwei Seiten. Die App benutzt das Original. */
/* 2613 Kennwörter auf der Grammatik-Seite (live seit 24.12.2026). Quelle: TOPICS.tag, dieselben Wörter wie im Register.
   Gruppe: solange nichts geübt ist, stehen dort Beispielwörter statt „0 von 13 geübt“. Mit Niveau-Filter bleibt „3 auf A1“ stehen. Thema: Kennwort statt A1–B1 (steht unten schon als Kästchen). */
(function(){if(typeof renderHome!=="function"||typeof GROUPS==="undefined")return;
const G={"Satz":"nicht · doch · nur · Verb an 2","Verbinden":"weil · dass · obwohl · um … zu","Wort & Schrift":"-ung · Komma · förmlich","Nomen & Fälle":"der · den · dem · des","Adjektiv":"-e · -en · -er · schöner","Präpositionen":"in · mit · seit · warten auf","Verb":"ich bin · ich habe · hätte","Stil · C1":"er soll · lässt sich · dies","Wortschatz & Spaß":"Paradeiser · -ung · Fischers Fritz"};
const kw=t=>((window.REG_T||{})[t]||{}).tag||(TOPICS.find(x=>x.t===t)||{}).tag||"";
function zeige(){document.querySelectorAll("#groups .grh").forEach(b=>{const n=b.querySelector("b"),s=b.querySelector("small");if(n&&s&&/^0 von /.test(s.textContent)&&G[n.textContent]){const a=s.textContent.match(/\d+ auf \S+$/);s.textContent=a?a[0]:G[n.textContent];s.classList.add("kw");}});
 document.querySelectorAll("#groups .tt").forEach(b=>{const s=b.querySelector(".r small"),w=kw(b.dataset.t);if(s&&w&&!s.classList.contains("kw")){s.textContent=w;s.classList.add("kw");}});}
const r=renderHome;renderHome=function(){const x=r.apply(this,arguments);try{zeige();}catch(e){}return x;};try{renderHome();}catch(e){}
})();
