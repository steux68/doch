/* ===== Relativsätze ===== */
const RELT=`<div class="box" role="img" aria-label="Relativpronomen">
<span class="bh"></span><span class="bh">mask.</span><span class="bh">neutr.</span><span class="bh">fem.</span><span class="bh">Plural</span>
<span class="bl" style="grid-row:2">Nom</span><span class="bl" style="grid-row:3">Akk</span><span class="bl" style="grid-row:4">Dat</span><span class="bl" style="grid-row:5">Gen</span>
<b class="c nom" style="grid-area:2/2/3/3">der</b><b class="c akk" style="grid-area:3/2/4/3">den</b><b class="c same h2" style="grid-area:2/3/4/4">das</b><b class="c same b2 h2" style="grid-area:2/4/4/6">die</b>
<b class="c dat b2" style="grid-area:4/2/5/4">dem</b><b class="c dat" style="grid-area:4/4/5/5">der</b><b class="c dat new" style="grid-area:4/5/5/6">denen</b>
<b class="c gen new b2" style="grid-area:5/2/6/4">dessen</b><b class="c gen new b2" style="grid-area:5/4/6/6">deren</b></div>`;
GT.rel={name:"Relativsätze",badge:"Relativpronomen",tip:"Zwei Fragen: Auf welches Nomen bezieht es sich (Genus, Numerus)? Welche Aufgabe hat es im eigenen Satz (Fall)?",src:["grammis","lingolia","dg20"],
 lg:'<span><b class="wt x lgk">Nomen</b> Bezug</span><span class="nur-spiel"><b class="wt r lgk">was</b> Relativwort</span><span class="lgc nom">Nom</span><span class="lgc akk">Akk</span><span class="lgc dat">Dat</span><span class="lgc gen">Gen</span>',
 cards:[
 {b:"Bezug",st:D("Das ist|der Architekt~x|,~p|der~r|das Haus|entworfen hat~v|.~p","1-3a:gleiches Genus;3-5b:Verb ans Ende@g"),tx:"Ein Relativsatz beschreibt ein Nomen",gt:"Das Relativpronomen übernimmt Genus und Numerus des Nomens. Das Verb geht ans Ende.",say:"Das ist der Architekt, der das Haus entworfen hat."},
 {b:"Formen",st:RELT,tx:"Fast gleich wie der, die, das",gt:"Neu sind nur <b>denen</b> (Dativ Plural) und <b>dessen / deren</b> (Genitiv)."},
 {b:"Fall",st:D("der Plan~x|,~p|den~a|ich|gezeichnet habe~v","0-2a:Genus von Plan;2-4b:Akk: ich zeichne ihn@a"),tx:"Der Fall kommt aus dem Relativsatz",gt:"Frage: Was ist das Pronomen in seinem eigenen Satz? Hier das Objekt von zeichnen → Akkusativ den.",say:"der Plan, den ich gezeichnet habe"},
 {b:"Präposition",st:D("das Büro~x|,~p|in~k|dem~d|ich|arbeite~v","0-3a:Genus von Büro;2-3b:in + Dat@d"),tx:"Zuerst die Präposition, dann das Pronomen",gt:"Wo? → Dativ: das Büro, in dem ich arbeite. Die Präposition steht nie am Ende.",say:"das Büro, in dem ich arbeite"},
 {b:"dessen · deren",st:D("der Kollege~x|,~p|dessen~g|Büro|neben meinem|liegt~v","0-2a:sein Büro"),tx:"Wessen: dessen (der/das), deren (die/Plural)",gt:"Das folgende Nomen hat keinen Artikel: dessen Büro, deren Entwurf.",say:"der Kollege, dessen Büro neben meinem liegt"},
 {b:"was · wo",st:ruleSt("alles, was ich weiß",["nichts, was hilft","das Beste, was es gibt","Wien, wo ich wohne"]),tx:"was nach alles, nichts, etwas, das und Superlativen",gt:"wo bei Orten: die Stadt, wo ich wohne (auch: in der ich wohne)."}],
 q:[
 {s:"Das ist der Mann, ___ mir geholfen hat.",o:["der","den","dem"],why:"Er hat geholfen: Subjekt → Nominativ der.",lv:"B1"},
 {s:"Das ist der Plan, ___ ich gezeichnet habe.",o:["den","der","dem"],why:"Ich habe ihn gezeichnet: Objekt → Akkusativ den.",lv:"B1"},
 {s:"Die Frau, ___ ich das Buch gegeben habe, ist meine Kollegin.",o:["der","die","deren"],why:"Ich habe ihr das Buch gegeben: Dativ feminin der.",lv:"B1"},
 {s:"Das Haus, ___ wir gekauft haben, ist alt.",o:["das","dem","dessen"],why:"Objekt, Neutrum: das.",lv:"B1"},
 {s:"Die Kinder, mit ___ ich spiele, sind laut.",o:["denen","den","die"],why:"mit + Dativ Plural: denen.",lv:"B1"},
 {s:"Der Kollege, ___ Büro neben meinem liegt, ist nett.",o:["dessen","deren","dem"],why:"Sein Büro, maskulin: dessen.",lv:"B2"},
 {s:"Die Firma, für ___ ich arbeite, sitzt in Wien.",o:["die","der","deren"],why:"für + Akkusativ, feminin: die.",lv:"B1"},
 {s:"Das Pferd, auf ___ ich reite, heißt Luna.",o:["dem","das","den"],why:"Wo? auf + Dativ, Neutrum: dem.",lv:"B1"},
 {s:"Die Architektin, ___ Entwurf gewonnen hat, kommt aus Graz.",o:["deren","dessen","der"],why:"Ihr Entwurf, feminin: deren.",lv:"B2"},
 {s:"Wien ist die Stadt, ___ ich am liebsten wohne.",o:["in der","in die","in den"],why:"Wo? in + Dativ, feminin: in der.",lv:"B1"},
 {s:"Alles, ___ du sagst, stimmt.",o:["was","das","dem"],why:"Nach alles: was.",lv:"B2"},
 {s:"Das ist das Beste, ___ ich je gegessen habe.",o:["was","das","dem"],why:"Nach einem Superlativ: was.",lv:"B2"},
 {s:"Die Pläne, ___ du mir geschickt hast, sind gut.",o:["die","denen","der"],why:"Objekt, Plural: die.",lv:"B1"},
 {s:"Ich danke den Kollegen, ___ mir geholfen haben.",o:["die","denen","den"],why:"Sie haben geholfen: Subjekt, Plural → die.",lv:"B1"},
 {s:"Kennst du den Mann, ___ du geholfen hast?",o:["dem","den","der"],why:"helfen + Dativ: dem.",lv:"B1"},
 {s:"Das Projekt, an ___ wir arbeiten, ist groß.",o:["dem","das","den"],why:"arbeiten an + Dativ, Neutrum: dem.",lv:"B2"},
 {s:"Das ist die Frau, ___ ich gestern getroffen habe.",o:["die","der","den"],why:"Ich habe sie getroffen: Akkusativ feminin → die.",lv:"B1"},
 {s:"Die Kinder, ___ im Garten spielen, sind meine Nachbarn.",o:["die","denen","den"],why:"Sie spielen: Nominativ Plural → die.",lv:"B1"},
 {s:"Der Hund, ___ ich gefüttert habe, heißt Rex.",o:["den","der","dem"],why:"Ich habe ihn gefüttert: Akkusativ maskulin → den.",lv:"B1"},
 {s:"Das Kind, ___ ich ein Buch geschenkt habe, freut sich.",o:["dem","das","den"],why:"Ich habe ihm ein Buch geschenkt: Dativ neutral → dem.",lv:"B1"},
 {s:"Die Nachbarn, ___ Hund bellt, sind nett.",o:["deren","dessen","denen"],why:"Genitiv Plural: deren (deren Hund = der Hund der Nachbarn).",lv:"B2"},
 {s:"Der Autor, ___ Roman ich gelesen habe, kommt aus Linz.",o:["dessen","deren","den"],why:"Genitiv maskulin: dessen (dessen Roman).",lv:"B2"},
 {s:"Das Mädchen, ___ Fahrrad kaputt ist, geht zu Fuß.",o:["dessen","deren","das"],why:"Das Mädchen ist neutral, deshalb Genitiv dessen.",lv:"B2"},
 {s:"Der Zug, mit ___ wir fahren, hat Verspätung.",o:["dem","den","der"],why:"mit + Dativ, maskulin: dem.",lv:"B1"},
 {s:"Die Straße, durch ___ wir gehen, ist eng.",o:["die","der","den"],why:"durch + Akkusativ, feminin: die.",lv:"B1"},
 {s:"Der Kollege, auf ___ ich mich verlassen kann, ist sehr zuverlässig.",o:["den","dem","der"],why:"sich verlassen auf + Akkusativ, maskulin: den.",lv:"B2"},
 {s:"Alles, ___ ich weiß, habe ich dir gesagt.",o:["was","das","dem"],why:"Nach alles steht was.",lv:"B2"},
 {s:"Er hat das Rennen gewonnen, ___ alle überrascht hat.",o:["was","das","dem"],why:"Bezieht sich der Relativsatz auf den ganzen Satz, steht was.",lv:"C1"},
 {s:"Das Einzige, ___ mich stört, ist der Lärm.",o:["was","das","dem"],why:"Nach das Einzige steht was.",lv:"C1"},
 {s:"Die Frau, mit ___ ich gesprochen habe, ist Ärztin.",o:["der","die","deren"],why:"mit + Dativ, feminin: der.",lv:"B1"}],
 th:`<div class="tc df"><h3>1 · Die einfache Regel <small>A2–B1</small></h3><p class="memo">Ein Relativsatz beschreibt ein Nomen. Er beginnt mit der, die oder das. <b>Genus und Numerus</b> kommen vom Nomen, der <b>Fall</b> von der Aufgabe im Relativsatz. Das Verb geht ans Ende.</p><p class="tline">der Mann, der dort wohnt</p></div>
<div class="tc df"><h3>2 · Schritt für Schritt <small>B1</small></h3><div class="rows"><div><span>1 Das Nomen</span><span>die Frau → feminin</span></div><div><span>2 Die Aufgabe</span><span>ich helfe ihr → Dativ</span></div><div><span>3 Das Pronomen</span><span>feminin + Dativ → der</span></div><div><span>4 Aufschreiben</span><span>die Frau, <b>der</b> ich helfe</span></div></div></div>
<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>B2–C1</small></h3><div class="rows"><div><span>Präposition</span><span>das Haus, in dem ich wohne · die Firma, für die ich arbeite</span></div><div><span>Dativ Plural</span><span>die Kinder, denen ich helfe</span></div><div><span>Genitiv</span><span>der Kollege, dessen Büro … · die Kollegin, deren Entwurf …</span></div><div><span>was</span><span>alles, was ich weiß · nichts, was ich sagen kann</span></div><div><span>Partizip</span><span>die gebaute Brücke = die Brücke, die gebaut wurde</span></div></div></div>
<div class="tc df"><h3>Alle Relativpronomen</h3>${RELT}<p class="tline">Neu sind nur <b>denen</b>, <b>dessen</b> &amp; <b>deren</b>. Alles andere ist der bestimmte Artikel.</p></div>
<div class="tc df"><h3>Zwei Fragen</h3>${D("die Frau~x|,~p|der~d|ich|helfe~v","0-2a:Genus;2-4b:Fall@d")}<div class="rows"><div><span>1 · Genus</span><span>vom Nomen, auf das es sich bezieht: die Frau → feminin</span></div><div><span>2 · Fall</span><span>von seiner Aufgabe im Relativsatz: ich helfe ihr → Dativ der</span></div></div></div>
<div class="tc df"><h3>Mit Präposition</h3><div class="rows">
<div><span>Wo?</span><span>das Haus, in dem ich wohne</span></div>
<div><span>Wohin?</span><span>das Haus, in das wir ziehen</span></div>
<div><span>Verb + Präp.</span><span>die Firma, für die ich arbeite · der Termin, an den ich denke</span></div></div><p class="tline">Die Präposition steht immer zuerst: das Haus, in dem ich wohne.</p></div>
<div class="tc df"><h3>dessen · deren</h3><div class="rows">
<div><span>dessen</span><span>der Kollege, dessen Büro … · das Haus, dessen Dach …</span></div>
<div><span>deren</span><span>die Kollegin, deren Entwurf … · die Pferde, deren Stall …</span></div></div><p class="tline">Nach dessen und deren haben Adjektive die Endungen ohne Artikel: dessen neues Büro.</p></div>
<div class="tc df"><h3>was · wo · wer</h3><div class="rows">
<div><span>was</span><span>nach alles, nichts, etwas, vieles, das, Superlativen: alles, was ich weiß</span></div>
<div><span>was</span><span>für einen ganzen Satz: Er kam pünktlich, was mich freute.</span></div>
<div><span>wo</span><span>Orte und Zeiten: die Stadt, wo … · der Tag, an dem / wo …</span></div>
<div><span>wer</span><span>allgemein: Wer zu spät kommt, muss warten.</span></div></div></div>`};

