/* fragen-mehr */
/* mpart-mehr */
/* ---------- topics + home ---------- */
GT.neg={name:"Verneinung",badge:"nicht · kein",tip:"Erst fragen: Ist es ein Nomen mit ein oder ohne Artikel? Dann kein. Alles andere: nicht.",src:["grammis","lingolia","dwds"],
 lg:'<span><b class="wt ng lgk">nicht</b> Verneinung</span><span><b class="wt v lgk">Verb</b> Satzklammer</span>',
 cards:[
 {b:"kein",st:D("Ich~s|habe~v|kein~ng|Auto|.~p","2-3a:kein + Nomen"),tx:"kein = nicht + ein",gt:"Ein Nomen mit <b>ein</b> oder ganz ohne Artikel verneinst du mit <b>kein</b>.",say:"Ich habe kein Auto."},
 {b:"Endungen",st:D("Ich~s|trinke~v|keinen~ng|Kaffee~a|.~p","2-3a:Akkusativ mask."),tx:"kein hat die Endungen von ein",gt:"Kaffee → keinen Kaffee. Anders als ein hat kein einen Plural: <b>keine</b> Pläne.",say:"Ich trinke keinen Kaffee."},
 {b:"nicht",st:D("Ich~s|kenne~v|den Mann~a|nicht~ng|.~p"),tx:"der · mein · Namen → nicht",gt:"Bei bestimmtem Artikel, Possessivwort (mein, dein …) oder Namen steht <b>nicht</b>. Das ist nicht mein Auto.",say:"Ich kenne den Mann nicht."},
 {b:"Ganzer Satz",st:D("Ich~s|habe~v|den Plan|nicht~ng|gesehen~v|.~p","1-4a:Satzklammer"),tx:"nicht vor Verb 2",gt:"Verneinst du den ganzen Satz, steht <b>nicht</b> möglichst weit hinten, aber vor dem zweiten Teil der Satzklammer.",say:"Ich habe den Plan nicht gesehen."},
 {b:"Trennbar",st:D("Ich~s|rufe~v|dich|morgen|nicht~ng|an~v|.~p","1-5a:Satzklammer"),tx:"nicht vor der Vorsilbe",gt:"Die Vorsilbe schließt die Klammer, also steht <b>nicht</b> direkt davor. Zeitangaben wie morgen stehen vor nicht.",say:"Ich rufe dich morgen nicht an."},
 {b:"Adjektiv",st:D("Das Haus~s|ist~v|nicht~ng|groß|.~p","2-3b:vor dem Adjektiv"),tx:"nicht + Adjektiv",gt:"<b>nicht</b> steht direkt vor einem Adjektiv oder einem Adverb der Art und Weise: nicht groß, nicht gut, nicht schnell.",say:"Das Haus ist nicht groß."},
 {b:"Ort · Richtung",st:D("Ich~s|fahre~v|heute|nicht~ng|nach Wien|.~p","3-4b:vor der Richtung"),tx:"nicht vor Ort und Richtung",gt:"<b>nicht</b> steht vor einer Orts- oder Richtungsangabe: nicht nach Wien, nicht im Büro.",say:"Ich fahre heute nicht nach Wien."},
 {b:"sondern",st:D("Nicht~ng|ich~s|war~v|das,|sondern~k|Anna|.~p","0-1a:nur dieser Teil"),tx:"nicht X, sondern Y",gt:"Verneinst du nur einen Teil, setze <b>nicht</b> direkt davor und korrigiere mit <b>sondern</b>.",say:"Nicht ich war das, sondern Anna."}],
 q:[
 {s:"Ich habe ___ Zeit.",o:["keine","nicht","kein"],why:"Zeit ist feminin ohne Artikel: keine Zeit.",lv:"A1"},
 {s:"Das ist ___ mein Auto.",o:["nicht","kein","keine"],why:"Ein Possessivpronomen (mein) wird mit nicht verneint.",lv:"A1"},
 {s:"Ich trinke ___ Kaffee.",o:["keinen","kein","nicht"],why:"Kaffee ist maskulin, Akkusativ, ohne Artikel: keinen.",lv:"A1"},
 {s:"Er ist heute ___ müde.",o:["nicht","kein","keine"],why:"Ein Adjektiv wird mit nicht verneint.",lv:"A1"},
 {s:"Wir haben ___ Kinder.",o:["keine","keinen","nicht"],why:"Plural ohne Artikel: keine.",lv:"A1"},
 {s:"Ich habe ___ Lust.",o:["keine","kein","nicht"],why:"Lust ist feminin: keine Lust.",lv:"A2"},
 {s:"Hast du ___ Hunger?",o:["keinen","kein","nicht"],why:"Hunger ist maskulin, Akkusativ: keinen.",lv:"A2"},
 {s:"Das ist ___ gute Idee.",o:["keine","nicht","kein"],why:"eine gute Idee → keine gute Idee.",lv:"A2"},
 {s:"Ich kenne den Architekten ___.",o:["nicht","kein","keinen"],why:"Bestimmter Artikel (den): nicht, am Ende.",lv:"A2"},
 {s:"Ich habe den Plan ___.",o:["nicht gesehen","gesehen nicht","kein gesehen"],why:"nicht steht vor Verb 2 (gesehen).",lv:"A2"},
 {s:"Sie hat das Formular ___.",o:["nicht ausgefüllt","ausgefüllt nicht","kein ausgefüllt"],why:"nicht vor dem Partizip am Ende.",lv:"A2"},
 {s:"Ich rufe dich morgen ___.",o:["nicht an","an nicht","kein an"],why:"nicht steht vor der trennbaren Vorsilbe an.",lv:"A2"},
 {s:"Wir fahren heute ___.",o:["nicht nach Graz","nach Graz nicht","kein nach Graz"],why:"nicht steht vor einer Richtungsangabe.",lv:"A2"},
 {s:"Ich habe ___ Auto, sondern ein Fahrrad.",o:["kein","nicht","keine"],why:"ein Auto → kein Auto; sondern bringt die Korrektur.",lv:"A2"},
 {s:"Nicht ich habe das gemacht, ___ Anna.",o:["sondern","aber","oder"],why:"Nach einer Verneinung kommt die Korrektur mit sondern.",lv:"A2"},
 {s:"„Hast du keine Zeit?“ – „___, ich habe Zeit.“",o:["Doch","Ja","Nein"],why:"Ja sagen zu einer verneinten Frage: doch.",lv:"A2"},
 {s:"Ich habe heute noch ___ gegessen.",o:["nichts","nicht","kein"],why:"„nothing“ = nichts.",lv:"A2"},
 {s:"Er hat ___ Geld mehr.",o:["kein","keine","nicht"],why:"Geld ist neutral: kein Geld mehr = „no more money“.",lv:"B1"},
 {s:"Das Problem ist ___ gelöst.",o:["noch nicht","noch kein","nicht noch"],why:"„not yet“ = noch nicht.",lv:"B1"},
 {s:"Er kommt weder heute ___ morgen.",o:["noch","oder","nicht"],why:"Festes Paar: weder … noch (= „neither … nor“).",lv:"B1"},
 {s:"Wir brauchen ___ neuen Pläne.",o:["keine","keinen","nicht"],why:"Plural Akkusativ: keine (und das Adjektiv nimmt -en).",lv:"B1"}],
 th:`<div class="tc df"><h3>1 · Die einfache Regel <small>A1</small></h3><p class="memo"><b>kein</b> verneint ein Nomen mit unbestimmtem Artikel oder ohne Artikel. <b>nicht</b> verneint alles andere: Verben, Adjektive, bestimmte Nomen.</p><p class="tline">Ich habe kein Auto. · Ich arbeite nicht.</p></div>
<div class="tc df"><h3>2 · Schritt für Schritt <small>A2</small></h3><div class="rows"><div><span>1 Nomen mit ein-/ohne Artikel</span><span>Ich habe ein Auto → Ich habe <b>kein</b> Auto.</span></div><div><span>2 Mit der/die/das</span><span>Ich kenne den Mann → Ich kenne den Mann <b>nicht</b>.</span></div><div><span>3 Verb</span><span>Ich schlafe <b>nicht</b>.</span></div><div><span>4 Adjektiv</span><span>Er ist <b>nicht</b> müde.</span></div></div></div>
<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>B1</small></h3><div class="rows"><div><span>Position von nicht</span><span>Am Satzende, wenn es das Verb verneint; sonst vor dem Teil, den du verneinen willst.</span></div><div><span>sondern</span><span>Nicht heute, sondern morgen.</span></div><div><span>weder … noch</span><span>Ich habe weder Zeit noch Geld.</span></div><div><span>nie · niemand · nichts</span><span>Er sagt nichts. · Ich sehe niemanden.</span></div></div></div>
<div class="tc df"><h3>nicht oder kein? <small>A1</small></h3><p class="tline"><b>kein</b> = no, not a · <b>nicht</b> = not. Im Englischen heißt beides oft „not“.</p>
<div class="nt"><div class="hd"><span>Verneint wird</span><span>Wort</span><span>Beispiel</span></div>
<div><span>Nomen mit <i>ein</i> oder ohne Artikel</span><span class="k">kein</span><span>Ich habe <b>kein</b> Auto.<br>Ich trinke <b>keinen</b> Kaffee.</span></div>
<div><span>alles andere: Verb, Adjektiv, <i>der</i>, <i>mein</i>, Namen</span><span class="g">nicht</span><span>Ich kenne den Mann <b>nicht</b>.<br>Das ist <b>nicht</b> mein Auto.<br>Er ist <b>nicht</b> müde.</span></div></div></div>
<div class="tc df"><h3>Wo steht nicht? <small>A2</small></h3>${D("Ich~s|habe~v|den Plan|nicht~ng|gesehen~v|.~p","1-4a:Satzklammer")}<p class="tline">Ganzer Satz: so spät wie möglich, aber vor Verb 2.</p>
<div class="nt" style="--nc:8.2em minmax(0,1fr)"><div class="hd"><span>nicht steht …</span><span>Beispiel</span></div>
<div><span>vor Verb 2</span><span>Ich habe ihn <b>nicht</b> gefragt.</span></div>
<div><span>vor dem Präfix</span><span>Ich rufe dich <b>nicht</b> an.</span></div>
<div><span>vor dem Adjektiv</span><span>Das Haus ist <b>nicht</b> groß.</span></div>
<div><span>vor Ort, Richtung</span><span>Ich fahre <b>nicht</b> nach Wien.</span></div>
<div><span>nach Zeit, Objekt</span><span>Ich sehe ihn heute <b>nicht</b>.</span></div></div></div>
<div class="tc df"><h3>kein · Formen <small>A1–A2</small></h3><div class="box" role="img" aria-label="kein nach Fall und Genus">
<span class="bh"></span><span class="bh">mask.</span><span class="bh">neutr.</span><span class="bh">fem.</span><span class="bh">Plural</span>
<span class="bl" style="grid-row:2">Nom</span><span class="bl" style="grid-row:3">Akk</span><span class="bl" style="grid-row:4">Dat</span><span class="bl" style="grid-row:5">Gen</span>
<b class="c nom" style="grid-area:2/2/3/3">kein</b><b class="c akk" style="grid-area:3/2/4/3">keinen</b>
<b class="c same h2" style="grid-area:2/3/4/4">kein</b><b class="c same h2" style="grid-area:2/4/4/5">keine</b><b class="c same h2" style="grid-area:2/5/4/6">keine</b>
<b class="c dat b2" style="grid-area:4/2/5/4">keinem</b><b class="c dat" style="grid-area:4/4/5/5">keiner</b><b class="c dat" style="grid-area:4/5/5/6">keinen <small>+n</small></b>
<b class="c gen b2" style="grid-area:5/2/6/4">keines</b><b class="c gen b2" style="grid-area:5/4/6/6">keiner</b></div>
<p class="tline">Wie ein, plus Plural. Nur <b>keinen</b> (Akk. mask.) unterscheidet sich vom Nominativ.</p></div>
<div class="tc df" data-pv="Kommst du nicht? – Doch!"><h3>doch, nichts, nie <small>A2</small></h3>
<div class="nt" style="--nc:6.4em 6em minmax(0,1fr)"><div class="hd"><span>Wort</span><span>English</span><span>Beispiel</span></div>
<div><span class="k">doch</span><span>yes (after a negative)</span><span>Kommst du nicht? – <b>Doch!</b></span></div>
<div><span class="g">nichts</span><span>nothing</span><span>Ich habe <b>nichts</b> gehört.</span></div>
<div><span class="g">nie</span><span>never</span><span>Er ist <b>nie</b> pünktlich.</span></div>
<div><span class="g">niemand</span><span>nobody</span><span><b>Niemand</b> hat angerufen.</span></div>
<div><span class="g">nirgends</span><span>nowhere</span><span>Ich finde den Schlüssel <b>nirgends</b>.</span></div>
<div><span class="g">noch nicht</span><span>not yet</span><span>Der Plan ist <b>noch nicht</b> fertig.</span></div>
<div><span class="g">nicht mehr</span><span>no longer</span><span>Sie wohnt <b>nicht mehr</b> in Graz.</span></div>
<div><span class="g">kein … mehr</span><span>no more, not … any more</span><span>Ich habe <b>keine</b> Zeit <b>mehr</b>.</span></div></div></div>
<div class="tc df"><h3>sondern · weder … noch <small>B1</small></h3>
<div class="nt" style="--nc:8.2em minmax(0,1fr)"><div class="hd"><span>Form</span><span>Beispiel</span></div>
<div><span class="k">nicht …, sondern</span><span><b>Nicht</b> ich war das, <b>sondern</b> Anna.</span></div>
<div><span class="k">kein …, sondern</span><span>Das ist <b>kein</b> Fehler, <b>sondern</b> Absicht.</span></div>
<div><span class="k">weder … noch</span><span>Er kommt <b>weder</b> heute <b>noch</b> morgen.</span></div>
<div><span class="k">gar nicht · gar kein</span><span>Das stimmt <b>gar nicht</b>. Ich habe <b>gar keine</b> Ahnung.</span></div></div>
<p class="tline">sondern berichtigt nach einer Verneinung; aber fügt nur einen Gegensatz hinzu.</p></div>
<div class="tc df"><h3>Warum? kein statt nicht <small>A1</small></h3><p class="memo"><b>kein</b> ist die Verneinung von <b>ein</b>. Wo man „ein“ sagen könnte oder gar keinen Artikel hat, sagt man „kein“. Alles andere (Verben, Adjektive, bestimmte Artikel) verneint man mit <b>nicht</b>.</p><p class="tline">ein Auto → kein Auto · das Auto → nicht das Auto</p></div>`};

