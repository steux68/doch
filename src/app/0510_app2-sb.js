
/* ---------- data: Satzbau ---------- */
const SB=[
 {id:1,lvl:"A1",topic:"Verb an Position 2",en:"I live in Vienna.",p:".",clauses:[{k:"main",seg:[["vf","Ich"],["v1","wohne"],["mf","in Wien"],["v2",""]]}],note:"Gleiche Reihenfolge wie im Englischen: der sichere Startpunkt."},
 {id:2,lvl:"A1",topic:"Inversion",en:"Today I'm working in the office.",p:".",clauses:[{k:"main",seg:[["vf","Heute"],["v1","arbeite"],["mf","ich im Büro"],["v2",""]]}],alt:["Ich arbeite heute im Büro"],note:"Im Englischen bleibt „I“ vor dem Verb. Im Deutschen bleibt das Verb an zweiter Stelle, also rückt „ich“ dahinter."},
 {id:3,lvl:"A1",topic:"Inversion",en:"On Saturday we're going to the stable.",p:".",clauses:[{k:"main",seg:[["vf","Am Samstag"],["v1","fahren"],["mf","wir in den Stall"],["v2",""]]}],alt:["Wir fahren am Samstag in den Stall"],note:"„in den“ ist Akkusativ: Bewegung zu einem Ort hin."},
 {id:4,lvl:"A1",topic:"Trennbares Verb",en:"When does the course start?",p:"?",clauses:[{k:"main",seg:[["vf","Wann"],["v1","fängt"],["mf","der Kurs"],["v2","an"]]}],note:"Das Englische schiebt „does“ ein. Das Deutsche trennt „anfangen“, und die Vorsilbe schließt die Klammer."},
 {id:5,lvl:"A2",topic:"Modalverb",en:"I have to draw the plan tomorrow.",p:".",clauses:[{k:"main",seg:[["vf","Ich"],["v1","muss"],["mf","morgen den Plan"],["v2","zeichnen"]]}],alt:["Morgen muss ich den Plan zeichnen"],note:"Im Englischen bleibt „have to draw“ zusammen. Im Deutschen steht der Infinitiv am Ende."},
 {id:6,lvl:"A2",topic:"Ja/Nein-Frage",en:"Can you send me the photo?",p:"?",clauses:[{k:"main",seg:[["vf",""],["v1","Kannst"],["mf","du mir das Foto"],["v2","schicken"]]}],note:"In einer Ja/Nein-Frage ist das Vorfeld leer, also steht das Verb zuerst."},
 {id:7,lvl:"A2",topic:"Perfekt mit haben",en:"Yesterday I groomed the horse.",p:".",clauses:[{k:"main",seg:[["vf","Gestern"],["v1","habe"],["mf","ich das Pferd"],["v2","geputzt"]]}],alt:["Ich habe gestern das Pferd geputzt"],note:"Im Englischen steht das Simple Past. Gesprochenes Deutsch nimmt das Perfekt: habe … geputzt."},
 {id:8,lvl:"A2",topic:"Perfekt mit sein",en:"We flew to London in January.",p:".",clauses:[{k:"main",seg:[["vf","Wir"],["v1","sind"],["mf","im Jänner nach London"],["v2","geflogen"]]}],alt:["Im Jänner sind wir nach London geflogen"],note:"Verben der Bewegung bilden das Perfekt mit „sein“. Jänner ist österreichisch, Januar ist auch richtig."},
 {id:9,lvl:"B1",topic:"weil: Verb ans Ende",en:"I'm coming later because the bus is late.",p:".",clauses:[{k:"main",seg:[["vf","Ich"],["v1","komme"],["mf","später"],["v2",""]]},{k:"sub",seg:[["ein","weil"],["mf","der Bus Verspätung"],["v2","hat"]]}],note:"Nach „weil“ rückt das konjugierte Verb ganz ans Ende."},
 {id:10,lvl:"B1",topic:"Nebensatz im Vorfeld",en:"Because it's raining, we're staying inside today.",p:".",clauses:[{k:"sub",seg:[["ein","Weil"],["mf","es"],["v2","regnet"]]},{k:"main",ref:true,seg:[["vf",""],["v1","bleiben"],["mf","wir heute drinnen"],["v2",""]]}],alt:["Wir bleiben heute drinnen, weil es regnet"],note:"Der ganze weil-Satz füllt das Vorfeld, also folgt das Verb direkt nach dem Komma."},
 {id:11,lvl:"B1",topic:"ob: whether",en:"I don't know whether the project will be finished on time.",p:".",clauses:[{k:"main",seg:[["vf","Ich"],["v1","weiß"],["mf","nicht"],["v2",""]]},{k:"sub",seg:[["ein","ob"],["mf","das Projekt rechtzeitig fertig"],["v2","wird"]]}],note:"„ob“ heißt „whether“. „wenn“ ist hier falsch, auch wenn das Englische „if“ sagen kann."},
 {id:12,lvl:"B1",topic:"Relativsatz",en:"That's the house (that) I designed.",p:".",clauses:[{k:"main",seg:[["vf","Das"],["v1","ist"],["mf","das Haus"],["v2",""]]},{k:"sub",seg:[["ein","das"],["mf","ich"],["v2","entworfen habe"]]}],note:"Im Englischen kann „that“ wegfallen. Im Deutschen darf das Relativpronomen nicht wegfallen, und beide Verben gehen ans Ende."},
 {"id":13,"lvl":"A1","topic":"Verb an Position 2","en":"I'm learning German.","p":".","clauses":[{"k":"main","seg":[["vf","Ich"],["v1","lerne"],["mf","Deutsch"],["v2",""]]}],"note":"Wie im Englischen: Subjekt, Verb, Rest."},
 {"id":14,"lvl":"A1","topic":"W-Frage","en":"Where do you live?","p":"?","clauses":[{"k":"main","seg":[["vf","Wo"],["v1","wohnst"],["mf","du"],["v2",""]]}],"note":"Das Fragewort steht vorn, das Verb bleibt an zweiter Stelle. Das Englische braucht „do“, das Deutsche nicht."},
 {"id":15,"lvl":"A1","topic":"Inversion","en":"Tomorrow I'm visiting my sister.","p":".","clauses":[{"k":"main","seg":[["vf","Morgen"],["v1","besuche"],["mf","ich meine Schwester"],["v2",""]]}],"note":"Steht etwas anderes vorn, rückt das Subjekt hinter das Verb.","alt":["Ich besuche morgen meine Schwester"]},
 {"id":16,"lvl":"A1","topic":"Trennbares Verb","en":"I get up at seven.","p":".","clauses":[{"k":"main","seg":[["vf","Ich"],["v1","stehe"],["mf","um sieben"],["v2","auf"]]}],"note":"„aufstehen“ wird getrennt: Das Verb steht an Position 2, die Vorsilbe „auf“ ganz am Ende.","alt":["Um sieben stehe ich auf"]},
 {"id":17,"lvl":"A2","topic":"Ja/Nein-Frage","en":"Can you help me tomorrow?","p":"?","clauses":[{"k":"main","seg":[["vf",""],["v1","Kannst"],["mf","du mir morgen"],["v2","helfen"]]}],"note":"Ja/Nein-Frage: Das Verb steht zuerst, der Infinitiv am Ende."},
 {"id":18,"lvl":"A2","topic":"Perfekt mit haben","en":"Yesterday we ate pizza.","p":".","clauses":[{"k":"main","seg":[["vf","Gestern"],["v1","haben"],["mf","wir Pizza"],["v2","gegessen"]]}],"note":"Im Gespräch nimmt man das Perfekt: haben … gegessen.","alt":["Wir haben gestern Pizza gegessen"]},
 {"id":19,"lvl":"A2","topic":"Modalverb","en":"On Sunday I want to sleep late.","p":".","clauses":[{"k":"main","seg":[["vf","Am Sonntag"],["v1","will"],["mf","ich lange"],["v2","schlafen"]]}],"note":"Das Modalverb steht an Position 2, der Infinitiv ganz am Ende.","alt":["Ich will am Sonntag lange schlafen"]},
 {"id":20,"lvl":"A2","topic":"Perfekt, trennbar","en":"He called me yesterday.","p":".","clauses":[{"k":"main","seg":[["vf","Er"],["v1","hat"],["mf","mich gestern"],["v2","angerufen"]]}],"note":"Partizip II von „anrufen“: an-ge-rufen. Es steht am Ende.","alt":["Gestern hat er mich angerufen"]},
 {"id":21,"lvl":"A2","topic":"dass-Satz","en":"I know for sure that he's coming tomorrow.","p":".","clauses":[{"k":"main","seg":[["vf","Ich"],["v1","weiß"],["mf","genau"],["v2",""]]},{"k":"sub","seg":[["ein","dass"],["mf","er morgen"],["v2","kommt"]]}],"note":"Nach „dass“ steht das konjugierte Verb ganz am Ende."},
 {"id":22,"lvl":"B1","topic":"wenn: Verb ans Ende","en":"I stay at home when it rains.","p":".","clauses":[{"k":"main","seg":[["vf","Ich"],["v1","bleibe"],["mf","zu Hause"],["v2",""]]},{"k":"sub","seg":[["ein","wenn"],["mf","es"],["v2","regnet"]]}],"note":"„wenn“ leitet einen Nebensatz ein, das Verb geht ans Ende."},
 {"id":23,"lvl":"B1","topic":"Nebensatz im Vorfeld","en":"Although he is tired, he keeps working.","p":".","clauses":[{"k":"sub","seg":[["ein","Obwohl"],["mf","er müde"],["v2","ist"]]},{"k":"main","seg":[["vf",""],["v1","arbeitet"],["mf","er"],["v2","weiter"]],"ref":true}],"note":"Der ganze obwohl-Satz steht im Vorfeld, also folgt das Verb direkt nach dem Komma.","alt":["Er arbeitet weiter, obwohl er müde ist"]},
 {"id":24,"lvl":"B1","topic":"damit","en":"I'm learning German so that I can work in Vienna.","p":".","clauses":[{"k":"main","seg":[["vf","Ich"],["v1","lerne"],["mf","Deutsch"],["v2",""]]},{"k":"sub","seg":[["ein","damit"],["mf","ich in Wien"],["v2","arbeiten kann"]]}],"note":"„damit“ nennt den Zweck. Das Modalverb steht ganz am Ende, davor der Infinitiv."},
 {"id":25,"lvl":"B1","topic":"Perfekt im Nebensatz","en":"I already know that he has moved.","p":".","clauses":[{"k":"main","seg":[["vf","Ich"],["v1","weiß"],["mf","schon"],["v2",""]]},{"k":"sub","seg":[["ein","dass"],["mf","er"],["v2","umgezogen ist"]]}],"note":"Im Nebensatz stehen Partizip und Hilfsverb zuletzt: umgezogen ist."},
 {"id":26,"lvl":"B1","topic":"Relativsatz","en":"That's the colleague I met yesterday.","p":".","clauses":[{"k":"main","seg":[["vf","Das"],["v1","ist"],["mf","der Kollege"],["v2",""]]},{"k":"sub","seg":[["ein","den"],["mf","ich gestern"],["v2","getroffen habe"]]}],"note":"Das Relativpronomen „den“ ist Akkusativ, weil „der Kollege“ das Objekt ist. Beide Verben stehen am Ende."},
 {"id":27,"lvl":"B1","topic":"Modalverb im Nebensatz","en":"I'm staying here because I have to work.","p":".","clauses":[{"k":"main","seg":[["vf","Ich"],["v1","bleibe"],["mf","hier"],["v2",""]]},{"k":"sub","seg":[["ein","weil"],["mf","ich"],["v2","arbeiten muss"]]}],"note":"Im Nebensatz steht das Modalverb zuletzt: arbeiten muss."},
 {"id":28,"lvl":"B2","topic":"Passiv im Nebensatz","en":"I know exactly that German is spoken here.","p":".","clauses":[{"k":"main","seg":[["vf","Ich"],["v1","weiß"],["mf","genau"],["v2",""]]},{"k":"sub","seg":[["ein","dass"],["mf","hier Deutsch"],["v2","gesprochen wird"]]}],"note":"Passiv im Nebensatz: Partizip II, dann „wird“ ganz am Ende."},
 {"id":29,"lvl":"B2","topic":"Konjunktiv II","en":"If I had time, I would come.","p":".","clauses":[{"k":"sub","seg":[["ein","Wenn"],["mf","ich Zeit"],["v2","hätte"]]},{"k":"main","seg":[["vf",""],["v1","würde"],["mf","ich"],["v2","kommen"]],"ref":true}],"note":"Nach dem wenn-Satz im Vorfeld steht „würde“ direkt, der Infinitiv am Ende.","alt":["Ich würde kommen, wenn ich Zeit hätte"]},
 {"id":30,"lvl":"B2","topic":"obwohl, Perfekt","en":"Although it was expensive, we bought the car.","p":".","clauses":[{"k":"sub","seg":[["ein","Obwohl"],["mf","es teuer"],["v2","war"]]},{"k":"main","seg":[["vf",""],["v1","haben"],["mf","wir das Auto"],["v2","gekauft"]],"ref":true}],"note":"Nach dem Nebensatz im Vorfeld folgt das Verb direkt: haben wir … gekauft.","alt":["Wir haben das Auto gekauft, obwohl es teuer war"]}

];
/* ---------- data: Präpositionen ---------- */
const PR=[
 {k:"room",p:"in",en:"in / into",wo:"Die Bücher stehen [im] Regal.",wohin:"Ich stelle die Bücher [ins] Regal."},
 {k:"room",p:"zwischen",en:"between",wo:"Die Stehlampe steht zwischen [dem] Regal und [dem] Sofa.",wohin:"Ich stelle die Stehlampe zwischen [das] Regal und [das] Sofa."},
 {k:"room",p:"an",o:"fenster",en:"at (the window)",wo:"Die Vase steht [am] Fenster.",wohin:"Ich stelle die Vase [ans] Fenster."},
 {k:"room",p:"an",en:"on (a wall), at",wo:"Das Bild hängt an [der] Wand.",wohin:"Ich hänge das Bild an [die] Wand."},
 {k:"room",p:"hinter",en:"behind",wo:"Die Tasche steht hinter [dem] Sofa.",wohin:"Ich stelle die Tasche hinter [das] Sofa."},
 {k:"room",p:"neben",en:"next to",wo:"Die Pflanze steht neben [dem] Sofa.",wohin:"Ich stelle die Pflanze neben [das] Sofa."},
 {k:"room",p:"auf",en:"on (a surface)",wo:"Das Buch liegt auf [dem] Tisch.",wohin:"Ich lege das Buch auf [den] Tisch."},
 {k:"room",p:"über",en:"above, over",wo:"Die Lampe hängt über [dem] Tisch.",wohin:"Ich hänge die Lampe über [den] Tisch."},
 {k:"room",p:"unter",en:"under",wo:"Die Katze liegt unter [dem] Tisch.",wohin:"Die Katze legt sich unter [den] Tisch."},
 {k:"room",p:"vor",en:"in front of",wo:"Der Stuhl steht vor [dem] Tisch.",wohin:"Ich stelle den Stuhl vor [den] Tisch."},
 {k:"fix",c:"akk",p:"durch",en:"through",ex:"Wir gehen durch [den] Park."},
 {k:"fix",c:"akk",p:"für",en:"for",ex:"Das ist für [den] Kunden."},
 {k:"fix",c:"akk",p:"gegen",en:"against",ex:"Er fährt gegen [die] Wand."},
 {k:"fix",c:"akk",p:"ohne",en:"without",ex:"Ohne [den] Plan geht es nicht."},
 {k:"fix",c:"akk",p:"um",en:"around",ex:"Wir gehen um [das] Haus."},
 {k:"fix",c:"akk",p:"bis",en:"until, as far as",ex:"Bis [nächsten] Montag!"},
 {k:"fix",c:"akk",p:"entlang",en:"along (after the noun)",ex:"Wir reiten [den] Fluss entlang."},
 {k:"fix",c:"dat",p:"aus",en:"out of, from",ex:"Sie kommt aus [dem] Haus."},
 {k:"fix",c:"dat",p:"bei",en:"at, near",ex:"Ich bin [beim] Arzt."},
 {k:"fix",c:"dat",p:"mit",en:"with, by",ex:"Ich fahre mit [dem] Rad."},
 {k:"fix",c:"dat",p:"nach",en:"after, to",ex:"Nach [dem] Essen gibt es Kaffee."},
 {k:"fix",c:"dat",p:"seit",en:"since, for",ex:"Ich lerne seit [einem] Jahr Deutsch."},
 {k:"fix",c:"dat",p:"von",en:"from, of",ex:"Ich komme [vom] Bahnhof."},
 {k:"fix",c:"dat",p:"zu",en:"to",ex:"Wir fahren [zum] Stall."},
 {k:"fix",c:"dat",p:"ab",en:"from (a time or place on)",ex:"Ab [dem] ersten Mai ist das Büro offen."},
 {k:"fix",c:"dat",p:"außer",en:"except",ex:"Außer [dem] Chef sind alle da."},
 {k:"fix",c:"dat",p:"gegenüber",en:"opposite",ex:"Die Bäckerei liegt [dem] Park gegenüber."}
];
const PQ=[
 {s:"Ich lege das Buch auf ___ Tisch.",lv:"A2",n:"der Tisch",o:["den","dem"],c:0,why:"Wohin? legen = Bewegung → Akkusativ.",p:"auf",m:"wohin"},
 {s:"Das Buch liegt auf ___ Tisch.",lv:"A2",n:"der Tisch",o:["den","dem"],c:1,why:"Wo? liegen = Ort → Dativ.",p:"auf",m:"wo"},
 {s:"Ich hänge das Bild an ___ Wand.",lv:"A2",n:"die Wand",o:["die","der"],c:0,why:"Wohin? → Akkusativ. die bleibt die.",p:"an",m:"wohin"},
 {s:"Das Bild hängt an ___ Wand.",lv:"A2",n:"die Wand",o:["die","der"],c:1,why:"Wo? → Dativ. die wird zu der.",p:"an",m:"wo"},
 {s:"Wir fahren mit ___ Rad.",lv:"A1",n:"das Rad",o:["das","dem"],c:1,why:"mit steht immer mit Dativ.",f:"mit"},
 {s:"Ich gehe durch ___ Park.",lv:"A1",n:"der Park",o:["den","dem"],c:0,why:"durch steht immer mit Akkusativ.",f:"durch"},
 {s:"Die Katze liegt unter ___ Tisch.",lv:"A2",n:"der Tisch",o:["den","dem"],c:1,why:"Wo? liegen → Dativ.",p:"unter",m:"wo"},
 {s:"Ich stelle die Pflanze neben ___ Sofa.",lv:"A2",n:"das Sofa",o:["das","dem"],c:0,why:"Wohin? stellen → Akkusativ. das bleibt das.",p:"neben",m:"wohin"},
 {s:"Sie kommt aus ___ Haus.",lv:"A1",n:"das Haus",o:["das","dem"],c:1,why:"aus steht immer mit Dativ.",f:"aus"},
 {s:"Das ist für ___ Kunden.",lv:"A2",n:"der Kunde (n-Deklination: den Kunden)",o:["den","dem"],c:0,why:"für steht immer mit Akkusativ.",f:"für"},
 {s:"Ich stelle die Vase ___ Fenster.",lv:"A2",n:"das Fenster",o:["ans","am"],c:0,why:"Wohin? stellen → Akkusativ. an das → ans.",p:"fenster",m:"wohin"},
 {s:"Ich stelle die Bücher ___ Regal.",lv:"A2",n:"das Regal",o:["ins","im"],c:0,why:"Wohin? in das → ins.",p:"in",m:"wohin"},
 {s:"Der Stuhl steht vor ___ Tisch.",lv:"A2",n:"der Tisch",o:["den","dem"],c:1,why:"Wo? stehen → Dativ.",p:"vor",m:"wo"},
 {s:"Wir reiten ___ Fluss entlang.",lv:"B1",n:"der Fluss",o:["den","dem"],c:0,why:"entlang nach dem Nomen verlangt den Akkusativ.",f:"entlang"},
 {s:"Außer ___ Chef sind alle da.",lv:"B1",n:"der Chef",o:["den","dem"],c:1,why:"außer steht immer mit Dativ.",f:"außer"},
 {s:"Ich warte auf ___ Genehmigung.",lv:"B1",n:"die Genehmigung",o:["die","der"],c:0,why:"warten auf + Akkusativ. Festes Verb: keine Wo/Wohin-Logik.",v:"warten auf",cs:"akk"},
 {s:"Wir nehmen an ___ Wettbewerb teil.",lv:"B1",n:"der Wettbewerb",o:["den","dem"],c:1,why:"teilnehmen an + Dativ: eine der Ausnahmen zum Auswendiglernen.",v:"teilnehmen an",cs:"dat"},
 {s:"Ich gehe heute ___ Arzt.",lv:"A1",n:"der Arzt",o:["zum","zur","beim"],c:0,why:"Wohin? Zu Personen und Einrichtungen: zu + Dativ → zum.",x:1,w:"Wohin?",a:"zum Arzt"},
 {s:"Wir fahren morgen ___ Berlin.",lv:"A1",n:"Berlin",o:["nach","zu","in"],c:0,why:"Städte und Länder ohne Artikel: nach.",x:1,w:"Wohin?",a:"nach Berlin"},
 {s:"Im Sommer fahren wir ___ Schweiz.",lv:"A2",n:"die Schweiz",o:["in die","nach","in der"],c:0,why:"Länder mit Artikel: in + Akkusativ.",x:1,w:"Wohin?",a:"in die Schweiz"},
 {s:"Ich komme gerade ___ Büro.",lv:"A1",n:"das Büro",o:["aus dem","aus das","im"],c:0,why:"Woher? aus + Dativ.",x:1,w:"Woher?",a:"aus dem Büro"},
 {s:"Das Paket ist ___ meinem Bruder.",lv:"A1",n:"mein Bruder",o:["von","aus","bei"],c:0,why:"Eine Person als Quelle: von + Dativ.",x:1,w:"Von wem?",a:"von meinem Bruder"},
 {s:"Heute Abend bin ich ___ meiner Freundin.",lv:"A1",n:"meine Freundin",o:["bei","zu","mit"],c:0,why:"Wo? Bei jemandem zu Hause: bei + Dativ.",x:1,w:"Wo?",a:"bei meiner Freundin"},
 {s:"Das Gasthaus liegt direkt ___ Fluss.",lv:"A2",n:"der Fluss",o:["am","im","zum"],c:0,why:"Wo? Direkt neben dem Fluss: am (an dem).",x:1,w:"Wo?",a:"am Fluss"},
 {s:"Wir sitzen schon ___ Zug.",lv:"A1",n:"der Zug",o:["im","in den","am"],c:0,why:"Wo? → im (in dem), Dativ.",x:1,w:"Wo?",a:"im Zug"},
 {s:"Sie steigt gerade ___ Zug.",lv:"A2",n:"der Zug",o:["in den","im","am"],c:0,why:"Wohin? einsteigen in + Akkusativ.",x:1,w:"Wohin?",a:"in den Zug"},
 {s:"Die Pferde stehen ___ Weide.",lv:"A2",n:"die Weide",o:["auf der","auf die","an der"],c:0,why:"Wo? stehen → auf der Weide (Dativ).",x:1,w:"Wo?",a:"auf der Weide"},
 {s:"Wir bringen die Pferde ___ Weide.",lv:"A2",n:"die Weide",o:["auf die","auf der","in der"],c:0,why:"Wohin? bringen → auf die Weide (Akkusativ).",x:1,w:"Wohin?",a:"auf die Weide"},
 {s:"Nach der Arbeit gehe ich ___ Hause.",lv:"A1",n:"das Haus",o:["nach","zu","zum"],c:0,why:"Bewegung heim: nach Hause.",x:1,w:"Wohin?",a:"nach Hause"},
 {s:"Heute bleibe ich ___ Hause.",lv:"A1",n:"das Haus",o:["zu","nach","im"],c:0,why:"Daheim: zu Hause.",x:1,w:"Wo?",a:"zu Hause"},
 {s:"___ Montag habe ich frei.",lv:"A1",n:"der Montag",o:["Am","Im","Um"],c:0,why:"Tage: am.",x:1,w:"Wann?",a:"am Montag"},
 {s:"___ Juni fahren wir weg.",lv:"A1",n:"der Juni",o:["Im","Am","Um"],c:0,why:"Monate und Jahreszeiten: im.",x:1,w:"Wann?",a:"im Juni"},
 {s:"Die Besprechung beginnt ___ neun Uhr.",lv:"A1",n:"neun Uhr",o:["um","am","im"],c:0,why:"Uhrzeiten: um.",x:1,w:"Wann?",a:"um neun Uhr"},
 {s:"Ich wohne ___ 2010 in Wien.",lv:"A2",n:"2010",o:["seit","vor","ab"],c:0,why:"seit + Präsens: seit 2010 und bis heute.",x:1,w:"Seit wann?",a:"seit 2010"},
 {s:"Das Gespräch war ___ einer Woche.",lv:"A2",n:"eine Woche",o:["vor","seit","in"],c:0,why:"vor + Dativ: so lange ist es her.",x:1,w:"Wann?",a:"vor einer Woche"},
 {s:"Die Wohnung hat einen Blick ___ Park.",lv:"B1",n:"der Park",o:["auf den","auf dem","in den"],c:0,why:"Fest: der Blick auf + Akkusativ.",x:1,w:"Fest",a:"auf den Park"},
 {s:"Der Entwurf basiert auf ___ Studie.",lv:"B2",n:"die Studie",o:["eine","einer"],c:1,why:"basieren auf + Dativ, noch eine Ausnahme.",v:"basieren auf",cs:"dat"}
];
const ICON={
 durch:'<rect x="15" y="9" width="10" height="22" rx="2"/><path d="M3 20 H35"/><path d="M30 15 L36 20 L30 25"/>',
 für:'<path d="M3 22 H17"/><path d="M13 18 L18 22 L13 26"/><rect x="21" y="16" width="15" height="14" rx="1"/><path d="M28.5 16 V30 M21 21 H36 M24 12 q4.5 0 4.5 4 q0 -4 4.5 -4"/>',
 gegen:'<path d="M32 6 V34" stroke-width="3"/><path d="M3 20 H27"/><path d="M22 15 L28 20 L22 25"/><path d="M35 12 l3 -3 M35 28 l3 3"/>',
 ohne:'<circle cx="20" cy="20" r="13"/><path d="M11 29 L29 11"/>',
 um:'<circle cx="20" cy="20" r="6"/><path d="M20 5 A15 15 0 1 1 6 15"/><path d="M3 11 L6 16 L11 13"/>',
 aus:'<path d="M6 14 V32 H24 V14"/><path d="M15 26 L32 8"/><path d="M25 8 H32 V15"/>',
 bei:'<path d="M5 34 V19 L15 10 L25 19 V34 Z"/><circle cx="32" cy="29" r="3.5" fill="currentColor"/>',
 mit:'<circle cx="11" cy="20" r="5"/><circle cx="29" cy="20" r="5"/><path d="M16 20 H24"/>',
 nach:'<path d="M3 26 H25"/><path d="M20 21 L26 26 L20 31"/><path d="M31 33 V7 L38 11 L31 15"/>',
 seit:'<circle cx="22" cy="21" r="13"/><path d="M22 13 V21 L28 25"/><path d="M3 21 H8"/>',
 von:'<circle cx="8" cy="20" r="4" fill="currentColor"/><path d="M13 20 H35"/><path d="M30 15 L36 20 L30 25"/>',
 bis:'<path d="M3 20 H28"/><path d="M23 15 L29 20 L23 25"/><path d="M33 8 V32" stroke-width="3"/>',
 entlang:'<path d="M3 30 H37" stroke-width="3"/><path d="M5 21 H33"/><path d="M28 16 L34 21 L28 26"/>',
 ab:'<path d="M6 8 V32" stroke-width="3"/><path d="M10 20 H35"/><path d="M30 15 L36 20 L30 25"/>',
 außer:'<circle cx="9" cy="14" r="4"/><circle cx="20" cy="14" r="4"/><circle cx="31" cy="14" r="4"/><path d="M4 22 H25"/><path d="M27 21 L35 29 M35 21 L27 29"/>',
 gegenüber:'<path d="M3 20 H37" stroke-dasharray="3 3"/><rect x="6" y="5" width="12" height="10" rx="1"/><rect x="22" y="25" width="12" height="10" rx="1"/>',
 zu:'<path d="M3 26 H17"/><path d="M12 21 L18 26 L12 31"/><path d="M21 34 V19 L29 11 L37 19 V34 Z"/><path d="M27 34 V27 H31 V34"/>'
};
const ROOM=`<svg class="room" viewBox="0 0 360 252" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Schnitt durch ein Wohnzimmer">
<defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" style="stroke:var(--muted)" stroke-width="1"/></pattern>
<marker id="head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" style="fill:var(--akk)"/></marker></defs>
<rect class="floorbg" x="14" y="14" width="332" height="211"/>
<rect class="hatch" x="4" y="6" width="352" height="8"/><rect class="hatch" x="4" y="225" width="352" height="8"/>
<g class="door"><rect class="hatch" x="4" y="14" width="10" height="62"/><path class="st-thin" d="M4 76 V225 M14 76 V225"/><rect class="st" x="14" y="78" width="5" height="147"/><circle class="st-thin" cx="17" cy="152" r="1.5"/></g>
<g class="window"><rect class="hatch" x="346" y="14" width="10" height="34"/><rect class="hatch" x="346" y="140" width="10" height="85"/><path class="st-thin" d="M349 48 V140 M353 48 V140 M346 48 H356 M346 94 H356"/><rect class="st" x="328" y="140" width="28" height="3"/></g>
<g class="obj" data-p="in"><rect class="st" x="22" y="92" width="56" height="133"/><line class="st-thin" x1="22" y1="125" x2="78" y2="125"/><line class="st-thin" x1="22" y1="158" x2="78" y2="158"/><line class="st-thin" x1="22" y1="191" x2="78" y2="191"/><rect class="st" x="28" y="133" width="6" height="25"/><rect class="st" x="36" y="129" width="7" height="29"/><rect class="st" x="45" y="135" width="5" height="23"/><rect class="st" x="52" y="131" width="8" height="27"/></g>
<g class="obj" data-p="zwischen"><line class="st" x1="95" y1="120" x2="95" y2="224"/><path class="st" d="M85 222 h20"/><path class="st" d="M84 122 L106 122 L101 104 L89 104 Z"/></g>
<g class="obj" data-p="an"><rect class="st" x="128" y="54" width="62" height="42"/><path class="st-thin" d="M133 90 L148 72 L158 82 L168 68 L185 90"/><circle class="st-thin" cx="176" cy="64" r="4"/></g>
<g class="obj" data-p="hinter"><path class="st" d="M166 150 q8 -12 16 0"/><rect class="st" x="160" y="150" width="28" height="22" rx="3"/></g>
<g><rect class="st" x="116" y="160" width="84" height="34" rx="1"/><rect class="st" x="112" y="190" width="92" height="22" rx="1"/><rect class="st" x="106" y="176" width="13" height="36" rx="1"/><rect class="st" x="197" y="176" width="13" height="36" rx="1"/><path class="st" d="M116 212 v8 M200 212 v8"/></g>
<g class="obj" data-p="neben"><path class="st" d="M223 198 V148"/><path class="st" d="M223 182 L209 162 L214 184 Z"/><path class="st" d="M223 172 L238 154 L233 176 Z"/><path class="st" d="M223 160 L217 142 L229 146 Z"/><path class="st" d="M213 198 L233 198 L230 224 L216 224 Z"/></g>
<g><rect class="st" x="248" y="168" width="92" height="6"/><path class="st" d="M255 174 V224 M333 174 V224"/></g>
<g class="obj" data-p="auf"><rect class="st" x="268" y="160" width="28" height="8" rx="1"/><line class="st-thin" x1="272" y1="164" x2="292" y2="164"/></g>
<g class="obj" data-p="über"><line class="st-thin" x1="300" y1="14" x2="300" y2="78"/><path class="st" d="M284 94 L316 94 L308 78 L292 78 Z"/></g>
<g class="obj" data-p="unter"><path class="st-thin" d="M304 208 L314 198"/><rect class="st" x="276" y="206" width="28" height="13"/><path class="st" d="M264 219 V202 L268 197 L271 202 H275 L278 197 L282 202 V219 Z"/><path class="st-thin" d="M279 219 V224 M300 219 V224"/></g>
<g class="obj" data-p="fenster"><path class="st" d="M334 140 L332 128 L336 122 L342 122 L344 128 L342 140 Z"/><path class="st-thin" d="M338 122 V112 M338 116 L333 110 M338 118 L343 112"/></g>
<g class="obj" data-p="vor"><rect class="st" x="326" y="150" width="7" height="75" rx="2"/><rect class="st" x="303" y="192" width="30" height="6" rx="1"/><line class="st" x1="306" y1="198" x2="306" y2="224"/></g>
<g class="mk" data-p="in"><circle class="dot" cx="50" cy="112" r="6"/><path class="arrow" marker-end="url(#head)" d="M50 82 V108"/></g>
<g class="mk" data-p="zwischen"><circle class="dot" cx="95" cy="96" r="6"/><path class="arrow" marker-end="url(#head)" d="M95 30 L 95 96"/></g>
<g class="mk" data-p="an"><circle class="dot" cx="159" cy="46" r="6"/><path class="arrow" marker-end="url(#head)" d="M236 75 H198"/></g>
<g class="mk" data-p="hinter"><circle class="dot" cx="174" cy="132" r="6"/><path class="arrow" marker-end="url(#head)" d="M174 104 L 174 136"/></g>
<g class="mk" data-p="neben"><circle class="dot" cx="240" cy="200" r="6"/><path class="arrow" marker-end="url(#head)" d="M246 140 V200 H234"/></g>
<g class="mk" data-p="auf"><circle class="dot" cx="282" cy="150" r="6"/><path class="arrow" marker-end="url(#head)" d="M248 128 H282 V150"/></g>
<g class="mk" data-p="über"><circle class="dot" cx="274" cy="86" r="6"/><path class="arrow" marker-end="url(#head)" d="M252 86 H278"/></g>
<g class="mk" data-p="unter"><circle class="dot" cx="288" cy="196" r="6"/><path class="arrow" marker-end="url(#head)" d="M238 212 H260"/></g>
<g class="mk" data-p="vor"><circle class="dot" cx="318" cy="184" r="6"/><path class="arrow" marker-end="url(#head)" d="M318 120 V146 H322"/></g>
<g class="mk" data-p="fenster"><circle class="dot" cx="338" cy="100" r="6"/><path class="arrow" marker-end="url(#head)" d="M322 104 H338 V108"/></g>
<g class="titleblock"><text x="6" y="246">ANSICHT · WOHNZIMMER</text><text x="354" y="246" text-anchor="end">M 1:50</text></g></svg>`;

