/* ===== zu + Infinitiv (30 Oct) ===== */
GT.zuinf={name:"zu + Infinitiv",badge:"zu + Infinitiv",tip:"Nach Modalverben, werden, lassen und sehen / hören: kein zu. Trennbare Verben nehmen zu in der Mitte: anzurufen.",src:["grammis","dg20","lingolia"],
 lg:'<span><b class="wt v lgk">Verb</b> Infinitiv</span><span><b class="wt k lgk">um</b> Konnektor</span>',
 cards:[
 {b:"zu + Infinitiv",st:D("Ich~s|habe~v|keine Zeit,|den Plan~a|zu zeichnen~v|.~p","3-4a:Infinitivsatz"),tx:"zu + Infinitiv steht am Ende",gt:"Nach vielen Nomen (Zeit, Lust, Angst), Adjektiven (es ist schwer) und Verben (versuchen, vergessen, anfangen): <b>zu</b> + Infinitiv am Ende des Satzes.",say:"Ich habe keine Zeit, den Plan zu zeichnen."},
 {b:"Trennbar",st:D("Vergiss~v|nicht,|mich|anzurufen~v|!~p"),tx:"zu steht im trennbaren Verb",gt:"anrufen → an<b>zu</b>rufen, aufstehen → auf<b>zu</b>stehen. In einem Wort geschrieben.",say:"Vergiss nicht, mich anzurufen!"},
 {b:"ohne zu",st:D("Ich~s|muss~v|morgen|arbeiten~v|.~p","1-3a:kein zu"),tx:"Kein zu nach Modalverben",gt:"Kein zu nach Modalverben, werden, lassen, bleiben, gehen und Verben der Wahrnehmung: Ich <b>höre</b> ihn singen. Ich <b>lasse</b> das Auto reparieren.",say:"Ich muss morgen arbeiten."},
 {b:"um … zu",st:D("Ich~s|lerne~v|Deutsch,|um~k|in Wien|zu arbeiten~v|.~p","3-5b:um … zu"),tx:"um … zu = Zweck",gt:"Zweck, gleiches Subjekt in beiden Sätzen. Verschiedene Subjekte → <b>damit</b>: Ich spreche langsam, damit alle mich verstehen.",say:"Ich lerne Deutsch, um in Wien zu arbeiten."},
 {b:"ohne · statt",st:D("Er~s|ging,~v|ohne~k|ein Wort|zu sagen~v|.~p","2-4b:ohne … zu"),tx:"ohne … zu · statt … zu",gt:"<b>ohne … zu</b> = ohne dass man etwas tut. <b>(an)statt … zu</b> = anstelle einer Handlung. Wo das Englische -ing benutzt, steht im Deutschen zu + Infinitiv.",say:"Er ging, ohne ein Wort zu sagen."},
 {b:"haben · sein zu",st:D("Die Rechnung~s|ist~v|sofort|zu bezahlen~v|.~p","1-3a:muss bezahlt werden"),tx:"sein zu = muss / kann getan werden",gt:"<b>Ich habe zu arbeiten</b> = ich muss arbeiten. <b>Das ist zu bezahlen</b> = es muss bezahlt werden (Passiv). <b>Das ist leicht zu lösen</b> = es lässt sich leicht lösen. Typisch für Formulare und amtliche Briefe.",say:"Die Rechnung ist sofort zu bezahlen."},
 {b:"Vergangenheit",st:D("Er~s|behauptet,~v|ihn~a|gesehen zu haben~v|.~p","1-3a:früher als behauptet"),tx:"gesehen zu haben (C1)",gt:"Liegt die Handlung vor dem Hauptverb: Partizip II + <b>zu haben / zu sein</b>. Passiv: <b>gefragt zu werden</b>, <b>gefragt worden zu sein</b>.",say:"Er behauptet, ihn gesehen zu haben."},
 {b:"scheinen",st:D("Sie~s|scheint~v|müde|zu sein~v|.~p","1-3a:scheinen … zu"),tx:"scheinen, pflegen, versprechen",gt:"<b>Sie scheint müde zu sein</b> = sie wirkt müde. Außerdem: Er pflegt früh aufzustehen (er tut das gewöhnlich), Das verspricht spannend zu werden.",say:"Sie scheint müde zu sein."}],
 q:[
 {s:"Ich habe keine Lust, heute ___.",o:["zu kochen","kochen","zu gekocht"],why:"keine Lust + zu + Infinitiv.",lv:"A2"},
 {s:"Vergiss nicht, mich ___!",o:["anzurufen","zu anrufen","anrufen"],why:"Trennbares Verb: zu steht in der Mitte – anzurufen.",lv:"A2"},
 {s:"Ich muss morgen früh ___.",o:["aufstehen","aufzustehen","zu aufstehen"],why:"Nach einem Modalverb: kein zu.",lv:"A2"},
 {s:"Es ist nicht leicht, Deutsch ___.",o:["zu lernen","lernen","lernen zu"],why:"es ist leicht / schwer + zu + Infinitiv.",lv:"A2"},
 {s:"Hast du Zeit, mir ___?",o:["zu helfen","helfen","zu geholfen"],why:"Zeit haben + zu + Infinitiv.",lv:"A2"},
 {s:"Ich lerne Deutsch, ___ in Wien zu arbeiten.",o:["um","damit","für"],why:"Zweck, gleiches Subjekt: um … zu.",lv:"B1"},
 {s:"Ich spreche langsam, ___ alle mich verstehen.",o:["damit","um","dass zu"],why:"Zwei Subjekte (ich / alle): damit.",lv:"B1"},
 {s:"Er hat das Büro verlassen, ___ ein Wort zu sagen.",o:["ohne","um","damit"],why:"ohne … zu = etwas nicht tun.",lv:"B1"},
 {s:"___ selbst zu kochen, bestellt er jeden Abend Pizza.",o:["Statt","Ohne","Um"],why:"statt … zu = anstelle einer Handlung.",lv:"B1"},
 {s:"Ich höre ihn im Garten ___.",o:["singen","zu singen","gesungen"],why:"Wahrnehmungsverben (hören, sehen): kein zu.",lv:"B1"},
 {s:"Wir haben vor, im Sommer nach Triest ___.",o:["zu fahren","fahren","gefahren"],why:"vorhaben + zu + Infinitiv.",lv:"B1"},
 {s:"Er hat vergessen, die Tür ___.",o:["abzuschließen","zu abschließen","abschließen"],why:"abschließen → abzuschließen.",lv:"B1"},
 {s:"Ich lasse mein Fahrrad ___.",o:["reparieren","zu reparieren","repariert"],why:"lassen + Infinitiv ohne zu.",lv:"B1"},
 {s:"Die Rechnung ist innerhalb von 14 Tagen ___.",o:["zu bezahlen","bezahlt zu","zu bezahlt"],why:"sein + zu + Infinitiv = muss bezahlt werden.",lv:"B2"},
 {s:"Seine Handschrift ist kaum ___.",o:["zu lesen","lesen","gelesen zu"],why:"sein zu mit kaum = kann kaum gelesen werden.",lv:"B2"},
 {s:"Sie scheint die Antwort nicht ___.",o:["zu kennen","kennen","gekannt"],why:"scheinen + zu + Infinitiv.",lv:"B2"},
 {s:"Ich habe heute noch viel ___.",o:["zu tun","tun","getan"],why:"haben + zu = müssen.",lv:"B2"},
 {s:"Es ist mir endlich gelungen, den Fehler ___.",o:["zu finden","finden","gefunden"],why:"es gelingt mir + zu + Infinitiv.",lv:"B2"},
 {s:"Ich freue mich ___, dich bald wiederzusehen.",o:["darauf","damit","dafür"],why:"sich freuen auf → darauf, … zu (Zukunft). Für etwas Vergangenes: darüber.",lv:"B2"},
 {s:"Anstatt die Ursache ___, beschuldigte er das Team.",o:["zu untersuchen","untersuchen","untersucht zu"],why:"anstatt … zu + Infinitiv.",lv:"B2"},
 {s:"Er pflegt jeden Morgen eine Stunde ___.",o:["spazieren zu gehen","zu spazieren gehen","spazieren gehen"],why:"pflegen + zu (= tut es gewöhnlich). zu steht vor dem letzten Verb.",lv:"B2"},
 {s:"Er behauptet, den Mann nie ___.",o:["gesehen zu haben","zu sehen haben","gesehen haben zu"],why:"Frühere Handlung: Partizip II + zu haben.",lv:"C1"},
 {s:"Sie bedauert, so früh ___.",o:["gegangen zu sein","gegangen zu haben","zu gehen sein"],why:"gehen steht mit sein: gegangen zu sein.",lv:"C1"},
 {s:"Er scheint den Termin ___.",o:["vergessen zu haben","zu vergessen haben","vergessen haben zu"],why:"scheinen + Infinitiv Perfekt: vergessen zu haben.",lv:"C1"},
 {s:"Ohne gefragt ___, gab er seine Meinung ab.",o:["worden zu sein","geworden zu sein","zu worden sein"],why:"Passiv, frühere Handlung: gefragt worden zu sein.",lv:"C1"},
 {s:"Er besteht darauf, sofort ___ zu werden.",o:["informiert","informieren","informiert worden"],why:"Infinitiv Passiv: informiert zu werden.",lv:"C1"},
 {s:"Die Risiken sind nicht ___ unterschätzen.",o:["zu","um zu","für"],why:"sein + zu = dürfen nicht unterschätzt werden.",lv:"C1"}],
 th:`<div class="tc df"><h3>1 · Die einfache Regel <small>B1</small></h3><p class="memo">Nach vielen Verben und Ausdrücken steht der Infinitiv <b>mit zu</b>: <b>Ich versuche, früh aufzustehen.</b> Nach Modalverben steht er <b>ohne zu</b>.</p><p class="tline">Ich habe vergessen, dich anzurufen.</p></div>
<div class="tc df"><h3>2 · Schritt für Schritt <small>B1</small></h3><div class="rows"><div><span>1 Hauptsatz</span><span>Ich habe vergessen,</span></div><div><span>2 Komma</span><span>Komma vor dem zu-Satz (meist)</span></div><div><span>3 zu + Infinitiv</span><span>dich anzurufen</span></div><div><span>4 Trennbar</span><span>zu steht zwischen Vorsilbe und Verb: an<b>zu</b>rufen</span></div></div></div>
<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>B2</small></h3><div class="rows"><div><span>um … zu</span><span>Ich lerne, um die Prüfung zu bestehen (Zweck).</span></div><div><span>ohne … zu</span><span>Er geht, ohne zu grüßen.</span></div><div><span>statt … zu</span><span>Sie liest, statt zu schlafen.</span></div><div><span>Ohne zu</span><span>nach Modalverben, lassen, gehen, bleiben, sehen und hören: Ich muss gehen.</span></div></div></div>
<div class="tc df"><h3>zu oder nicht? <small>A2–B1</small></h3><p class="tline">zu nach vielen Nomen, Adjektiven und Verben – nie nach Modalverben.</p>
<div class="nt" style="--nc:8.6em minmax(0,1fr)"><div class="hd"><span>nach …</span><span>Beispiel</span></div>
<div><span class="k">mit zu</span><span>Ich habe keine Zeit, das <b>zu</b> lesen.</span></div>
<div><span>Nomen: Lust, Zeit, Angst</span><span>Ich habe Lust, <b>zu</b> tanzen.</span></div>
<div><span>es ist + Adjektiv</span><span>Es ist schwer, das <b>zu</b> erklären.</span></div>
<div><span>Verben: versuchen, vergessen, anfangen, vorhaben</span><span>Ich versuche, pünktlich <b>zu</b> sein.</span></div>
<div><span class="g">ohne zu</span><span>Ich muss arbeiten.</span></div>
<div><span>Modalverben, werden</span><span>Er wird kommen.</span></div>
<div><span>lassen, bleiben, gehen</span><span>Ich lasse das Auto reparieren.</span></div>
<div><span>sehen, hören, fühlen</span><span>Ich höre ihn singen.</span></div></div>
<p class="tline">Trennbare Verben: an<b>zu</b>rufen, auf<b>zu</b>stehen – ein Wort.</p></div>
<div class="tc df"><h3>um · ohne · statt <small>B1</small></h3><p class="tline">Zweck, ohne, statt – alle mit zu am Ende.</p>${D("Ich~s|lerne~v|Deutsch,|um~k|in Wien|zu arbeiten~v|.~p","3-5b:um … zu")}
<div class="nt" style="--nc:5.6em minmax(0,1fr)"><div class="hd"><span>Konnektor</span><span>Beispiel</span></div>
<div><span class="k">um … zu</span><span>Ich spare, <b>um</b> ein Pferd <b>zu</b> kaufen.</span></div>
<div><span class="k">damit</span><span>Ich spare, <b>damit</b> meine Kinder studieren können.</span></div>
<div><span class="k">ohne … zu</span><span>Er ging, <b>ohne</b> zu grüßen.</span></div>
<div><span class="k">statt … zu</span><span><b>Statt</b> zu lernen, schläft er.</span></div></div>
<p class="tline">um … zu nur mit demselben Subjekt. Zwei Subjekte → damit.</p></div>
<div class="tc df"><h3>Mehr Formen <small>B2–C1</small></h3><p class="tline">haben zu, sein zu, scheinen zu, Infinitiv Perfekt und Passiv.</p>
<div class="nt" style="--nc:7.4em minmax(0,1fr)"><div class="hd"><span>Form</span><span>Beispiel</span></div>
<div><span>haben zu = müssen</span><span>Ich <b>habe</b> noch viel <b>zu</b> tun.</span></div>
<div><span>sein zu = muss / kann + Passiv</span><span>Der Antrag <b>ist</b> bis Montag ein<b>zu</b>reichen.</span></div>
<div><span>scheinen zu</span><span>Er <b>scheint</b> krank <b>zu</b> sein.</span></div>
<div><span>Vergangenheit</span><span>Er behauptet, sie gesehen <b>zu haben</b>.</span></div>
<div><span>Passiv</span><span>Sie hofft, gewählt <b>zu werden</b>.</span></div>
<div><span>Passiv · früher</span><span>…, ohne gefragt <b>worden zu sein</b>.</span></div></div></div>`};