const TK=a=>'<div class="tkm">'+a.map(([c,l,w])=>'<div class="'+c+'">'+(l?'<small>'+l+'</small>':'')+'<span>'+w+'</span></div>').join("")+'</div>';
GT.tekamolo={name:"TEKAMOLO",badge:"Te · Ka · Mo · Lo",tip:"Stelle vier Fragen in dieser Reihenfolge: wann? warum? wie? wo? Das ist die neutrale Reihenfolge, dein sicherer Standard. Neues oder Wichtiges rückt nach hinten.",src:["grammis","lingolia","dw"],
 lg:'<span><i class="sw" style="background:var(--mkey)"></i> Verb</span><span><i class="sw te"></i> Te wann?</span><span><i class="sw ka"></i> Ka warum?</span><span><i class="sw mo"></i> Mo wie?</span><span><i class="sw lo"></i> Lo wo?</span>',
 cards:[
 {b:"Die Reihenfolge",st:TK([["x","","Ich"],["v","","fahre"],["te","Te · wann?","heute"],["ka","Ka · warum?","wegen der Arbeit"],["mo","Mo · wie?","mit dem Zug"],["lo","Lo · wo?","nach Wien"]]),tx:"Temporal · Kausal · Modal · Lokal",gt:"So stehen die zusätzlichen Angaben meistens in der Satzmitte: <b>wann – warum – wie – wo</b>. Jeder Teil beantwortet eine Frage.",say:"Ich fahre heute wegen der Arbeit mit dem Zug nach Wien."},
 {b:"Mittelfeld",st:TK([["x","","Wir"],["v","","haben"],["te","Te","gestern"],["mo","Mo","konzentriert"],["lo","Lo","im Büro"],["v","","gearbeitet"]]),tx:"TEKAMOLO füllt das Mittelfeld",gt:"Es steht zwischen den beiden Teilen der Verbklammer: <b>haben … gearbeitet</b>. Nicht jeder Satz braucht alle vier, aber die, die du brauchst, behalten diese Reihenfolge.",say:"Wir haben gestern konzentriert im Büro gearbeitet."},
 {b:"Te · wann?",st:TK([["x","","Ich"],["v","","arbeite"],["te","Te","jeden Tag"],["lo","Lo","im Büro"]]),tx:"Temporal: wann? wie oft? wie lange? seit wann?",gt:"gestern, heute, jeden Tag, drei Stunden, seit Montag. Die Zeit steht meistens zuerst.",say:"Ich arbeite jeden Tag im Büro."},
 {b:"Ka · warum?",st:TK([["x","","Wir"],["v","","bleiben"],["ka","Ka","wegen des Wetters"],["lo","Lo","zu Hause"]]),tx:"Kausal: warum? weshalb?",gt:"wegen des Wetters (Genitiv), aus Angst, deshalb, daher. Ein Grund steht nach der Zeit.",say:"Wir bleiben wegen des Wetters zu Hause."},
 {b:"Mo · wie?",st:TK([["x","","Sie"],["v","","fährt"],["mo","Mo","mit dem Zug"],["lo","Lo","nach Graz"]]),tx:"Modal: wie? womit? auf welche Art?",gt:"schnell, gern, mit dem Zug, ohne Hilfe, leider. Die Art und Weise steht nach dem Grund und vor dem Ort.",say:"Sie fährt mit dem Zug nach Graz."},
 {b:"Lo · wo?",st:TK([["x","","Er"],["v","","wohnt"],["te","Te","seit 2020"],["lo","Lo","in Wien"]]),tx:"Lokal: wo? wohin? woher?",gt:"in Wien, nach Hause, aus dem Büro. Der Ort steht im Mittelfeld zuletzt.",say:"Er wohnt seit 2020 in Wien."},
 {b:"Pronomen",st:TK([["x","","Ich"],["v","","gebe"],["o","Akk","es"],["o","Dat","dir"],["te","Te","morgen"]]),tx:"Pronomen stehen zuerst",gt:"Kurze Pronomen stehen direkt nach dem Verb, vor TEKAMOLO. Bei zwei Pronomen: <b>Akk vor Dat</b> – es dir, nicht dir es.",say:"Ich gebe es dir morgen."},
 {b:"Objekte",st:TK([["x","","Ich"],["v","","schenke"],["o","Dat","meiner Mutter"],["o","Akk","einen Ring"]]),tx:"Zwei Nomen: Dativ vor Akkusativ",gt:"Ein Pronomen steht vor einem Nomen: Ich schenke <b>ihr</b> einen Ring. Ich schenke <b>ihn</b> meiner Mutter.",say:"Ich schenke meiner Mutter einen Ring."},
 {b:"Vorfeld",st:TK([["te","Te","Morgen"],["v","","fahre"],["x","","ich"],["mo","Mo","mit dem Zug"],["lo","Lo","nach Wien"]]),tx:"Jeder Teil kann zuerst stehen",gt:"Zur Betonung kannst du einen Teil auf Position 1 setzen. Das Verb bleibt an zweiter Stelle, die anderen Teile behalten ihre Reihenfolge: <b>Morgen fahre ich mit dem Zug nach Wien.</b>",say:"Morgen fahre ich mit dem Zug nach Wien."},
 {b:"Kein Gesetz",st:TK([["x","","Ich"],["v","","fahre"],["te","Te","morgen"],["lo","Lo","nach Wien"],["mo","Mo","mit dem Zug"]]),tx:"Die neue Information steht zuletzt",gt:"TEKAMOLO ist die neutrale Reihenfolge. Wenn das Verkehrsmittel die Hauptsache ist, darf es nach hinten rücken: nach Wien <b>mit dem Zug</b>. Lerne zuerst den Standard und achte dann darauf, wie echte Texte davon abweichen.",say:"Ich fahre morgen nach Wien mit dem Zug."}],
 q:[
 {s:"„mit dem Zug“ beantwortet die Frage …",o:["Wie?","Wann?","Wohin?"],why:"Wie man reist, ist Modal (wie?).",lv:"A2"},
 {s:"„nach Wien“ beantwortet die Frage …",o:["Wohin?","Wann?","Warum?"],why:"Eine Richtung ist Lokal (wohin?).",lv:"A2"},
 {s:"„seit Montag“ beantwortet die Frage …",o:["Seit wann?","Wohin?","Warum?"],why:"Ein Zeitpunkt ist Temporal (seit wann?).",lv:"A2"},
 {s:"„wegen des Wetters“ beantwortet die Frage …",o:["Warum?","Wann?","Wie?"],why:"wegen + Genitiv nennt einen Grund: Kausal (warum?).",lv:"B1"},
 {s:"Welche Gruppe gehört NICHT zu TEKAMOLO?",o:["Konditional","Kausal","Modal"],why:"TEKAMOLO = Temporal, Kausal, Modal, Lokal.",lv:"B1"},
 {s:"Neutrale Reihenfolge: Ich fahre ___.",o:["morgen mit dem Zug nach Wien","nach Wien mit dem Zug morgen","nach Wien morgen mit dem Zug"],why:"Te – Mo – Lo: morgen, mit dem Zug, nach Wien.",lv:"A2"},
 {s:"Neutrale Reihenfolge: Er ist ___ gefahren.",o:["heute mit dem Auto nach Graz","nach Graz heute mit dem Auto","mit dem Auto nach Graz heute"],why:"Te – Mo – Lo, zwischen ist und gefahren.",lv:"A2"},
 {s:"Neutrale Reihenfolge: Wir bleiben ___.",o:["wegen des Wetters zu Hause","zu Hause wegen des Wetters"],why:"Ka vor Lo: wegen des Wetters (warum?), zu Hause (wo?).",lv:"B1"},
 {s:"Neutrale Reihenfolge: Sie hat ___ gearbeitet.",o:["gestern gern im Garten","im Garten gestern gern","gern im Garten gestern"],why:"Te – Mo – Lo: gestern, gern, im Garten.",lv:"B1"},
 {s:"Neutrale Reihenfolge: Er arbeitet ___.",o:["jeden Tag sehr konzentriert im Büro","sehr konzentriert jeden Tag im Büro","im Büro jeden Tag sehr konzentriert"],why:"Te – Mo – Lo: jeden Tag, sehr konzentriert, im Büro.",lv:"B1"},
 {s:"Ich gebe ___ morgen.",o:["es dir","dir es","dem Kind es"],why:"Pronomen zuerst, Akk vor Dat: es dir.",lv:"B1"},
 {s:"Ich schenke ___.",o:["meiner Mutter einen Ring","einen Ring meiner Mutter"],why:"Zwei Nomen: Dativ vor Akkusativ.",lv:"B1"},
 {s:"Morgen ___ nach Wien.",o:["fahre ich","ich fahre","ich fahren"],why:"Etwas auf Position 1: Das Verb bleibt an zweiter Stelle, also folgt das Subjekt.",lv:"A2"},
 {s:"Seit 2020 ___ ich in Graz.",o:["wohne","wohnen","gewohnt"],why:"Auf Position 1 steht seit 2020; das Verb bleibt auf Position 2.",lv:"A2"},
 {s:"Neutrale Reihenfolge: Der Vortrag findet ___ statt.",o:["nächste Woche wegen des großen Interesses im Saal","wegen des großen Interesses nächste Woche im Saal","im Saal nächste Woche wegen des großen Interesses"],why:"Te – Ka – Lo: nächste Woche, wegen des großen Interesses, im Saal.",lv:"B2"},
 {s:"„gestern“ beantwortet die Frage …",o:["Wann?","Wo?","Wie?"],why:"Ein Zeitpunkt ist Temporal (wann?).",lv:"A2"},
 {s:"„im Garten“ beantwortet die Frage …",o:["Wo?","Wann?","Wie?"],why:"Ein Ort ist Lokal (wo?).",lv:"A2"},
 {s:"„gern“ beantwortet die Frage …",o:["Wie?","Wohin?","Wann?"],why:"Wie etwas geschieht, ist Modal (wie?).",lv:"A2"},
 {s:"„aus Angst“ beantwortet die Frage …",o:["Warum?","Wie?","Wo?"],why:"Ein Grund ist Kausal (warum?).",lv:"B1"},
 {s:"„bis Freitag“ beantwortet die Frage …",o:["Bis wann?","Wohin?","Warum?"],why:"Eine Zeitgrenze ist Temporal (bis wann?).",lv:"B1"},
 {s:"„vor dem Haus“ beantwortet die Frage …",o:["Wo?","Wohin?","Wann?"],why:"Ein Ort ist Lokal (wo?).",lv:"A2"},
 {s:"Neutrale Reihenfolge: Wir fahren ___.",o:["im Sommer mit dem Rad nach Italien","mit dem Rad im Sommer nach Italien","nach Italien im Sommer mit dem Rad"],why:"Te – Mo – Lo: im Sommer, mit dem Rad, nach Italien.",lv:"B1"},
 {s:"Neutrale Reihenfolge: Sie wohnt ___.",o:["seit zwei Jahren gern in Wien","gern in Wien seit zwei Jahren","in Wien seit zwei Jahren gern"],why:"Te – Mo – Lo: seit zwei Jahren, gern, in Wien.",lv:"B1"},
 {s:"Neutrale Reihenfolge: Der Zug fährt ___ ab.",o:["heute wegen der Verspätung von Gleis 3","von Gleis 3 heute wegen der Verspätung","wegen der Verspätung von Gleis 3 heute"],why:"Te – Ka – Lo: heute, wegen der Verspätung, von Gleis 3.",lv:"B2"},
 {s:"Neutrale Reihenfolge: Ich lese ___.",o:["abends gern im Bett","gern abends im Bett","im Bett abends gern"],why:"Te – Mo – Lo: abends, gern, im Bett.",lv:"B1"},
 {s:"Ich schicke ___ heute.",o:["sie ihm","ihm sie","dem Kind sie"],why:"Zwei Pronomen: Akkusativ vor Dativ: sie ihm.",lv:"B1"},
 {s:"Ich gebe ___.",o:["ihm das Buch","das Buch ihm"],why:"Ein Pronomen steht vor dem Nomen: ihm das Buch.",lv:"B1"},
 {s:"Wegen des Staus ___ wir zu spät.",o:["kamen","wir kamen","gekommen"],why:"Auf Platz 1 steht die Angabe, das Verb steht auf Platz 2.",lv:"B1"},
 {s:"Im Sommer ___ wir oft am See.",o:["sind","wir","waren"],why:"Das konjugierte Verb steht immer auf Platz 2: Im Sommer sind wir …",lv:"A2"},
 {s:"Die richtige Reihenfolge ist …",o:["Temporal – Kausal – Modal – Lokal","Lokal – Modal – Kausal – Temporal","Modal – Lokal – Temporal – Kausal"],why:"TEKAMOLO: Te – Ka – Mo – Lo.",lv:"A2"}],
 th:`<div class="tc df"><h3>1 · Die einfache Regel <small>B1</small></h3><p class="memo">Im Mittelfeld stehen die Angaben meist in dieser Reihenfolge: <b>Te</b>mporal (wann), <b>Ka</b>usal (warum), <b>Mo</b>dal (wie), <b>Lo</b>kal (wo).</p><p class="tline">Ich fahre morgen wegen der Arbeit mit dem Zug nach Wien.</p></div>
<div class="tc df"><h3>2 · Schritt für Schritt <small>B1</small></h3><div class="rows"><div><span>1 Te (wann)</span><span>morgen</span></div><div><span>2 Ka (warum)</span><span>wegen der Arbeit</span></div><div><span>3 Mo (wie)</span><span>mit dem Zug</span></div><div><span>4 Lo (wo/wohin)</span><span>nach Wien</span></div></div></div>
<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>B2</small></h3><div class="rows"><div><span>Pronomen zuerst</span><span>Ich gebe es ihm morgen. (Pronomen vor den Angaben)</span></div><div><span>Betonung</span><span>Das Wichtige kann nach vorn: Morgen fahre ich mit dem Zug nach Wien.</span></div><div><span>Nicht streng</span><span>Die Reihenfolge ist eine Tendenz, keine feste Regel.</span></div><div><span>Mehrere Angaben</span><span>Meist reichen zwei oder drei Angaben im Satz.</span></div></div></div>
<div class="tc df"><h3>TEKAMOLO <small>A2</small></h3><p class="tline">Die übliche Reihenfolge der zusätzlichen Angaben in der Satzmitte.</p>
<div class="nt" style="--nc:5.4em 6.6em minmax(0,1fr)"><div class="hd"><span>Teil</span><span>Frage</span><span>Beispiele</span></div>
<div><span class="g">Te</span><span>wann?<br>wie oft?</span><span>gestern, heute, jeden Tag, seit Montag, drei Stunden</span></div>
<div><span class="g">Ka</span><span>warum?</span><span>wegen des Regens, aus Angst, deshalb</span></div>
<div><span class="g">Mo</span><span>wie?<br>womit?</span><span>schnell, gern, mit dem Zug, ohne Hilfe</span></div>
<div><span class="g">Lo</span><span>wo?<br>wohin?</span><span>in Wien, nach Hause, aus dem Büro</span></div></div></div>
<div class="tc df" data-pv="Ich gebe es morgen gern im Büro ab."><h3>Der ganze Satz <small>A2</small></h3>${TK([["x","","Ich"],["v","","gebe"],["o","","es"],["te","Te","morgen"],["mo","Mo","gern"],["lo","Lo","im Büro"],["v","","ab"]])}
<div class="nt" style="--nc:6.4em minmax(0,1fr)"><div class="hd"><span>Platz</span><span>Was steht dort</span></div>
<div><span class="g">1</span><span>Subjekt oder ein anderer Teil (Vorfeld)</span></div>
<div><span class="g">2</span><span>das konjugierte Verb</span></div>
<div><span class="g">Mitte</span><span>Pronomen, dann Te – Ka – Mo – Lo</span></div>
<div><span class="g">Ende</span><span>zweiter Verbteil: ab, gegeben, gearbeitet</span></div></div></div>
<div class="tc df" data-pv="Pronomen zuerst: Ich schenke ihr einen Ring."><h3>Objekte &amp; Pronomen <small>B1</small></h3>
<div class="nt" style="--nc:8.4em minmax(0,1fr)"><div class="hd"><span>Regel</span><span>Beispiel</span></div>
<div><span class="k">Pronomen zuerst</span><span>Ich schenke <b>ihr</b> einen Ring.<br>Ich schenke <b>ihn</b> meiner Mutter.</span></div>
<div><span class="k">zwei Pronomen: Akk – Dat</span><span>Ich gebe <b>es dir</b>.</span></div>
<div><span class="k">zwei Nomen: Dat – Akk</span><span>Ich schenke <b>meiner Mutter einen Ring</b>.</span></div></div></div>
<div class="tc df kzk rest"><h3>Satz korrigieren <small>B1</small></h3>
<details><summary>Ich gebe <s>das Buch ihr</s>.</summary><p class="lsg">Ich gebe <b>ihr das Buch</b>.<small>Pronomen zuerst.</small></p></details>
<details><summary>Ich gebe <s>dir es</s>.</summary><p class="lsg">Ich gebe <b>es dir</b>.<small>Zwei Pronomen: erst Akkusativ, dann Dativ.</small></p></details>
<details><summary>Ich fahre <s>nach Wien morgen mit dem Zug</s>.</summary><p class="lsg">Ich fahre <b>morgen mit dem Zug nach Wien</b>.<small>Normalfall: Te – Ka – Mo – Lo.</small></p></details>
<details><summary>Ich schenke <s>einen Ring meiner Mutter</s>.</summary><p class="lsg">Ich schenke <b>meiner Mutter einen Ring</b>.<small>Zwei Nomen: erst Dativ, dann Akkusativ.</small></p></details>
<p class="tline">TEKAMOLO ist der sichere Normalfall, kein Gesetz.</p></div>
<div class="tc df"><h3>Wann gilt es nicht? <small>B1</small></h3>
<div class="nt" style="--nc:8.4em minmax(0,1fr)"><div class="hd"><span>Fall</span><span>Beispiel</span></div>
<div><span class="g">Betonung</span><span>Nach Wien fahre ich <b>mit dem Zug</b>. Der betonte Teil rückt nach hinten oder nach vorn.</span></div>
<div><span class="g">Vorfeld</span><span><b>Morgen</b> fahre ich mit dem Zug nach Wien.</span></div>
<div><span class="g">nicht</span><span>Ich fahre heute <b>nicht</b> nach Wien. Siehe Verneinung.</span></div></div>
<p class="tline">TEKAMOLO ist eine Gedächtnisstütze aus dem Deutschunterricht für Ausländer, kein Gesetz der Sprache. Sie ist deine sichere Grundregel.</p></div>`};
const TOPICS=[
 {t:"neg",n:"Verneinung",tag:"nicht · kein",ds:"nicht oder kein, und wo nicht steht · A1–B1"},
 {t:"mpart",n:"Modalpartikeln",tag:"doch · ja · mal",ds:"Ton statt Inhalt: doch, ja, mal, denn, halt, schon · A1–C1"},
 {t:"satz",n:"Satzbau",tag:"Satz",ds:"Verb an Position 2 & die Satzklammer · A1–B1"},
 {t:"tekamolo",n:"TEKAMOLO",tag:"wann · warum · wie · wo",ds:"Reihenfolge der Angaben im Mittelfeld · A2–B2"},
 {t:"art",n:"Artikel",tag:"der · die · das",ds:"Regeln nach Endung & ein schnelles Spiel · A1–B2"},
 {t:"fall",n:"Fälle & Pronomen",tag:"der · den · dem · des",ds:"Nominativ, Akkusativ, Dativ, Genitiv, mir · mich · A1–B1"},
 {t:"pron",n:"Pronomen",tag:"mir · mich",ds:"Personalpronomen im Akkusativ & Dativ · A1–B1"},
 {t:"prep",n:"Wo oder wohin?",tag:"Präp",ds:"Präpositionen mit Dativ & Akkusativ · A1–C1"},
 {t:"gen",n:"Genitiv",tag:"des · der",ds:"Formen, Präpositionen, Besitz · B1–C1"},
 {t:"adj",n:"Adjektivendungen",tag:"-e · -en · -er",ds:"der neue Plan · ein neuer Plan · neue Pläne · A2–C1"},
 {t:"komp",n:"Komparation",tag:"schnell · schneller · am schnellsten",ds:"Steigerung, Umlaut, unregelmäßig, so … wie, als, je … desto, Elativ · A2–C1"},
 {t:"konn",n:"Konnektoren",tag:"weil · denn · deshalb",ds:"Wohin geht das Verb? · A2–B2"},
 {t:"dopp",n:"Zweiteilige Konnektoren",tag:"sowohl … als auch",ds:"entweder … oder, weder … noch, je … desto · B1–C1"},
 {t:"konn2",n:"Konnektoren formell",tag:"dennoch · folglich · indem",ds:"Vorfeld, Mittelfeld, Nebensatz · B2–C1"},
 {t:"praes",n:"Präsens & Trennbare Verben",tag:"ich rufe … an",ds:"Endungen, Vokalwechsel, trennbare Verben · A1–B2"},
 {t:"perf",n:"Zeitformen",tag:"Perfekt",ds:"haben oder sein, Partizip II, Präteritum · A2–C1"},
 {t:"praet",n:"Präteritum & Futur",tag:"ging · wird gehen",ds:"Formen, Mischverben, Modal, Perfekt oder Präteritum, Futur · A2–C1"},
 {t:"vprep",n:"Verben mit Präpositionen",tag:"warten auf",ds:"feste Präposition, darauf, woran · A2–B2"},
 {t:"vkas",n:"Verben & Fälle",tag:"helfen + Dativ",ds:"welcher Fall nach welchem Verb, zwei Objekte, mich oder mir · A1–C1"},
 {t:"plural",n:"Plural & n-Deklination",tag:"Student → Studenten",ds:"Pluralendungen, Genus-Tipps, n-Deklination, nur Plural · A2–C1"},
 {t:"pfall",n:"Präpositionen & Fall",tag:"mit + Dativ",ds:"immer Akkusativ, immer Dativ, Kurzformen · A1–B2"},
 {t:"zeit",n:"Zeitangaben",tag:"am · um · im · seit · vor",ds:"am, um, im, seit, vor, ab, bis, für, während, Fragewörter, Datum und Uhrzeit · A2–C1"},
 {t:"rel",n:"Relativsätze",tag:"der · dem · dessen",ds:"Genus vom Nomen, Fall vom Satz · B1–B2"},
 {t:"modal",n:"Modalverben",tag:"kann · muss · soll",ds:"Formen, Perfekt, Vermutung, Behauptung · A1–C1"},
 {t:"zuinf",n:"zu + Infinitiv",tag:"um … zu",ds:"zu oder nicht, um / ohne / statt, haben / sein zu · A2–C1"},
 {t:"nebs",n:"Nebensätze",tag:"weil · dass · obwohl",ds:"Verb am Ende, Konjunktionen nach Art, Nebensatz zuerst · A2–C1"},
 {t:"pass",n:"Passiv",tag:"wird … gebaut",ds:"alle Zeiten, Zustand, Ersatzformen · B1–C1"},
 {t:"k2",n:"Konjunktiv II",tag:"wäre · hätte · würde",ds:"irreal, höflich, Wunsch, Vergangenheit · A2–C1"},
 {t:"k1",n:"Konjunktiv I",tag:"er sei · er habe",ds:"Indirekte Rede, Berichte · B2–C1"},
 {t:"oest",n:"Österreichisch",tag:"Paradeiser · Sackerl",ds:"Wörter und kleine Unterschiede, Amt und Bau · A2–B2"},
 {t:"wortb",n:"Wortbildung",tag:"-ung · -bar · ver-",ds:"Komposita, Endungen, Vorsilben, Artikel erkennen · A2–C1"},
 {t:"lang",n:"Lange Wörter",tag:"Mindesthaltbarkeitsdatum",ds:"Komposita von hinten lesen, Artikel, Fugen, Bindestrich · A2–C1"},
 {t:"zungen",n:"Zungenbrecher",tag:"Fischers Fritz",ds:"Laute üben mit Anhören · A2–B2"},
 {t:"fehler",n:"Fehlerjagd",tag:"Wo ist der Fehler?",ds:"die falsche Stelle im Satz finden · A2–C1"},
 {t:"refl",n:"Reflexiv",tag:"ich freue mich",ds:"mich oder mir, sich + Präposition, Stellung · A1–C1"},
 {t:"nvv",n:"Nomen-Verb-Verbindungen",tag:"in Frage stellen",ds:"formelles Deutsch für Briefe & Vorträge · B1–C1"},
 {t:"nom",n:"Nominalstil & Partizipien",tag:"die geplante Brücke",ds:"Partizipialattribute, Nominalisierung · B2–C1"},
 {t:"indef",n:"Indefinitpronomen & Partikeln",tag:"man · jemand · doch · mal",ds:"man, jemand, etwas, alle, jeder, irgend-, Modalpartikeln · A2–C1"},
 {t:"lueck",n:"Lückentext",tag:"ganze Texte",ds:"Ganze Texte mit Lücken, A1–C1, mit Korrektur"},
 {t:"write",n:"Text prüfen",tag:"Schreiben",ds:"Schreibaufgabe A1–C1 bis zur A4-Seite, Prüfung mit LanguageTool"},
 {t:"sehen",n:"Sehen",tag:"Zeiten · Fälle",ds:"Zeiten und Fälle als Wischleiste mit Beispielsätzen"},
 {t:"test",n:"Test",tag:"gemischt",ds:"15, 30 oder 45 Fragen aus allen Themen, wie in der Prüfung"},
 {t:"links",n:"Links & Hilfsmittel",tag:"Quellen",ds:"Wörterbücher, Grammatik, Verben, Aussprache, Nachrichten"},
];
