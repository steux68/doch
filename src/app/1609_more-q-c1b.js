/* C1 für 18 Themen, die bis C1 beschriftet sind, aber zu wenige C1-Fragen hatten (18.12.2026). Eigene Sätze, jeweils 8 C1-Fragen pro Thema.
   Gleiche Fragetexte vermeiden (qKey = Thema|Satz), darum steht bei „Welcher Satz …“ ein Stichwort in Klammern. Noch vom Experten zu prüfen. */
(function(){
const C=(t,L)=>{(N[t]=N[t]||[]).push(...L.map(([s,o,why])=>({s,o,why,lv:"C1"})));};
C("mpart",[
["Das ist ___ die Höhe! (Empörung)",["ja","denn","mal"],"ja im Ausruf zeigt Überraschung oder Empörung: Das ist ja die Höhe!"],
["Hättest du ___ früher etwas gesagt! (Vorwurf)",["doch","denn","wohl"],"Irrealer Wunsch mit Konjunktiv II: doch (auch nur oder bloß)."],
["Ob er ___ noch kommt? (Überlegung)",["wohl","ja","halt"],"Eine Frage an sich selbst mit ob: wohl."],
["Wer glaubt das ___? (= niemand)",["schon","mal","ja"],"Rhetorische Frage: schon. Gemeint ist: Niemand glaubt das."],
["Lass das ___ sein! (Drohung, stark betont)",["ja","denn","wohl"],"Betontes ja im Imperativ ist eine Warnung oder Drohung."],
["Wir haben zu spät angefangen. Jetzt ist es ___ so. (nicht zu ändern)",["eben","denn","mal"],"eben (oder halt): Man kann es nicht mehr ändern."]]);
C("dopp",[
["Sie war nicht so sehr enttäuscht ___ vielmehr überrascht.",["als","wie","denn"],"nicht so sehr … als vielmehr: Das zweite trifft besser zu als das erste."],
["Weder der Architekt noch die Bauherren ___ gestern informiert.",["waren","war","wären"],"Das nähere Subjekt (die Bauherren) steht im Plural: waren."],
["Er hat insofern recht, ___ die Kosten tatsächlich gestiegen sind.",["als","weil","wie"],"insofern … als: Das Paar schränkt eine Aussage ein. Das Verb steht am Ende."],
["Sie sprach ebenso klar ___ überzeugend.",["wie","als","denn"],"ebenso … wie: zwei gleich starke Eigenschaften."]]);
C("felder",[
["In „Sie hat versucht, den Fehler zu finden“ steht „den Fehler zu finden“ im ___.",["Nachfeld","Mittelfeld","Vorfeld"],"Die Infinitivgruppe steht hinter der rechten Klammer (versucht), also im Nachfeld."],
["___ habe ich das Buch noch nicht. (Betonung: lesen)",["Gelesen","Lesen","Zu lesen"],"Auch das Partizip kann allein im Vorfeld stehen. Es ist dann stark betont: Gelesen habe ich es noch nicht."],
["Welcher Satz ist richtig? (Nebensatz im Vorfeld)",["Dass er kündigt, hat niemand erwartet.","Dass er kündigt, niemand hat erwartet.","Dass er kündigt, hat erwartet niemand."],"Der ganze dass-Satz ist ein Element und füllt das Vorfeld. Danach kommt sofort das Verb."],
["Welcher Satz ist richtig? (Relativsatz im Nachfeld)",["Er hat das Buch zurückgegeben, das ich ihm geliehen hatte.","Er hat zurückgegeben das Buch, das ich ihm geliehen hatte.","Er das Buch hat zurückgegeben, das ich ihm geliehen hatte."],"Nur der Relativsatz rückt ins Nachfeld. Das Buch bleibt im Mittelfeld, zwischen hat und zurückgegeben."]]);
C("komma",[
["Welcher Satz ist richtig? (ohne … zu)",["Sie ging, ohne sich zu verabschieden, nach Hause.","Sie ging, ohne sich zu verabschieden nach Hause.","Sie ging ohne, sich zu verabschieden, nach Hause."],"Die Infinitivgruppe mit ohne steht in der Mitte. Sie braucht ein Komma davor und eines danach."],
["Welcher Satz ist richtig? (zwei dass-Sätze)",["Es ist wichtig, dass wir pünktlich sind und dass alle Unterlagen vorliegen.","Es ist wichtig, dass wir pünktlich sind, und, dass alle Unterlagen vorliegen.","Es ist wichtig dass wir pünktlich sind und dass alle Unterlagen vorliegen."],"Zwei gleichrangige Nebensätze, verbunden mit und: kein Komma dazwischen."],
["Welcher Satz ist richtig? (Vergleich ohne Verb)",["Das Haus war teurer als gedacht.","Das Haus war teurer, als gedacht.","Das Haus war, teurer als gedacht."],"Nach als steht kein ganzer Satz, also kein Komma. Aber: teurer, als wir gedacht hatten."],
["Welcher Satz ist richtig? (Infinitivgruppe & und)",["Er riet mir, den Vertrag nicht zu unterschreiben, und ging.","Er riet mir, den Vertrag nicht zu unterschreiben und ging.","Er riet mir den Vertrag, nicht zu unterschreiben, und ging."],"Die eingeschobene Infinitivgruppe wird mit einem zweiten Komma geschlossen, auch vor und."],
["Welcher Satz ist richtig? (daran)",["Ich denke daran, das Haus zu verkaufen.","Ich denke daran das Haus zu verkaufen.","Ich denke, daran das Haus zu verkaufen."],"Ein Wort wie daran kündigt die Infinitivgruppe an. Dann steht immer ein Komma."],
["Welcher Satz ist richtig? (Einschub im Nebensatz)",["Das Gutachten, das, wie ich höre, fertig ist, kommt morgen.","Das Gutachten, das wie ich höre, fertig ist kommt morgen.","Das Gutachten das, wie ich höre fertig ist, kommt morgen."],"Zwei Einschübe ineinander: Jeder hat ein eigenes Kommapaar."]]);
C("vkas",[
["Man beschuldigte ihn ___ Diebstahls.",["des","dem","den"],"jemanden einer Sache beschuldigen: Person im Akkusativ, Sache im Genitiv."],
["Sie nahm sich ___ Problems an.",["des","dem","das"],"sich einer Sache annehmen + Genitiv: sich darum kümmern."],
["Dieser Vorwurf entbehrt ___ Grundlage.",["jeder","jede","jedem"],"entbehren + Genitiv: Es gibt keine Grundlage dafür."],
["Der Minister wurde ___ Amtes enthoben.",["seines","seinem","sein"],"jemanden seines Amtes entheben + Genitiv: feste Wendung der Amtssprache."],
["Das Ergebnis entspricht nicht ___ Erwartungen.",["unseren","unsere","unserer"],"entsprechen + Dativ; Plural: unseren Erwartungen."]]);
C("apposition",[
["Er vertraut seinem Anwalt, ___ erfahrenen Juristen.",["einem","einen","ein"],"seinem Anwalt steht im Dativ, also auch die Apposition: einem erfahrenen Juristen."],
["Die Eröffnung des Museums, ___ bedeutenden Neubaus, wurde verschoben.",["eines","ein","einem"],"des Museums steht im Genitiv, also: eines bedeutenden Neubaus."],
["Ich erinnere mich gut an meinen Lehrer, ___ strengen Mann.",["einen","einem","ein"],"sich erinnern an + Akkusativ: an meinen Lehrer, einen strengen Mann."],
["Das Reich Karls ___ Großen war riesig.",["des","der","dem"],"Beiname im Genitiv: Karl der Große, das Reich Karls des Großen."],
["Wir danken Frau Huber, ___ Vorsitzenden des Vereins.",["der","die","den"],"danken + Dativ: Frau Huber, der Vorsitzenden."]]);
C("komp",[
["Sein Verhalten war ___ als ärgerlich. (= sehr ärgerlich)",["mehr","sehr","viel"],"mehr als + Adjektiv verstärkt: mehr als ärgerlich."],
["Sie ist eher praktisch ___ theoretisch begabt.",["als","wie","oder"],"eher … als: Das erste trifft stärker zu."],
["Er arbeitet ___ genauer, je schwieriger die Aufgabe ist.",["umso","als","so"],"umso + Komparativ, je + Komparativ: Das Paar kann auch umgekehrt stehen."],
["Das ist bei ___ nicht das beste Angebot.",["Weitem","weiter","weitesten"],"bei Weitem (auch: bei weitem) verstärkt: lange nicht das beste."],
["Bitte antworten Sie ___.",["schnellstmöglich","schnellstmöglichst","am schnellsten möglich"],"schnellstmöglich enthält schon den Superlativ. Man steigert nicht noch einmal."]]);
C("zeit",[
["Der Vertrag gilt ___ auf Weiteres.",["bis","seit","ab"],"bis auf Weiteres: ohne festes Ende, bis etwas Neues gesagt wird."],
["___ Lebzeiten war der Maler kaum bekannt.",["Zu","In","An"],"zu Lebzeiten: solange er lebte. Feste Wendung."],
["Die Sitzung dauerte bis tief ___ Nacht.",["in die","in der","an der"],"bis … in + Akkusativ: bis tief in die Nacht."],
["Seit ___ arbeitet sie in Linz.",["Kurzem","kurz","kurzer"],"seit Kurzem (auch: seit kurzem): seit kurzer Zeit."],
["Im ___ des Projekts änderten sich die Pläne.",["Laufe","Gange","Verzug"],"im Laufe + Genitiv: während dieser Zeit, nach und nach."],
["Die Rechnung ist sofort ___ Erhalt zu bezahlen.",["nach","seit","ab dem"],"nach Erhalt: Amtssprache, ohne Artikel."]]);
C("fremdprep",[
["Die Miete beträgt 900 Euro ___ Betriebskosten. (sie kommen dazu)",["zuzüglich","abzüglich","inklusive"],"zuzüglich heißt: Das wird noch dazugerechnet."],
["Sie zahlen 500 Euro ___ drei Prozent Skonto. (wird abgezogen)",["abzüglich","zuzüglich","inklusive"],"abzüglich heißt: Das wird abgezogen."],
["Die Firma trägt alle Kosten ___ der Fahrt. (die Fahrt nicht)",["exklusive","inklusive","samt"],"exklusive heißt: ohne. Das Gegenteil ist inklusive."],
["Die Plätze werden ___ Losverfahren vergeben.",["per","pro","kontra"],"per nennt das Mittel: durch ein Losverfahren."],
["Der Präsident entschied ___ seines Amtes.",["kraft","mangels","trotz"],"kraft + Genitiv: Sein Amt gibt ihm das Recht dazu."],
["___ Beweisen wurde er freigesprochen. (es gab keine)",["Mangels","Dank","Laut"],"mangels heißt: weil etwas fehlt. Es steht mit Genitiv; ein Nomen allein im Plural steht im Dativ: mangels Beweisen."],
["Wir liefern die Ware ___ Ihrer Bestellung. (genau so wie bestellt)",["gemäß","mangels","binnen"],"gemäß + Dativ: so, wie es festgelegt ist."]]);
C("refl",[
["In dieser Stadt lebt es ___ angenehm.",["sich","ihm","uns"],"es lebt sich + Adjektiv: Man kann hier angenehm leben."],
["Ich bin ___ keiner Schuld bewusst.",["mir","mich","sich"],"sich (Dativ) einer Sache bewusst sein: ich → mir."],
["Er maßt ___ an, alles besser zu wissen.",["sich","ihm","ihn"],"sich (Dativ) etwas anmaßen: etwas tun, wozu man kein Recht hat."],
["Das hast du ___ selbst zuzuschreiben.",["dir","dich","sich"],"sich (Dativ) etwas zuzuschreiben haben: selbst schuld sein. Du → dir."],
["Die beiden Kollegen vertrauen ___. (gegenseitig)",["einander","ihnen","sie"],"einander zeigt die Gegenseitigkeit: A vertraut B, und B vertraut A."],
["Ich verbitte ___ diesen Ton!",["mir","mich","sich"],"sich (Dativ) etwas verbitten: etwas nicht dulden. Ich → mir."]]);
C("perf",[
["Kaum ___ wir angekommen, da begann es zu regnen.",["waren","sind","hatten"],"Kaum … da: Das erste Ereignis liegt vorher, also Plusquamperfekt. ankommen bildet es mit sein."],
["Ich weiß, dass sie lange ___.",["hat warten müssen","warten müssen hat","warten gemusst hat"],"Ersatzinfinitiv im Nebensatz: hat steht vor den beiden Infinitiven."],
["Sie hat sich die Haare schneiden ___.",["lassen","gelassen","zu lassen"],"lassen + Infinitiv bildet das Perfekt mit dem Infinitiv: hat schneiden lassen."],
["Er ___ den Termin wohl vergessen haben. (Vermutung)",["wird","wurde","hat"],"Futur II mit wohl: eine Vermutung über die Vergangenheit."]]);
C("indef",[
["So viel Lob kann ___ auch unangenehm sein. (man)",["einem","man","einen"],"man hat nur den Nominativ. Im Dativ steht einem."],
["So etwas macht ___ nachdenklich. (man)",["einen","einem","man"],"man hat nur den Nominativ. Im Akkusativ steht einen."],
["Sie sprach mit ___, den ich nicht kannte.",["jemandem","jemanden","jemandes"],"mit + Dativ: jemandem (gesprochen auch jemand)."],
["___ der Gäste hat sich beschwert. (niemand von ihnen)",["Keiner","Kein","Keinen"],"Ohne Nomen dahinter bekommt kein die Endung: keiner der Gäste."],
["Moderne Musik ist nicht ___ Sache. (nicht alle mögen sie)",["jedermanns","jedermann","jedem"],"jedermanns ist der Genitiv von jedermann: nicht jedermanns Sache."],
["Er hat ___ erzählt, was nicht stimmt.",["manches","mancher","manchem"],"manches, was …: Akkusativ Neutrum. Danach steht was."]]);
C("korrelat",[
["Er hat ___ versäumt, die Frist zu verlängern.",["es","dies","daran"],"es versäumen, … zu + Infinitiv: es kündigt die Infinitivgruppe an."],
["Das Problem besteht ___, dass das Geld fehlt.",["darin","daraus","daran"],"bestehen in: Das ist der Kern der Sache. bestehen aus nennt dagegen Teile."],
["Es kommt ___ an, wie schnell wir handeln.",["darauf","daran","darum"],"es kommt auf etwas an → darauf, wie …"],
["Welcher Satz ist richtig? (Nebensatz zuerst)",["Dass er kommt, freut mich.","Dass er kommt, es freut mich.","Dass er kommt, mich freut es."],"Steht der Nebensatz vorn, fällt es weg. Danach kommt sofort das Verb."]]);
C("register",[
["Eine Gebühr ___: Welches Verb ist am förmlichsten?",["entrichten","bezahlen","blechen"],"entrichten ist Amtssprache, bezahlen ist neutral, blechen ist sehr locker."],
["Welcher Anfang passt in einen Geschäftsbrief?",["Wir bedauern, Ihnen mitteilen zu müssen, dass …","Leider müssen wir dir heute schreiben, dass …","Das ist jetzt echt dumm gelaufen, aber leider …"],"bedauern + Infinitivgruppe und Ihnen: höflich und förmlich."],
["Wie heißt „Wir prüfen den Antrag“ mit einem Nomen-Verb-Gefüge?",["Wir unterziehen den Antrag einer Prüfung.","Wir werden den Antrag bald genau prüfen.","Der Antrag wird von uns gerade geprüft."],"einer Prüfung unterziehen: Das Nomen trägt die Bedeutung, der Ton wird förmlich."],
["Welcher Satz ist sachlich und höflich?",["Ihre Unterlagen sind leider noch unvollständig.","Sie haben schon wieder die Hälfte vergessen!","So geht das wirklich nicht, da fehlt ja alles!"],"Die Sache steht im Mittelpunkt, nicht der Fehler der Person."],
["Welche Fassung ist am förmlichsten?",["aufgrund einer Erkrankung","weil er krank war","weil's ihm mies ging"],"Präposition + Nomen statt Nebensatz: typisch für formelle Texte."],
["Welcher Satz passt in eine Nachricht an Freunde?",["Meld dich, wenn du Zeit hast!","Ich ersuche um Rückmeldung.","Um Antwort wird gebeten."],"Imperativ und du sind locker. Die anderen Sätze wären hier steif."]]);
C("wortb",[
["___ Irrtum",["der","das","die"],"-tum ist meist das. Irrtum und Reichtum sind die Ausnahmen: der Irrtum."],
["___ Erlaubnis",["die","das","der"],"Nomen auf -nis sind das oder die: die Erlaubnis, aber das Ergebnis."],
["Papier, das leicht brennt, ist leicht ___.",["brennbar","brennhaft","brennlich"],"-bar: kann brennen. brennbar."],
["Er sah mich ___ an. (Er glaubte mir nicht.)",["ungläubig","unglaublich","unglaubhaft"],"ungläubig ist die Person, die nicht glaubt. unglaublich ist die Sache."],
["Das Gegenteil von legal heißt ___.",["illegal","unlegal","inlegal"],"Bei Fremdwörtern steht vor l oft il-: illegal, illoyal."],
["Die Ärztin hat mir ein Medikament ___. (Rezept)",["verschrieben","beschrieben","umgeschrieben"],"verschreiben: ein Rezept geben. Die Vorsilbe ändert die Bedeutung."],
["Die Summe stimmt nicht. Ich habe mich ___.",["verrechnet","berechnet","errechnet"],"sich ver- + Verb zeigt oft einen Fehler: sich verrechnen, sich versprechen."]]);
C("lang",[
["___ Bauordnungsnovelle",["die","das","der"],"Das letzte Nomen entscheidet: die Novelle (eine Änderung des Gesetzes)."],
["___ Flächenwidmungsplan",["der","die","das"],"Das letzte Nomen entscheidet: der Plan."],
["Verhandlung + Ergebnis = ___",["Verhandlungsergebnis","Verhandlungergebnis","Verhandlungenergebnis"],"Nach -ung steht fast immer ein Fugen-s."],
["Eine Arbeitszeitverkürzung ist eine Verkürzung ___.",["der Arbeitszeit","durch Arbeitszeit","für die Arbeit"],"Von hinten lesen: die Verkürzung, und wovon? Der Arbeitszeit."]]);
C("fehler",[
["Aufgrund des starken Regen wurde das Konzert abgesagt.",["des starken Regen","wurde das Konzert","abgesagt"],"Genitiv maskulin mit -s: aufgrund des starken Regens."],
["Die Zahl der Anträge sind deutlich gestiegen.",["sind","Die Zahl der Anträge","deutlich gestiegen"],"Das Subjekt ist die Zahl (Singular): Die Zahl der Anträge ist gestiegen."],
["Er hat den Vertrag unterschrieben, ohne das er ihn gelesen hat.",["ohne das","den Vertrag unterschrieben","gelesen hat"],"Die Konjunktion heißt ohne dass, mit Doppel-s."],
["Das ist eines der alten Häuser, das seit Jahren unter Denkmalschutz stehen.",["das seit Jahren","Das ist eines","der alten Häuser"],"Das Relativpronomen bezieht sich auf die Häuser (Plural): die seit Jahren unter Denkmalschutz stehen."],
["Meines Wissens nach ist die Frist schon abgelaufen.",["Meines Wissens nach","ist die Frist","schon abgelaufen"],"Zwei Wendungen sind vermischt: meines Wissens (Genitiv, ohne nach) oder meiner Meinung nach."]]);
/* Wo oder wohin?: feste Verben, deren Fall man nicht mit Wo/Wohin erklären kann */
PQ.push(...[
["Sie vertieft sich in ___ Text.","der Text",["den","dem"],"sich vertiefen in","akk","sich vertiefen in + Akkusativ: im Bild eine Bewegung hinein."],
["Das Gutachten beruht auf ___ falschen Annahme.","die Annahme",["einer","eine"],"beruhen auf","dat","beruhen auf + Dativ, wie basieren auf."],
["Er zweifelt an ___ Ergebnis.","das Ergebnis",["dem","das"],"zweifeln an","dat","zweifeln an + Dativ."],
["Wir halten an ___ Plan fest.","der Plan",["dem","den"],"festhalten an","dat","festhalten an + Dativ: nicht aufgeben."],
["Die Firma passt sich an ___ neuen Markt an.","der Markt",["den","dem"],"sich anpassen an","akk","sich anpassen an + Akkusativ."],
["Das grenzt an ___ Wunder.","das Wunder",["ein","einem"],"grenzen an","akk","grenzen an + Akkusativ: Es ist fast ein Wunder."],
["Sie beharrt auf ___ Standpunkt.","der Standpunkt",["ihrem","ihren"],"beharren auf","dat","beharren auf + Dativ: nicht nachgeben."],
["Er ist in ___ Skandal verwickelt.","der Skandal",["einen","einem"],"verwickelt in","akk","in etwas verwickelt sein + Akkusativ, obwohl sich nichts bewegt."]
].map(([s,n,o,v,cs,why],i)=>({s,lv:"C1",n,o:i%2?[o[1],o[0]]:o,c:i%2?1:0,why,v,cs})));
})();
