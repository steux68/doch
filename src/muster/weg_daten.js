/* WEG (Probe, 25.12.2026): fünf Fragen × fünf Stufen = 25 Entscheidungen, je vier Sätze.
   Eine Spalte = eine Frage, die von A1 bis C1 wiederkommt. Eine Zeile = eine Stufe (wie im Nachschlagen).
   s: Satz mit ___ · o: [[Wort, Seite], …], das erste ist richtig · y: Grund in einem Satz · n:1 = Satz ist neu (nicht aus der App), bitte vom Lehrer prüfen lassen
   b: Beispiel je Seite (kommt, wenn man diese Seite falsch gewählt hat) · t: Thema im Nachschlagen · r: genaue Stelle dort (Zahl = Karte in „Lernen“, "t6" = Karte in „Theorie“) */
window.WEG_D=[
{k:"Zeit",f:"Noch oder vorbei?",
 s:{n:["noch","geht weiter"],v:["vorbei","abgeschlossen"]},
 e:[
 {l:"A1",w:[["bin","n"],["war","v"]],t:"praet",r:4,b:{n:"Ich *bin* jetzt im Büro.",v:"Ich *war* gestern im Büro."},q:[
  {s:"Ich ___ gestern krank.",o:[["war","v"],["bin","n"]],y:"Gestern ist vorbei."},
  {s:"Ich ___ jetzt zu Hause.",o:[["bin","n"],["war","v"]],y:"Jetzt: Das ist noch so.",n:1},
  {s:"Letzte Woche ___ ich im Theater.",o:[["war","v"],["bin","n"]],y:"Letzte Woche ist vorbei."},
  {s:"Guten Tag, ich ___ die neue Kollegin.",o:[["bin","n"],["war","v"]],y:"Das gilt jetzt.",n:1}]},
 {l:"A2",w:[["seit","n"],["vor","v"]],t:"zeit",r:2,b:{n:"Ich wohne *seit* drei Jahren in Wien.",v:"Ich bin *vor* drei Jahren nach Wien gezogen."},q:[
  {s:"Ich lerne Deutsch ___ zwei Jahren.",o:[["seit","n"],["vor","v"]],y:"Ich lerne es noch."},
  {s:"Der Kurs begann ___ drei Wochen.",o:[["vor","v"],["seit","n"]],y:"Der Beginn ist vorbei."},
  {s:"Ich arbeite ___ zwei Stunden an dem Text.",o:[["seit","n"],["vor","v"]],y:"Ich arbeite noch daran."},
  {s:"Das Gespräch war ___ einer Woche.",o:[["vor","v"],["seit","n"]],y:"Das Gespräch ist vorbei."}]},
 {l:"B1",w:[["wenn","n"],["als","v"]],t:"konn",r:6,b:{n:"*Wenn* es regnet, bleiben wir zu Hause.",v:"*Als* ich klein war, hatten wir einen Hund."},q:[
  {s:"___ ich ein Kind war, wohnte ich in Glasgow.",o:[["Als","v"],["Wenn","n"]],y:"Die Kindheit ist vorbei."},
  {s:"Sie lacht jedes Mal, ___ sie ihn sieht.",o:[["wenn","n"],["als","v"]],y:"Es passiert jedes Mal wieder."},
  {s:"___ ich gestern nach Hause kam, war es dunkel.",o:[["Als","v"],["Wenn","n"]],y:"Einmal, gestern: vorbei."},
  {s:"___ ich Zeit habe, lese ich gern.",o:[["Wenn","n"],["Als","v"]],y:"Das gilt immer noch."}]},
 {l:"B2",w:[["wird","n"],["ist","v"]],t:"pass",r:6,b:{n:"Die Tür *wird* geschlossen. Jemand tut es gerade.",v:"Die Tür *ist* geschlossen. Es ist fertig."},q:[
  {s:"Das Haus ___ gerade renoviert, deshalb ist es laut.",o:[["wird","n"],["ist","v"]],y:"Die Arbeit geht noch weiter."},
  {s:"Das Haus ___ renoviert. Jetzt ist es schön.",o:[["ist","v"],["wird","n"]],y:"Die Arbeit ist vorbei."},
  {s:"Das Essen ___ noch gekocht, bitte warte.",o:[["wird","n"],["ist","v"]],y:"Der Koch arbeitet noch."},
  {s:"Die Rechnung ___ schon lange bezahlt.",o:[["ist","v"],["wird","n"]],y:"Das Bezahlen ist vorbei.",n:1}]},
 {l:"C1",w:[["steigend","n"],["gestiegen","v"]],t:"nom",r:2,b:{n:"die *steigenden* Preise: Sie steigen noch.",v:"die *gestiegenen* Preise: Sie sind schon oben."},q:[
  {r:3,s:"Der Sturm ist vorbei. Die ___ Schäden zahlt die Versicherung. (entstehen)",o:[["entstandenen","v"],["entstehenden","n"]],y:"Die Schäden sind schon da.",n:1},
  {r:2,s:"Wegen des ___ Verkehrs kamen wir zu spät. (zunehmen)",o:[["zunehmenden","n"],["zugenommenen","v"]],y:"Der Verkehr nimmt noch zu."},
  {r:3,s:"die Preise, die gestiegen sind → die ___ Preise",o:[["gestiegenen","v"],["steigenden","n"]],y:"Sie sind schon oben."},
  {r:2,s:"die Kosten, die gerade entstehen → die gerade ___ Kosten",o:[["entstehenden","n"],["entstandenen","v"]],y:"Sie entstehen noch."}]}]},

{k:"Ort",f:"Wo oder wohin?",
 s:{d:["wo?","ist schon dort"],a:["wohin?","kommt erst hin"]},
 e:[
 {l:"A1",w:[["im","d"],["ins","a"]],t:"prep",r:0,b:{d:"Die Bücher stehen *im* Regal.",a:"Ich stelle die Bücher *ins* Regal."},q:[
  {s:"Wir sitzen schon ___ Zug.",o:[["im","d"],["in den","a"]],y:"Wir sind schon drin."},
  {s:"Ich gehe ___ Kino.",o:[["ins","a"],["im","d"]],y:"Ich bin noch unterwegs."},
  {s:"Das Kind schläft ___ Zimmer.",o:[["im","d"],["ins","a"]],y:"Das Kind ist schon dort.",n:1},
  {s:"Sie steigt gerade ___ Zug.",o:[["in den","a"],["im","d"]],y:"Sie kommt erst hinein."}]},
 {l:"A2",w:[["dem","d"],["den","a"]],t:"prep",r:6,b:{d:"Das Buch liegt auf *dem* Tisch.",a:"Ich lege das Buch auf *den* Tisch."},q:[
  {r:6,s:"Ich setze mich auf ___ Stuhl.",o:[["den","a"],["dem","d"]],y:"Ich komme erst dorthin."},
  {r:8,s:"Die Katze liegt unter ___ Tisch.",o:[["dem","d"],["den","a"]],y:"Sie ist schon dort."},
  {r:2,s:"Ich stelle die Vase ___ Fenster.",o:[["ans","a"],["am","d"]],y:"Die Vase kommt erst dorthin."},
  {r:6,s:"Ich sitze auf ___ Stuhl.",o:[["dem","d"],["den","a"]],y:"Ich bin schon dort."}]},
 {l:"B1",w:[["den …n","d"],["die","a"]],t:"prep",r:1,b:{d:"Die Lampen hängen über *den* Tischen.",a:"Ich hänge die Lampen über *die* Tische."},q:[
  {r:1,s:"Das Auto steht zwischen ___ Häusern.",o:[["den","d"],["die","a"]],y:"Es steht schon dort. Plural: den Häusern."},
  {r:1,s:"Wir fahren zwischen ___ Häuser.",o:[["die","a"],["den","d"]],y:"Wir kommen erst dorthin."},
  {r:4,s:"Die Kinder spielen hinter ___ Häusern.",o:[["den","d"],["die","a"]],y:"Sie sind schon dort. Plural: den Häusern.",n:1},
  {r:8,s:"Der Ball rollt unter ___ Stühle.",o:[["die","a"],["den","d"]],y:"Er kommt erst dorthin.",n:1}]},
 {l:"B2",w:[["steht","d"],["stellt","a"]],t:"nvv",r:2,b:{d:"Das Buch *steht* im Regal.",a:"Er *stellt* das Buch ins Regal."},g:1,q:[
  {s:"Die Stadt ___ uns den Saal zur Verfügung.",o:[["stellt","a"],["steht","d"]],y:"Jemand stellt ihn hin, wie ein Buch ins Regal."},
  {s:"Der Raum ___ allen Mitarbeitern zur Verfügung.",o:[["steht","d"],["stellt","a"]],y:"Er ist schon da, wie ein Buch im Regal."},
  {s:"Er ___ seinen Vorschlag zur Diskussion.",o:[["stellt","a"],["steht","d"]],y:"Er bringt ihn erst ein.",n:1},
  {s:"Das Thema ___ heute zur Diskussion.",o:[["steht","d"],["stellt","a"]],y:"Es ist schon da.",n:1}]},
 {l:"C1",w:[["an dem","d"],["in den","a"]],t:"prep",r:"t11",b:{d:"Das Buch liegt auf *dem* Tisch.",a:"Ich lege das Buch auf *den* Tisch."},q:[
  {s:"Sie vertieft sich in ___ Text.",o:[["den","a"],["dem","d"]],y:"Im Bild geht sie hinein: wohin?"},
  {s:"Wir halten an ___ Plan fest.",o:[["dem","d"],["den","a"]],y:"Im Bild bleiben wir dort: wo?"},
  {s:"Die Firma passt sich an ___ neuen Markt an.",o:[["den","a"],["dem","d"]],y:"Im Bild bewegt sie sich: wohin?"},
  {s:"Sie beharrt auf ___ Standpunkt.",o:[["ihrem","d"],["ihren","a"]],y:"Im Bild bleibt sie dort stehen: wo?"}]}]},

{k:"Verb",f:"Platz 2 oder Ende?",
 s:{p:["Platz 2","weit vorn"],z:["Ende","ganz hinten"]},
 e:[
 {l:"A1",w:[["muss","p"],["… zeichnen","z"]],t:"satz",r:4,b:{p:"Heute *lerne* ich Deutsch.",z:"Ich will heute Deutsch *lernen*."},q:[
  {r:1,s:"Heute ___.",o:[["arbeite ich im Büro","p"],["ich im Büro arbeite","z"]],y:"Ein Verb: Es kommt gleich nach „Heute“.",v:"arbeite"},
  {s:"Ich muss ___.",o:[["morgen den Plan zeichnen","z"],["zeichnen morgen den Plan","p"]],y:"Zwei Verben: Das zweite geht ans Ende.",v:"zeichnen"},
  {r:1,s:"Am Samstag ___.",o:[["fahren wir in den Stall","p"],["wir in den Stall fahren","z"]],y:"Ein Verb: Es kommt gleich nach „Am Samstag“.",v:"fahren"},
  {s:"Kannst du mir ___?",o:[["das Foto schicken","z"],["schicken das Foto","p"]],y:"Zwei Verben: Das zweite geht ans Ende.",v:"schicken"}]},
 {l:"A2",w:[["denn","p"],["weil","z"]],t:"konn",r:4,b:{p:"Ich bleibe zu Hause, *denn* ich bin krank.",z:"Ich bleibe zu Hause, *weil* ich krank bin."},q:[
  {s:"Ich komme später, ___ der Bus Verspätung hat.",o:[["weil","z"],["denn","p"]],y:"„hat“ steht am Ende.",v:"hat"},
  {s:"Ich habe Hunger, ___ ich habe nichts gegessen.",o:[["denn","p"],["weil","z"]],y:"„habe“ steht auf Platz 2, gleich nach „ich“.",v:"habe",i:1},
  {s:"Sie zieht um, ___ die Wohnung zu klein ist.",o:[["weil","z"],["denn","p"]],y:"„ist“ steht am Ende.",v:"ist",n:1},
  {s:"Er arbeitet viel, ___ er will die Prüfung bestehen.",o:[["denn","p"],["weil","z"]],y:"„will“ steht auf Platz 2, gleich nach „er“.",v:"will"}]},
 {l:"B1",w:[["trotzdem","p"],["obwohl","z"]],t:"konn",r:3,b:{p:"Sie ist müde. *Trotzdem* liest sie weiter.",z:"*Obwohl* es regnet, gehen wir spazieren."},q:[
  {s:"Er geht zur Arbeit, ___ er krank ist.",o:[["obwohl","z"],["trotzdem","p"]],y:"„ist“ steht am Ende.",v:"ist"},
  {s:"Es regnet, ___ gehen wir spazieren.",o:[["trotzdem","p"],["obwohl","z"]],y:"„gehen“ folgt sofort: Platz 2.",v:"gehen"},
  {s:"Er spricht Deutsch, ___ er nie in Deutschland war.",o:[["obwohl","z"],["trotzdem","p"]],y:"„war“ steht am Ende.",v:"war"},
  {s:"Er hat wenig Zeit. ___ hilft er mir.",o:[["Trotzdem","p"],["Obwohl","z"]],y:"„hilft“ folgt sofort: Platz 2.",v:"hilft",n:1}]},
 {l:"B2",w:[["folglich","p"],["sodass","z"]],t:"konn2",r:0,b:{p:"Der Zug fällt aus. *Folglich* nehmen wir ein Taxi.",z:"Der Zug fällt aus, *sodass* wir ein Taxi nehmen."},q:[
  {s:"Das Budget ist knapp. ___ müssen wir sparen.",o:[["Folglich","p"],["Sodass","z"]],y:"„müssen“ folgt sofort: Platz 2.",v:"müssen"},
  {s:"Er lernt viel, ___ er die Prüfung besteht.",o:[["sodass","z"],["folglich","p"]],y:"„besteht“ steht am Ende.",v:"besteht"},
  {s:"Das Gebäude steht unter Denkmalschutz; ___ darf die Fassade nicht verändert werden.",o:[["folglich","p"],["sodass","z"]],y:"„darf“ folgt sofort: Platz 2.",v:"darf"},
  {s:"Er arbeitet viel, ___ er Erfolg hat.",o:[["sodass","z"],["folglich","p"]],y:"„hat“ steht am Ende.",v:"hat"}]},
 {l:"C1",w:[["hingegen","p"],["wohingegen","z"]],t:"konn2",r:1,b:{p:"Sie ist Ärztin, er *hingegen* ist Lehrer.",z:"Sie ist Ärztin, *wohingegen* er Lehrer ist."},q:[
  {s:"Er liebt die Stadt, ___ sie das Land bevorzugt.",o:[["wohingegen","z"],["hingegen","p"]],y:"„bevorzugt“ steht am Ende.",v:"bevorzugt"},
  {s:"Der Chef ist streng, seine Mitarbeiter ___ sind freundlich.",o:[["hingegen","p"],["wohingegen","z"]],y:"„sind“ steht auf Platz 2.",v:"sind"},
  {s:"Er liebt Hunde, ___ sie Katzen mag.",o:[["wohingegen","z"],["hingegen","p"]],y:"„mag“ steht am Ende.",v:"mag"},
  {s:"Der Norden ist flach, der Süden ___ ist bergig.",o:[["hingegen","p"],["wohingegen","z"]],y:"„ist“ steht auf Platz 2.",v:"ist",i:1,n:1}]}]},

{k:"Fakt",f:"Fakt oder nicht?",
 s:{f:["Fakt","es ist so"],o:["kein Fakt","nur gefragt, gedacht, gesagt"]},
 e:[
 {l:"A1",w:[["du hast","f"],["hast du?","o"]],t:"satz",r:5,b:{f:"*Sie kommt* heute. Das ist sicher.",o:"*Kommt sie* heute? Das ist offen."},q:[
  {s:"___ heute Zeit? Bitte sag es mir.",o:[["Hast du","o"],["Du hast","f"]],y:"Eine Frage: Es ist noch offen.",n:1},
  {s:"___ in Wien. Das weiß ich.",o:[["Er wohnt","f"],["Wohnt er","o"]],y:"Eine Aussage: Es ist so.",n:1},
  {s:"___ in Wien? Das weiß ich nicht.",o:[["Wohnt er","o"],["Er wohnt","f"]],y:"Eine Frage: Es ist noch offen.",n:1},
  {s:"___ heute Zeit. Das ist schön.",o:[["Du hast","f"],["Hast du","o"]],y:"Eine Aussage: Es ist so.",n:1}]},
 {l:"A2",w:[["dass","f"],["ob","o"]],t:"nebs",r:2,b:{f:"Schön, *dass* du kommst.",o:"Ich frage mich, *ob* du kommst."},q:[
  {s:"Ich weiß nicht, ___ er kommt.",o:[["ob","o"],["dass","f"]],y:"Es ist noch offen."},
  {s:"Es freut mich, ___ du da bist.",o:[["dass","f"],["ob","o"]],y:"Du bist da: Es ist so.",n:1},
  {s:"Ich möchte wissen, ___ du heute kommst.",o:[["ob","o"],["dass","f"]],y:"Es ist noch offen."},
  {s:"Ich bin sicher, ___ sie kommt.",o:[["dass","f"],["ob","o"]],y:"Für mich ist es so.",n:1}]},
 {l:"B1",w:[["hatte","f"],["hätte","o"]],t:"k2",r:1,b:{f:"Als Kind *hatte* ich einen Hund.",o:"Ich *hätte* gern einen Hund."},q:[
  {s:"Gestern ___ ich keine Zeit. (haben)",o:[["hatte","f"],["hätte","o"]],y:"Gestern war es wirklich so."},
  {s:"Wenn er mehr Zeit ___, würde er kommen. (haben)",o:[["hätte","o"],["hatte","f"]],y:"Er hat keine Zeit. Es ist nur gedacht."},
  {s:"Ich wäre gern gekommen, aber ich ___ krank. (sein)",o:[["war","f"],["wäre","o"]],y:"Krank: Das war wirklich so.",b:{o:"Ich *wäre* jetzt gern in Graz."}},
  {r:4,s:"Ich wünschte, ich ___ mehr Zeit. (haben)",o:[["hätte","o"],["hatte","f"]],y:"Ein Wunsch ist kein Fakt."}]},
 {l:"B2",w:[["wurde","f"],["würde","o"]],t:"k2",r:4,b:{f:"Er *wurde* Arzt.",o:"Er *würde* gern Arzt werden."},q:[
  {s:"An deiner Stelle ___ ich früher losfahren. (werden)",o:[["würde","o"],["wurde","f"]],y:"Ein Rat ist kein Fakt."},
  {t:"pass",r:2,s:"Die Brücke ___ 1912 gebaut.",o:[["wurde","f"],["würde","o"]],y:"Sie steht da: Es ist so.",n:1},
  {r:1,s:"Wenn es nicht regnen ___, könnten wir ausreiten. (werden)",o:[["würde","o"],["wurde","f"]],y:"Es regnet aber. Es ist nur gedacht."},
  {t:"pass",r:2,s:"Gestern ___ das neue Museum eröffnet.",o:[["wurde","f"],["würde","o"]],y:"Gestern ist es passiert.",n:1}]},
 {l:"C1",w:[["ist","f"],["sei","o"]],t:"k1",r:1,b:{f:"Der Minister *ist* zufrieden. Ich habe ihn gesehen.",o:"Der Minister sagt, er *sei* zufrieden."},q:[
  {s:"Der Autor schreibt, die Stadt ___ im Krieg zerstört worden. (sein)",o:[["sei","o"],["ist","f"]],y:"Das sagt der Autor, nicht ich."},
  {s:"Ich war dabei: Das Licht ___ ausgefallen. (sein)",o:[["ist","f"],["sei","o"]],y:"Ich habe es selbst gesehen.",n:1},
  {s:"Der Sprecher sagte, die Lage ___ ernst. (sein)",o:[["sei","o"],["ist","f"]],y:"Das sagt der Sprecher, nicht ich."},
  {s:"Jeder kann es sehen: Die Brücke ___ gesperrt. (sein)",o:[["ist","f"],["sei","o"]],y:"Alle sehen es: Es ist so.",n:1}]}]},

{k:"Genus",f:"Er, sie oder es?",
 s:{m:["er","der"],w:["sie","die"],s:["es","das"]},
 e:[
 {l:"A1",w:[["der","m"],["die","w"],["das","s"]],t:"art",r:1,b:{m:"*Der* Lehrer kommt. Personen auf -er: der.",w:"*Die* Freiheit ist wichtig. Wörter auf -heit: die.",s:"*Das* Brötchen ist frisch. Wörter auf -chen: das."},q:[
  {s:"___ Wohnung ist hell.",o:[["Die","w"],["Der","m"],["Das","s"]],y:"Die Endung -ung macht „sie“.",n:1},
  {r:4,s:"___ Mädchen lacht.",o:[["Das","s"],["Der","m"],["Die","w"]],y:"Die Endung -chen macht „es“.",n:1},
  {r:9,s:"___ Bohrer ist laut.",o:[["Der","m"],["Die","w"],["Das","s"]],y:"Geräte auf -er sind meist „er“.",n:1},
  {s:"___ Zeichnung ist fertig.",o:[["Die","w"],["Der","m"],["Das","s"]],y:"Die Endung -ung macht „sie“.",n:1}]},
 {l:"A2",w:[["sein","m"],["ihr","w"]],t:"fall",r:"t6",b:{m:"Peter sucht *sein* Handy.",w:"Anna sucht *ihr* Handy."},z:["m","w"],q:[
  {s:"Er wohnt bei ___ Großmutter. (er)",o:[["seiner","m"],["ihrer","w"]],y:"Wessen Großmutter? Er hat sie: sein-."},
  {s:"Sie ruft ___ Mann an. (sie)",o:[["ihren","w"],["seinen","m"]],y:"Wessen Mann? Sie hat ihn: ihr-."},
  {s:"Peter repariert ___ Fahrrad. (er)",o:[["sein","m"],["ihr","w"]],y:"Wessen Fahrrad? Er hat es: sein-."},
  {s:"Anna liest ___ Buch. (sie)",o:[["ihr","w"],["sein","m"]],y:"Wessen Buch? Sie hat es: ihr-."}]},
 {l:"B1",w:[["-er","m"],["-e","w"],["-es","s"]],t:"adj",r:2,b:{m:"ein gut*er* Plan: der Plan, er",w:"eine gut*e* Idee: die Idee, sie",s:"ein gut*es* Buch: das Buch, es"},q:[
  {s:"Das ist kein schlecht___ Vorschlag.",o:[["er","m"],["e","w"],["es","s"]],y:"der Vorschlag: er, also -er."},
  {s:"Das ist mein neu___ Pferd.",o:[["es","s"],["er","m"],["e","w"]],y:"das Pferd: es, also -es."},
  {s:"Das ist eine gut___ Idee.",o:[["e","w"],["er","m"],["es","s"]],y:"die Idee: sie, also -e."},
  {r:3,s:"Frisch___ Brot schmeckt gut.",o:[["es","s"],["er","m"],["e","w"]],y:"das Brot: es, also -es."}]},
 {l:"B2",w:[["dessen","m"],["deren","w"]],t:"rel",r:5,b:{m:"Der Kollege, *dessen* Büro hier liegt, ist nett.",w:"Die Kollegin, *deren* Büro hier liegt, ist nett."},q:[
  {s:"Die Architektin, ___ Entwurf gewonnen hat, kommt aus Graz.",o:[["deren","w"],["dessen","m"]],y:"Wessen Entwurf? Die Architektin: sie."},
  {s:"Der Autor, ___ Roman ich gelesen habe, kommt aus Linz.",o:[["dessen","m"],["deren","w"]],y:"Wessen Roman? Der Autor: er."},
  {s:"Das Mädchen, ___ Fahrrad kaputt ist, geht zu Fuß.",o:[["dessen","s"],["deren","w"]],y:"das Mädchen: es. „es“ hat dieselbe Form wie „er“: dessen."},
  {s:"Das ist die Frau, ___ Auto gestohlen wurde.",o:[["deren","w"],["dessen","m"]],y:"Wessen Auto? Die Frau: sie."}]},
 {l:"C1",w:[["Letzterer","m"],["Letztere","w"]],t:"verweis",r:3,b:{m:"Kaffee oder Tee? *Letzterer* ist fertig.",w:"Bahn oder Straße? *Letztere* ist gesperrt.",s:"Auto oder Rad? *Letzteres* ist schneller."},q:[
  {s:"Es gibt einen Aufzug und eine Treppe. ___ ist gesperrt.",o:[["Letztere","w"],["Letzterer","m"],["Letzteres","s"]],y:"Zuletzt genannt: die Treppe, sie.",n:1},
  {s:"Wir haben eine Skizze und einen Plan. ___ ist genauer.",o:[["Letzterer","m"],["Letztere","w"],["Letzteres","s"]],y:"Zuletzt genannt: der Plan, er.",n:1},
  {s:"Sie besitzt eine Wohnung und ein Haus. ___ steht leer.",o:[["Letzteres","s"],["Letzterer","m"],["Letztere","w"]],y:"Zuletzt genannt: das Haus, es.",n:1},
  {s:"Zur Wahl stehen ein Neubau und eine Sanierung. ___ kostet mehr.",o:[["Letztere","w"],["Letzterer","m"],["Letzteres","s"]],y:"Zuletzt genannt: die Sanierung, sie.",n:1}]}]}
];
