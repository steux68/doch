/* ===== Konjunktiv I ===== */
GT.k1={name:"Konjunktiv I",badge:"Konjunktiv I",tip:"Der Konjunktiv I gibt wieder, was andere gesagt haben. Sieht die Form aus wie der Indikativ, nimm den Konjunktiv II.",src:["grammis","dg20","duden"],
 lg:'<span><b class="wt v lgk">sei</b> · <b class="wt v lgk">habe</b> · <b class="wt v lgk">komme</b></span>',
 cards:[
 {b:"Wiedergabe",st:`<div class="pas">${D("„Ich~s|bin~v|krank.“","","direkt")}<div class="parr">↓ <small>berichtet</small></div>${D("Er sagt,|er~s|sei~v|krank|.~p","1-2a:Konjunktiv I","indirekt")}</div>`,tx:"Indirekte Rede",gt:"Nachrichten, Berichte und wissenschaftliche Texte benutzen den Konjunktiv I, um zu zeigen: Das hat jemand gesagt, das ist nicht meine Behauptung.",say:"Er sagt, er sei krank."},
 {b:"Formen",st:ruleSt("Stamm + e",["er komme","er habe","er könne","er werde","er wisse","er sei"]),tx:"Meistens nur bei er, sie, es nötig",gt:"Infinitivstamm + -e. sein ist unregelmäßig: ich sei, du seist, er sei, wir seien, sie seien."},
 {b:"Ersatz",st:`<div class="pas">${D("Sie sagen,|sie~s|haben~v|keine Zeit|.~p","1-2a:= Indikativ?")}<div class="parr">↓ <small>Konjunktiv II</small></div>${D("Sie sagen,|sie~s|hätten~v|keine Zeit|.~p","1-2a:eindeutig")}</div>`,tx:"Sieht aus wie der Indikativ? Nimm den Konjunktiv II",gt:"sie haben (Konj. I) = sie haben (Indikativ) → sie hätten. Ebenso kommen → kämen oder würden + Infinitiv."},
 {b:"Vergangenheit",st:D("Sie sagt,|sie~s|habe~v|den Plan|gestern|abgegeben~v|.~p","2-5a:habe + Partizip"),tx:"habe / sei + Partizip II",gt:"Für jede Vergangenheitsform im Original: Er sei gekommen. Sie habe es gewusst.",say:"Sie sagt, sie habe den Plan gestern abgegeben."},
 {b:"Zukunft",st:D("Laut Bericht|werde~v|das Projekt|teurer|werden~v|.~p","1-4a:werde + Infinitiv"),tx:"werde + Infinitiv",gt:"Original: Das Projekt wird teurer werden.",say:"Laut Bericht werde das Projekt teurer werden."},
 {b:"Fragen · Bitten",st:ruleSt("Er fragt, ob ich komme.",["Sie fragt, wann der Termin sei.","Er sagt, ich solle warten.","Sie bittet, man möge leise sein."]),tx:"Fragen mit ob oder einem W-Wort, Aufforderungen mit sollen",gt:"Höfliche Bitten: mögen."},
 {b:"Perspektive",st:ruleSt("„Ich komme morgen hierher.“",["→ Sie sagt, sie komme am nächsten Tag dorthin."]),tx:"Person, Zeit und Ort ändern",gt:"ich → er/sie · heute → an diesem Tag · morgen → am nächsten Tag · hier → dort."}],
 q:[
 {s:"Der Minister sagt, er ___ zufrieden. (sein)",o:["sei","seid","sein"],why:"Konjunktiv I von sein, 3. Person: sei.",lv:"B2"},
 {s:"Sie sagt, sie ___ morgen. (kommen)",o:["komme","kommt","kam"],why:"Konjunktiv I: Stamm + e.",lv:"C1"},
 {s:"Er behauptet, er ___ keine Zeit. (haben)",o:["habe","hat","hatte"],why:"Konjunktiv I von haben: habe.",lv:"C1"},
 {s:"Sie sagen, sie ___ keine Zeit. (haben)",o:["hätten","haben","habe"],why:"sie haben sieht aus wie der Indikativ → Konjunktiv II hätten.",lv:"C1"},
 {s:"Laut Bericht ___ das Projekt teurer werden. (werden)",o:["werde","wird","wurde"],why:"Konjunktiv I von werden: werde.",lv:"C1"},
 {s:"Er sagte, er ___ gestern in Graz gewesen. (sein)",o:["sei","ist","war"],why:"Vergangenheit in der indirekten Rede: sei + Partizip.",lv:"C1"},
 {s:"Sie erzählte, sie ___ den Plan abgegeben. (haben)",o:["habe","hat","hatte"],why:"Vergangenheit mit haben: habe + Partizip.",lv:"C1"},
 {s:"Der Arzt meint, ich ___ mehr schlafen. (sollen)",o:["solle","soll","sollen"],why:"Wiedergegebener Rat: solle.",lv:"C1"},
 {s:"Er fragt, ___ ich morgen komme.",o:["ob","dass","wenn"],why:"Wiedergegebene Ja/Nein-Frage: ob.",lv:"B2"},
 {s:"Sie sagt: „Ich bin müde.“ → Sie sagt, sie ___ müde. (sein)",o:["sei","bin","ist"],why:"Konjunktiv I, 3. Person: sei.",lv:"B2"},
 {s:"Die Firma teilt mit, man ___ die Preise erhöhen. (werden)",o:["werde","wird","wurde"],why:"Wiedergegebene Zukunft: werde + Infinitiv.",lv:"C1"},
 {s:"Die Nachbarn sagen, sie ___ nichts gehört. (haben)",o:["hätten","haben","habe"],why:"sie haben = Indikativ → hätten gehört.",lv:"C1"},
 {s:"Er sagt, er ___ das nicht. (wissen)",o:["wisse","weiß","wusste"],why:"Konjunktiv I von wissen: wisse.",lv:"C1"},
 {s:"Der Sprecher erklärt, das Unternehmen ___ gute Zahlen. (haben)",o:["habe","hat","hätte"],why:"Konjunktiv I von haben, 3. Person: habe.",lv:"B2"},
 {s:"Sie sagt, sie ___ krank. (sein)",o:["sei","ist","wäre"],why:"Konjunktiv I von sein: sie sei.",lv:"B2"},
 {s:"Er sagt, sie ___ heute nicht. (kommen)",o:["komme","kommt","käme"],why:"Konjunktiv I: Stamm + e → komme.",lv:"B2"},
 {s:"Der Zeuge gab an, er ___ nichts gesehen. (haben)",o:["habe","hat","hätte"],why:"Vergangenes in der indirekten Rede: habe + Partizip II.",lv:"C1"},
 {s:"Sie meinte, er ___ gestern in Linz gewesen. (sein)",o:["sei","ist","wäre"],why:"Konjunktiv I Perfekt: sei + gewesen.",lv:"C1"},
 {s:"Die Ärzte betonen, man ___ auf genug Schlaf achten. (sollen)",o:["solle","soll","sollte"],why:"Konjunktiv I von sollen: man solle.",lv:"C1"},
 {s:"Sie sagten, sie ___ keine Zeit. (haben)",o:["hätten","haben","hatten"],why:"sie haben klingt wie der Indikativ, deshalb nimmt man Konjunktiv II: hätten.",lv:"C1"},
 {s:"Der Autor schreibt, die Stadt ___ im Krieg zerstört worden. (sein)",o:["sei","ist","wäre"],why:"Passiv Perfekt im Konjunktiv I: sei … worden.",lv:"C1"},
 {s:"Sie sagte, sie ___ morgen früh abgeholt. (werden)",o:["werde","wird","würde"],why:"Konjunktiv I von werden: sie werde.",lv:"C1"},
 {s:"Er erklärt: „Ich bin müde.“ → Er erklärt, er ___ müde.",o:["sei","bin","war"],why:"In der indirekten Rede steht Konjunktiv I: er sei.",lv:"B2"},
 {s:"Er sagt: „Ich habe Hunger.“ → Er sagt, er ___ Hunger.",o:["habe","hat","hatte"],why:"ich habe → er habe (Konjunktiv I).",lv:"B2"},
 {s:"Sie sagt: „Wir kommen morgen.“ → Sie sagt, sie ___ morgen.",o:["kämen","kommen","kamen"],why:"sie kommen klingt wie der Indikativ, deshalb Konjunktiv II: kämen.",lv:"C1"},
 {s:"Er meinte, wir ___ nicht warten. (müssen)",o:["müssten","müssen","mussten"],why:"wir müssen = Indikativ, deshalb Konjunktiv II: müssten.",lv:"C1"},
 {s:"In der Zeitung steht, der Minister ___ zurückgetreten. (sein)",o:["sei","ist","wäre"],why:"Perfekt im Konjunktiv I: sei zurückgetreten.",lv:"B2"},
 {s:"Der Sprecher sagte, das Gesetz ___ bald in Kraft. (treten)",o:["trete","tritt","träte"],why:"Konjunktiv I von treten: er/es trete.",lv:"C1"},
 {s:"Sie meinte, er ___ das Geld nicht. (brauchen)",o:["brauche","braucht","brauchte"],why:"Konjunktiv I: Stamm + e → brauche.",lv:"B2"},
 {s:"Er sagt: „Ich kann nicht kommen.“ → Er sagt, er ___ nicht kommen. (können)",o:["könne","kann","könnte"],why:"Konjunktiv I von können: er könne.",lv:"B2"}],
 th:`<div class="tc df"><h3>1 · Die einfache Regel <small>B2</small></h3><p class="memo">Mit <b>Konjunktiv I</b> gibst du wieder, was jemand anderes gesagt hat, ohne es selbst zu behaupten. Du brauchst fast nur die <b>3. Person</b>: er <b>sei</b>, sie <b>habe</b>, er <b>komme</b>.</p><p class="tline">Sie sagt, er sei krank.</p></div>
<div class="tc df"><h3>2 · Schritt für Schritt <small>B2</small></h3><div class="rows"><div><span>1 Wer sagt es?</span><span>Der Minister sagt: „Wir haben keine Zeit.“</span></div><div><span>2 Person umstellen</span><span>wir → sie</span></div><div><span>3 Verb in den Konjunktiv I</span><span>haben → habe</span></div><div><span>4 Ergebnis</span><span>Der Minister sagt, sie <b>hätten</b> keine Zeit. (siehe Ausnahme)</span></div></div></div>
<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>C1</small></h3><div class="rows"><div><span>Gleiche Form</span><span>Ist der Konjunktiv I gleich dem Indikativ (sie haben), nimmst du den Konjunktiv II: sie hätten.</span></div><div><span>sein</span><span>Nur sein ist ganz regelmäßig: ich sei, du seist, er sei, wir seien.</span></div><div><span>Gegenwart</span><span>Er sagt, er komme. (er komme = kommt oder kommen wird)</span></div><div><span>Vergangenheit</span><span>Er sagte, er sei krank gewesen. · sie habe gearbeitet.</span></div><div><span>Zeitung</span><span>Der Konjunktiv I steht oft in Nachrichten und Berichten.</span></div></div></div>
<div class="tc df"><h3>Wofür?</h3><p>Der Konjunktiv I kennzeichnet die indirekte Rede: Nachrichten, Berichte, Protokolle, wissenschaftliche Texte. Im Alltag benutzt man meistens den Indikativ oder den Konjunktiv II.</p>${D("Er sagt,|er~s|sei~v|krank|.~p","1-2a:berichtet")}</div>
<div class="tc df"><h3>Formen</h3><div class="ptab"><span class="h">Person</span><span class="h">sein</span><span class="h">haben / kommen</span>${[["ich","sei","habe* / komme*"],["du","seist","habest / kommest"],["er, sie, es","sei","habe / komme"],["wir","seien","haben* / kommen*"],["ihr","seiet","habet / kommet"],["sie, Sie","seien","haben* / kommen*"]].map(r=>r.map(c=>'<span>'+c+'</span>').join("")).join("")}</div><p class="tline">* gleich wie der Indikativ → Konjunktiv II nehmen: hätte, käme.</p></div>
<div class="tc df"><h3>Die Ersatzregel</h3><p class="memo">Konjunktiv I = Indikativ? → <b>Konjunktiv II</b>. Konjunktiv II = Präteritum? → <b>würde + Infinitiv</b>.</p><p class="tline">sie kommen → sie kämen · sie arbeiten (Konj. I) = Indikativ; sie arbeiteten (Konj. II) sieht aus wie das Präteritum → sie würden arbeiten.</p></div>
<div class="tc df"><h3>Zeiten</h3><div class="rows">
<div><span>Gegenwart</span><span>Er sagt, er komme / sei krank.</span></div>
<div><span>Vergangenheit</span><span>Er sagt, er sei gekommen / habe es gewusst.</span></div>
<div><span>Zukunft</span><span>Er sagt, er werde kommen.</span></div></div><p class="tline">Die Zeit des einleitenden Verbs (sagt, sagte) spielt keine Rolle.</p></div>
<div class="tc df"><h3>Direkt → indirekt</h3><div class="rows">
<div><span>Aussage</span><span>„Ich komme.“ → Sie sagt, sie komme.</span></div>
<div><span>Ja/Nein-Frage</span><span>„Kommst du?“ → Er fragt, ob ich komme.</span></div>
<div><span>W-Frage</span><span>„Wann kommst du?“ → Er fragt, wann ich komme.</span></div>
<div><span>Aufforderung</span><span>„Warte!“ → Er sagt, ich solle warten. · höflich: möge</span></div>
<div><span>Zeit, Ort</span><span>heute → an diesem Tag · morgen → am nächsten Tag · hier → dort</span></div></div></div>`};

