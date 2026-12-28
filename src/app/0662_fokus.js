/* Fokuspartikeln (live seit 29.12.2026, alter Stand: Branch vor-fokus). Thema in „Satz“ nach den Modalpartikeln. Eigene Texte & Sätze, vom Experten zu prüfen.
   Drei Karten sind Bilder zum Antippen: Der Satz bleibt stehen, die Partikel wandert, die Quadrate zeigen, was gemeint ist. */
(function(){
const Q=(s,o,why,lv)=>({s:s,o:o,why:why,lv:lv});
const rows=a=>'<div class="rows">'+a.map(r=>'<div><span>'+r[0]+'</span><span>'+r[1]+'</span></div>').join("")+'</div>';
/* ---- Bilder ---- */
const B={
 platz:{reiter:['nur','auch','sogar'],t:0,f:0,
  teile:[['Anna',['Ben','Clara','David','Anna']],['gestern',['Freitag','Samstag','Sonntag','gestern']],['das Dach',['Haus','Tür','Treppe','Dach']]],
  sinn:[['Niemand sonst.','An keinem anderen Tag.','Nichts anderes.'],['Jemand anders ebenfalls.','An einem anderen Tag ebenfalls.','Etwas anderes ebenfalls.'],['Bei ihr hätte man es am wenigsten erwartet.','An diesem Tag hätte man es am wenigsten erwartet.','Beim Dach hätte man es am wenigsten erwartet.']]},
 zeit:{reiter:['erst','schon'],t:0,sinn:['Später als gedacht.','Früher als gedacht.']},
 menge:{reiter:['nur','erst','schon'],t:1,sinn:['Mehr werden es nicht.','Bis jetzt. Es geht weiter.','Mehr als gedacht.']}};
const P=w=>'<b class="fokb-p">'+w+'</b> ',U=w=>'<span class="fokb-u">'+w+'</span>',gross=w=>w[0].toUpperCase()+w.slice(1);
const Qd=(w,z,k)=>'<span class="fokb-q '+(k||'')+'"><b>'+w+'</b><i>'+z+'</i></span>';
const pfeil=(n,a,b)=>'<svg class="fokb-a" viewBox="0 0 '+(n*58-2)+' 16" width="'+(n*58-2)+'" height="16" aria-hidden="true"><path d="M'+(a*58+28)+' 8H'+(b*58+28)+'M'+(b*58+28-(b>a?6:-6))+' 4l'+(b>a?6:-6)+' 4l'+(b>a?-6:6)+' 4" fill="none" stroke="#6e6e6a" stroke-width="1.5"/></svg>';
function inhalt(k){const b=B[k],w=b.reiter[b.t];
 if(k==='platz'){const s=b.teile.map((x,i)=>'<button type="button" class="fokb-w'+(i===b.f?' an':'')+'" data-t="'+i+'" aria-pressed="'+(i===b.f)+'">'+(i===b.f?P(i===0?gross(w):w)+U(x[0]):x[0])+'</button>');
  const z=[['–','–','–','✓'],['✓','?','?','✓'],['✓','✓','✓','✓']][b.t];
  return '<p class="fokb-s"><span>'+s[0]+' hat '+s[1]+' '+s[2]+' gezeichnet.</span></p><div class="fokb-o"></div><div class="fokb-r">'+b.teile[b.f][1].map((x,i)=>Qd(x,z[i],(z[i]==='✓'?'ja':'')+(i===3?' an':''))).join('')+'</div><div class="fokb-n">'+(b.t===2?'<span>erwartet</span>'+pfeil(2,0,1)+'<span>überraschend</span>':'')+'</div><p class="fokb-m" aria-live="polite">'+b.sinn[b.t][b.f]+'</p>';}
 if(k==='zeit'){const d=b.t===0?1:3;
  return '<p class="fokb-s"><span>Der Zug kommt '+P(w)+U('um acht')+'.</span></p><div class="fokb-o" style="--p:'+d+'"><span>gedacht</span></div><div class="fokb-r">'+[6,7,8,9,10].map((x,i)=>Qd(x,i===2?'✓':'',i===2?'ja an':i===d?'dacht':'')).join('')+'</div><div class="fokb-n">'+pfeil(5,d,2)+'</div><p class="fokb-m" aria-live="polite">'+b.sinn[b.t]+'</p>';}
 return '<p class="fokb-s"><span>Ich habe '+P(w)+U('drei Seiten')+' gelesen.</span></p><div class="fokb-o" style="--p:'+(b.t===2?0:3.5)+'"><span>'+['','kommt noch','gedacht'][b.t]+'</span></div><div class="fokb-r">'+[1,2,3,4,5].map((x,i)=>Qd(x,i<3?'✓':b.t===0?'–':b.t===1?'…':'',i<3?'ja'+(i===2?' an':''):b.t===1?'dacht':'')).join('')+'</div><div class="fokb-n">'+(b.t===2?pfeil(5,0,2):b.t===1?pfeil(5,2,4):'')+'</div><p class="fokb-m" aria-live="polite">'+b.sinn[b.t]+'</p>';}
const html=k=>'<div class="fokb" data-k="'+k+'"><div class="svg svtg fokb-t" role="group" aria-label="Partikel wählen">'+B[k].reiter.map((x,i)=>'<button type="button" class="svb svo'+(i===B[k].t?' on':'')+'" aria-pressed="'+(i===B[k].t)+'" data-r="'+i+'">'+x+'</button>').join('')+'</div><div class="fokb-i">'+inhalt(k)+'</div></div>';
document.addEventListener('click',ev=>{const x=ev.target.closest&&ev.target.closest('.fokb button');if(!x)return;const e=x.closest('.fokb'),k=e.dataset.k,b=B[k];
 if(x.dataset.r!==undefined){const i=+x.dataset.r;if(i===b.t)return;b.t=i;e.querySelectorAll('.fokb-t button').forEach((y,j)=>{y.classList.toggle('on',j===i);y.setAttribute('aria-pressed',j===i);});}
 else b.f=+x.dataset.t;
 const nr=x.dataset.t;e.querySelector('.fokb-i').innerHTML=inhalt(k);if(nr!==undefined){const n=e.querySelector('.fokb-w[data-t="'+nr+'"]');n&&n.focus({preventScroll:true});}});
const bild=(b,k,tx,gt,say)=>Object.defineProperty({b:b,tx:tx,gt:gt,say:say},'st',{get:()=>html(k),enumerable:true});

GT.fokus={name:"Fokuspartikeln",badge:"Fokus",tip:"Frag dich: Welches Wort ist gemeint? Direkt davor steht die Partikel.",src:["duden","grammis","lingolia"],
 cards:[
 bild("Der Platz","platz","Anderer Platz, andere Bedeutung","Die Partikel steht direkt vor dem Wort, das gemeint ist. Tippe auf <b>Anna</b>, <b>gestern</b> oder <b>das Dach</b>: Sie springt davor.","Nur Anna hat gestern das Dach gezeichnet."),
 bild("nur · erst · schon","menge","Drei Seiten sind nicht gleich drei Seiten","nur: Dabei bleibt es. erst: Bis jetzt so viel, der Rest kommt noch. schon: Es ist mehr, als man gedacht hat.","Ich habe erst drei Seiten gelesen."),
 bild("erst · schon","zeit","Später oder früher als gedacht","Die Uhrzeit ist gleich, nur die Erwartung ist anders. Bei einem Zeitpunkt heißt erst: später. schon heißt: früher.","Der Zug kommt erst um acht."),
 {b:"Platz 1",st:D("Sogar der Chef~s|hat~v|laut|gelacht~v|.~p","0-1a:Platz 1, dann das Verb"),tx:"Partikel & Wort sind zusammen ein Satzteil",gt:"Sie füllen gemeinsam das Vorfeld, danach kommt sofort das Verb: Nur heute ist das Museum offen. Modalpartikeln wie doch & ja können das nicht.",say:"Sogar der Chef hat laut gelacht."},
 {b:"selbst",st:ruleSt("davor oder dahinter?",["Selbst der Chef hat gelacht. = sogar er","Der Chef selbst hat angerufen. = er persönlich"]),tx:"selbst hat zwei Bedeutungen",gt:"Vor dem Wort heißt selbst dasselbe wie sogar. Hinter dem Wort heißt es: persönlich, kein anderer für ihn.",say:"Selbst der Chef hat gelacht. Der Chef selbst hat angerufen."},
 {b:"nicht einmal",st:ruleSt("sogar + nicht",["Sogar Anna wusste es.","Nicht einmal Anna wusste es."]),tx:"nicht einmal ist sogar mit nicht",gt:"Von Anna hätte man es am ehesten erwartet, aber auch sie wusste es nicht. Dasselbe heißt: Sogar Anna wusste es nicht.",say:"Nicht einmal Anna wusste es."},
 {b:"ausgerechnet · vor allem",st:ruleSt("Gerade das!",["Ausgerechnet heute regnet es. (Pech)","Ausgerechnet er sagt das! (Ironie)","Ich mag Obst, vor allem Äpfel. (am meisten)","Gerade deshalb bin ich hier. (genau)"]),tx:"Das eine, auf das es ankommt",gt:"ausgerechnet zeigt: Das passt am schlechtesten. vor allem & besonders heben das Wichtigste heraus. gerade heißt hier: genau.",say:"Ausgerechnet heute regnet es."}],
 q:[
 Q("Das Heft hat ___ 60 Seiten, mehr nicht.",["nur","erst","schon"],"mehr nicht: Dabei bleibt es → nur.","B1"),
 Q("Ich habe ___ drei Seiten gelesen. Das ist wenig, aber ich lese noch weiter.",["erst","schon","sogar"],"Bis jetzt wenig, es geht weiter → erst.","B1"),
 Q("Du bist ___ fertig? Das ging ja schnell!",["schon","erst","nur"],"Früher als gedacht → schon.","B1"),
 Q("Eigentlich kommt der Zug um sieben. Heute kommt er ___ um acht.",["erst","schon","auch"],"Später als geplant → erst.","B1"),
 Q("Eigentlich beginnt die Sitzung um neun. Heute beginnt sie ___ um acht.",["schon","erst","auch"],"Früher als geplant → schon.","B1"),
 Q("Ich arbeite ___ seit Montag hier. Ich kenne noch niemanden.",["erst","schon","sogar"],"Die Zeit ist kurz → erst.","B1"),
 Q("Wir hatten mit zwei Wochen gerechnet. Das Gutachten war ___ nach drei Tagen fertig.",["schon","erst","auch"],"Drei Tage sind weniger als zwei Wochen: früher → schon.","B2"),
 Q("Wir hatten mit zwei Tagen gerechnet. Das Gutachten war ___ nach drei Wochen fertig.",["erst","schon","auch"],"Drei Wochen sind mehr als zwei Tage: später → erst.","B2"),
 Q("Mit dem Rad brauche ich ___ zehn Minuten, mit dem Auto zwanzig.",["nur","erst","schon"],"Zehn und nicht mehr → nur.","B1"),
 Q("Anna spricht Englisch. Ihr Bruder spricht ___ Englisch.",["auch","erst","selbst"],"Dasselbe gilt für noch jemanden → auch.","B1"),
 Q("Alle haben gelacht, ___ der strenge Professor.",["sogar","erst","schon"],"Von ihm hat man es am wenigsten erwartet → sogar.","B1"),
 Q("Niemand sonst war gestern da. Das heißt: ___",["Nur Anna war gestern da.","Anna war nur gestern da.","Anna war gestern nur da."],"Gemeint ist Anna, also steht nur vor Anna.","B2"),
 Q("An keinem anderen Tag war Anna da. Das heißt: ___",["Anna war nur gestern da.","Nur Anna war gestern da.","Auch Anna war gestern da."],"Gemeint ist gestern, also steht nur vor gestern.","B2"),
 Q("Welcher Satz ist richtig? ___",["Nur heute ist das Museum offen.","Nur heute das Museum ist offen.","Nur ist heute das Museum offen."],"nur heute ist ein Satzteil auf Platz 1, dann kommt das Verb.","B2"),
 Q("Die Ministerin ___ hat den Brief unterschrieben, nicht ihr Büro.",["selbst","sogar","auch"],"Hinter dem Nomen heißt selbst: persönlich.","B2"),
 Q("___ die Ministerin musste lachen, und sie lacht sonst nie.",["Selbst","Erst","Noch"],"Vor dem Nomen heißt selbst: sogar.","C1"),
 Q("___ sein Bruder war je bei ihm zu Hause.",["Nicht einmal","Sogar","Auch"],"je steht mit einer Verneinung: nicht einmal = sogar er nicht.","C1"),
 Q("Er ging vorbei und hat ___ gegrüßt. Wie unhöflich!",["nicht einmal","sogar","auch"],"Das Mindeste fehlt → nicht einmal.","B2"),
 Q("Das Auto lief das ganze Jahr. ___ am Tag der Reise war es kaputt.",["Ausgerechnet","Sogar","Auch"],"Der schlechteste Moment → ausgerechnet.","C1"),
 Q("Er ist nicht dumm. ___ weil er klug ist, schweigt er.",["Gerade","Sogar","Erst"],"Genau aus diesem Grund → gerade weil.","C1"),
 Q("Ich mag Obst, ___ Äpfel.",["vor allem","nicht einmal","erst"],"Äpfel am meisten → vor allem.","B1")],
 th:'<div class="tc df"><h3>1 · Die einfache Regel <small>B1</small></h3><p class="memo">Eine Fokuspartikel steht direkt vor dem Wort, das gemeint ist. Anderer Platz, andere Bedeutung.</p><p class="tline">Nur Anna war gestern da. · Anna war nur gestern da.</p></div>'
 +'<div class="tc df"><h3>2 · Die Wörter <small>B1–B2</small></h3>'+rows([["nur","nichts anderes: Nur Anna war da."],["auch","noch etwas dazu: Auch Anna war da."],["sogar · selbst","Das hätte man nicht erwartet: Sogar der Chef hat gelacht."],["erst","später oder weniger als gedacht: Er kommt erst um acht."],["schon","früher oder mehr als gedacht: Er kommt schon um acht."],["vor allem · besonders","das am meisten: Obst, vor allem Äpfel"]])+'</div>'
 +'<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>B2–C1</small></h3>'+rows([["selbst","davor: Selbst der Chef lachte. (= sogar) · dahinter: Der Chef selbst rief an. (= persönlich)"],["auch, betont","steht hinter dem gemeinten Wort: Anna kommt <b>auch</b>."],["nicht einmal","= sogar … nicht: Nicht einmal Anna wusste es."],["ausgerechnet","Das passt am schlechtesten: Ausgerechnet heute regnet es."],["gerade","genau: Gerade weil er klug ist, schweigt er."],["nur im Fragesatz","ist Modalpartikel &amp; klingt ratlos: Wo bleibt er nur?"]])+'</div>'
 +'<div class="tc df"><h3>nur oder erst?</h3>'+rows([["nur drei Seiten","Dabei bleibt es."],["erst drei Seiten","Bis jetzt. Es geht weiter."]])+'<p class="tline">Kannst du „bis jetzt“ dazusagen? Dann passt erst.</p></div>'
 +'<div class="tc df"><h3>Wofür?</h3><p>Mit diesen kleinen Wörtern sagst du, was neu, wichtig oder überraschend ist. Im Gespräch hört man das an der Betonung, in Briefen &amp; Berichten nur am Platz der Partikel.</p></div>'};
TOPICS.push({t:"fokus",n:"Fokuspartikeln",tag:"nur · sogar · erst",ds:"Kleine Wörter, die zeigen, was gemeint ist: nur, auch, sogar, erst, schon · B1–C1"});
const g=GROUPS.find(x=>x.t.includes("mpart"));g.t.splice(g.t.indexOf("mpart")+1,0,"fokus");
})();