/* ===== more B2 / C1 questions for existing topics (30 Oct) ===== */
GT.konn.q.push(
 {s:"Je länger ich warte, ___ nervöser werde ich.",o:["desto","als","so"],why:"je + Komparativ …, desto + Komparativ.",lv:"B2"},
 {s:"Das Projekt war teuer; ___ hat es sich gelohnt.",o:["dennoch","obwohl","sondern"],why:"dennoch = trotzdem: steht auf Position 1, das Verb folgt.",lv:"B2"},
 {s:"Er spricht so leise, ___ ihn niemand versteht.",o:["dass","damit","weil"],why:"so … dass: die Folge, Verb am Ende.",lv:"B2"},
 {s:"Die Mieten steigen, ___ die Löhne stagnieren.",o:["während","nachdem","damit"],why:"während kann auch einen Gegensatz ausdrücken (wohingegen), nicht nur Zeit.",lv:"B2"},
 {s:"Kaum ___ er angekommen, klingelte das Telefon. (sein)",o:["war","hatte","ist"],why:"Kaum + Verb auf Position 2 (Plusquamperfekt): kaum war er angekommen.",lv:"C1"},
 {s:"Wir fahren morgen, ___ es nicht regnet.",o:["sofern","sodass","damit"],why:"sofern = vorausgesetzt, dass.",lv:"C1"},
 {s:"Ich bleibe zu Hause, ___ ich ohnehin müde bin.",o:["zumal","sodass","obgleich"],why:"zumal = vor allem weil; nennt einen zweiten Grund.",lv:"C1"});
GT.rel.q.push(
 {s:"Die Stadt, ___ ich komme, liegt am Meer.",o:["aus der","in der","die"],why:"kommen aus + Dativ, feminin: aus der (oder woher).",lv:"B2"},
 {s:"Er hat den Termin verpasst, ___ mich sehr ärgert.",o:["was","das","der"],why:"Bezieht sich auf den ganzen Satz: was.",lv:"B2"},
 {s:"Die Kinder, ___ Eltern arbeiten, essen in der Schule.",o:["deren","dessen","denen"],why:"Besitzer im Plural: deren.",lv:"B2"},
 {s:"Die Leute, mit ___ ich arbeite, sind sehr freundlich.",o:["denen","den","deren"],why:"mit + Dativ Plural: denen.",lv:"B2"},
 {s:"Wer viel arbeitet, ___ braucht Pausen.",o:["der","den","dem"],why:"wer …, der …: der ist das Subjekt von braucht.",lv:"C1"},
 {s:"Wem das nicht gefällt, ___ kann gehen.",o:["der","dem","den"],why:"Der zweite Satz braucht ein Subjekt: der (wem gehört nur zu gefällt).",lv:"C1"},
 {s:"Das Haus, in ___ Garten eine alte Linde steht, gehört meiner Tante.",o:["dessen","deren","dem"],why:"in + dessen Garten: das Haus ist sächlich, also dessen.",lv:"C1"},
 {s:"Die Frage, über ___ Antwort wir lange gestritten haben, bleibt offen.",o:["deren","dessen","die"],why:"die Frage ist feminin: deren Antwort.",lv:"C1"});
GT.k2.q.push(
 {s:"Wenn er doch nur endlich ___! (kommen)",o:["käme","kam","kommt"],why:"Wunsch: Konjunktiv II käme (mit Umlaut).",lv:"B2"},
 {s:"Ohne deine Hilfe ___ ich das nie geschafft. (haben)",o:["hätte","habe","würde"],why:"Unwirklich in der Vergangenheit: hätte + Partizip II.",lv:"B2"},
 {s:"Das ___ nicht nötig gewesen. (sein)",o:["wäre","hätte","würde"],why:"sein steht mit wäre: wäre … gewesen.",lv:"B2"},
 {s:"Ich ___ gern gekommen, aber ich war krank. (sein)",o:["wäre","hätte","würde"],why:"kommen steht mit sein: wäre gekommen.",lv:"B2"},
 {s:"Es wäre besser gewesen, wenn du früher gefragt ___. (haben)",o:["hättest","hast","wärst"],why:"fragen steht mit haben: hättest gefragt.",lv:"B2"},
 {s:"Fast ___ ich den Zug verpasst. (haben)",o:["hätte","habe","wäre"],why:"fast + Konjunktiv II: Es wäre beinahe passiert, ist aber nicht passiert.",lv:"C1"},
 {s:"Sie ist zu müde, als dass sie noch arbeiten ___. (können)",o:["könnte","kann","konnte"],why:"zu …, als dass + Konjunktiv II.",lv:"C1"});