/* ===== Passiv ===== */
const PAKT=`<div class="pas">${D("Der Mechaniker~s|repariert~v|das Auto~a|.~p","","Aktiv")}<div class="parr">↓ <small>Akkusativ-Objekt wird Subjekt</small></div>${D("Das Auto~s|wird~v|vom Mechaniker|repariert~v|.~p","1-3a:werden + Partizip II","Passiv")}</div>`;
GT.pass={name:"Passiv",badge:"Passiv",tip:"Passiv = werden + Partizip II. Im Perfekt: worden, nicht geworden.",src:["grammis","dg20","umich"],
 lg:'<span><b class="wt v lgk">wird</b> … <b class="wt v lgk">repariert</b> Satzklammer</span>',
 cards:[
 {b:"Aktiv → Passiv",st:PAKT,tx:"Die Handlung zählt, nicht der Handelnde",gt:"Das Akkusativobjekt wird zum Subjekt. Der Handelnde ist optional: von + Dativ (Personen), durch (Ursachen, Mittel).",say:"Der Mechaniker repariert das Auto. Das Auto wird vom Mechaniker repariert."},
 {b:"Präteritum",st:D("Das Haus~s|wurde~v|1912|gebaut~v|.~p","1-3a:wurde + Partizip"),tx:"Präteritum: wurde",gt:"Die häufigste schriftliche Form, für Geschichte, Berichte, Rezensionen.",say:"Das Haus wurde 1912 gebaut."},
 {b:"Perfekt",st:D("Das Paket~s|ist~v|heute früh|geliefert worden~v|.~p","1-3a:ist … worden"),tx:"Perfekt: ist + Partizip + worden",gt:"Im Passiv ersetzt worden das Wort geworden.",say:"Das Paket ist heute früh geliefert worden."},
 {b:"Modalverb",st:D("Die Rechnung~s|muss~v|bis Freitag|bezahlt werden~v|.~p","1-3a:Modalverb … Partizip + werden"),tx:"Modalverb + Partizip II + werden",gt:"muss gemacht werden, kann gelöst werden, darf nicht geraucht werden.",say:"Die Rechnung muss bis Freitag bezahlt werden."},
 {b:"Nebensatz",st:D("…, weil~k|die Pläne|noch|geprüft werden~v|müssen~v|.~p","0-4a:alles ans Ende"),tx:"Im Nebensatz geht alles ans Ende",gt:"Reihenfolge am Ende: Partizip, werden, Modalverb.",say:"weil die Pläne noch geprüft werden müssen"},
 {b:"Zustand",st:D("Die Tür~s|ist~v|seit Stunden|geschlossen~v|.~p","1-3a:Zustand")+D("Die Tür~s|wird~v|um acht|geschlossen~v|.~p","1-3a:Vorgang"),tx:"sein-Passiv: das Ergebnis",gt:"wird geschlossen = jemand schließt es gerade. ist geschlossen = es ist zu (Zustand)."},
 {b:"Dativ bleibt",st:D("Dem Patienten~d|wird~v|sofort|geholfen~v|.~p","1-3a:Passiv;0-1b:Dativ bleibt Dativ@d"),tx:"Nur das Akkusativobjekt wird zum Subjekt",gt:"Ein Dativ bleibt Dativ, und ohne Subjekt steht das Verb im Singular: Mir wurde gesagt, … · Hier wird nicht geraucht.",say:"Dem Patienten wird sofort geholfen."},
 {b:"Ersatzformen",st:ruleSt("Das lässt sich lösen.",["Das ist zu prüfen.","Das ist machbar.","Man prüft das."]),tx:"Andere Ausdrucksweisen (C1)",gt:"sich lassen + Infinitiv = kann getan werden. sein + zu = muss oder kann getan werden. -bar = kann getan werden. man = jemand."}],
 q:[
 {s:"Das Auto ___ in der Werkstatt repariert. (werden)",o:["wird","hat","wurden"],why:"Passiv Präsens: wird + Partizip II. Subjekt im Singular.",lv:"B1"},
 {s:"Das Haus ___ 1912 gebaut. (werden)",o:["wurde","hatte","worden"],why:"Passiv Präteritum: wurde + Partizip II.",lv:"B1"},
 {s:"Das Paket ist heute früh geliefert ___. (werden)",o:["worden","geworden","werden"],why:"Passiv Perfekt: worden, nicht geworden.",lv:"B2"},
 {s:"Die Rechnung muss bis Freitag bezahlt ___. (werden)",o:["werden","worden","wird"],why:"Modalverb + Partizip II + werden.",lv:"B1"},
 {s:"Die Ergebnisse ___ morgen veröffentlicht. (werden)",o:["werden","wurden","worden"],why:"Plural, Zukunftsbedeutung mit morgen: werden.",lv:"B1"},
 {s:"Der Plan wurde ___ der Architektin gezeichnet.",o:["von","durch","mit"],why:"Eine Person als Handelnder: von + Dativ.",lv:"B1"},
 {s:"Das Dorf wurde ___ das Hochwasser zerstört.",o:["durch","von","mit"],why:"Eine Ursache, mit Akkusativ das: durch.",lv:"B2"},
 {s:"Dem Patienten ___ sofort geholfen. (werden)",o:["wird","werden","wurden"],why:"Kein Subjekt (Dativ bleibt): Verb im Singular.",lv:"B2"},
 {s:"Hier ___ nicht geraucht. (werden)",o:["wird","ist","hat"],why:"Unpersönliches Passiv: wird + Partizip.",lv:"B1"},
 {s:"Ich weiß, dass hier viel gearbeitet ___. (werden)",o:["wird","worden","werden"],why:"Nebensatz: Partizip, dann wird am Ende.",lv:"B2"},
 {s:"Wir warten, weil die Unterlagen noch unterschrieben werden ___. (müssen)",o:["müssen","muss","gemusst"],why:"Subjekt im Plural, Modalverb am Ende.",lv:"C1"},
 {s:"Das Problem lässt sich leicht ___. (lösen)",o:["lösen","gelöst","löst"],why:"sich lassen + Infinitiv.",lv:"C1"},
 {s:"Der Antrag ist bis Montag ___ prüfen.",o:["zu","um zu","für"],why:"sein + zu + Infinitiv = muss geprüft werden.",lv:"C1"},
 {s:"Das Material ist ___. (Man kann es recyceln.)",o:["recycelbar","recycelt","recyceln"],why:"-bar = kann getan werden.",lv:"C1"},
 {s:"Man baut hier ein neues Haus. → Hier ___ ein neues Haus gebaut. (werden)",o:["wird","werden","wurde"],why:"Gleiche Zeit wie das Aktiv (Präsens), Singular: wird.",lv:"B1"},
 {s:"Die Fenster ___ gestern geputzt. (werden)",o:["wurden","wurde","worden"],why:"Plural, Präteritum: wurden.",lv:"B1"},
 {s:"Das Gebäude war damals schon renoviert ___. (werden)",o:["worden","geworden","werden"],why:"Plusquamperfekt Passiv: war … worden.",lv:"C1"},
 {s:"Das Essen ___ in diesem Moment gekocht. (werden)",o:["wird","hat","ist"],why:"Passiv Präsens: wird + Partizip II.",lv:"B1"},
 {s:"Gestern ___ viel gearbeitet. (werden)",o:["wurde","wird","worden"],why:"Unpersönliches Passiv im Präteritum: wurde … gearbeitet.",lv:"B2"},
 {s:"Die Tür ist ___. (öffnen)",o:["geöffnet","geöffnen","öffnet"],why:"Zustandspassiv: sein + Partizip II.",lv:"B1"},
 {s:"Die Brücke wird gerade ___. (renovieren)",o:["renoviert","renovieren","renovierte"],why:"Passiv Präsens: wird + Partizip II.",lv:"B1"},
 {s:"Der Fehler konnte nicht mehr ___ werden. (korrigieren)",o:["korrigiert","korrigieren","korrigierend"],why:"Passiv mit Modalverb: Partizip II + werden.",lv:"B2"},
 {s:"Die Mitarbeiter ___ über die Änderung informiert worden. (sein)",o:["sind","wurden","werden"],why:"Passiv Perfekt: sind … informiert worden.",lv:"B2"},
 {s:"Das Formular muss ausgefüllt ___.",o:["werden","worden","sein"],why:"Passiv mit Modalverb: Partizip II + werden.",lv:"B2"},
 {s:"Das ist nicht zu ___. (ändern)",o:["ändern","geändert","änderbar"],why:"sein + zu + Infinitiv: Das kann nicht geändert werden.",lv:"B2"},
 {s:"Die Tür ___ sich nicht öffnen. (lassen)",o:["lässt","lasst","lassen"],why:"sich lassen + Infinitiv: Es ist nicht möglich.",lv:"B2"},
 {s:"Der Student wurde vom Professor ___. (loben)",o:["gelobt","loben","lobte"],why:"Passiv Präteritum: wurde + Partizip II.",lv:"B1"},
 {s:"Von wem ___ das Bild gemalt? (werden)",o:["wurde","wird","worden"],why:"Passiv Präteritum: wurde … gemalt.",lv:"B1"},
 {s:"Bei der Hochzeit wurde viel ___. (tanzen)",o:["getanzt","tanzen","tanzte"],why:"Unpersönliches Passiv: Es wurde viel getanzt.",lv:"B2"},
 {s:"Seit gestern ___ die Straße gesperrt.",o:["ist","wird","wurde"],why:"Zustandspassiv: Das Ergebnis besteht jetzt noch: ist gesperrt.",lv:"B2"}],
 th:`<div class="tc df"><h3>1 · Die einfache Regel <small>B1</small></h3><p class="memo">Das Passiv stellt die Handlung in den Vordergrund, nicht den Handelnden. <b>werden + Partizip II</b>. Das Akkusativobjekt des Aktivsatzes wird zum Subjekt.</p><p class="tline">Das Auto wird repariert.</p></div>
<div class="tc df"><h3>2 · Schritt für Schritt <small>B1</small></h3><div class="rows"><div><span>Aktiv</span><span>Der Mechaniker repariert das Auto.</span></div><div><span>1 Objekt → Subjekt</span><span>das Auto</span></div><div><span>2 werden</span><span>wird</span></div><div><span>3 Partizip II am Ende</span><span>repariert</span></div><div><span>4 Handelnder (optional)</span><span>von + Dativ: Das Auto wird <b>vom Mechaniker</b> repariert.</span></div></div></div>
<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>B2–C1</small></h3><div class="rows"><div><span>Perfekt</span><span>Das Haus ist gebaut <b>worden</b>. (nicht geworden)</span></div><div><span>Mit Modalverb</span><span>Das Haus muss gebaut werden.</span></div><div><span>Dativ bleibt</span><span>Dem Mann wird geholfen.</span></div><div><span>Zustand</span><span>Die Tür ist geschlossen. = das Ergebnis, mit sein</span></div><div><span>man</span><span>Man baut das Haus. = aktiv, ohne Handelnden</span></div></div></div>
<div class="tc df" data-pv="Das Auto wird vom Mechaniker repariert."><h3>Aktiv &amp; Passiv</h3>${PAKT}</div>
<div class="tc df"><h3>Alle Zeiten</h3><div class="rows">
<div><span>Präsens</span><span>Das Haus <b>wird</b> gebaut.</span></div>
<div><span>Präteritum</span><span>Das Haus <b>wurde</b> gebaut.</span></div>
<div><span>Perfekt</span><span>Das Haus <b>ist</b> gebaut <b>worden</b>.</span></div>
<div><span>Plusquamperf.</span><span>Das Haus <b>war</b> gebaut <b>worden</b>.</span></div>
<div><span>Futur</span><span>Das Haus <b>wird</b> gebaut <b>werden</b>.</span></div>
<div><span>Modalverb</span><span>Das Haus <b>muss</b> gebaut <b>werden</b>.</span></div></div></div>
<div class="tc df"><h3>von oder durch?</h3><div class="rows"><div><span>von + Dat</span><span>der Handelnde, meist eine Person oder Institution: von der Stadt geplant</span></div><div><span>durch + Akk</span><span>eine Ursache oder ein Mittel: durch das Hochwasser zerstört, durch einen Boten zugestellt</span></div></div></div>
<div class="tc df"><h3>Vorgang oder Zustand</h3><div class="rows"><div><span>werden</span><span>Vorgang: Die Tür wird geschlossen.</span></div><div><span>sein</span><span>Ergebnis: Die Tür ist geschlossen. · Der Tisch ist gedeckt.</span></div></div></div>
<div class="tc df"><h3>Ohne Subjekt</h3>${D("Mir~d|wurde~v|gesagt~v|,~p|dass …","0-1b:Dativ bleibt@d")}<p class="tline">Dem Patienten wird geholfen. · Hier wird gearbeitet. · Es wird getanzt. Das Verb steht immer im Singular.</p></div>
<div class="tc df"><h3>Ersatzformen <small>C1</small></h3><div class="rows">
<div><span>sich lassen</span><span>Das Problem lässt sich lösen. = kann gelöst werden</span></div>
<div><span>sein + zu</span><span>Der Antrag ist bis Montag zu prüfen. = muss geprüft werden</span></div>
<div><span>-bar / -lich</span><span>machbar, lösbar, erklärlich = kann gemacht werden</span></div>
<div><span>man</span><span>Man prüft den Antrag. = Der Antrag wird geprüft.</span></div></div></div>`};