/* ===== Nomen-Verb-Verbindungen ===== */
GT.nvv={name:"Nomen-Verb-Verbindungen",badge:"NVV",tip:"Das Nomen trägt die Bedeutung, das Verb ist fast leer. Lerne Nomen + Verb als einen Block.",src:["dwds","dg20","duden"],
 lg:'<span><b class="wt x lgk">in Frage</b> + <b class="wt v lgk">stellen</b> ein Block</span>',
 cards:[
 {b:"Was ist das?",st:D("Wir~s|stellen~v|den Termin|in Frage~x|.~p","1-3a:in Frage stellen = bezweifeln"),tx:"Nomen + fast leeres Verb = eine Bedeutung",gt:"Formale Sprache für Briefe, Berichte und Vorträge. Die meisten lassen sich durch ein einzelnes Verb ersetzen.",say:"Wir stellen den Termin in Frage."},
 {b:"stellen · stehen",st:ruleSt("zur Verfügung stellen · stehen",["eine Frage stellen","einen Antrag stellen","in Rechnung stellen","unter Druck stehen","zur Diskussion stehen"]),tx:"stellen = etwas herbeiführen · stehen = es ist so",gt:"Die Stadt stellt den Saal zur Verfügung. Der Saal steht zur Verfügung."},
 {b:"nehmen",st:ruleSt("Stellung nehmen",["Rücksicht nehmen auf","in Anspruch nehmen","Bezug nehmen auf","Abschied nehmen von","in Betrieb nehmen"]),tx:"Mit nehmen",gt:"Stellung nehmen zu = sich äußern zu. Rücksicht nehmen auf = jemanden berücksichtigen."},
 {b:"kommen · bringen",st:ruleSt("zum Ausdruck bringen · kommen",["zur Sprache bringen · kommen","in Frage kommen","in Betracht kommen","zu Ende bringen","in Ordnung bringen"]),tx:"bringen = aktiv · kommen = passive Bedeutung",gt:"Das Thema kommt zur Sprache = wird besprochen."},
 {b:"treffen · finden",st:ruleSt("eine Entscheidung treffen",["Maßnahmen treffen / ergreifen","eine Vereinbarung treffen","Anwendung finden","Zustimmung finden","Beachtung finden"]),tx:"treffen = entscheiden · finden = passive Bedeutung",gt:"Die Regel findet Anwendung = wird angewendet."},
 {b:"ersetzen",st:ruleSt("eine Entscheidung treffen = entscheiden",["Auskunft geben = informieren","in Auftrag geben = beauftragen","zur Kenntnis nehmen = bemerken"]),tx:"Jede hat ein Verb als Entsprechung",gt:"Die Nomenform passt zu formalen Texten, das Verb zur gesprochenen Sprache."}],
 q:[
 {s:"Wir müssen heute eine Entscheidung ___.",o:["treffen","machen","stellen"],why:"eine Entscheidung treffen.",lv:"B2"},
 {s:"Darf ich Ihnen eine Frage ___?",o:["stellen","machen","fragen"],why:"eine Frage stellen.",lv:"B1"},
 {s:"Der Raum ___ allen Mitarbeitern zur Verfügung.",o:["steht","stellt","kommt"],why:"Es ist verfügbar: zur Verfügung stehen.",lv:"B2"},
 {s:"Die Stadt ___ uns den Saal zur Verfügung.",o:["stellt","steht","gibt"],why:"Jemand stellt es bereit: zur Verfügung stellen.",lv:"B2"},
 {s:"Bitte ___ Sie Rücksicht auf die Pferde.",o:["nehmen","geben","machen"],why:"Rücksicht nehmen auf.",lv:"B2"},
 {s:"Diese Lösung ___ für uns nicht in Frage.",o:["kommt","steht","stellt"],why:"in Frage kommen = möglich sein.",lv:"C1"},
 {s:"Der Gutachter ___ den Termin in Frage.",o:["stellt","kommt","nimmt"],why:"in Frage stellen = bezweifeln.",lv:"C1"},
 {s:"Das Thema ___ in der Sitzung zur Sprache.",o:["kam","brachte","stellte"],why:"zur Sprache kommen = besprochen werden.",lv:"C1"},
 {s:"Die neue Regel ___ ab Mai Anwendung.",o:["findet","kommt","nimmt"],why:"Anwendung finden = wird angewendet.",lv:"C1"},
 {s:"Die Gemeinde muss Maßnahmen ___.",o:["ergreifen","machen","stellen"],why:"Maßnahmen ergreifen (oder treffen).",lv:"C1"},
 {s:"Der Bauherr ___ Stellung zum Entwurf.",o:["nimmt","gibt","stellt"],why:"Stellung nehmen zu.",lv:"C1"},
 {s:"Ich möchte meinen Dank zum Ausdruck ___.",o:["bringen","kommen","stellen"],why:"zum Ausdruck bringen.",lv:"C1"},
 {s:"Wir haben ein Gutachten in Auftrag ___.",o:["gegeben","genommen","gestellt"],why:"in Auftrag geben = beauftragen.",lv:"C1"},
 {s:"Das Projekt steht unter großem ___.",o:["Druck","Kontakt","Ende"],why:"unter Druck stehen.",lv:"B2"},
 {s:"Wir ___ mit dem Planer in Kontakt.",o:["stehen","stellen","nehmen"],why:"in Kontakt stehen (Kontakt haben).",lv:"B2"},
 {s:"Wir müssen das Projekt bis Juni zu Ende ___.",o:["bringen","kommen","stellen"],why:"zu Ende bringen = beenden.",lv:"C1"},
 {s:"Wir ___ mehrere Angebote in Betracht.",o:["ziehen","stellen","nehmen"],why:"in Betracht ziehen = überlegen.",lv:"B2"},
 {s:"Der Leiter ___ den Vorschlag zur Diskussion.",o:["stellt","gibt","nimmt"],why:"zur Diskussion stellen.",lv:"B2"},
 {s:"Das neue Gesetz ___ am 1. Januar in Kraft.",o:["tritt","kommt","geht"],why:"in Kraft treten.",lv:"B2"},
 {s:"Bei der Sanierung ___ neue Maschinen zum Einsatz.",o:["kommen","gehen","stehen"],why:"zum Einsatz kommen.",lv:"B2"},
 {s:"Bitte ___ Sie mir bis Montag Bescheid.",o:["geben","machen","nehmen"],why:"Bescheid geben.",lv:"B1"},
 {s:"Viele Eltern ___ die Förderung in Anspruch.",o:["nehmen","machen","geben"],why:"in Anspruch nehmen.",lv:"B2"},
 {s:"Wer ___ die Verantwortung für den Fehler?",o:["übernimmt","macht","gibt"],why:"Verantwortung übernehmen.",lv:"B2"},
 {s:"Die Opposition ___ scharfe Kritik an dem Plan.",o:["übt","macht","gibt"],why:"Kritik üben.",lv:"B2"},
 {s:"Sie ___ von ihrem Recht Gebrauch.",o:["macht","nimmt","gibt"],why:"von etwas Gebrauch machen.",lv:"B2"},
 {s:"Bitte ___ Sie Kontakt mit uns auf.",o:["nehmen","machen","geben"],why:"Kontakt aufnehmen.",lv:"B1"},
 {s:"Das Team ___ sein Können unter Beweis.",o:["stellt","gibt","setzt"],why:"unter Beweis stellen.",lv:"C1"},
 {s:"Der Preis ___ keine große Rolle.",o:["spielt","macht","stellt"],why:"eine Rolle spielen.",lv:"B1"},
 {s:"Jeder kann einen Beitrag zum Umweltschutz ___.",o:["leisten","machen","geben"],why:"einen Beitrag leisten.",lv:"B2"},
 {s:"Sie können bis Freitag einen Antrag ___.",o:["stellen","machen","geben"],why:"einen Antrag stellen.",lv:"B1"}],
 th:`<div class="tc df"><h3>1 · Die einfache Regel <small>B2</small></h3><p class="memo">Eine <b>Nomen-Verb-Verbindung</b> besteht aus einem Nomen und einem Verb, das nur wenig Bedeutung hat. Die Bedeutung steckt im Nomen: <b>eine Entscheidung treffen</b> heißt entscheiden.</p><p class="tline">eine Entscheidung treffen = entscheiden</p></div>
<div class="tc df"><h3>2 · Schritt für Schritt <small>B2</small></h3><div class="rows"><div><span>1 Nomen</span><span>die Entscheidung</span></div><div><span>2 Verb</span><span>treffen</span></div><div><span>3 Als Block lernen</span><span>eine Entscheidung treffen</span></div><div><span>4 Passendes Verb</span><span>nicht „machen“: eine Entscheidung machen ist falsch</span></div></div></div>
<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>C1</small></h3><div class="rows"><div><span>Artikel</span><span>Meist ohne oder mit festem Artikel: in Kauf nehmen · zur Verfügung stellen.</span></div><div><span>Passiv</span><span>Die Entscheidung wurde getroffen.</span></div><div><span>Stil</span><span>Nomen-Verb-Verbindungen klingen formeller als das einfache Verb.</span></div><div><span>Nicht tauschen</span><span>Das Verb lässt sich nicht beliebig ersetzen: Rücksicht nehmen (nicht „Rücksicht machen“).</span></div></div></div>
<div class="tc df" data-pv="Das Nomen trägt die Bedeutung, das Verb ist fast leer."><h3>Was sind NVV?</h3>${D("eine Entscheidung~x|treffen~v","","= entscheiden")}<p>Ein Nomen trägt die Bedeutung, das Verb ist fast leer. Typisch für formales Deutsch: Briefe, Berichte, Vorträge.</p></div>
<div class="tc df"><h3>stellen · stehen</h3><div class="rows">
<div><span>zur Verfügung stellen / stehen</span><span>bereitstellen / verfügbar sein</span></div>
<div><span>in Frage stellen</span><span>bezweifeln, infrage stellen</span></div>
<div><span>einen Antrag stellen</span><span>(beantragen)</span></div>
<div><span>in Rechnung stellen</span><span>(berechnen)</span></div>
<div><span>unter Druck stehen</span><span>Druck haben</span></div>
<div><span>zur Diskussion stehen</span><span>besprochen werden</span></div></div></div>
<div class="tc df"><h3>nehmen · geben</h3><div class="rows">
<div><span>Stellung nehmen zu</span><span>(sich äußern)</span></div>
<div><span>Rücksicht nehmen auf</span><span>berücksichtigen</span></div>
<div><span>in Anspruch nehmen</span><span>(nutzen)</span></div>
<div><span>Bezug nehmen auf</span><span>(sich beziehen)</span></div>
<div><span>in Auftrag geben</span><span>(beauftragen)</span></div>
<div><span>Auskunft geben</span><span>(informieren)</span></div></div></div>
<div class="tc df"><h3>kommen · bringen · finden</h3><div class="rows">
<div><span>zur Sprache kommen / bringen</span><span>besprochen werden / ansprechen</span></div>
<div><span>zum Ausdruck kommen / bringen</span><span>sich zeigen / ausdrücken</span></div>
<div><span>in Frage / Betracht kommen</span><span>eine Möglichkeit sein</span></div>
<div><span>zu Ende bringen</span><span>(beenden)</span></div>
<div><span>Anwendung finden</span><span>(angewendet werden)</span></div>
<div><span>Zustimmung finden</span><span>genehmigt werden</span></div></div><p class="tline">kommen und finden haben oft eine passive Bedeutung.</p></div>
<div class="tc df"><h3>treffen · ergreifen · führen</h3><div class="rows">
<div><span>eine Entscheidung treffen</span><span>entscheiden</span></div>
<div><span>eine Vereinbarung treffen</span><span>vereinbaren</span></div>
<div><span>Maßnahmen ergreifen</span><span>handeln</span></div>
<div><span>ein Gespräch führen</span><span>sprechen</span></div>
<div><span>zur Folge haben</span><span>bewirken</span></div></div></div>`};