WHY.modal=["ich kann, er kann","Präterito-Präsentia","Warum hat er kann kein -t?","Die meisten Modalverben sind alte Vergangenheitsformen mit Gegenwartsbedeutung: „ich habe gelernt“ wurde zu „ich kann“. Eine Vergangenheitsform hat bei er keine Endung (er kam), also haben auch er kann, er muss keine. Das Englische hat dieselbe Spur behalten: he can, he must – kein -s."];
WHY.zuinf=["zi nemanne","Althochdeutsch, um 800","Wozu braucht das Deutsche zu?","Das Althochdeutsche konnte den Infinitiv wie ein Nomen beugen: Nach zi („zu“) bekam er eine Dativendung – zi nemanne, „zum Nehmen“. Die Endung schwand, zu blieb. Das Altenglische tat dasselbe: tō nimanne. Darum verhält sich zu noch ein wenig wie eine Präposition: Es zeigt auf ein Ziel oder eine Aufgabe."];
const whyCard=([sq,sx,tx,gt])=>({b:"Warum?",st:'<div class="story"><span class="sk">Warum?</span><p class="sq">'+sq+'</p><p class="sx">'+sx+'</p><p class="sb">'+gt+'</p></div>',tx,gt:"Weiter → zu den Regeln.",say:sq+". "+gt});
Object.keys(WHY).forEach(k=>{const c=whyCard(WHY[k]);if(GT[k])GT[k].cards.unshift(c);else({art:ART_CARDS,fall:FALL_CARDS,gen:GEN_CARDS,adj:ADJ_CARDS})[k].unshift(c);});
Object.keys(GT).forEach(k=>{SRC[k]=GT[k].src;TH[k]=()=>GT[k].th+srcCard(k);});
GT.perf.cards.unshift(tpxCard('t'));GT.praet.cards.unshift(tpxCard('t'));FALL_CARDS.unshift(tpxCard('k'));
const LG={fall:'<span class="lgc nom">Nom</span><span class="lgc akk">Akk</span><span class="lgc dat">Dat</span><span class="lgc gen">Gen</span>',adj:'<span><b class="lgx">-e/-er/-es</b> Merkzellen</span><span><b class="lgx en">-en</b> überall sonst</span>',art:'<span><b>der</b> · <b>die</b> · <b>das</b></span>',pron:'<span class="lgc nom">Nominativ</span><span class="lgc akk">Akkusativ</span><span class="lgc dat">Dativ</span>',gen:'<span class="lgc gen">Genitiv: des · der</span>'};
function render(){clearTimeout(MC&&MC.tm);
  if(mode==="theo"){if(T==="write"){renderWrite();$("theo").scrollTop=0;return;}if(T==="lueck"){renderLueck();$("theo").scrollTop=0;return;}if(T==="sehen"){renderSehen();$("theo").scrollTop=0;return;}theoGallery();$("theo").scrollTop=0;return;}
  if(mode==="game"&&T!=="satz"){mcRender();return;}
  if(GT[T]){cardsLearn(GT[T].cards,GT[T].lg);return;}
  ({satz:mode==="learn"?sbLearn:sbGame,prep:prLearn,art:()=>cardsLearn(ART_CARDS,LG.art),pron:()=>cardsLearn(PRON_CARDS,LG.pron),gen:()=>cardsLearn(GEN_CARDS,LG.gen),fall:()=>cardsLearn(FALL_CARDS.concat(PRON_CARDS),LG.fall),adj:()=>cardsLearn(ADJ_CARDS,LG.adj)})[T]();}
function cardsLearn(cards,lg){$("lg").innerHTML=lg;const c=cards[idx%cards.length];
  $("stage").innerHTML=c.st;$("stage").onclick=null;$("bd").textContent=c.b;$("ct").textContent=(idx%cards.length+1)+" / "+cards.length;
  $("cardbody").innerHTML='<p id="tx">'+c.tx+'</p><p id="gt">'+c.gt+'</p>';arcsSoon($("stage"));
  setBtns("btns1",[btn("bZ","← Zurück","",()=>{idx=(idx-1+cards.length)%cards.length;render()}),btn("bW","Weiter →","primary",()=>{idx=(idx+1)%cards.length;render()})]);
  setBtns("btns2",[btn("bH","Anhören","",()=>speak(c.say||(c.st+" "+c.tx).replace(/<[^>]+>/g," "))),btn("bG","Zum Spiel","",()=>setMode("game"))]);}

/* ---------- own words + stars (Artikel) ---------- */
function ownList(){return store.own||[];}
function ownHTML(){return '<div class="tc df"><h3>Eigene Wörter <small>'+ownList().length+'</small></h3><p class="tline">Füge Nomen hinzu, die dir bei der Arbeit oder im Stall begegnen. Sie kommen ins Spiel.</p><div class="own"><select id="owa" aria-label="Artikel"><option>der</option><option>die</option><option>das</option></select><input id="own" lang="de" placeholder="Nomen" aria-label="Nomen"><input id="owe" placeholder="English" aria-label="English"><button id="owb" class="primary" aria-label="Hinzufügen">+</button></div><div class="rows">'+ownList().map((w,i)=>'<div><span>'+esc(w[0])+' '+esc(w[1])+'</span><span>'+esc(w[2]||"")+' <button class="del" data-i="'+i+'" aria-label="Löschen">×</button></span></div>').join("")+'</div></div>';}
function bindOwn(){const b=$("owb");if(!b)return;b.onclick=()=>{let n=$("own").value.trim();if(!n){$("own").focus();return;}n=n.charAt(0).toUpperCase()+n.slice(1);
  store.own=ownList().concat([[$("owa").value,n,$("owe").value.trim(),""]]);save();refreshTheo();};
  document.querySelectorAll(".del").forEach(d=>d.onclick=()=>{store.own=ownList().filter((_,i)=>i!==+d.dataset.i);save();refreshTheo();});}
const starred=n=>(store.stars||[]).includes(n);
function toggleStar(n){const s=store.stars||[];store.stars=s.includes(n)?s.filter(x=>x!==n):s.concat([n]);save();const b=$("star");if(b){b.classList.toggle("on",starred(n));b.textContent=starred(n)?"★":"☆";}}



/* ---------- Text prüfen: a writing task, checked with LanguageTool (public service), with a rough language mark ---------- */
const WTASKS=[
 {id:"a1a",lv:"A1",min:25,t:"Karte aus dem Urlaub",p:"Sie sind im Urlaub. Schreiben Sie Ihrem Freund eine Karte: Wo sind Sie? Wie ist das Wetter? Was machen Sie?"},
 {id:"a2a",lv:"A2",min:40,t:"Einladung zur Party",p:"Sie haben Geburtstag. Schreiben Sie eine Einladung: Wann und wo ist die Party? Was sollen die Gäste mitbringen? Bitten Sie um eine Antwort."},
 {id:"b1a",lv:"B1",min:80,t:"E-Mail an die Nachbarin",p:"Sie ziehen bald um. Schreiben Sie Ihrer Nachbarin eine E-Mail: Sie verabschieden sich, laden sie zu einem kleinen Fest ein und fragen, ob sie Möbel brauchen kann."},
 {id:"b1b",lv:"B1",min:80,t:"Brief an die Kursleiterin",p:"Sie können nächste Woche nicht zum Deutschkurs kommen. Schreiben Sie der Kursleiterin: warum Sie nicht kommen können, was Sie nachholen möchten und eine Frage zum nächsten Termin."},
 {id:"b2a",lv:"B2",min:150,t:"Leserbrief",p:"In Ihrer Stadt soll ein Parkplatz zu einem kleinen Park werden. Schreiben Sie einen Leserbrief: Ihre Meinung, zwei Argumente und ein Vorschlag."},
 {id:"b2b",lv:"B2",min:150,t:"Beschwerde",p:"Sie haben online einen Tisch bestellt. Er kam beschädigt an, und der Kundendienst antwortet nicht. Schreiben Sie eine Beschwerde: Was ist passiert, was haben Sie versucht, was verlangen Sie?"},
 {id:"c1a",lv:"C1",min:250,t:"Stellungnahme",p:"Sollte es ein gesetzliches Recht auf Homeoffice geben? Schreiben Sie eine Stellungnahme: Position, Argumente, ein Gegenargument und Ihr Fazit."},
 {id:"c1b",lv:"C1",min:250,t:"Bericht",p:"Beschreiben Sie ein Bauprojekt in Ihrer Stadt (gebaut oder geplant): Ausgangslage, Entwurf, Probleme und Ihre Bewertung."},
 {id:"a4",lv:"Frei",min:400,t:"Eine A4-Seite (ca. 400–500 Wörter)",p:"Schreiben Sie über ein Thema Ihrer Wahl oder fügen Sie einen Text ein, den Sie schon geschrieben haben. Eine einzeilig beschriebene A4-Seite hat etwa 400 bis 500 Wörter (Schätzung)."},
 {id:"free",lv:"Frei",min:0,t:"Eigener Text, beliebig lang",p:"Fügen Sie einen Text ein, den Sie schon geschrieben haben, oder schreiben Sie hier. Kurze Texte sind auch in Ordnung."}];