/* ===== Konjunktiv II ===== */
const K2F=["sein → wäre","haben → hätte","werden → würde","können → könnte","müssen → müsste","dürfen → dürfte","sollen → sollte","wollen → wollte","wissen → wüsste","kommen → käme","gehen → ginge","geben → gäbe"];
GT.k2={name:"Konjunktiv II",badge:"Konjunktiv II",tip:"Die meisten Verben: würde + Infinitiv. Lerne die gut zwölf eigenen Formen: wäre, hätte, könnte, müsste …",src:["grammis","dg20","lingolia"],
 lg:'<span><b class="wt v lgk">würde</b> … <b class="wt v lgk">zeichnen</b></span>',
 cards:[
 {b:"Irreal",st:D("Wenn~k|ich|Zeit|hätte~v|,~p|würde~v|ich|mehr|zeichnen~v|.~p","0-3a:Verb ans Ende;5-8a:würde + Infinitiv"),tx:"Was (noch) nicht wirklich ist",gt:"Ich habe keine Zeit. Hätte ich welche, würde ich mehr zeichnen.",say:"Wenn ich Zeit hätte, würde ich mehr zeichnen."},
 {b:"Formen",st:ruleSt("würde + Infinitiv",K2F.slice(0,6)),tx:"würde für die meisten Verben, eigene Formen für wenige",gt:"Eigene Formen: wäre, hätte, die Modalverben und in Texten wüsste, käme, ginge, gäbe."},
 {b:"Höflich",st:ruleSt("Könnten Sie mir helfen?",["Ich hätte gern einen Kaffee.","Würden Sie bitte die Tür schließen?","Wäre es möglich, …?"]),tx:"Höfliche Bitten",gt:"Standard in Geschäften, in Briefen und bei der Arbeit."},
 {b:"Wunsch · Rat",st:ruleSt("Wenn ich doch mehr Zeit hätte!",["Ich wünschte, ich wäre in Glasgow.","An deiner Stelle würde ich …","Du solltest mehr schlafen."]),tx:"Wünsche und Ratschläge",gt:"doch oder nur machen den Wunsch stärker."},
 {b:"Vergangenheit",st:D("Wenn~k|ich|das|gewusst hätte~v|,~p|wäre~v|ich|gekommen~v|.~p","0-3a:Ende;5-7a:wäre + Partizip"),tx:"hätte / wäre + Partizip II",gt:"Für die Vergangenheit gibt es kein würde: Ich hätte es gemacht. Ich wäre gekommen.",say:"Wenn ich das gewusst hätte, wäre ich gekommen."},
 {b:"Modal + Vergangenheit",st:D("Ich~s|hätte~v|früher|kommen sollen~v|.~p","1-3a:hätte … Infinitiv + Modalverb"),tx:"hätte + zwei Infinitive (C1)",gt:"Ich hätte früher kommen sollen: Ich bin zu spät gekommen. Nicht: gesollt.",say:"Ich hätte früher kommen sollen."},
 {b:"ohne wenn",st:D("Hätte~v|ich|Zeit|,~p|würde~v|ich~s|kommen~v|.~p","0-1b:Verb zuerst = wenn@g"),tx:"Das Verb an erster Stelle ersetzt wenn",gt:"Hätte ich Zeit, … = Wenn ich Zeit hätte, … In Texten häufig.",say:"Hätte ich Zeit, würde ich kommen."},
 {b:"als ob",st:ruleSt("Er tut so, als ob er nichts wüsste.",["Er tut so, als wüsste er nichts.","Es sieht aus, als würde es regnen."]),tx:"als ob, als: wie wenn",gt:"Mit als allein steht das Verb direkt dahinter."}],
 q:[
 {s:"Wenn ich Zeit ___, würde ich mehr zeichnen. (haben)",o:["hätte","habe","hatte"],why:"Irreal: hätte.",lv:"B1"},
 {s:"Wenn ich du ___, würde ich das Angebot annehmen. (sein)",o:["wäre","bin","war"],why:"Irreal: wäre.",lv:"B1"},
 {s:"___ Sie mir bitte kurz helfen? (können)",o:["Könnten","Konnten","Gekonnt"],why:"Höflich: könnten.",lv:"A2"},
 {s:"Ich ___ gern einen Kaffee. (haben)",o:["hätte","hatte","hat"],why:"Höfliche Bestellung: Ich hätte gern …",lv:"A2"},
 {s:"An deiner Stelle ___ ich früher losfahren. (werden)",o:["würde","werde","wurde"],why:"Rat: würde + Infinitiv.",lv:"B1"},
 {s:"Wenn ich das gewusst ___, wäre ich gekommen. (haben)",o:["hätte","habe","wäre"],why:"Irreal in der Vergangenheit: hätte + Partizip (wissen steht mit haben).",lv:"B2"},
 {s:"Wenn der Zug pünktlich gewesen wäre, ___ wir den Termin geschafft. (haben)",o:["hätten","wären","würden"],why:"schaffen steht mit haben: hätten … geschafft.",lv:"B2"},
 {s:"Er tut so, als ___ er nichts. (wissen)",o:["wüsste","weiß","wusste"],why:"als + Konjunktiv II, das Verb direkt nach als.",lv:"C1"},
 {s:"Du ___ mehr schlafen. (Rat)",o:["solltest","sollst","sollen"],why:"Rat: solltest (Konjunktiv II von sollen).",lv:"B1"},
 {s:"Ich hätte früher kommen ___. (sollen)",o:["sollen","gesollt","soll"],why:"Zwei Infinitive: kommen sollen.",lv:"C1"},
 {s:"Ich wünschte, ich ___ mehr Zeit. (haben)",o:["hätte","habe","hatte"],why:"Wunsch: hätte.",lv:"B1"},
 {s:"Wenn es nicht regnen ___, könnten wir ausreiten. (werden)",o:["würde","wird","wurde"],why:"würde + Infinitiv bei regnen.",lv:"B1"},
 {s:"Es ___ schön, wenn du mitkämst. (sein)",o:["wäre","war","würde"],why:"Konjunktiv II von sein: wäre.",lv:"B1"},
 {s:"___ ich mehr Geld, würde ich ein Pferd kaufen. (haben)",o:["Hätte","Habe","Hatte"],why:"Verb an erster Stelle statt wenn: Hätte ich …",lv:"B2"},
 {s:"Das ___ stimmen. (Vermutung)",o:["dürfte","darf","durfte"],why:"Vermutung: dürfte = wahrscheinlich.",lv:"C1"},
 {s:"___ es möglich, den Termin zu verschieben? (sein)",o:["Wäre","War","Würde"],why:"Höflich: Wäre es möglich …?",lv:"B1"},
 {s:"Wenn ich reich ___, würde ich um die Welt reisen. (sein)",o:["wäre","bin","war"],why:"Irreal: wäre.",lv:"B1"},
 {s:"Wenn wir mehr Platz ___, könnten wir eine Küche einbauen. (haben)",o:["hätten","haben","hatten"],why:"Irreal: hätten.",lv:"B1"},
 {s:"Wenn du mich gefragt ___, hätte ich dir geholfen. (haben)",o:["hättest","hast","hattest"],why:"Irreal in der Vergangenheit: hättest + Partizip II.",lv:"B2"},
 {s:"Ohne deine Hilfe ___ ich es nicht geschafft. (haben)",o:["hätte","habe","hatte"],why:"Irreal in der Vergangenheit: hätte … geschafft.",lv:"B2"},
 {s:"Das ___ du nicht tun sollen. (haben)",o:["hättest","hast","hattest"],why:"Vorwurf über Vergangenes: hättest … tun sollen.",lv:"B2"},
 {s:"___ ich doch nur früher aufgestanden! (sein)",o:["Wäre","War","Würde"],why:"Wunsch über Vergangenes: Wäre ich doch … aufgestanden!",lv:"B2"},
 {s:"Es wäre schön, wenn du mir bei der Arbeit helfen ___.",o:["würdest","wirst","wurdest"],why:"Höflicher Wunsch: helfen würdest.",lv:"B2"},
 {s:"___ ich Sie um einen Gefallen bitten? (dürfen)",o:["Dürfte","Darf","Durfte"],why:"Sehr höflich: Dürfte ich …?",lv:"B2"},
 {s:"Sie sieht aus, als ___ sie nicht geschlafen. (haben)",o:["hätte","hat","hatte"],why:"Vergleich, der nicht stimmt: als hätte sie …",lv:"B2"},
 {s:"Sie spricht, als ___ sie die Chefin. (sein)",o:["wäre","ist","war"],why:"Vergleich, der nicht stimmt: als wäre sie …",lv:"B2"},
 {s:"Hätte ich das gewusst, ___ ich nicht gekommen. (sein)",o:["wäre","hätte","würde"],why:"Ohne wenn: Hätte ich das gewusst, wäre ich … gekommen.",lv:"B2"},
 {s:"Wenn er mehr gelernt ___, hätte er die Prüfung bestanden. (haben)",o:["hätte","hat","hatte"],why:"Irreal in der Vergangenheit: hätte … gelernt.",lv:"B2"},
 {s:"Ich wäre gern gekommen, aber ich ___ krank. (sein)",o:["war","wäre","bin"],why:"Der Grund ist wirklich: ich war krank. Nur der Wunsch ist irreal.",lv:"B2"},
 {s:"Das ___ ein Fehler gewesen sein. (Vermutung)",o:["dürfte","darf","durfte"],why:"Vermutung: dürfte … gewesen sein.",lv:"C1"}],
 th:`<div class="tc df"><h3>1 · Die einfache Regel <small>B1</small></h3><p class="memo">Der Konjunktiv II steht für Wünsche, irreale Situationen und höfliche Bitten. Meistens benutzt du <b>würde + Infinitiv</b>. Bei sein, haben und den Modalverben gelten eigene Formen: <b>wäre, hätte, könnte</b>.</p><p class="tline">Wenn ich Zeit hätte, würde ich kommen.</p></div>
<div class="tc df"><h3>2 · Schritt für Schritt <small>B1</small></h3><div class="rows"><div><span>Wunsch</span><span>Ich hätte gern einen Kaffee.</span></div><div><span>Irreal</span><span>Wenn ich reich wäre, würde ich reisen.</span></div><div><span>Höflich</span><span>Könnten Sie mir bitte helfen?</span></div><div><span>Vergangenheit</span><span>hätte / wäre + Partizip II: Wenn ich Zeit gehabt hätte, wäre ich gekommen.</span></div></div></div>
<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>B2–C1</small></h3><div class="rows"><div><span>Schwache Verben</span><span>arbeitete sieht aus wie das Präteritum, also würde arbeiten</span></div><div><span>Starke Verben</span><span>käme, ginge, wüsste – in Texten häufig</span></div><div><span>Ohne wenn</span><span>Hätte ich Zeit, käme ich mit.</span></div><div><span>als ob</span><span>Er tut so, als ob er nichts wüsste.</span></div><div><span>Modalverb in der Vergangenheit</span><span>Ich hätte kommen können.</span></div></div></div>
<div class="tc df"><h3>Formen</h3><div class="pcs">${K2F.map(w=>'<span class="pc">'+w+'</span>').join("")}</div><p class="memo">Alle anderen Verben: <b>würde + Infinitiv</b>. ich würde, du würdest, er würde, wir würden.</p></div>
<div class="tc df"><h3>Wofür?</h3><div class="rows">
<div><span>irreal</span><span>Wenn ich Zeit hätte, würde ich kommen.</span></div>
<div><span>höflich</span><span>Könnten Sie …? · Ich hätte gern … · Würden Sie bitte …?</span></div>
<div><span>Wunsch</span><span>Wenn ich doch … hätte! · Ich wünschte, …</span></div>
<div><span>Rat</span><span>Du solltest … · An deiner Stelle würde ich …</span></div>
<div><span>Vermutung</span><span>Das dürfte stimmen. · Er müsste schon da sein.</span></div></div></div>
<div class="tc df"><h3>Vergangenheit</h3>${D("hätte~v|… gemacht~v","0-1a:haben-Verben")}${D("wäre~v|… gekommen~v","0-1a:sein-Verben")}<p class="tline">Dieselbe Wahl zwischen haben und sein wie im Perfekt. Mit Modalverb: hätte … machen müssen.</p></div>
<div class="tc df"><h3>wenn-Sätze</h3><div class="rows">
<div><span>real</span><span>Wenn ich Zeit habe, komme ich. (möglich)</span></div>
<div><span>irreal jetzt</span><span>Wenn ich Zeit hätte, käme ich / würde ich kommen.</span></div>
<div><span>irreal früher</span><span>Wenn ich Zeit gehabt hätte, wäre ich gekommen.</span></div>
<div><span>ohne wenn</span><span>Hätte ich Zeit, würde ich kommen.</span></div></div></div>
<div class="tc df"><h3>als ob · als</h3><p class="ex">Er tut so, als ob er nichts wüsste. · Er tut so, als wüsste er nichts.</p><p class="tline">Mit als allein steht das Verb direkt dahinter.</p></div>
<div class="tc df"><h3>Warum? würde + Infinitiv <small>B1</small></h3><p class="memo">Bei vielen Verben sieht der Konjunktiv II genauso aus wie das Präteritum (ich arbeitete, ich machte). Man hört dann nicht, ob etwas <b>wirklich</b> oder nur <b>gedacht</b> ist. Mit <b>würde + Infinitiv</b> wird es eindeutig. Nur bei häufigen Verben (sein, haben, können) benutzt man die eigene Form.</p><p class="tline">Wenn ich Zeit hätte, <b>würde</b> ich mehr <b>reisen</b>.</p></div>`};