/* ===== Nominalstil & Partizipien ===== */
GT.nom={name:"Nominalstil & Partizipien",badge:"Nominalstil",tip:"Lange Attribute: Zuerst Artikel und Nomen finden, dann die Mitte rückwärts lesen.",src:["grammis","dg20","duden"],
 lg:'<span><b class="wt x lgk">die</b> … <b class="wt x lgk">Brücke</b> Rahmen</span><span><b class="wt a lgk">geplante</b> Attribut</span>',
 cards:[
 {b:"Partizipialattribut",st:`<div class="pas">${D("die~x|von der Stadt|geplante~a|Brücke~x","0-3a:Artikel … Nomen;2-3b:Attribut@a")}<div class="parr">= </div>${D("die Brücke~x|,~p|die~r|von der Stadt|geplant wird~v","0-2a:Bezug")}</div>`,tx:"Ein Relativsatz, der vor dem Nomen steht",gt:"Typisch für geschriebenes und wissenschaftliches Deutsch. Das Partizip bekommt eine normale Adjektivendung.",say:"die von der Stadt geplante Brücke"},
 {b:"Partizip I",st:ruleSt("die steigenden Preise",["= die Preise, die steigen","ein schlafendes Kind","die wartenden Gäste"]),tx:"Partizip I: Infinitiv + d, aktiv, gleichzeitig",gt:"steigen → steigend → die steigenden Preise."},
 {b:"Partizip II",st:ruleSt("das renovierte Haus",["= das Haus, das renoviert wurde","der gestohlene Sattel","die abgeschlossene Planung"]),tx:"Partizip II: passiv oder abgeschlossen",gt:"renovieren → renoviert → das renovierte Haus."},
 {b:"zu + Partizip I",st:D("die~x|zu prüfenden~a|Unterlagen~x","0-2a:= die geprüft werden müssen"),tx:"zu + Partizip I = muss oder kann getan werden (C1)",gt:"die zu prüfenden Unterlagen = die Unterlagen, die geprüft werden müssen.",say:"die zu prüfenden Unterlagen"},
 {b:"Lesen",st:D("die~x|seit Jahren|von vielen Architekten|kritisierte~a|Fassade~x","0-4a:1 · Rahmen;3-4b:2 · Partizip;1-3b:3 · Rest@g"),tx:"So liest du lange Attribute",gt:"1. Artikel und Nomen: die Fassade. 2. Das Partizip vor dem Nomen: kritisierte. 3. Der Rest: von vielen Architekten, seit Jahren."},
 {b:"Nominalisierung",st:`<div class="pas">${D("Weil~k|es|stark|regnete~v|,~p|…","0-3a:Nebensatz")}<div class="parr">↓</div>${D("Wegen~k|des starken Regens~g|…","0-1a:Präposition + Nomen")}</div>`,tx:"Nebensatz → Präposition + Nomen",gt:"weil → wegen · obwohl → trotz · wenn → bei · nachdem → nach · bevor → vor · während → während."},
 {b:"Verbal · Nominal",st:ruleSt("Nachdem er angekommen war, …",["→ Nach seiner Ankunft …","Um das Haus zu renovieren, …","→ Zur Renovierung des Hauses …"]),tx:"Gleicher Inhalt, zwei Stile",gt:"Verbalstil für das Gespräch und klare Texte. Nominalstil für Berichte, Prüfungen und Vorträge. Auf C1 brauchst du beide Richtungen."}],
 q:[
 {s:"die Preise, die steigen → die ___ Preise",o:["steigenden","gestiegenen","steigende"],why:"Aktiv, gleichzeitig: Partizip I steigend, Endung -en nach die (Plural).",lv:"C1"},
 {s:"das Haus, das renoviert wurde → das ___ Haus",o:["renovierte","renovierende","renoviertes"],why:"Passiv, abgeschlossen: Partizip II, -e nach das.",lv:"C1"},
 {s:"die Unterlagen, die geprüft werden müssen → die zu ___ Unterlagen",o:["prüfenden","prüfende","geprüften"],why:"zu + Partizip I, -en nach die (Plural).",lv:"C1"},
 {s:"ein Kind, das schläft → ein ___ Kind",o:["schlafendes","geschlafenes","schlafende"],why:"Partizip I, -es nach ein (Neutrum).",lv:"B2"},
 {s:"die Brücke, die die Stadt plant → die von der Stadt ___ Brücke",o:["geplante","planende","geplanten"],why:"Die Brücke wird geplant: Partizip II, -e nach die (feminin Singular).",lv:"C1"},
 {s:"Weil es regnete, … → ___ des Regens …",o:["Wegen","Trotz","Während"],why:"weil → wegen + Genitiv.",lv:"B2"},
 {s:"Obwohl es kalt war, … → ___ der Kälte …",o:["Trotz","Wegen","Bei"],why:"obwohl → trotz + Genitiv.",lv:"B2"},
 {s:"Nachdem er angekommen war, … → Nach seiner ___ …",o:["Ankunft","Ankommen","Angekommen"],why:"ankommen → die Ankunft.",lv:"C1"},
 {s:"um das Haus zu renovieren → zur ___ des Hauses",o:["Renovierung","Renovieren","Renoviert"],why:"renovieren → die Renovierung; um … zu → zur.",lv:"C1"},
 {s:"Wenn es regnet, … → ___ Regen …",o:["Bei","Wegen","Mit"],why:"wenn → bei + Dativ.",lv:"C1"},
 {s:"Während wir planten, … → Während der ___ …",o:["Planung","Planen","Plan"],why:"planen → die Planung.",lv:"C1"},
 {s:"Bevor das Projekt beginnt, … → Vor ___ des Projekts …",o:["Beginn","Beginnen","Begonnen"],why:"beginnen → der Beginn; vor Beginn.",lv:"C1"},
 {s:"die Gäste, die warten → die ___ Gäste",o:["wartenden","gewarteten","wartende"],why:"Partizip I, -en nach die (Plural).",lv:"B2"},
 {s:"der Sattel, der gestohlen wurde → der ___ Sattel",o:["gestohlene","stehlende","gestohlenen"],why:"Partizip II, -e nach der (Nominativ).",lv:"B2"},
 {s:"die Kinder, die spielen → die ___ Kinder",o:["spielenden","gespielten","spielende"],why:"Aktiv, gleichzeitig: Partizip I spielend, Endung -en (Plural nach die).",lv:"B2"},
 {s:"der Mann, der schläft → der ___ Mann",o:["schlafende","geschlafene","schlafenden"],why:"Partizip I schlafend, Endung -e (Nominativ nach der).",lv:"B2"},
 {s:"das Auto, das gestohlen wurde → das ___ Auto",o:["gestohlene","stehlende","gestohlenes"],why:"Passiv, abgeschlossen: Partizip II, -e nach das.",lv:"B2"},
 {s:"die Rechnung, die bezahlt wurde → die ___ Rechnung",o:["bezahlte","bezahlende","bezahlten"],why:"Passiv, abgeschlossen: Partizip II, -e nach die (Singular).",lv:"B2"},
 {s:"ein Problem, das gelöst werden muss → ein zu ___ Problem",o:["lösendes","lösende","gelöstes"],why:"zu + Partizip I, Endung -es (neutral nach ein).",lv:"C1"},
 {s:"die Fragen, die gestellt wurden → die ___ Fragen",o:["gestellten","stellenden","gestellte"],why:"Partizip II, Endung -en (Plural nach die).",lv:"B2"},
 {s:"Wegen des ___ Verkehrs kamen wir zu spät. (zunehmen)",o:["zunehmenden","zugenommenen","zunehmende"],why:"Partizip I, Genitiv maskulin nach des: -en.",lv:"C1"},
 {s:"Weil es regnete, fiel das Fest aus. → ___ des Regens fiel das Fest aus.",o:["Wegen","Trotz","Durch"],why:"Nominalstil: weil → wegen + Genitiv.",lv:"B2"},
 {s:"Obwohl es regnete, gingen wir spazieren. → ___ des Regens gingen wir spazieren.",o:["Trotz","Wegen","Durch"],why:"Nominalstil: obwohl → trotz + Genitiv.",lv:"B2"},
 {s:"Nachdem das Haus saniert worden war, … → ___ der Sanierung des Hauses, …",o:["Nach","Wegen","Seit"],why:"Nominalstil: nachdem → nach + Dativ.",lv:"B2"},
 {s:"der Bericht, der gestern veröffentlicht wurde → der gestern ___ Bericht",o:["veröffentlichte","veröffentlichende","veröffentlichter"],why:"Partizip II, Endung -e (Nominativ maskulin nach der).",lv:"C1"},
 {s:"die Studierenden, die an der Prüfung teilnehmen → die an der Prüfung ___ Studierenden",o:["teilnehmenden","teilgenommenen","teilnehmende"],why:"Partizip I, Endung -en (Plural nach die).",lv:"C1"},
 {s:"der Student, der gerade liest → der gerade ___ Student",o:["lesende","gelesene","lesenden"],why:"Aktiv, gleichzeitig: Partizip I, -e nach der.",lv:"B2"},
 {s:"ein Haus, das vor 100 Jahren gebaut wurde → ein vor 100 Jahren ___ Haus",o:["gebautes","bauendes","gebaute"],why:"Partizip II, Endung -es (neutral nach ein).",lv:"C1"},
 {s:"Man darf hier nicht rauchen. → Das ___ ist hier verboten.",o:["Rauchen","Raucher","Rauch"],why:"Nominalstil: das Verb wird zum Nomen, großgeschrieben: das Rauchen.",lv:"B2"},
 {s:"Nachdem er angekommen war, … → Nach seiner ___, …",o:["Ankunft","Ankommen","Angekommenen"],why:"Nominalstil: ankommen → die Ankunft.",lv:"B2"}],
 th:`<div class="tc df"><h3>Partizipialattribut lesen</h3>${D("die~x|seit Jahren|kritisierte~a|Fassade~x","0-3a:Rahmen;2-3b:Partizip@a")}<div class="rows"><div><span>1</span><span>Artikel + Nomen: die Fassade</span></div><div><span>2</span><span>Partizip vor dem Nomen: kritisierte</span></div><div><span>3</span><span>Der Rest, rückwärts: seit Jahren</span></div></div><p class="tline">= die Fassade, die seit Jahren kritisiert wird</p></div>
<div class="tc df"><h3>Partizip I &amp; II</h3><div class="rows"><div><span>Partizip I</span><span>Infinitiv + d · aktiv, gleichzeitig: die steigenden Preise, ein schlafendes Kind</span></div><div><span>Partizip II</span><span>passiv oder abgeschlossen: das renovierte Haus, die abgeschlossene Planung</span></div><div><span>zu + Partizip I</span><span>muss / kann getan werden: die zu prüfenden Unterlagen, ein nicht zu unterschätzendes Risiko</span></div></div><p class="tline">Das Partizip bekommt normale Adjektivendungen.</p></div>
<div class="tc df"><h3>Nebensatz → Nomen</h3><div class="rows">
<div><span>weil</span><span>wegen / aufgrund + Gen: wegen des Regens</span></div>
<div><span>obwohl</span><span>trotz + Gen: trotz der Kälte</span></div>
<div><span>wenn</span><span>bei + Dat: bei Regen</span></div>
<div><span>nachdem</span><span>nach + Dat: nach seiner Ankunft</span></div>
<div><span>bevor</span><span>vor + Dat: vor Beginn des Projekts</span></div>
<div><span>während</span><span>während + Gen: während der Planung</span></div>
<div><span>um … zu</span><span>zu / zur / zum: zur Renovierung des Hauses</span></div>
<div><span>dass</span><span>Nomen: Er bestätigte, dass er kommt → Er bestätigte sein Kommen.</span></div></div></div>
<div class="tc df"><h3>Wie aus Verben Nomen werden</h3><div class="rows">
<div><span>-ung</span><span>planen → die Planung, prüfen → die Prüfung, renovieren → die Renovierung</span></div>
<div><span>Infinitiv</span><span>das Reiten, das Zeichnen, das Kommen</span></div>
<div><span>Stamm</span><span>beginnen → der Beginn, ankommen → die Ankunft, abfahren → die Abfahrt</span></div>
<div><span>-e / -nis</span><span>suchen → die Suche, ergeben → das Ergebnis</span></div></div></div>`};