const WS={lv:"B1",id:"b1a"};
const WLEN={A1:"ÖSD A1: ab 25 Wörter ohne Abzug",A2:"ÖSD A2: ab 40 Wörter ohne Abzug",B1:"B1: unsere Annahme, die ÖSD-Zahl ist nicht geprüft",B2:"B2: unsere Annahme, die ÖSD-Zahl ist nicht geprüft",C1:"ÖSD C1: ab 250 Wörter, darunter gibt es Abzüge",Frei:"A4-Seite: Schätzung"};
const WTOP=[[/KASUS|CASE|DATIV|AKKUSATIV|GENITIV|DE_AGREEMENT|DAT_|AKK_/i,"fall","Fälle"],[/ARTIKEL|DET_|ARTICLE/i,"art","Artikel"],[/ADJ|ENDUNG/i,"adj","Adjektivendungen"],[/KONJUNKTIV|K2|SUBJUNCT/i,"k2","Konjunktiv II"],[/PRAEP|PREP/i,"prep","Präpositionen"],[/KOMMA|COMMA|SATZBAU|VERB_|WORDORDER|WORD_ORDER|NEBENSATZ/i,"satz","Satzbau"],[/PASSIV/i,"pass","Passiv"],[/PERFEKT|PARTIZIP|TENSE|PRAET/i,"perf","Zeitformen"],[/PRONOM/i,"pron","Pronomen"]];
function wTopic(m){const r=m.rule||{},k=(r.id||"")+" "+((r.category||{}).id||"")+" "+(r.issueType||"");const x=WTOP.find(a=>a[0].test(k));return x||null;}
function wSents(txt){const re=/[^.!?\n]*[.!?]+["“”)]*|[^.!?\n]+/g,o=[];let m;while((m=re.exec(txt))){const raw=m[0],t=raw.replace(/^\s+/,""),off=m.index+raw.length-t.length,tr=t.replace(/\s+$/,"");if(!tr)continue;
    if(o.length&&/^[a-zäöüß0-9]/.test(tr)){const p=o[o.length-1];p.len=off+tr.length-p.off;continue;}
    o.push({off:off,len:tr.length});}return o;}
