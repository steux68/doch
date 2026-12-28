/* ---------- Theorie: Fälle, Adjektive ---------- */
const TH_FALL=`
<div class="tc df"><h3>1 · Die einfache Regel <small>A1</small></h3><p class="memo">Jedes Nomen spielt eine Rolle. <b>Nominativ</b> tut es, <b>Akkusativ</b> erhält es, <b>Dativ</b> bekommt etwas davon, <b>Genitiv</b> besitzt es. Die Rolle zeigt sich im Artikel: der → den → dem → des.</p><p class="tline">Der Mann sieht den Hund. Nur das Maskulinum ändert sich zwischen Nominativ und Akkusativ.</p></div>
<div class="tc df"><h3>2 · Schritt für Schritt <small>A2–B1</small></h3><div class="rows">
<div><span>Wer zeigt?</span><span>NOM · <b>der Architekt</b></span></div>
<div><span>Wem?</span><span>DAT · <b>dem Kunden</b> (mask. → dem)</span></div>
<div><span>Was?</span><span>AKK · <b>den Plan</b> (mask. → den)</span></div></div><p class="tline">Der Architekt zeigt dem Kunden den Plan. Frage das Verb: Wer? Wem? Was? Dann wähle den Artikel nach dem Genus.</p></div>
<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>B2–C1</small></h3><div class="rows">
<div><span>n-Deklination</span><span>der Student → den, dem, des <b>Studenten</b></span></div>
<div><span>Dativ Plural</span><span>mit den Kinder<b>n</b> · von den Kollegen</span></div>
<div><span>Genitiv</span><span>maskuline und neutrale Nomen bekommen -s oder -es: des Hauses, des Mannes</span></div>
<div><span>sein · werden</span><span>wieder Nominativ: Er ist ein guter Lehrer. Er wird Arzt.</span></div>
<div><span>Zeit</span><span>Akkusativ: jeden Tag, letzten Montag</span></div>
<div><span>es gibt</span><span>immer Akkusativ: Es gibt einen Park.</span></div>
<div><span>Verb entscheidet</span><span>helfen + Dativ, aber fragen + Akkusativ: Ich helfe ihm. Ich frage ihn.</span></div></div></div>
<div class="tc df"><h3>Alle Artikel <small>A1</small></h3>`+BOX+BOXE+`<p class="tline">Nominativ und Akkusativ sehen gleich aus, außer beim Maskulinum: der → den, ein → einen. kein und mein folgen ein.</p></div>
<div class="tc df"><h3>Die vier Fragen <small>A1</small></h3><div class="rows">
<div><span>Wer? Was?</span><span>NOM · <b>Der Architekt</b> zeichnet.</span></div>
<div><span style="color:var(--akk)">Wen? Was?</span><span>AKK · Er zeichnet <mark class="a">den Plan</mark>.</span></div>
<div><span style="color:var(--dat)">Wem?</span><span>DAT · Er zeigt <mark class="d">dem Kunden</mark> den Plan.</span></div>
<div><span>Wessen?</span><span>GEN · das Büro <b>des Architekten</b></span></div></div>
<p class="tline">Die Fälle als Rollen: NOM tut es, AKK erhält es, DAT bekommt etwas davon, GEN besitzt es. Der Fall kommt vom Verb (helfen + DAT), von der Präposition (mit + DAT, für + AKK) oder von einer festen Wendung (Guten Morgen!).</p></div>
<div class="tc df"><h3>Pronomen <small>A1</small></h3><div class="ptab"><span class="h">Nom.</span><span class="h a">Akk.</span><span class="h d">Dat.</span>`+PRON.map(([n,a,d])=>'<span>'+n+'</span><span class="a">'+a+'</span><span class="d">'+d+'</span>').join("")+`</div><p class="tline">Nur uns und euch sind in AKK und DAT gleich. Reflexiv: mich, wenn es kein anderes Objekt gibt (Ich freue mich), mir, wenn es eines gibt (Ich wasche mir die Hände).</p></div>
<div class="tc df"><h3>mein · dein · sein <small>A2</small></h3><div class="rows">
<div><span>Wer besitzt?</span><span>ich mein · du dein · er, es sein · sie ihr · wir unser · ihr euer · Sie Ihr</span></div>
<div><span>Das Besessene</span><span>Das Nomen bestimmt die Endung, wie bei ein: mein Plan · meine Lampe · meinen Plan · meinem Freund</span></div>
<div><span>Beispiel</span><span>Er repariert <b>sein</b> Fahrrad. Sie liest <b>ihre</b> Zeitung. Sie liest <b>ihr</b> Buch.</span></div>
<div><span>euer · unser</span><span>euer verliert das e vor einer Endung: euer Zimmer, euren Plan, eure Lampe</span></div></div>
<p class="tline">Der Besitzer bestimmt den Stamm (sein oder ihr), das Besessene bestimmt die Endung. Das formelle Sie wird zu Ihr, mit großem Buchstaben.</p></div>
<div class="tc df"><h3>Verben mit Dativ <small>A2</small></h3>`+pcs("d",["helfen","danken","gefallen","gehören","antworten","folgen","gratulieren","passen","schmecken","fehlen","glauben","vertrauen","zuhören","begegnen","raten","verzeihen","zustimmen","widersprechen"])+`<p class="tline">Der Entwurf gefällt mir = I like the design: Das englische Subjekt wird im Deutschen zum DAT. Auch: Mir ist kalt. Es tut mir leid. Das ist mir egal.</p></div>
<div class="tc df"><h3>Zwei Objekte <small>B1</small></h3><div class="rows">
<div><span>2 Nomen</span><span>DAT zuerst: Ich gebe <mark class="d">dem Kind</mark> <mark class="a">den Ball</mark>.</span></div>
<div><span>1 Pronomen</span><span>Pronomen zuerst: Ich gebe <mark class="a">ihn</mark> <mark class="d">dem Kind</mark>.</span></div>
<div><span>2 Pronomen</span><span>AKK zuerst: Ich gebe <mark class="a">es</mark> <mark class="d">ihm</mark>.</span></div></div><p class="tline">Person im Dativ, Sache im Akkusativ: geben, schenken, schicken, bringen, zeigen, erklären, erzählen, leihen, empfehlen.</p></div>
<div class="tc df"><h3>Fallen <small>A2–B1</small></h3><div class="rows">
<div><span>Wortstellung</span><span>Den Plan zeichnet <b>der Architekt</b>. Der Artikel zeigt das Subjekt, nicht die Stellung.</span></div>
<div><span>sein / werden</span><span>Er ist <b>ein</b> guter Lehrer. Nie einen.</span></div>
<div><span>n-Deklination</span><span>der Kollege → den / dem / des Kollegen. Also Kunde, Nachbar, Architekt, Bauherr.</span></div>
<div><span>Dativ Plural</span><span>mit den Kinder<b>n</b>, den Pferde<b>n</b> (nicht nach -s oder -n: den Autos, den Frauen)</span></div></div><p class="tline">Vier Fallen: Wortstellung, sein, n-Deklination, Dativ Plural -n.</p></div>
<div class="tc df"><h3>Warum? der → den <small>A1</small></h3><p class="memo">Im Deutschen zeigt der <b>Artikel</b> den Fall an, denn am Nomen selbst sieht man ihn kaum noch. Nur beim <b>Maskulinum</b> ändert sich der Artikel im Akkusativ: <b>der</b> Mann → <b>den</b> Mann. Bei die, das und der Mehrzahl (die) bleibt der Akkusativ gleich.</p><p class="tline">Ich sehe den Mann · die Frau · das Kind · die Kinder.</p></div>`;
const TH_ADJ=`
<div class="tc df"><h3>1 · Die einfache Regel <small>A2</small></h3><p class="memo">Schau auf das Wort vor dem Adjektiv. Zeigt es den Fall schon (der, den, dem, diesem …), endet das Adjektiv auf <b>-e</b> oder <b>-en</b>. Zeigt nichts den Fall, zeigt ihn das Adjektiv.</p><p class="tline">Die meisten Endungen sind -en. der neu<b>e</b> Plan · mit dem neu<b>en</b> Plan · mit frisch<b>em</b> Brot</p></div>
<div class="tc df"><h3>2 · Schritt für Schritt <small>A2–B1</small></h3><div class="rows">
<div><span>Nom. m.</span><span>der neu<b>e</b> Plan: der zeigt den Fall → -e</span></div>
<div><span>Akk. m.</span><span>Ich sehe den neu<b>en</b> Plan: den zeigt ihn → -en</span></div>
<div><span>Nom. m.</span><span>ein neu<b>er</b> Plan: ein zeigt nichts → das Adjektiv zeigt ihn: -er</span></div>
<div><span>Dat. n.</span><span>mit frisch<b>em</b> Brot: kein Artikel → -em</span></div></div><p class="tline">Frage in dieser Reihenfolge: Genus, Fall, zeigt der Artikel ihn?</p></div>
<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>B2–C1</small></h3><div class="rows">
<div><span>alle · diese · keine</span><span>Plural: -en. alle neu<b>en</b> Pläne</span></div>
<div><span>viele · einige · wenige</span><span>wie ohne Artikel: viele neu<b>e</b> Pläne</span></div>
<div><span>-el · -er · -en · hoch</span><span>das e fällt weg: ein dunkl<b>es</b> Zimmer · ein teur<b>es</b> Auto · ein hoh<b>es</b> Haus</span></div>
<div><span>zwei Adjektive</span><span>gleiche Endung: ein groß<b>er</b>, neu<b>er</b> Plan</span></div>
<div><span>als Nomen</span><span>der Deutsch<b>e</b> · ein Deutsch<b>er</b> · das Gut<b>e</b></span></div>
<div><span>unverändert</span><span>ein rosa Kleid · lila</span></div></div></div>
<div class="tc df" data-pv="nur -e oder -en: der neue Plan"><h3>Nach der · die · das</h3>`+adjTab("best","der neu<b>e</b> Plan · mit dem neu<b>en</b> Plan")+`</div>
<div class="tc df" data-pv="-er, -es, -e oder -en: ein neuer Plan"><h3>Nach ein · kein · mein</h3>`+adjTab("unb","ein neu<b>er</b> Plan · ein schön<b>es</b> Haus")+`</div>
<div class="tc df" data-pv="wie bei der, die, das: frisches Brot"><h3>Ohne Artikel</h3>`+adjTab("ohne","frisch<b>es</b> Brot · mit groß<b>er</b> Freude")+`</div>
<div class="tc df"><h3>Merkhilfe</h3><p class="memo">Ein Wort muss den Fall zeigen. Artikel klar → Adjektiv <b>-e / -en</b>. Fehlt der Artikel oder ist er unklar → das Adjektiv übernimmt die Endung des Artikels.</p><p class="tline">Graue Felder sind -en. In allen drei Tabellen sind die meisten Felder grau: Im Zweifel ist -en die beste Vermutung.</p></div>
<div class="tc df"><h3>Komparativ &amp; Superlativ</h3><div class="rows">
<div><span>regelmäßig</span><span>schnell · schneller · am schnellsten</span></div>
<div><span>mit Umlaut</span><span>alt · älter · am ältesten · jung · jünger · groß · größer · kurz · kürzer · warm · wärmer</span></div>
<div><span>unregelmäßig</span><span>gut · besser · am besten · viel · mehr · am meisten · gern · lieber · am liebsten · hoch · höher · nah · näher · am nächsten</span></div>
<div><span>Vergleich</span><span>so alt <b>wie</b> · älter <b>als</b></span></div></div></div>`;

/* ---------- sentence diagrams with connecting arcs ----------
   D("Das Auto~s|wird~v|in der Werkstatt|repariert~v|.~p", "1-3a:Passiv")
   tokens split by |, role after ~ (s subject, v verb, a Akk, d Dat, g Gen, k connector, r relative, x highlight, p punctuation)
   links "i-j" + a (above) or b (below) + ":" label + optional "@a|d|v|g" colour; separated by ; */
function D(spec,links,cap){const toks=spec.split("|").map((t,i)=>{const m=t.split("~");return '<span class="wt '+(m[1]||"n")+'" data-i="'+i+'">'+m[0]+'</span>';}).join("");
  const L=(links||"").split(";").filter(Boolean),up=L.some(l=>/^\d+-\d+a/.test(l)),dn=L.some(l=>/^\d+-\d+b/.test(l));
  return '<div class="arc'+(up?" up":"")+(dn?" dn":"")+'" data-l="'+esc(L.join(";"))+'"><svg aria-hidden="true"></svg><div class="toks">'+toks+'</div>'+(cap?'<p class="arcap">'+cap+'</p>':'')+'</div>';}
function drawArcs(root){(root||document).querySelectorAll(".arc").forEach(el=>{if(!el.offsetWidth)return;const t=el.querySelector(".toks"),svg=el.querySelector("svg");
  t.style.fontSize="";let fs=parseFloat(getComputedStyle(t).fontSize);while(t.scrollWidth>t.clientWidth+1&&fs>10){fs-=1;t.style.fontSize=fs+"px";}
  const R=el.getBoundingClientRect(),sc=R.width/el.offsetWidth||1,W=el.offsetWidth,H=el.offsetHeight;svg.setAttribute("width",W);svg.setAttribute("height",H);svg.setAttribute("viewBox","0 0 "+W+" "+H);
  const box=i=>{const s=el.querySelector('.wt[data-i="'+i+'"]');if(!s)return null;const r=s.getBoundingClientRect();return {x:(r.left-R.left)/sc,y:(r.top-R.top)/sc,w:r.width/sc,h:r.height/sc};};
  let out="";(el.dataset.l||"").split(";").filter(Boolean).forEach((l,n)=>{const m=l.match(/^(\d+)-(\d+)([ab])(?::([^@]*))?(?:@(\w))?/);if(!m)return;const a=box(+m[1]),b=box(+m[2]);if(!a||!b)return;
    const up=m[3]==="a",x1=a.x+a.w/2,x2=b.x+b.w/2,y=up?Math.min(a.y,b.y)-2:Math.max(a.y+a.h,b.y+b.h)+2,hh=Math.min(28,10+Math.abs(x2-x1)/7)*(up?-1:1),c=m[5]||"v";
    out+='<path class="al al-'+c+'" d="M'+x1+' '+(up?a.y-2:a.y+a.h+2)+' C'+x1+' '+(y+hh)+' '+x2+' '+(y+hh)+' '+x2+' '+(up?b.y-2:b.y+b.h+2)+'"/>';
    if(m[4])out+='<text class="alt al-'+c+'" x="'+((x1+x2)/2)+'" y="'+(y+hh*0.78+(up?-3:9))+'" text-anchor="middle">'+esc(m[4])+'</text>';});
  svg.innerHTML=out;});}