const wWords=t=>t.split(/\s+/).filter(w=>/[A-Za-zÄÖÜäöüß]/.test(w)).length;
/* ---------- Lückentext: whole texts with gaps, written for this app. Gap = {Antwort/Alternative|Grundform|Schwierigkeit 1 leicht · 2 mittel · 3 schwer|Erklärung}. Aim per text: about 50 % schwer, 20 % mittel, 30 % leicht ---------- */
const LT=[
{id:"a1a",lv:"A1",t:"Mein Tag in Wien",x:`Ich heiße Lena und {wohne|wohnen|1|Verb mit „ich“: Endung -e.} in Wien. Jeden Morgen {stehe|aufstehen|3|Trennbares Verb: ich stehe … auf – die Vorsilbe „auf“ steht am Satzende.} ich um sechs Uhr auf. Zuerst trinke ich {einen|ein|3|Akkusativ maskulin: der Kaffee → Ich trinke einen Kaffee.} Kaffee. Dann fahre ich mit {dem|der|3|„mit“ + Dativ: der Bus → mit dem Bus.} Bus zur Arbeit.

Ich arbeite in {einem|ein|3|„in“ + Dativ, Frage „wo?“: das Büro → in einem Büro.} Büro. Meine Kollegin {heißt|heißen|1|sie → Endung -t.} Sara. Sie {spricht|sprechen|2|Vokalwechsel e → i: ich spreche, du sprichst, sie spricht.} drei Sprachen. Mittags essen wir zusammen.

Am Abend {kann|können|2|Modalverb: ich kann, du kannst, er kann (ohne Endung).} ich nicht kochen, ich bin zu müde. Ich {habe|haben|1|ich habe.} {keine|kein|3|Verneinung eines Nomens mit „kein“. Lust ist feminin → keine Lust.} Lust. Also bestellen wir eine Pizza. Mein Freund {isst|essen|2|essen: du isst, er isst (e → i).} gern Pizza mit Pilzen. Und du? Was {machst|machen|1|du → Endung -st.} du am Abend?`},
{id:"a1b",lv:"A1",t:"Am Naschmarkt",x:`„Grüß Gott! Was {darf|dürfen|3|Modalverb dürfen: es darf. „Was darf es sein?“ ist die feste Frage im Geschäft.} es sein?“, fragt der Verkäufer am Naschmarkt.

„Ich {nehme|nehmen|2|nehmen: ich nehme, du nimmst, er nimmt.} ein Kilo Tomaten und {den|der|3|Akkusativ maskulin: der Käse → Ich nehme den Käse.} Käse da vorne.“

„Das {macht|machen|1|das/es → Endung -t.} zwölf Euro.“ Ich {gebe|geben|2|geben: ich gebe, du gibst, er gibt.} {ihm|er|3|Dativ von „er“: Wem gebe ich das Geld? – Ihm.} zwanzig Euro.

Dann kaufe ich noch Blumen für {meine|mein|3|„für“ + Akkusativ, feminin: die Mutter → für meine Mutter.} Mutter. Sie {hat|haben|1|haben ist unregelmäßig: sie hat.} morgen Geburtstag. Um elf Uhr {treffe|treffen|2|ich treffe (du triffst, er trifft).} ich {meinen|mein|3|Akkusativ maskulin: der Bruder → Ich treffe meinen Bruder.} Bruder im Café. Wir {trinken|trinken|1|wir → Endung -en.} einen Kaffee und {essen|essen|1|wir essen.} Kuchen.`},
{id:"a1c",lv:"A1",t:"Eine E-Mail aus Graz",x:`Lieber Tom,

wie {geht|gehen|1|„Wie geht es dir?“ – es geht.} es dir? Ich bin jetzt in Graz. Die Stadt ist klein, aber sehr schön. Ich {wohne|wohnen|1|ich → Endung -e.} bei {einer|eine|3|„bei“ + Dativ, feminin: die Familie → bei einer Familie.} Familie. Die Familie hat zwei Kinder und {einen|ein|3|„haben“ + Akkusativ, maskulin: der Hund → einen Hund.} Hund. Der Hund heißt Max und {schläft|schlafen|2|Vokalwechsel a → ä: du schläfst, er schläft.} immer auf dem Sofa.

Morgens {fängt|anfangen|3|anfangen: er fängt … an (a → ä, die Vorsilbe steht am Ende).} mein Kurs um neun Uhr an. Meine Lehrerin ist sehr nett, aber sie {spricht|sprechen|2|Vokalwechsel e → i.} sehr schnell.

Am Wochenende {will|wollen|2|Modalverb: ich will, du willst, er will.} ich nach Wien fahren. {Hast|haben|1|du hast.} du Zeit? Dann {können|können|2|wir können – der Infinitiv „gehen“ steht am Ende.} wir zusammen ins Museum gehen.

Ich {freue|sich freuen|3|„sich freuen auf“: ich freue mich.} mich auf {deine|dein|3|„auf“ + Akkusativ, feminin: die Antwort → auf deine Antwort.} Antwort!

Viele Grüße
Anna`},
{id:"a2a",lv:"A2",t:"Ein Wochenende am Neusiedler See",x:`Letztes Wochenende {sind|sein|1|Perfekt mit „sein“ bei Bewegung von A nach B: wir sind gefahren.} wir an den Neusiedler See {gefahren|fahren|1|fahren – fuhr – ist gefahren.}. Wir haben in {einem|ein|3|„in“ + Dativ, Frage „wo?“: das Hotel → in einem kleinen Hotel.} kleinen Hotel {übernachtet|übernachten|3|„übernachten“ ist untrennbar: kein ge- → übernachtet.}.

Am Samstag war das Wetter {besser|gut|3|gut – besser – am besten (unregelmäßig).} als am Freitag, deshalb {haben|haben|2|Nach „deshalb“ auf Position 1 kommt sofort das Verb: deshalb haben wir …} wir ein Boot gemietet. Mein Bruder ist ins Wasser {gesprungen|springen|3|springen – sprang – ist gesprungen (unregelmäßig, mit sein).}, obwohl das Wasser noch sehr kalt {war|sein|2|„obwohl“-Satz: das Verb steht am Ende; Präteritum von sein: war.}.

Am Abend haben wir bei einem Heurigen gegessen. Ich habe {meiner|meine|3|Dativ feminin: Wem? – meiner Schwester.} Schwester ein Glas Wein {bestellt|bestellen|2|Verben mit be- haben kein ge-: bestellt.}. Sie hat gesagt, dass der Wein sehr gut {schmeckt|schmecken|2|„dass“-Satz: das Verb steht am Ende.}.

Am Sonntag sind wir mit {dem|das|1|„mit“ + Dativ: das Rad → mit dem Rad.} Rad um den See gefahren. Weil wir so viel gefahren {sind|sein|3|„weil“-Satz: das Hilfsverb steht am Ende; fahren → Perfekt mit sein.}, war ich am Abend sehr müde. Ich {freue|sich freuen|1|ich freue mich.} mich schon auf den nächsten Ausflug.`},
{id:"a2b",lv:"A2",t:"Beim Arzt",x:`Seit drei Tagen {habe|haben|1|ich habe.} ich Halsschmerzen. Deshalb {bin|sein|3|„gehen“ bildet das Perfekt mit sein; nach „deshalb“ steht das Verb auf Position 2.} ich heute zum Arzt {gegangen|gehen|2|gehen – ging – ist gegangen.}. Im Wartezimmer {saßen|sitzen|3|Präteritum von sitzen: ich saß, sie saßen.} schon viele Leute.

Nach einer Stunde hat die Ärztin mich {aufgerufen|aufrufen|3|Trennbares Verb: auf-ge-rufen.}. Sie hat {mir|ich|3|Dativ von „ich“: Wem hat sie in den Hals geschaut? – mir.} in den Hals geschaut und gesagt: „Sie {müssen|müssen|1|Sie (höflich) → müssen.} viel Tee trinken und im Bett bleiben.“ Dann hat sie mir ein Rezept {gegeben|geben|1|geben – gab – gegeben.}.

Ich {soll|sollen|2|„sollen“: eine andere Person (die Ärztin) sagt, was ich tun muss.} die Tabletten dreimal am Tag nehmen. Danach habe ich die Medikamente in der Apotheke {abgeholt|abholen|3|Trennbares Verb: ab-ge-holt.}.

Morgen {kann|können|1|ich kann.} ich nicht arbeiten, deshalb rufe ich {meinen|mein|3|„anrufen“ + Akkusativ, maskulin: der Chef → meinen Chef.} Chef an. Ich hoffe, dass ich bald wieder gesund {bin|sein|2|„dass“-Satz: das Verb steht am Ende.}.`},
{id:"a2c",lv:"A2",t:"Die neue Wohnung",x:`Im März {sind|sein|1|„umziehen“ bildet das Perfekt mit sein.} wir in eine neue Wohnung {umgezogen|umziehen|3|Trennbar: um-ge-zogen (ziehen – zog – gezogen).}. Die alte Wohnung war {kleiner|klein|2|Komparativ: klein → kleiner.} und {dunkler|dunkel|3|Komparativ von dunkel: dunkler – das e in -el fällt weg.}. Jetzt haben wir einen Balkon, und das Wohnzimmer ist fast so groß {wie||2|Gleich groß: so … wie. Nicht gleich: größer als.} die ganze alte Wohnung.

Meine Freunde haben {uns|wir|3|„helfen“ + Dativ: Wem helfen sie? – uns.} beim Umzug geholfen. Wir haben das Sofa in {den|der|3|„in“ + Akkusativ, Frage „wohin?“: der Stock → in den dritten Stock.} dritten Stock {getragen|tragen|2|tragen – trug – getragen.}, denn es gibt leider keinen Lift. Am Abend {haben|haben|1|wir haben … bestellt.} wir Pizza bestellt, weil niemand mehr kochen {wollte|wollen|3|Präteritum von wollen: wollte; im „weil“-Satz am Ende.}.

Jetzt fehlt nur noch {ein|ein|2|Hier ist der Schrank das Subjekt → Nominativ: ein Schrank.} Schrank für das Schlafzimmer. Am Samstag fahren wir ins Möbelhaus. Ich freue mich, dass wir jetzt so schön {wohnen|wohnen|1|„dass“-Satz: das Verb steht am Ende.}.`},
{id:"b1a",lv:"B1",t:"Brief an die Hausverwaltung",x:`Sehr geehrte Damen und Herren,

ich wohne {seit||1|Zeitraum bis jetzt: seit + Dativ (seit zwei Jahren).} zwei Jahren in der Wohnung Nummer 12 und {wende|sich wenden|3|„sich wenden an“ + Akkusativ: ich wende mich an Sie.} mich heute mit {einer||3|„mit“ + Dativ, feminin: die Bitte → mit einer Bitte.} Bitte an Sie. Seit Anfang Oktober funktioniert die Heizung nicht mehr richtig. Ich habe schon zweimal {beim||2|bei + dem = beim (Dativ).} Hausmeister angerufen, {der||3|Relativpronomen, Nominativ maskulin: der Hausmeister – der …} mir versprochen hat, sich darum zu kümmern. Leider ist bis heute nichts {passiert|passieren|2|passieren – ist passiert (mit sein; Verben auf -ieren ohne ge-).}.

In der Wohnung ist es so kalt, {dass||2|Folge: so …, dass …} ich abends mit Mütze und Schal am Schreibtisch sitze. Wenn die Heizung nicht bald repariert {wird|werden|3|Passiv Präsens: wird + Partizip II (wird repariert).}, werde ich die Miete mindern müssen.

Ich {wäre|sein|3|Höfliche Bitte mit Konjunktiv II: Ich wäre Ihnen dankbar, wenn …} Ihnen dankbar, wenn Sie {sich||2|„sich kümmern um“: reflexiv – Sie kümmern sich.} so schnell wie möglich um die Reparatur kümmern {könnten|können|3|Konjunktiv II von können: könnten (höflich); im „wenn“-Satz am Ende.}. Am Wochenende {können|können|1|Sie können.} Sie mich jederzeit erreichen.

Mit freundlich{en||1|Feste Grußformel: mit freundlichen Grüßen (Dativ Plural ohne Artikel → -en).} Grüßen
Martin Berger`},
{id:"b1b",lv:"B1",t:"Das Wiener Kaffeehaus",x:`Das Wiener Kaffeehaus hat eine lange Tradition. Der Legende nach {brachten|bringen|3|bringen – brachte – gebracht (unregelmäßig); Plural: brachten.} die Osmanen nach der Belagerung von 1683 Kaffeebohnen nach Wien. Ob das stimmt, {weiß|wissen|2|wissen ist unregelmäßig: ich weiß, er weiß.} niemand genau.

Sicher ist: {Im||2|in + dem = im (Zeitpunkt).} 19. Jahrhundert {wurden|werden|3|Passiv Präteritum: wurden + Partizip II (wurden eröffnet).} in Wien Hunderte Kaffeehäuser eröffnet. Viele Künstler, {die||3|Relativpronomen, Nominativ Plural: die Künstler – die …} kein Geld für eine warme Wohnung hatten, saßen {den||3|Zeitangabe ohne Präposition steht im Akkusativ: den ganzen Tag.} ganzen Tag im Café. Dort {konnten|können|2|Präteritum von können: konnten (ohne Umlaut).} sie lesen, schreiben und diskutieren. Für den Preis {eines||3|Genitiv maskulin: der Kaffee → der Preis eines kleinen Kaffees.} kleinen Kaffees {durfte|dürfen|2|Präteritum von dürfen: durfte.} man stundenlang bleiben. Bis heute bringt der Kellner zu jedem Kaffee {ein||1|Akkusativ neutral: das Glas → ein Glas.} Glas Wasser.

Heute kommen nicht nur Wiener, sondern {auch||1|nicht nur …, sondern auch …} viele Touristen. Seit 2011 steht die Wiener Kaffeehauskultur auf der österreichischen Liste des immateriellen Kulturerbes der UNESCO. Wenn ich mehr Zeit {hätte|haben|3|Irrealer Wunsch: Konjunktiv II von haben → hätte.}, würde ich jeden Tag ins Café {gehen|gehen|1|würde + Infinitiv am Ende.}.`},
{id:"b1c",lv:"B1",t:"Homeoffice – Fluch oder Segen?",x:`Seit {der|die|2|„seit“ + Dativ, feminin: die Pandemie → seit der Pandemie.} Pandemie arbeiten viele Menschen von zu Hause aus. Für manche {ist|sein|1|das → ist.} das ein Traum, für {andere|ander-|3|„für“ + Akkusativ Plural: für andere (Menschen).} eher ein Albtraum.

Ein großer Vorteil ist, dass man keine Zeit im Verkehr {verliert|verlieren|2|„dass“-Satz: das Verb steht am Ende; man → -t.}. Außerdem kann man sich die Arbeitszeit {freier|frei|3|Komparativ als Adverb: frei → freier (ohne Endung).} einteilen. Auf der anderen Seite fehlt vielen der Kontakt zu {den|die|3|„zu“ + Dativ Plural: die Kollegen → zu den Kollegen.} Kollegen. Wer allein am Küchentisch sitzt, {fühlt|sich fühlen|2|Nach dem „wer“-Satz folgt der Hauptsatz mit dem Verb zuerst: fühlt sich …} sich schnell einsam.

Mein Chef hat vorgeschlagen, zwei Tage pro Woche im Büro {zu arbeiten|arbeiten|3|Nach „vorschlagen“ folgt ein Infinitivsatz mit „zu“: … zu arbeiten.}. Ich finde diese Lösung gut, {weil/da||1|Grund: weil (das Verb steht am Ende).} ich so das Beste aus beiden Welten {habe|haben|2|„weil“-Satz: das Verb steht am Ende.}. Wenn ich jeden Tag zu Hause bleiben {müsste|müssen|3|Irreale Bedingung: Konjunktiv II von müssen → müsste; das Modalverb steht am Ende.}, würde mir die Decke auf den Kopf {fallen|fallen|1|würde + Infinitiv.}.`},
{id:"b2a",lv:"B2",t:"Wer schreibt, bleibt",x:`Immer mehr Schulen {verzichten|verzichten|2|„verzichten auf“ + Akkusativ; hier: darauf, … zu …} darauf, Kindern eine verbundene Schreibschrift beizubringen. Kritiker warnen jedoch, dass dadurch eine wichtige Kulturtechnik verloren gehen {könnte|können|3|Möglichkeit/Vermutung: Konjunktiv II von können am Ende des Nebensatzes.}.

{Einigen|einige|3|„zufolge“ steht nach dem Nomen und verlangt den Dativ: einigen Studien zufolge.} Studien zufolge {werden|werden|3|Passiv Präsens Plural: Inhalte werden … behalten.} handschriftlich notierte Inhalte besser behalten als getippte. Das liegt {daran||3|„liegen an“ + Nebensatz → Pronominaladverb: Das liegt daran, dass …}, dass das Gehirn beim Schreiben mit der Hand stärker {gefordert|fordern|2|Passiv: wird + Partizip II (gefordert).} wird. {Je||1|je + Komparativ …, desto/umso + Komparativ …} langsamer man schreibt, {desto/umso||2|„je …, desto …“: der zweite Teil beginnt mit desto (oder umso).} gründlicher denkt man nach.

Befürworter der Digitalisierung halten dem entgegen, dass Kinder ohnehin den größten Teil {ihres|ihr|3|Genitiv neutral (das Leben): der Teil ihres Lebens (Possessiv + -es, Nomen + -s).} Lebens am Bildschirm verbringen {werden|werden|1|Futur I: werden + Infinitiv.}. Statt Schönschrift {zu üben|üben|2|„statt … zu“ + Infinitiv.}, sollten sie lieber lernen, schnell und fehlerfrei {zu tippen|tippen|1|„lernen“ + zu + Infinitiv.}. Vermutlich wird es auf eine Kombination aus {beidem|beide|3|„aus“ + Dativ; für zwei Dinge als Ganzes: beidem.} hinauslaufen.`},
{id:"b2b",lv:"B2",t:"Der Donauradweg",x:`Der Donauradweg {gehört|gehören|1|gehören zu + Dativ: er gehört zu …} zu den beliebtesten Radwegen Europas. Die {meisten|meist-|3|Superlativ von „viel“ als Artikelwort: die meisten Radfahrer.} Radfahrer starten in Passau und fahren flussabwärts bis Wien, {wofür||3|Relativsatz mit „für + was“ → wofür (bezieht sich auf die ganze Fahrt).} sie meist eine Woche brauchen. Die Strecke ist flach und gut {ausgeschildert|ausschildern|3|Partizip II eines trennbaren Verbs: aus-ge-schildert.}, sodass sie auch für Familien mit Kindern geeignet ist.

Besonders reizvoll ist die Wachau, {deren||3|Relativpronomen im Genitiv, feminin: die Wachau → deren Weinberge.} Weinberge und Klöster seit 2000 zum UNESCO-Welterbe {gehören|gehören|1|Relativsatz: das Verb steht am Ende; Plural → gehören.}. Wer {sich||1|„sich interessieren für“: reflexiv.} nicht nur für Natur, sondern auch für Geschichte interessiert, sollte in Melk Halt machen. Die im 18. Jahrhundert {erbaute|erbauen|3|Partizipialattribut: die … erbaute Abtei (Partizip II + Adjektivendung -e).} Benediktinerabtei thront hoch über der Donau.

Übernachten kann man in Pensionen, {die||2|Relativpronomen, Nominativ Plural: die Pensionen – die …} sich auf Radfahrer spezialisiert haben. Viele bieten einen Gepäcktransport an, sodass man sein Gepäck nicht selbst {zu tragen|tragen|3|„nicht brauchen + zu + Infinitiv“ = nicht müssen: … nicht selbst zu tragen braucht.} braucht. Allerdings {sollte|sollen|2|Ratschlag: Konjunktiv II von sollen.} man in der Hochsaison früh reservieren, {da/weil||2|Grund: da (wie „weil“) – das Verb steht am Ende.} viele Unterkünfte schnell ausgebucht {sind|sein|1|Plural → sind; am Satzende.}.`},
{id:"b2c",lv:"B2",t:"Hitze in der Stadt",x:`In einem Interview mit einer Wiener Zeitung {erklärte|erklären|1|Präteritum im Bericht: erklärte.} die Stadtplanerin Maria Huber, die Stadt {müsse|müssen|3|Indirekte Rede: Konjunktiv I von müssen → sie müsse.} sich auf heiß{ere||2|Komparativ + Endung ohne Artikel, Akkusativ Plural: heißere Sommer.} Sommer vorbereiten. Es {sei|sein|2|Indirekte Rede: Konjunktiv I von sein → es sei.} wissenschaftlich belegt, dass die Zahl der Hitzetage in {den||1|„in“ + Dativ Plural (Zeit): in den letzten Jahrzehnten.} letzten Jahrzehnten deutlich {gestiegen|steigen|1|steigen – stieg – ist gestiegen.} sei.

Deshalb {würden|werden|3|Konjunktiv I „sie werden“ sieht aus wie der Indikativ → Ersatzform Konjunktiv II: würden.} in den kommenden Jahren Hunderte Bäume gepflanzt. Besonders wichtig {seien|sein|3|Konjunktiv I Plural von sein: seien.} Grünflächen in dicht bebauten Bezirken, {in denen|in + Relativpronomen|3|Relativsatz mit Präposition: in + Dativ Plural → in denen.} es kaum Parks gebe.

Auf die Frage, {ob||1|Indirekte Ja/Nein-Frage: ob.} die geplanten Maßnahmen ausreichten, antwortete Huber, man {habe|haben|2|Konjunktiv I von haben: man habe.} keine Wahl. Wenn man jetzt nicht {handle/handele|handeln|3|Konjunktiv I von handeln: man handle (bei -eln fällt oft ein e weg).}, {werde|werden|2|Konjunktiv I von werden (3. Person Singular): werde.} es in zwanzig Jahren zu spät sein.`},
{id:"c1a",lv:"C1",t:"Sprachpurismus",x:`Angesichts {des||3|„angesichts“ verlangt den Genitiv: der Einfluss → angesichts des zunehmenden Einflusses.} zunehmenden Einflusses des Englischen warnen Sprachkritiker seit Jahren {vor||1|„warnen vor“ + Dativ.} einem Verfall der deutschen Sprache. Ihre Sorge ist keineswegs neu: Bereits {im||1|in + dem = im (Zeitpunkt).} 17. Jahrhundert {setzten|setzen|2|„sich einsetzen für“; Präteritum Plural: setzten … ein.} sich Sprachgesellschaften für die Reinheit des Deutschen ein.

Die Bemühungen, Fremdwörter durch deutsche Neubildungen zu ersetzen, waren allerdings nur teilweise von Erfolg {gekrönt|krönen|3|Feste Wendung: von Erfolg gekrönt sein (= erfolgreich sein).}. Während sich Wörter wie „Leidenschaft“ oder „Verfasser“ {durchgesetzt|durchsetzen|2|„sich durchsetzen“: trennbar → durch-ge-setzt.} haben, wurden andere Vorschläge belächelt und {gerieten|geraten|3|Präteritum von geraten: gerieten (in Vergessenheit geraten).} rasch in Vergessenheit.

Die meisten Sprachwissenschaftler halten die Aufregung {für||1|„etwas für übertrieben halten“: halten für.} übertrieben. Sprachen {seien|sein|2|Indirekte Rede: Konjunktiv I Plural von sein → seien.}, so ihr Argument, keine abgeschlossenen Systeme, sondern {unterlägen|unterliegen|3|Konjunktiv I „sie unterliegen“ = Indikativ → Ersatzform Konjunktiv II: unterlägen.} einem ständigen Wandel. Entlehnungen verrieten weniger über den Zustand einer Sprache als über die Lebenswelt {ihrer||3|Genitiv Plural: die Sprecher → die Lebenswelt ihrer Sprecher.} Sprecher. Zudem {lässt|lassen|3|Passiversatz: „sich lassen“ + Infinitiv = kann … werden.} sich beobachten, dass viele Anglizismen nach kurzer Zeit wieder verschwinden.

Ob man Wörter wie „downloaden“ nun begrüßt oder ablehnt – {ungeachtet|trotz|3|„ungeachtet“ (+ Genitiv) bedeutet „trotz“, gehobener Stil.} aller Debatten entscheiden letztlich die Sprecher selbst, welche Wörter bleiben.`},
{id:"c1b",lv:"C1",t:"Die Viertagewoche",x:`Die Forderung {nach||2|„die Forderung nach“ + Dativ.} einer Viertagewoche bei vollem Lohnausgleich {stößt|stoßen|3|„auf Kritik stoßen“: es stößt (o → ö).} bei vielen Arbeitgebern auf heftige Kritik. Befürworter verweisen hingegen {auf||2|„verweisen auf“ + Akkusativ.} Pilotprojekte, in {deren||3|Relativpronomen im Genitiv Plural: in deren Verlauf (= im Verlauf dieser Projekte).} Verlauf die Produktivität nicht gesunken, sondern sogar gestiegen {sei|sein|3|Indirekte Rede: Konjunktiv I von sein → sei.}. Die Beschäftigten {seien|sein|2|Konjunktiv I Plural: seien.} seltener krank und zufriedener mit ihrer Arbeit.

Kritiker geben jedoch zu bedenken, dass sich die Ergebnisse kleiner Studien nicht ohne Weiteres auf die gesamte Wirtschaft {übertragen|übertragen|2|„sich übertragen lassen“: lassen + Infinitiv.} lassen. Gerade in der Pflege, in der ohnehin akuter Personalmangel {herrscht|herrschen|2|„Mangel herrscht“; im Relativsatz am Ende.}, sei eine Verkürzung der Arbeitszeit kaum {umsetzbar|umsetzen|3|Adjektiv auf -bar = kann … werden (Passiversatz): umsetzbar.}.

Ungeachtet {dessen||3|Genitiv des Demonstrativpronomens „das“: ungeachtet dessen (= trotzdem).} experimentieren immer mehr Unternehmen mit flexiblen Modellen. Es bleibt abzuwarten, {inwiefern/inwieweit||3|Indirekter Fragesatz: inwiefern / inwieweit = in welchem Maß.} sich die Viertagewoche flächendeckend durchsetzen {wird|werden|1|Futur I: wird + Infinitiv, im Nebensatz am Ende.}. Fest {steht|stehen|1|„fest steht“ = sicher ist.} jedoch: Die Debatte um die Arbeitszeit ist noch lange nicht {beendet|beenden|1|Partizip II: beendet (kein ge- bei be-).}.`},
{id:"c1c",lv:"C1",t:"Das Burgtheater",x:`Das 1888 an der Ringstraße {eröffnete|eröffnen|3|Erweitertes Partizipialattribut: das … eröffnete Gebäude (Partizip II + Adjektivendung -e).} Gebäude des Burgtheaters zählt {zu||1|„zählen zu“ + Dativ.} den bedeutendsten Bühnen des deutschsprachigen Raums. Die Institution selbst ist jedoch wesentlich älter: Sie {geht|zurückgehen|2|„zurückgehen auf“: sie geht … zurück.} auf ein 1741 von Maria Theresia {gegründetes|gründen|3|Partizipialattribut nach „ein“, neutral: ein … gegründetes Theater.} Theater am Michaelerplatz zurück. Unter Joseph II. {wurde|werden|2|Passiv Präteritum: wurde … erhoben.} es 1776 zum „Teutschen Nationaltheater“ erhoben.

Im Zweiten Weltkrieg schwer {beschädigt|beschädigen|2|Partizipialkonstruktion: (Weil es) schwer beschädigt (war), …}, konnte das Haus erst 1955 wiedereröffnet werden. Bis heute {gilt||3|„gelten als“: es gilt als (e → i, unregelmäßig).} ein Engagement an der „Burg“ als Höhepunkt {einer||3|Genitiv feminin: die Laufbahn → der Höhepunkt einer Laufbahn.} schauspielerischen Laufbahn.

Nicht selten {sorgen|sorgen|1|Plural (Inszenierungen) → sorgen.} Inszenierungen für Kontroversen: So löste Thomas Bernhards „Heldenplatz“ 1988 einen der größten Theaterskandale der Zweiten Republik {aus||3|Trennbares Verb „auslösen“: löste … aus.}. Die von zahlreichen Touristen {besuchten|besuchen|3|Partizipialattribut im Plural: die … besuchten Stiegenhäuser.} Stiegenhäuser mit Deckengemälden des jungen Gustav Klimt {können|können|1|Plural → können.} im Rahmen von Führungen besichtigt werden.`},
{id:"a1d",lv:"A1",t:"Meine Familie",x:`Das {ist||1|sein: das ist.} meine Familie. Mein Vater {heißt|heißen|1|er → Endung -t.} Peter, meine Mutter heißt Anna. Ich {habe|haben|1|ich habe.} {einen|ein|3|Akkusativ maskulin: der Bruder → Ich habe einen Bruder.} Bruder und eine Schwester. Mein Bruder {ist|sein|1|er ist.} zwölf Jahre alt. Er {liest|lesen|2|lesen: du liest, er liest (e → ie).} gern Comics. Meine Schwester {fährt|fahren|2|fahren: du fährst, sie fährt (a → ä).} jeden Tag mit dem Rad zur Schule.

Wir {wohnen|wohnen|1|wir → Endung -en.} in einer Wohnung in Salzburg. Die Wohnung hat drei Zimmer und {einen|ein|3|Akkusativ maskulin: der Balkon → einen Balkon.} Balkon. Am Sonntag {besuchen|besuchen|1|wir → Endung -en.} wir {unsere|unser|3|Akkusativ Plural: die Großeltern → unsere Großeltern.} Großeltern. Oma kocht immer Knödel. Ich {mag|mögen|3|mögen: ich mag, du magst, er mag (unregelmäßig).} Knödel sehr! Mein Opa {spielt|spielen|1|er → Endung -t.} mit {mir|ich|3|„mit“ + Dativ: ich → mir.} Karten.`},
{id:"a1e",lv:"A1",t:"Im Café",x:`„Guten Tag! Was {möchten|mögen|3|Höflich fragen: Sie möchten (möchte-Form von mögen).} Sie?“ – „Ich {hätte|haben|3|Höflich bestellen: Ich hätte gern … (Konjunktiv II von haben).} gern einen Tee und {ein|ein|2|das Wasser → ein Wasser: Akkusativ neutral ohne Endung.} Wasser.“

Meine Freundin Mia kommt auch. Sie {nimmt|nehmen|2|nehmen: du nimmst, sie nimmt.} einen Kaffee und ein Stück Kuchen. Der Kuchen {ist||1|er ist.} sehr gut. Wir {sitzen|sitzen|1|wir → Endung -en.} am Fenster und {sprechen|sprechen|1|wir sprechen: bei „wir“ kein Vokalwechsel.} über {den|der|3|„über“ + Akkusativ: der Urlaub → über den Urlaub.} Urlaub. Mia {fliegt|fliegen|1|sie → Endung -t.} im Sommer nach Spanien.

Dann {zahlen|zahlen|1|wir → Endung -en.} wir. „Zusammen oder getrennt?“, fragt die Kellnerin. „Getrennt, bitte.“ Ich {bezahle|bezahlen|2|ich → Endung -e.} sieben Euro. Mia {gibt|geben|3|geben: du gibst, sie gibt (e → i).} der Kellnerin ein Trinkgeld. Morgen {treffen|treffen|1|wir → Endung -en.} wir {uns|wir|3|Reflexivpronomen: wir treffen uns.} wieder.`},
{id:"a2d",lv:"A2",t:"Mit dem Zug nach Zürich",x:`Letzten Freitag {bin|sein|3|Perfekt mit „sein“ bei Bewegung: ich bin gefahren.} ich mit dem Zug nach Zürich {gefahren|fahren|2|Partizip II von fahren: gefahren.}. Der Zug {ist|sein|2|abfahren bildet das Perfekt mit sein.} pünktlich um acht Uhr {abgefahren|abfahren|3|Trennbares Verb im Partizip II: ab-ge-fahren.}. Ich {habe|haben|2|lesen bildet das Perfekt mit haben.} ein Buch gelesen und aus dem Fenster {geschaut|schauen|1|Regelmäßiges Verb: ge- … -t.}. Die Landschaft war wunderschön: Berge, Seen und kleine Dörfer.

In Zürich {hat|haben|2|abholen bildet das Perfekt mit haben.} mich meine Kusine am Bahnhof abgeholt. Wir {sind|sein|2|gehen bildet das Perfekt mit sein.} zuerst an den See gegangen. Das Wetter war schön, {deshalb/darum/deswegen||3|Folge im Hauptsatz: deshalb + Verb auf Platz 2.} haben wir draußen gegessen. Am Abend {waren|sein|2|Präteritum von sein: wir waren.} wir im Kino. Der Film {hat|haben|1|gefallen bildet das Perfekt mit haben.} mir gut gefallen.

Am Sonntag bin ich wieder nach Hause gefahren. Ich {war|sein|1|Präteritum: ich war.} müde, aber glücklich. Nächstes Jahr {möchte|mögen|3|Wunsch: ich möchte (möchte-Form von mögen).} ich {länger|lang|3|Komparativ mit Umlaut: lang → länger.} bleiben.`},
{id:"a2e",lv:"A2",t:"Ein Geburtstagsfest",x:`Am Samstag {feiert|feiern|1|sie → Endung -t.} meine Freundin Clara ihren dreißigsten Geburtstag. Sie hat {mich|ich|3|Akkusativ von ich: Sie hat mich eingeladen.} und zwanzig andere Leute eingeladen. Ich {weiß|wissen|3|wissen: ich weiß, du weißt, er weiß (unregelmäßig).} noch nicht, was ich {ihr|sie|3|Dativ von sie: Wem schenke ich etwas? – Ihr.} schenken soll. Vielleicht kaufe ich ein Buch, {weil||3|Grund im Nebensatz: weil … Verb am Ende.} sie gern {liest|lesen|2|Im Nebensatz steht das Verb am Ende: weil sie gern liest.}. Oder ich schenke ihr {einen|ein|3|Akkusativ maskulin: der Gutschein → einen Gutschein.} Gutschein für ein Konzert.

Das Fest {findet|stattfinden|3|Trennbares Verb: es findet … statt.} in einem Lokal im ersten Bezirk statt. Es {beginnt|beginnen|1|es → Endung -t.} um sieben Uhr. Ich {muss|müssen|2|Modalverb: ich muss (ohne Endung).} noch ein Kleid kaufen, denn mein altes Kleid ist mir zu {klein||1|Nach „zu“ hat das Adjektiv keine Endung.}.

Nach dem Fest {fahre|fahren|1|ich → Endung -e, kein Vokalwechsel.} ich mit dem Taxi nach Hause, {denn||2|denn: Grund, das Verb bleibt auf Platz 2.} ich {will|wollen|2|Modalverb wollen: ich will.} nicht allein zu Fuß gehen.`},
{id:"b1d",lv:"B1",t:"Leserbrief: Mehr Radwege!",x:`Sehr geehrte Damen und Herren,

mit großem Interesse habe ich Ihren Artikel über den Verkehr in unserer Stadt {gelesen|lesen|1|Partizip II: gelesen.}. Ich fahre seit Jahren mit dem Rad zur Arbeit, {obwohl||3|Gegensatz im Nebensatz: obwohl … Verb am Ende.} es oft gefährlich ist. Viele Autofahrer achten nicht {auf||2|„achten auf“ + Akkusativ.} Radfahrer, und die Radwege {sind|sein|1|Plural → sind.} zu schmal.

Ich bin der Meinung, {dass||2|Meinung im Nebensatz: dass … Verb am Ende.} die Stadt mehr Geld in sichere Radwege investieren {sollte|sollen|3|Konjunktiv II als Rat; im Nebensatz ganz am Ende.}. In {anderen|ander-|3|„in“ + Dativ Plural (wo?): in anderen Städten.} Städten, zum Beispiel in Kopenhagen, {fahren|fahren|1|Plural: viel mehr Menschen fahren.} viel mehr Menschen mit dem Rad.

Wenn es bessere Radwege {gäbe|geben|3|Irreale Bedingung, Konjunktiv II von geben: es gäbe.}, würden auch mehr Kinder allein zur Schule fahren. Außerdem wäre die Luft {sauberer|sauber|3|Komparativ: sauber → sauberer.}.

Ich {würde|werden|2|würde + Infinitiv: höflicher Wunsch.} mich freuen, wenn Sie dieses Thema noch einmal {aufgreifen|aufgreifen|2|Im Nebensatz bleibt das trennbare Verb zusammen am Ende.} würden.

Mit freundlichen {Grüßen|Gruß|3|Feste Formel: „mit“ + Dativ Plural, Endung -en.}`},
{id:"b1e",lv:"B1",t:"Rund um den Bodensee",x:`Der Bodensee liegt {zwischen||2|„zwischen“ + Dativ (wo?): zwischen Deutschland, Österreich und der Schweiz.} Deutschland, Österreich und der Schweiz. Er ist einer der {größten|groß|3|„einer der“ + Superlativ im Genitiv Plural: einer der größten Seen.} Seen Mitteleuropas.

Rund um den See {führt|führen|1|der Radweg → führt.} ein Radweg, {der||3|Relativpronomen, Nominativ maskulin: der Radweg, der …} etwa 260 Kilometer lang ist. Viele Touristen {machen|machen|1|Plural.} die Tour in einer Woche. Unterwegs kommt man an {vielen|viel|3|„an“ + Dativ Plural: an vielen schönen Orten.} schönen Orten vorbei, zum Beispiel an der Insel Mainau. Dort {wachsen|wachsen|1|Plural.} Blumen aus der ganzen Welt.

Wer nicht Rad fahren {will|wollen|2|Nebensatz mit „wer“: Verb am Ende.}, {kann|können|2|Nach dem Nebensatz kommt im Hauptsatz zuerst das Verb.} mit dem Schiff von Land zu Land fahren. Man {braucht|brauchen|1|man → Endung -t.} dafür meistens nur einen Ausweis. In Konstanz zahlt man mit Euro, in der Schweiz mit Franken – das {sollte|sollen|3|Empfehlung mit Konjunktiv II: das sollte man wissen.} man wissen, bevor man {losfährt|losfahren|3|Im Nebensatz bleibt das trennbare Verb zusammen am Ende.}.`},
{id:"b2d",lv:"B2",t:"Digitale Entgiftung",x:`Immer mehr Menschen klagen {darüber||3|„klagen über“ → das Pronominaladverb „darüber“ kündigt den dass-Satz an.}, dass sie ständig erreichbar sein müssen. Viele {merken|merken|1|Plural.} gar nicht, wie oft sie ihr Handy {entsperren|entsperren|1|Indirekte Frage: Verb am Ende.}.

Eine „digitale Entgiftung“ soll helfen: Man verzichtet eine Zeit lang {auf||2|„verzichten auf“ + Akkusativ.} soziale Medien. Wer das {ausprobiert|ausprobieren|3|Verben auf -ieren bilden das Partizip II ohne ge-: ausprobiert.} hat, berichtet oft von besserem Schlaf.

Kritiker {halten|halten|1|Plural: Kritiker halten … für …} solche Trends jedoch für übertrieben. Nicht das Gerät {sei|sein|3|Indirekte Rede, Konjunktiv I: sei.} das Problem, {sondern||3|Nach „nicht A“ folgt „sondern B“.} der Umgang damit. Statt Apps zu löschen, {sollte|sollen|2|Rat mit Konjunktiv II: man sollte …} man lieber feste Zeiten einplanen, {in denen||3|Relativpronomen mit Präposition, Dativ Plural (die Zeiten): in denen.} das Handy in der Schublade bleibt.

Letztlich hängt es {von||2|„abhängen von“ + Dativ.} jedem selbst ab, ob er die Technik beherrscht oder von ihr beherrscht {wird|werden|3|Passiv im Nebensatz: beherrscht wird (werden am Ende).}.`},
{id:"b2e",lv:"B2",t:"Der Wolf kehrt zurück",x:`Nach über hundert Jahren ist der Wolf nach Mitteleuropa {zurückgekehrt|zurückkehren|3|Perfekt mit sein, trennbares Verb: zurück-ge-kehrt.}. Seine Rückkehr wird {von||2|Im Passiv nennt „von“ + Dativ den Handelnden.} Naturschützern gefeiert, {während||3|Gegensatz zweier gleichzeitiger Dinge: während … Verb am Ende.} viele Landwirte um ihre Schafe fürchten. Allein im {vergangenen|vergangen|3|Adjektivendung nach „im“ (Dativ): im vergangenen Jahr.} Jahr wurden in einigen Regionen zahlreiche Nutztiere gerissen.

Die Behörden setzen auf Schutzzäune und Herdenschutzhunde. Diese Maßnahmen gelten als wirksam, {sind|sein|1|Plural (die Maßnahmen).} aber teuer. Viele Bauern fordern deshalb, dass der Staat die Kosten {übernimmt|übernehmen|3|übernehmen ist nicht trennbar: er übernimmt; im Nebensatz am Ende.}.

Umstritten ist auch die Frage, {ob||2|Indirekte Ja/Nein-Frage: ob.} sogenannte Problemwölfe abgeschossen werden {dürfen|dürfen|1|Modalverb im Passiv-Nebensatz ganz am Ende.}. Der Wolf ist in der EU {geschützt|schützen|2|Zustandspassiv: sein + Partizip II.}. Erst wenn ein Tier wiederholt Schutzzäune {überwunden|überwinden|3|Partizip II, nicht trennbar, unregelmäßig: überwunden.} hat, {darf|dürfen|3|Nach dem Nebensatz steht im Hauptsatz das Verb zuerst.} es in der Regel entnommen werden.`},
{id:"c1d",lv:"C1",t:"Die Kunst des Scheiterns",x:`In einer Gesellschaft, {die||2|Relativpronomen, Nominativ feminin: die Gesellschaft, die …} Erfolg über alles stellt, gilt Scheitern {als||2|„gelten als“.} Makel. Dabei {ließe|lassen|3|Konjunktiv II von lassen: es ließe sich argumentieren.} sich argumentieren, dass gerade Misserfolge zu den {wertvollsten|wertvoll|3|Superlativ, Dativ Plural nach „zu den“.} Erfahrungen {zählen|zählen|1|Nebensatz, Plural: Verb am Ende.}.

Im angelsächsischen Raum {wird||3|Unpersönliches Passiv: Es wird … gesprochen – ohne Subjekt, Verb im Singular.} offen über gescheiterte Projekte gesprochen. Hierzulande hingegen herrscht vielerorts noch die Angst, {sich||3|Reflexivpronomen im Infinitivsatz: sich zu blamieren.} zu blamieren. Nicht wenige Gründer verschweigen eine Insolvenz, da sie {befürchten|befürchten|1|Nebensatz, Plural: Verb am Ende.}, künftig keine Kredite mehr {zu bekommen|bekommen|3|Nach „befürchten“: Infinitiv mit zu.}.

{Angesichts||3|Präposition mit Genitiv: angesichts + Genitiv.} {dieser|dies-|3|Genitiv feminin: die Entwicklung → dieser Entwicklung.} Entwicklung fordern Ökonomen eine neue Fehlerkultur. Wer Fehler {eingesteht|eingestehen|3|Trennbares Verb im Nebensatz zusammen: eingesteht.}, so ihr Argument, {lerne|lernen|3|Indirekte Rede („so ihr Argument“), Konjunktiv I: er lerne.} schneller als jemand, der sie {vertuscht|vertuschen|2|Relativsatz: Verb am Ende; vertuschen ist nicht trennbar.}.`},
{id:"c1e",lv:"C1",t:"Mit zwei Sprachen aufwachsen",x:`Lange Zeit {galt|gelten|3|Präteritum von gelten: es galt.} es als ausgemacht, dass Kinder durch zwei Sprachen {überfordert|überfordern|2|Passiv mit würde: überfordert würden.} würden. Inzwischen hat sich diese Annahme als falsch {erwiesen|erweisen|3|Partizip II von erweisen (unregelmäßig): erwiesen.}. Mehrsprachig {aufgewachsene|aufwachsen|3|Partizipialattribut im Plural ohne Artikel: aufgewachsene Kinder.} Kinder schneiden in manchen Aufgaben sogar besser ab, {was||3|„was“ bezieht sich auf den ganzen vorigen Satz.} Forscher auf die ständige Übung im Umschalten {zurückführen|zurückführen|1|Im Relativsatz bleibt das trennbare Verb zusammen am Ende.}.

Entscheidend ist allerdings, {wie||2|Indirekte W-Frage: wie … Verb am Ende.} die Sprachen erworben werden: Je früher und natürlicher der Kontakt, {desto/umso||2|je … desto (umso).} leichter fällt das Lernen.

Eine Sprache, die nur zu Hause gesprochen wird, droht ohne Unterricht {zu verkümmern|verkümmern|3|„drohen“ + Infinitiv mit zu.}. Deshalb plädieren Fachleute {dafür||3|„plädieren für“ → „dafür“ kündigt den Infinitivsatz an.}, Herkunftssprachen {stärker|stark|2|Komparativ als Adverb.} in den Unterricht {einzubeziehen|einbeziehen|3|Trennbares Verb im Infinitiv mit zu: ein-zu-beziehen.}.`}
];