function arcsSoon(root){requestAnimationFrame(()=>requestAnimationFrame(()=>drawArcs(root)));}
window.addEventListener("resize",()=>arcsSoon());
try{document.fonts&&document.fonts.ready.then(()=>arcsSoon());}catch(e){}

/* ---------- generic topics: a topic is just {name, badge, lg, tip, src, cards, q, th} ---------- */
const GT={};
function gStage(q,rev){const name=GT[q.t].name;
  if(!rev){$("stage").innerHTML='<div class="pict hide"><b class="gh">'+(q.h||name)+'</b><span class="case">'+(q.hk||"Welche Lösung passt?")+'</span></div>';return;}
  if(q.d){$("stage").innerHTML='<div class="gd">'+q.d+'</div>';arcsSoon($("stage"));return;}
  const full=q.s.replace("___","<b>"+esc(q.o[q.c])+"</b>");$("stage").innerHTML='<div class="pict hide"><b class="gh">'+(q.s.includes("___")?full:esc(q.o[q.c]))+'</b><span class="case">'+(q.hk||name)+'</span></div>';}

/* ===== Konnektoren ===== */
GT.konn={name:"Konnektoren",badge:"Konnektor",tip:"Erst fragen: Schiebt der Konnektor das Verb ans Ende, nimmt er das Vorfeld, oder steht er außerhalb (ADUSO)?",src:["grammis","dg20","lingolia"],
 lg:'<span><b class="wt k lgk">weil</b> Konnektor</span><span><b class="wt v lgk">Verb</b> Verbposition</span>',
 cards:[
 {b:"Position 0",st:D("Ich bin müde,|aber~k|ich~s|lerne~v|Deutsch|.~p","1-3a:Verb bleibt auf Position 2"),tx:"und, aber, oder, denn, sondern",gt:"Sie stehen außerhalb des Satzes. Der nächste Satz behält die normale Wortstellung. Merkhilfe: <b>ADUSO</b>.",say:"Ich bin müde, aber ich lerne Deutsch."},
 {b:"Verb am Ende",st:D("Ich lerne Deutsch,|weil~k|ich|in Wien|lebe~v|.~p","1-4a:Verb ans Ende"),tx:"weil, dass, ob, wenn, als, obwohl, damit …",gt:"Sie leiten einen Nebensatz ein. Das konjugierte Verb steht ganz am Ende.",say:"Ich lerne Deutsch, weil ich in Wien lebe."},
 {b:"Vorfeld",st:D("Ich bin müde.|Trotzdem~k|lerne~v|ich~s|Deutsch|.~p","1-2a:Verb direkt danach"),tx:"deshalb, trotzdem, dann, danach, außerdem …",gt:"Das sind Adverbien. Sie stehen im Vorfeld, deshalb folgt das Verb sofort und das Subjekt rückt dahinter.",say:"Ich bin müde. Trotzdem lerne ich Deutsch."},
 {b:"weil · denn",st:D("…,|weil~k|ich|krank|bin~v|.~p","1-4a:Ende")+D("…,|denn~k|ich~s|bin~v|krank|.~p","1-3a:Position 2"),tx:"Gleiche Bedeutung, andere Wortstellung",gt:"weil schickt das Verb ans Ende. denn behält die normale Wortstellung. In der Umgangssprache hörst du auch „weil ich bin krank“, aber schreibe das Verb ans Ende."},
 {b:"Nebensatz zuerst",st:D("Weil~k|es|regnet~v|,~p|bleiben~v|wir~s|zu Hause|.~p","0-2a:Ende;2-4b:Verb, Verb@g"),tx:"Komma, Verb",gt:"Steht der Nebensatz zuerst, füllt er das Vorfeld. Das Verb des Hauptsatzes folgt deshalb direkt nach dem Komma.",say:"Weil es regnet, bleiben wir zu Hause."},
 {b:"wenn · als",st:ruleSt("Als ich ein Kind war …",["Wenn ich Zeit habe, zeichne ich.","Immer wenn ich in Graz war, …","Wenn es morgen regnet, …"]),tx:"als: einmal, in der Vergangenheit",gt:"wenn: Gegenwart, Zukunft, Bedingungen und jedes Mal in der Vergangenheit (immer wenn)."},
 {b:"ob · wenn",st:ruleSt("Ich weiß nicht, ob er kommt.",["Wenn er kommt, rufe ich dich an."]),tx:"ob = indirekte Ja/Nein-Frage",gt:"Im Englischen heißt beides „if“. ob stellt eine Ja/Nein-Frage indirekt. wenn nennt eine Bedingung."},
 {b:"zweiteilig",st:D("Je~k|mehr|ich|übe~v|,~p|desto~k|besser|spreche~v|ich|.~p","0-3a:Ende;5-7a:desto + Verb"),tx:"Zweiteilige Konnektoren",gt:"je … desto, entweder … oder, weder … noch, sowohl … als auch, nicht nur … sondern auch, zwar … aber.",say:"Je mehr ich übe, desto besser spreche ich."}],
 q:[
 {s:"Ich bleibe heute zu Hause, ___ ich krank bin.",o:["weil","denn","deshalb"],why:"Das Verb (bin) steht am Ende: weil.",lv:"A2"},
 {s:"Ich bleibe heute zu Hause, ___ ich bin krank.",o:["denn","weil","obwohl"],why:"Normale Wortstellung nach dem Komma: denn.",lv:"A2"},
 {s:"Es regnet. ___ nehmen wir einen Schirm.",o:["Deshalb","Weil","Denn"],why:"Das Verb folgt direkt: ein Adverb im Vorfeld, deshalb.",lv:"A2"},
 {s:"___ es regnet, gehen wir spazieren.",o:["Obwohl","Trotzdem","Aber"],why:"Verb am Ende und ein Gegensatz: obwohl.",lv:"B1"},
 {s:"Es regnet. ___ gehen wir spazieren.",o:["Trotzdem","Obwohl","Weil"],why:"Gegensatz, Verb direkt danach: trotzdem.",lv:"B1"},
 {s:"___ ich ein Kind war, wohnte ich in Glasgow.",o:["Als","Wenn","Wann"],why:"Einmalig in der Vergangenheit: als.",lv:"A2"},
 {s:"___ ich Zeit habe, zeichne ich.",o:["Wenn","Als","Ob"],why:"Gegenwart, immer wenn: wenn.",lv:"A2"},
 {s:"Ich weiß nicht, ___ er heute kommt.",o:["ob","wenn","dass"],why:"Eine indirekte Ja/Nein-Frage: ob.",lv:"A2"},
 {s:"Ich glaube, ___ der Plan fertig ist.",o:["dass","ob","das"],why:"Eine Aussage wiedergeben: dass (mit ss).",lv:"A2"},
 {s:"Ich spreche langsam, ___ du mich verstehst.",o:["damit","dass","um"],why:"Zweck mit einem anderen Subjekt: damit.",lv:"B1"},
 
 {s:"Ich trinke keinen Kaffee, ___ Tee.",o:["sondern","aber","oder"],why:"Nach einer Verneinung die Korrektur: sondern.",lv:"A2"},
 {s:"___ mehr ich übe, desto besser spreche ich.",o:["Je","So","Wenn"],why:"Festes Paar: je … desto.",lv:"B1"},
 {s:"Ich komme später, weil ___.",o:["der Bus Verspätung hat","der Bus hat Verspätung","hat der Bus Verspätung"],why:"weil: Verb am Ende.",lv:"A2"},
 {s:"Ich komme später, denn ___.",o:["der Bus hat Verspätung","der Bus Verspätung hat","hat der Bus Verspätung"],why:"denn: normale Wortstellung.",lv:"A2"},
 {s:"Der Bus hat Verspätung. Deshalb ___.",o:["komme ich später","ich komme später","ich später komme"],why:"deshalb steht im Vorfeld: erst das Verb, dann das Subjekt.",lv:"B1"},
 {s:"Obwohl es regnet, ___.",o:["reiten wir aus","wir reiten aus","wir aus reiten"],why:"Nebensatz zuerst: Komma, Verb.",lv:"B1"},
 {s:"Ich frage mich, ob ___.",o:["er morgen kommt","kommt er morgen","er kommt morgen"],why:"ob: Verb am Ende.",lv:"B1"},
 {s:"Sie spricht nicht nur Deutsch, ___ auch Englisch.",o:["sondern","aber","und"],why:"Festes Paar: nicht nur … sondern auch.",lv:"B2"},
 {s:"Wir nehmen ___ den Bus oder die Bahn.",o:["entweder","weder","sowohl"],why:"Festes Paar: entweder … oder.",lv:"B1"}],
 th:`<div class="tc df"><h3>1 · Die einfache Regel <small>A2</small></h3><p class="memo">Konnektoren verbinden Sätze. Frage zuerst: Wohin geht das Verb? <b>Position 0</b> (und, aber, oder, denn, sondern): normale Wortstellung. <b>Verb am Ende</b> (weil, dass, wenn, obwohl). <b>Erste Stelle</b> (deshalb, trotzdem, dann): Das Verb folgt sofort.</p><p class="tline">Merkhilfe für Position 0: ADUSO</p></div>
<div class="tc df"><h3>2 · Schritt für Schritt <small>A2–B1</small></h3><div class="rows"><div><span>1 Bedeutung</span><span>Grund → weil, denn · Gegensatz → aber, obwohl · Folge → deshalb</span></div><div><span>2 Position</span><span>weil: Verb am Ende · denn: Verb an zweiter Stelle · deshalb: Verb direkt danach</span></div><div><span>3 Aufschreiben</span><span>Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>. · …, <b>denn</b> ich <b>bin</b> krank. · <b>Deshalb bleibe</b> ich zu Hause.</span></div></div></div>
<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>B1–C1</small></h3><div class="rows"><div><span>aber · sondern</span><span>sondern folgt auf eine Verneinung: Ich komme nicht heute, sondern morgen.</span></div><div><span>obwohl · trotzdem</span><span>Obwohl es regnet, gehen wir. · Es regnet. Trotzdem gehen wir.</span></div><div><span>weil · da</span><span>da steht meist am Satzanfang: Da es regnet, bleiben wir hier.</span></div><div><span>wenn · falls</span><span>falls ist förmlicher und meint immer eine echte Möglichkeit.</span></div><div><span>gesprochen</span><span>Gesprochen hört man „weil ich bin müde“. Schreibe das Verb ans Ende.</span></div></div></div>
<div class="tc df"><h3>Drei Positionen</h3>${D("aber~k|ich~s|lerne~v","0-2a:0")}${D("weil~k|ich|Deutsch|lerne~v","0-3a:Ende")}${D("deshalb~k|lerne~v|ich~s","0-1a:2")}<div class="rows">
<div><span>Position 0</span><span><b>und, aber, oder, denn, sondern, doch</b> · Merkhilfe ADUSO</span></div>
<div><span>Verb am Ende</span><span><b>weil, dass, ob, wenn, als, obwohl, damit, bevor, nachdem, während, seit, bis, sobald</b> und W-Wörter in indirekten Fragen</span></div>
<div><span>Vorfeld</span><span><b>deshalb, deswegen, darum, trotzdem, dann, danach, außerdem, sonst, also</b></span></div></div></div>
<div class="tc df kzk rest"><h3>Satz korrigieren <small>B1</small></h3>
<details><summary>Ich lerne Deutsch, weil <s>ich wohne in Wien</s>.</summary><p class="lsg">Ich lerne Deutsch, weil ich in Wien <b>wohne</b>.<small>Nach weil geht das Verb ans Ende.</small></p></details>
<details><summary>Ich weiß, dass <s>er kommt heute</s>.</summary><p class="lsg">Ich weiß, dass er heute <b>kommt</b>.<small>Nach dass steht das Verb am Ende.</small></p></details>
<details><summary>Weil es regnet, <s>wir bleiben zu Hause</s>.</summary><p class="lsg">Weil es regnet, <b>bleiben wir</b> zu Hause.<small>Nebensatz zuerst: Nach dem Komma folgt sofort das Verb.</small></p></details>
<details><summary>Ich rufe dich an, wenn <s>ich habe Zeit</s>.</summary><p class="lsg">Ich rufe dich an, wenn ich Zeit <b>habe</b>.<small>wenn ist ein Nebensatz-Konnektor: Verb am Ende.</small></p></details>
<p class="tline">Erst fragen: Ist es ein Nebensatz? Dann steht das Verb am Ende.</p></div>
<div class="tc df"><h3>Paare, die man verwechselt</h3><div class="rows">
<div><span>weil / denn</span><span>gleiche Bedeutung: weil → Verb am Ende, denn → normale Wortstellung</span></div>
<div><span>deshalb / trotzdem</span><span>deshalb = Folge, trotzdem = gegen die Erwartung</span></div>
<div><span>obwohl / trotzdem</span><span>obwohl es regnet (Ende) · es regnet, trotzdem … (Vorfeld)</span></div>
<div><span>wenn / als</span><span>als = einmal in der Vergangenheit · wenn = Gegenwart, Zukunft, jedes Mal</span></div>
<div><span>ob / wenn</span><span>ob = indirekte Ja/Nein-Frage · wenn = Bedingung</span></div>
<div><span>damit / um … zu</span><span>anderes Subjekt → damit · gleiches Subjekt → um … zu</span></div></div></div>
<div class="tc df"><h3>Zweiteilige Konnektoren</h3><div class="rows">
<div><span>entweder … oder</span><span>Entweder ich komme heute, oder ich komme morgen.</span></div>
<div><span>weder … noch</span><span>Ich trinke weder Kaffee noch Tee.</span></div>
<div><span>sowohl … als auch</span><span>Ich spreche sowohl Deutsch als auch Englisch.</span></div>
<div><span>nicht nur … sondern auch</span><span>Sie zeichnet nicht nur, sondern sie malt auch.</span></div>
<div><span>zwar … aber</span><span>Das Haus ist zwar alt, aber schön.</span></div>
<div><span>je … desto</span><span>Je früher wir anfangen, desto besser.</span></div></div></div>
<div class="tc df"><h3>Zeit-Konnektoren</h3><div class="rows">
<div><span>während</span><span>gleichzeitig: Während ich zeichne, höre ich Musik.</span></div>
<div><span>bevor</span><span>vorher: Bevor ich reite, putze ich das Pferd.</span></div>
<div><span>nachdem</span><span>danach, eine Zeitstufe früher: Nachdem ich gegessen <b>hatte</b>, ging ich los.</span></div>
<div><span>seit · bis · sobald</span><span>Seit ich in Wien wohne … · Warte, bis ich komme. · Sobald der Plan fertig ist …</span></div></div></div>`};

/* ===== Zeitformen ===== */
const TLZ=`<div class="tlz"><div class="tlax"></div>${[["Plusquamperfekt","hatte gezeichnet","Vorvergangenheit","gestern, 7 Uhr"],["Präteritum","zeichnete","geschrieben","gestern, 9 Uhr"],["Perfekt","habe gezeichnet","gesprochen","heute, 10 Uhr"],["Präsens","zeichne","jetzt","14 Uhr"],["Futur I","werde zeichnen","Zukunft","morgen, 9 Uhr"],["Futur II","werde gezeichnet haben","fertig in der Zukunft","bis morgen, 18 Uhr"]].map(([a,b,c,d],i)=>'<div class="tlc'+(i===3?" now":"")+'"><b>'+a+'</b><span>ich '+b+'</span><small><span class="clk">'+d+'</span> · '+c+'</small></div>').join("")}</div>`;
GT.praes={name:"Präsens & Trennbare Verben",badge:"Präsens",tip:"du und er wechseln den Vokal (du fährst, er gibt); ich und wir nie. Eine betonte Vorsilbe geht ans Ende: ich rufe dich an.",src:["dudenk","dg20","dw"],
 lg:'<span><b class="wt v lgk">rufe</b> … <b class="wt v lgk">an</b> Satzklammer</span>',
 cards:[
 {b:"Endungen",st:ruleSt("mach-e · mach-st · mach-t",["ich mache","du machst","er macht","wir machen","ihr macht","sie machen"]),tx:"Sechs Personen, vier Endungen",gt:"wir, sie und Sie sehen aus wie der Infinitiv. er und ihr enden beide auf -t."},
 {b:"-est · -et",st:ruleSt("du arbeitest · er arbeitet",["du findest","er wartet","es regnet","du öffnest"]),tx:"Stamm auf -t oder -d: ein e einfügen",gt:"Auch nach Konsonant + m oder n: es regnet, du öffnest, er rechnet."},
 {b:"Vokalwechsel",st:ruleSt("e → i · e → ie · a → ä",["geben: du gibst","sehen: er sieht","fahren: du fährst","laufen: er läuft","nehmen: du nimmst"]),tx:"Viele starke Verben wechseln den Vokal",gt:"Nur bei du und er/sie/es. ich und wir behalten ihn: ich gebe, wir fahren."},
 {b:"sein · haben · werden",st:ruleSt("bin · hast · wird",["ich bin, du bist, er ist","ich habe, du hast, er hat","ich werde, du wirst, er wird","ich weiß, er weiß"]),tx:"Die unregelmäßigen Hilfsverben",gt:"wissen und die Modalverben haben bei ich und er keine Endung: ich weiß, er kann."},
 {b:"Trennbar",st:D("Ich~s|rufe~v|dich|morgen|an~v|.~p","1-4a:anrufen"),tx:"Trennbare Verben: Die Vorsilbe geht ans Ende",gt:"Noch eine Verbklammer. Betonte Vorsilben trennen sich: an-, auf-, aus-, ein-, mit-, vor-, zu-, zurück-, fern-.",say:"Ich rufe dich morgen an."},
 {b:"Untrennbar",st:ruleSt("be- · ver- · er- · ent- · zer- · ge- · miss-",["ich bezahle","ich verstehe","ich erkläre","ich entscheide"]),tx:"Diese Vorsilben trennen sich nie",gt:"Sie sind nie betont: be-ZAH-len. Betonte Vorsilben trennen sich: AN-rufen."},
 {b:"Nebensatz",st:D("Ich weiß,|dass~k|er|heute|ankommt~v|.~p","1-4a:zusammen am Ende"),tx:"Im Nebensatz bleibt das Verb in einem Stück",gt:"dass, weil, wenn … schicken es in einem Wort ans Ende. Mit zu: anzurufen, aufzustehen.",say:"Ich weiß, dass er heute ankommt."},
 {b:"Zukunft · seit",st:ruleSt("Morgen fahre ich nach Graz.",["Nächste Woche ziehe ich um.","Ich wohne seit 2005 in Wien."]),tx:"Präsens für die Zukunft und mit seit",gt:"Mit einer Zeitangabe ist das Präsens die normale Zukunft. seit + Präsens drückt aus, dass etwas noch andauert."}],
 q:[
 {s:"Du ___ sehr schnell. (sprechen)",o:["sprichst", "sprechst", "spricht"],why:"e → i bei du und er: du sprichst.",lv:"A1"},
 {s:"Er ___ jeden Tag mit dem Rad. (fahren)",o:["fährt", "fahrt", "fährst"],why:"a → ä bei du und er: er fährt.",lv:"A1"},
 {s:"Was ___ du am Wochenende? (machen)",o:["machst", "macht", "machest"],why:"du + -st: du machst.",lv:"A1"},
 {s:"Ich rufe dich heute Abend ___.",o:["an", "auf", "zu"],why:"anrufen ist trennbar: Die Vorsilbe geht ans Ende.",lv:"A1"},
 {s:"Wann kommt der Zug ___?",o:["an", "um", "aus"],why:"ankommen: Die Vorsilbe geht ans Ende.",lv:"A1"},
 {s:"Der Film fängt um acht Uhr ___.",o:["an", "auf", "ein"],why:"anfangen: fängt … an.",lv:"A2"},
 {s:"___ du mir bitte das Salz? (geben)",o:["Gibst", "Gebst", "Gibt"],why:"e → i: du gibst.",lv:"A1"},
 {s:"Er ___ die Zeitung. (lesen)",o:["liest", "lest", "lesst"],why:"e → ie: er liest.",lv:"A1"},
 {s:"Es ___ schon wieder. (regnen)",o:["regnet", "regnt", "regent"],why:"Der Stamm endet auf -n nach Konsonant: zusätzliches e, es regnet.",lv:"A1"},
 {s:"Du ___ zu viel. (arbeiten)",o:["arbeitest", "arbeitst", "arbeitet"],why:"Der Stamm endet auf -t: zusätzliches e, du arbeitest.",lv:"A1"},
 {s:"Ich ___ nicht, wo er wohnt. (wissen)",o:["weiß", "weiße", "wisse"],why:"wissen: ich weiß, ohne Endung.",lv:"A1"},
 {s:"Er ___ nicht, wo sie wohnt. (wissen)",o:["weiß", "weißt", "wisst"],why:"wissen: er weiß, auch ohne Endung.",lv:"A2"},
 {s:"___ ihr heute Abend Zeit? (haben)",o:["Habt", "Hat", "Habst"],why:"ihr + -t: ihr habt.",lv:"A1"},
 {s:"Du siehst heute müde ___.",o:["aus", "an", "um"],why:"aussehen: siehst … aus.",lv:"A2"},
 {s:"Ich ___ immer meinen Schlüssel. (vergessen)",o:["vergesse", "vergisse", "vergiss"],why:"Der Vokal wechselt nur bei du und er: ich vergesse, du vergisst.",lv:"A2"},
 {s:"Wir ___ um sieben Uhr auf. (aufstehen)",o:["stehen", "steht", "stehn"],why:"wir: dieselbe Form wie der Infinitiv.",lv:"A1"},
 {s:"Ich weiß, dass er heute ___.",o:["ankommt", "kommt an", "an kommt"],why:"Im dass-Satz bleibt das trennbare Verb am Ende zusammen.",lv:"B1"},
 {s:"Ich ___ die Rechnung. (bezahlen)",o:["bezahle", "zahle be", "be zahle"],why:"be- trennt sich nie.",lv:"A2"},
 {s:"Ich ___ das nicht. (verstehen)",o:["verstehe", "stehe ver", "verstehst"],why:"ver- trennt sich nie.",lv:"A2"},
 {s:"Räumst du heute dein Zimmer ___?",o:["auf", "an", "aus"],why:"aufräumen: räumst … auf.",lv:"A2"},
 {s:"Sie steht jeden Morgen um sechs ___.",o:["auf", "an", "ab"],why:"aufstehen: steht … auf.",lv:"A1"},
 {s:"Er ___ einen Kaffee. (nehmen)",o:["nimmt", "nehmt", "nimt"],why:"nehmen ist unregelmäßig: du nimmst, er nimmt.",lv:"A1"},
 {s:"Was ___ du? (essen)",o:["isst", "esst", "ist"],why:"e → i: du isst (ist gehört zu sein).",lv:"A1"},
 {s:"Wohin ___ du? (laufen)",o:["läufst", "laufst", "läuft"],why:"au → äu: du läufst.",lv:"A2"},
 {s:"Ich ___ seit zehn Jahren in Wien. (wohnen)",o:["wohne", "habe gewohnt", "wohnte"],why:"seit + Präsens für etwas, das noch andauert.",lv:"B1"},
 {s:"Morgen ___ ich nach Salzburg. (fahren)",o:["fahre", "fuhr", "gefahren"],why:"Präsens mit Zeitangabe für die Zukunft.",lv:"A2"},
 {s:"Ich hoffe, dich bald ___.",o:["anzurufen", "zu anrufen", "anrufen zu"],why:"Trennbares Verb + zu: zu steht in der Mitte.",lv:"B1"},
 {s:"Ziehst du den Mantel ___? Es ist kalt.",o:["an", "um", "ab"],why:"anziehen: ziehst … an.",lv:"A2"},
 {s:"Sie ___ ihm beim Umzug. (helfen)",o:["hilft", "helft", "hilfst"],why:"e → i: sie hilft.",lv:"A2"},
 {s:"Der Zug ___ pünktlich ab. (fahren)",o:["fährt", "fahrt", "fahren"],why:"abfahren: er fährt … ab.",lv:"A2"},
 {s:"Du ___ das Fenster. (öffnen)",o:["öffnest", "öffnst", "öffnet"],why:"Nach -fn kommt ein zusätzliches e: du öffnest.",lv:"B1"},
 {s:"Er ___ Lehrer. (werden)",o:["wird", "werdet", "wirdt"],why:"werden: du wirst, er wird.",lv:"A2"},
 {s:"Ich lade dich zum Essen ___.",o:["ein", "an", "auf"],why:"einladen: lade … ein.",lv:"A2"},
 {s:"Wir kaufen heute im Supermarkt ___.",o:["ein", "an", "zu"],why:"einkaufen: kaufen … ein.",lv:"A1"},
 {s:"Der Übersetzer ___ den Text ins Englische. (übersetzen)",o:["übersetzt", "setzt über", "übersetzen"],why:"übersetzen (in eine andere Sprache) ist nicht trennbar: Die Betonung liegt auf -setz-.",lv:"B2"}],
 th:`<div class="tc df"><h3>1 · Die einfache Regel <small>A1</small></h3><p class="memo">Präsens: Verbstamm + Endung. <b>ich -e · du -st · er -t · wir -en · ihr -t · sie -en</b>. Das Verb steht an zweiter Stelle.</p><p class="tline">Ich mache. · Du machst. · Heute mache ich Pause.</p></div>
<div class="tc df"><h3>2 · Schritt für Schritt <small>A1</small></h3><div class="rows"><div><span>1 Infinitiv</span><span>machen</span></div><div><span>2 Stamm</span><span>mach-</span></div><div><span>3 Endung</span><span>ich mache · du machst · er macht</span></div><div><span>4 Position</span><span>Heute <b>mache</b> ich Pause.</span></div></div></div>
<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>A2–B1</small></h3><div class="rows"><div><span>Vokalwechsel</span><span>du gibst, er gibt (e → i) · du fährst, er fährt (a → ä)</span></div><div><span>Stamm auf -t, -d</span><span>du arbeitest, er arbeitet (zusätzliches -e-)</span></div><div><span>Stamm auf -s, -ß, -z</span><span>du heißt, du reist</span></div><div><span>sein · haben</span><span>ich bin, du bist, er ist · ich habe, du hast, er hat</span></div><div><span>Zukunft</span><span>Morgen fahre ich nach Graz. = Das Präsens kann Zukunft bedeuten.</span></div></div></div>
<div class="tc df"><h3>Endungen <small>A1</small></h3><div class="nt" style="--nc:4.6em repeat(4,minmax(0,1fr))"><div class="hd"><span></span><span>machen</span><span>arbeiten</span><span>sein</span><span>haben</span></div>
<div><span class="g">ich</span><span>mache</span><span>arbeite</span><span>bin</span><span>habe</span></div>
<div><span class="g">du</span><span>machst</span><span>arbeitest</span><span>bist</span><span>hast</span></div>
<div><span class="g">er · sie · es</span><span>macht</span><span>arbeitet</span><span>ist</span><span>hat</span></div>
<div><span class="g">wir</span><span>machen</span><span>arbeiten</span><span>sind</span><span>haben</span></div>
<div><span class="g">ihr</span><span>macht</span><span>arbeitet</span><span>seid</span><span>habt</span></div>
<div><span class="g">sie · Sie</span><span>machen</span><span>arbeiten</span><span>sind</span><span>haben</span></div></div>
<p class="tline">Ein Stamm auf -t oder -d (arbeiten, finden) bekommt bei du, er und ihr ein zusätzliches e. Stamm auf -s, -ß, -z: bei du kommt nur -t dazu (du heißt, du sitzt).</p></div>
<div class="tc df"><h3>Vokalwechsel <small>A1–A2</small></h3><div class="rows">
<div><span>e → i</span><span>geben, helfen, nehmen, sprechen, treffen, vergessen, essen: du gibst, er hilft</span></div>
<div><span>e → ie</span><span>sehen, lesen, empfehlen, stehlen: du siehst, er liest</span></div>
<div><span>a → ä</span><span>fahren, schlafen, tragen, waschen, fallen, halten, laden, anfangen: du fährst</span></div>
<div><span>au → äu</span><span>laufen: du läufst · o → ö: stoßen: er stößt</span></div></div>
<p class="tline">Nur du und er/sie/es wechseln. Der Imperativ folgt: gib!, nimm!, lies! (aber fahr!).</p></div>
<div class="tc df"><h3>Trennbar oder nicht? <small>A2–B2</small></h3><div class="rows">
<div><span>trennbar</span><span>betonte Vorsilbe: an-, auf-, aus-, ab-, bei-, ein-, mit-, nach-, vor-, weg-, zu-, zurück-, fern-, statt-</span></div>
<div><span>untrennbar</span><span>unbetonte Vorsilbe: be-, emp-, ent-, er-, ge-, miss-, ver-, zer-</span></div>
<div><span>beides</span><span>durch-, über-, um-, unter-, wieder-: Die Betonung entscheidet. Er setzt ans andere Ufer über (mit der Fähre) · Er übersetzt den Text.</span></div></div></div>
<div class="tc df"><h3>Wo steht die Vorsilbe? <small>A2–B1</small></h3><div class="rows">
<div><span>Hauptsatz</span><span>am Ende: Ich <b>rufe</b> dich morgen <b>an</b>.</span></div>
<div><span>Nebensatz</span><span>zusammen am Ende: …, weil ich dich morgen <b>anrufe</b>.</span></div>
<div><span>mit Modalverb</span><span>Infinitiv in einem Stück: Ich muss dich <b>anrufen</b>.</span></div>
<div><span>zu + Infinitiv</span><span>zu in der Mitte: Ich vergesse nie, dich <b>anzurufen</b>.</span></div>
<div><span>Perfekt</span><span>ge in der Mitte: Ich habe dich <b>angerufen</b>.</span></div></div></div>
<div class="tc df"><h3>Wofür das Präsens? <small>A2–B1</small></h3><div class="rows">
<div><span>jetzt</span><span>Ich zeichne gerade. (Deutsch hat keine -ing-Form)</span></div>
<div><span>Zukunft</span><span>Morgen fahre ich nach Graz.</span></div>
<div><span>seit</span><span>Ich wohne seit 2005 in Wien. (Es dauert noch an.)</span></div>
<div><span>immer</span><span>Wasser kocht bei 100 Grad. (allgemein gültig)</span></div></div></div>
<div class="tc df"><h3>Warum? trennt sich die Vorsilbe <small>A2</small></h3><p class="memo">Trennbare Vorsilben werden <b>betont</b> und verhalten sich wie ein eigenes Wort. Sie bilden mit dem Verb eine Klammer: Das Verb steht an Platz 2, die Vorsilbe geht ans Ende. Bei untrennbaren Verben liegt die Betonung auf dem Verb, und nichts trennt sich.</p><p class="tline">Ich <b>rufe</b> dich morgen <b>an</b>. (ánrufen) · Ich verstehe dich. (verstéhen)</p></div>`};

