const chipA=w=>w.replace(/^(der|die|das) /,'<b>$1</b> ');
const ruleSt=(h,list)=>'<div class="rcard"><p class="rh">'+h+'</p><div class="pcs big">'+list.map(w=>'<span class="pc">'+chipA(w)+'</span>').join("")+'</div></div>';
const ART_CARDS=[
 {b:"die",st:ruleSt("-ung · -heit · -keit · -schaft",["die Zeichnung","die Freiheit","die Möglichkeit","die Mannschaft"]),tx:"Immer die",gt:"Jedes Nomen mit diesen Endungen ist feminin."},
 {b:"die",st:ruleSt("-ion · -tät · -ik · -ur · -ei",["die Konstruktion","die Qualität","die Statik","die Architektur","die Bäckerei"]),tx:"Fast immer die",gt:"Ausnahmen sind selten, zum Beispiel das Abitur."},
 {b:"die",st:ruleSt("-e",["die Lampe","die Fassade","die Treppe","die Weide"]),tx:"Meist die, etwa 9 von 10",gt:"Ausnahmen: der Junge, der Name, das Auge, das Ende."},
 {b:"das",st:ruleSt("-chen · -lein · -ment · -um",["das Häuschen","das Fräulein","das Fundament","das Zentrum"]),tx:"Fast immer das",gt:"Kleine Dinge mit -chen und -lein sind immer das, auch das Mädchen."},
 {b:"das",st:ruleSt("Ge- · -nis · Verb als Nomen",["das Gebäude","das Gelände","das Ergebnis","das Zeichnen","das Reiten"]),tx:"Meist das",gt:"Ausnahmen: die Erlaubnis, der Geruch."},
 {b:"der",st:ruleSt("-ling · -ismus · -ant · -ent · -or",["der Lehrling","der Rationalismus","der Praktikant","der Student","der Motor"]),tx:"Fast immer der",gt:"Ausnahmen: das Labor, das Talent."},
 {b:"der",st:ruleSt("Tage · Monate · Jahreszeiten · Wetter",["der Montag","der Jänner","der Sommer","der Regen","der Wind"]),tx:"der",gt:"Auch Himmelsrichtungen: der Norden, der Süden."},
 {b:"der",st:ruleSt("-ig · -ist · Automarken · Währungen",["der Honig","der Käfig","der Journalist","der Audi","der Euro"]),tx:"Auch der",gt:"Automarken und Währungen sind der: der BMW, der Dollar. Motorräder sind die: die Vespa."},
 {b:"die",st:ruleSt("-ie · -in · -enz · -anz",["die Familie","die Energie","die Architektin","die Konferenz","die Distanz"]),tx:"Meist die",gt:"-in bildet die weibliche Form: der Lehrer → die Lehrerin."},
 {b:"das",st:ruleSt("-ma · -tum · Metalle · Farben · Brüche",["das Thema","das Klima","das Eigentum","das Kupfer","das Rot","das Viertel"]),tx:"Meist das",gt:"Ausnahmen: der Irrtum, der Reichtum."},
 {b:"das",st:ruleSt("Kinder & Tierjunge",["das Kind","das Baby","das Fohlen","das Kalb","das Lamm"]),tx:"Junge Menschen und Tiere sind das",gt:"das Fohlen: Das Jungtier ist das, die Stute und der Hengst sind es nicht."},
 {b:"-er",st:ruleSt("-er: eine Falle",["der Lehrer","der Bohrer","das Fenster","das Zimmer","die Mauer"]),tx:"Personen und Werkzeuge auf -er sind der",gt:"Viele andere Wörter auf -er sind das oder die. Lerne sie mit dem Artikel."},
 {b:"Kompos.",st:ruleSt("das Haus + die Tür = die Haustür",["der Stall + das Tor = das Stalltor","das Büro + der Stuhl = der Bürostuhl"]),tx:"Der letzte Teil entscheidet",gt:"Ein Kompositum hat immer das Genus seines letzten Wortes."},
 {b:"Plural",st:ruleSt("die Pläne · die Wände · die Häuser",["der Plan → die Pläne","die Wand → die Wände","das Haus → die Häuser"]),tx:"Plural ist immer die",gt:"der, die oder das im Singular: Im Plural ist es immer die."}
];
/* ---------- data: Pronomen ---------- */
const trio=(n,a,d)=>'<div class="trio"><div class="nom"><small>Nominativ</small><b>'+n+'</b></div><div class="akk"><small>Akkusativ</small><b>'+a+'</b></div><div class="dat"><small>Dativ</small><b>'+d+'</b></div></div>';
const PRON=[["ich","mich","mir","Er sieht [mich].","Er hilft [mir]."],["du","dich","dir","Ich rufe [dich] an.","Ich danke [dir]."],["er","ihn","ihm","Ich kenne [ihn].","Ich gebe [ihm] den Plan."],["sie","sie","ihr","Ich frage [sie].","Das Buch gehört [ihr]."],["es","es","ihm","Das Pferd? Ich putze [es].","Ich gebe [ihm] Wasser."],["wir","uns","uns","Besuchst du [uns]?","Das gefällt [uns]."],["ihr","euch","euch","Ich hole [euch] ab.","Ich zeige [euch] das Haus."],["sie","sie","ihnen","Ich sehe [sie] morgen.","Ich schreibe [ihnen] eine Mail."],["Sie","Sie","Ihnen","Darf ich [Sie] etwas fragen?","Kann ich [Ihnen] helfen?"]];
const PRON_CARDS=PRON.map(([n,a,d,ea,ed],i)=>({b:n+(i===7?" (Pl.)":i===3?" (Sg.)":""),st:trio(n,a,d),tx:mk(ea,"a"),gt:'<span style="color:var(--fg)">'+mk(ed,"d")+'</span>',say:plain(ea)+" "+plain(ed)})).concat([
 {b:"2 Pron.",st:'<div class="rcard"><p class="rh">Ich gebe <span class="a">es</span> <span class="d">ihm</span>.</p><div class="pcs big"><span class="pc">Ich gebe dem Kind den Ball.</span><span class="pc">Ich gebe ihn dem Kind.</span></div></div>',tx:"Zwei Pronomen: erst Akkusativ",gt:"Zwei Nomen: Dativ zuerst. Sobald der Akkusativ ein Pronomen ist, rückt er nach vorn."},
 {b:"fest",st:ruleSt("Mir ist kalt.",["Es tut mir leid.","Wie geht es dir?","Das ist mir egal.","Mir ist schlecht."]),tx:"Dativ in festen Wendungen",gt:"Lerne diese als ganze Wendungen. Eine Akkusativ-Logik gibt es hier nicht."}]);
const PRON_Q=[
 {s:"Kannst du ___ helfen? (ich)",lv:"A1",o:["mir","mich"],why:"helfen + Dativ.",p:"ich",cs:"dat"},
 {s:"Ich besuche ___ morgen. (du)",lv:"A1",o:["dich","dir"],why:"besuchen + Akkusativ.",p:"du",cs:"akk"},
 {s:"Das Haus gehört ___. (er)",lv:"A2",o:["ihm","ihn"],why:"gehören + Dativ.",p:"er",cs:"dat"},
 {s:"Ich habe ___ gestern gesehen. (sie, Sg.)",lv:"A2",o:["sie","ihr"],why:"sehen + Akkusativ.",p:"sie",cs:"akk"},
 {s:"Der Entwurf gefällt ___. (wir)",lv:"A2",o:["uns","wir"],why:"gefallen + Dativ: Wem es gefällt, steht im Dativ.",p:"wir",cs:"dat"},
 {s:"Ich danke ___ für die Hilfe. (Sie)",lv:"A1",o:["Ihnen","Sie"],why:"danken + Dativ.",p:"Sie",cs:"dat"},
 {s:"Ich rufe ___ später an. (ihr)",lv:"A2",o:["euch","ihr"],why:"anrufen + Akkusativ.",p:"ihr",cs:"akk"},
 {s:"Gib es ___, bitte. (ich)",lv:"A1",o:["mir","mich"],why:"geben: Die Person, die etwas bekommt, steht im Dativ. Zwei Pronomen: es (Akk) vor mir (Dat).",p:"ich",cs:"dat"},
 {s:"Ich gebe ___ das Buch. (er)",lv:"A2",o:["ihm","ihn"],why:"Die Person, die etwas bekommt, steht im Dativ.",p:"er",cs:"dat"},
 {s:"Ich gebe ___ ihm. (das Buch)",lv:"B1",o:["es","ihm"],why:"Zwei Pronomen: erst Akkusativ.",p:"es",cs:"akk"},
 {s:"Wie geht es ___? (du)",lv:"A1",o:["dir","dich"],why:"Feste Wendung: Wie geht es dir?",p:"du",cs:"dat"},
 {s:"Ich wasche ___ die Hände. (ich)",lv:"B1",o:["mir","mich"],why:"Reflexiv mit einem Körperteil als Objekt → Dativ.",p:"ich",cs:"dat"},
 {s:"Ich freue ___ auf das Wochenende. (ich)",lv:"B1",o:["mich","mir"],why:"sich freuen: Reflexivpronomen im Akkusativ.",p:"ich",cs:"akk"},
 {s:"Wir haben ___ lange nicht gesehen. (sie, Pl.)",lv:"A2",o:["sie","ihnen"],why:"sehen + Akkusativ.",p:"sie",cs:"akk"},
 {s:"Ich erinnere ___ gut an das Gespräch. (ich)",lv:"B1",o:["mich","mir"],why:"sich erinnern an: Reflexivpronomen im Akkusativ.",p:"ich",cs:"akk"},
 {s:"Du musst ___ beeilen. (du)",lv:"A2",o:["dich","dir"],why:"sich beeilen: Reflexivpronomen im Akkusativ.",p:"du",cs:"akk"},
 {s:"Ich kaufe ___ einen neuen Sattel. (ich)",lv:"B1",o:["mir","mich"],why:"Es gibt ein weiteres Objekt (den Sattel): Reflexivpronomen im Dativ.",p:"ich",cs:"dat"},
 {s:"Interessierst du ___ für Architektur? (du)",lv:"A2",o:["dich","dir"],why:"sich interessieren für: Reflexivpronomen im Akkusativ.",p:"du",cs:"akk"},
 {s:"Das tut ___ leid. (ich)",lv:"A1",o:["mir","mich"],why:"Feste Wendung: Das tut mir leid.",p:"ich",cs:"dat"},
 {s:"Wie gefällt ___ die Wohnung? (du)",lv:"A2",o:["dir", "dich"],why:"gefallen + Dativ.",p:"du",cs:"dat"},
 {s:"Ich rufe ___ heute Abend an. (du)",lv:"A2",o:["dich", "dir"],why:"anrufen + Akkusativ.",p:"du",cs:"akk"},
 {s:"Der Kaffee schmeckt ___ nicht. (er)",lv:"A2",o:["ihm", "ihn"],why:"schmecken + Dativ.",p:"er",cs:"dat"},
 {s:"Kannst du ___ bitte fragen? (sie, Sg.)",lv:"A2",o:["sie", "ihr"],why:"fragen + Akkusativ. Der Akkusativ von sie ist sie.",p:"sie",cs:"akk"},
 {s:"Ich danke ___ für Ihre Hilfe. (Sie)",lv:"B1",o:["Ihnen", "Sie"],why:"danken + Dativ: Ihnen.",p:"Sie",cs:"dat"},
 {s:"Die Schuhe passen ___ nicht mehr. (ich)",lv:"A2",o:["mir", "mich"],why:"passen + Dativ.",p:"ich",cs:"dat"},
 {s:"Wir laden ___ zur Feier ein. (sie, Pl.)",lv:"A2",o:["sie", "ihnen"],why:"einladen + Akkusativ: Plural sie.",p:"sie",cs:"akk"},
 {s:"Gehört das Pferd ___? (sie, Sg.)",lv:"A2",o:["ihr", "sie"],why:"gehören + Dativ: sie → ihr.",p:"sie",cs:"dat"},
 {s:"Ich habe ___ gestern gesehen. (er)",lv:"A1",o:["ihn", "ihm"],why:"sehen + Akkusativ.",p:"er",cs:"akk"},
 {s:"Glaubst du ___? (ich)",lv:"B1",o:["mir", "mich"],why:"jemandem glauben: Die Person steht im Dativ.",p:"ich",cs:"dat"},
 {s:"Ich gebe es ___ morgen. (er)",lv:"B1",o:["ihm", "ihn"],why:"Zwei Pronomen: erst es (Akk), dann die Person im Dativ.",p:"er",cs:"dat"},
 {s:"Er hat ___ nicht geantwortet. (sie, Pl.)",lv:"B1",o:["ihnen", "sie"],why:"antworten + Dativ: Plural ihnen.",p:"sie",cs:"dat"},
 {s:"Ich vermisse ___ sehr. (du)",lv:"B1",o:["dich", "dir"],why:"vermissen + Akkusativ, wie im Englischen „miss someone“.",p:"du",cs:"akk"},
 {s:"Das erinnert ___ an meine Kindheit. (ich)",lv:"B2",o:["mich", "mir"],why:"jemanden an etwas erinnern: Die Person steht im Akkusativ.",p:"ich",cs:"akk"}
];
/* ---------- data: Genitiv ---------- */
const GEN_CARDS=[
 {b:"Artikel",st:ruleSt("des · der · des · der",["des Plans","der Wand","des Hauses","der Pläne"]),tx:"Maskulin und Neutrum: des + -(e)s",gt:"Feminin und Plural: der, und das Nomen bleibt, wie es ist."},
 {b:"-es",st:ruleSt("des Hauses · des Platzes",["des Tisches","des Kreuzes","des Fußes"]),tx:"-es nach s, ß, x, z, sch",gt:"Sonst ist -s normal: des Plans, des Entwurfs."},
 {b:"n-Dekl.",st:ruleSt("des Kollegen · des Architekten",["der Kunde → des Kunden","der Nachbar → des Nachbarn","der Name → des Namens"]),tx:"Schwache Nomen nehmen -(e)n, kein -s",gt:"der Kollege, der Architekt, der Kunde, der Nachbar. Sonderfall: des Namens."},
 {b:"Besitz",st:ruleSt("die Fassade des Gebäudes",["das Büro des Architekten","das Ende des Films","Annas Pferd"]),tx:"Der Genitiv zeigt, wem etwas gehört",gt:"Namen nehmen -s ohne Apostroph: Annas Pferd."},
 /* gen-praep */
 {b:"Präp. A",st:ruleSt("wegen · trotz · während · statt",["wegen des Regens","trotz der Kälte","während der Sitzung","statt eines Plans"]),tx:"Die vier häufigen: mit Genitiv",gt:"Auch anstatt (= statt). Gesprochen hört man oft wegen + Dativ, schreib aber den Genitiv."},
 {b:"Präp. B",st:ruleSt("innerhalb · außerhalb · oberhalb · unterhalb",["innerhalb einer Woche","außerhalb der Stadt","oberhalb des Dorfes","unterhalb der Brücke"]),tx:"Ort und Zeit, etwas formell",gt:"Alle vier enden auf -halb. Danach steht der Genitiv: außerhalb der Stadt."},
 {b:"Präp. C",st:ruleSt("aufgrund · infolge · angesichts · hinsichtlich",["aufgrund des Wetters","infolge eines Unfalls","angesichts der Lage","hinsichtlich des Preises"]),tx:"Grund und Amtssprache (B2–C1)",gt:"Typisch in Briefen, Nachrichten und Verträgen. Außerdem: bezüglich, anlässlich, zugunsten."},
 {b:"Sprache",st:ruleSt("von + Dativ",["das Auto von meinem Kollegen","wegen dem Regen (gesprochen)"]),tx:"Gesprochen ersetzt oft der Dativ den Genitiv",gt:"In Prüfungen und Texten nimm den Genitiv."},
 {b:"C1",st:ruleSt("bedürfen · gedenken",["Das bedarf einer Erklärung.","Wir gedenken der Opfer."]),tx:"Wenige Verben haben den Genitiv",gt:"Formelle Sprache. Nützlich auf C1."}
];
const GEN_Q=[
 {s:"Wegen ___ Regens bleiben wir drinnen.",lv:"B1",o:["des","dem","den"],why:"wegen + Genitiv: des Regens.",h:"der Regen",r:"des Regens"},
 {s:"Das Büro ___ Architekten liegt im 7. Bezirk.",lv:"B1",o:["des","dem","der"],why:"Genitiv für Besitz; Architekt ist ein schwaches Nomen: des Architekten.",h:"der Architekt",r:"des Architekten"},
 {s:"Trotz ___ Kälte reiten wir aus.",lv:"B1",o:["der","die","des"],why:"trotz + Genitiv; feminin → der.",h:"die Kälte",r:"der Kälte"},
 {s:"Die Fassade des ___ ist neu.",lv:"B1",o:["Gebäudes","Gebäude","Gebäuden"],why:"Sächliche Nomen bekommen im Genitiv -s.",h:"das Gebäude",r:"des Gebäudes"},
 {s:"Während ___ Sitzung ist das Handy aus.",lv:"B1",o:["der","die","dem"],why:"während + Genitiv; feminin → der.",h:"die Sitzung",r:"der Sitzung"},
 {s:"Das Ende des ___ war spannend.",lv:"B1",o:["Films","Film","Filme"],why:"Maskuline Nomen bekommen im Genitiv -s.",h:"der Film",r:"des Films"},
 {s:"Statt ___ Plans brauchen wir eine Skizze.",lv:"B2",o:["eines","einen","einem"],why:"statt + Genitiv: eines Plans.",h:"ein Plan",r:"eines Plans"},
 {s:"Innerhalb ___ Woche bekommen Sie Antwort.",lv:"B2",o:["einer","eine","einem"],why:"innerhalb + Genitiv; feminin → einer.",h:"eine Woche",r:"einer Woche"},
 {s:"Der Name ___ Kollegen ist mir entfallen.",lv:"B2",o:["des","dem","den"],why:"Genitiv; Kollege ist ein schwaches Nomen: des Kollegen.",h:"der Kollege",r:"des Kollegen"},
 {s:"Aufgrund ___ Wetters fällt das Turnier aus.",lv:"B2",o:["des","dem","das"],why:"aufgrund + Genitiv.",h:"das Wetter",r:"des Wetters"},
 {s:"Die Höhe ___ Hauses beträgt zwölf Meter.",lv:"B1",o:["des","dem","der"],why:"Genitiv neutral: des Hauses (-es nach s).",h:"das Haus",r:"des Hauses"},
 {s:"Das bedarf ___ Erklärung.",lv:"C1",o:["einer","eine","einem"],why:"bedürfen + Genitiv (C1).",h:"eine Erklärung",r:"einer Erklärung"},
 {s:"Statt ___ Kaffees nehme ich einen Tee.",lv:"B1",o:["des","dem","den"],why:"statt + Genitiv; maskulin → des Kaffees.",h:"der Kaffee",r:"des Kaffees"},
 {s:"Trotz ___ Verspätung sind wir pünktlich.",lv:"B1",o:["der","die","dem"],why:"trotz + Genitiv; feminin → der.",h:"die Verspätung",r:"der Verspätung"},
 {s:"Während ___ Pause ruft sie an.",lv:"B1",o:["der","die","dem"],why:"während + Genitiv; feminin → der.",h:"die Pause",r:"der Pause"},
 {s:"Außerhalb ___ Stadt gibt es einen See.",lv:"B2",o:["der","die","dem"],why:"außerhalb + Genitiv; feminin → der.",h:"die Stadt",r:"der Stadt"},
 {s:"Oberhalb ___ Dorfes steht eine Kapelle.",lv:"B2",o:["des","dem","das"],why:"oberhalb + Genitiv; neutral → des Dorfes.",h:"das Dorf",r:"des Dorfes"},
 {s:"Unterhalb ___ Brücke fließt der Fluss langsam.",lv:"B2",o:["der","die","dem"],why:"unterhalb + Genitiv; feminin → der.",h:"die Brücke",r:"der Brücke"},
 {s:"Innerhalb ___ Monats muss die Rechnung bezahlt werden.",lv:"B2",o:["des","dem","den"],why:"innerhalb + Genitiv; maskulin → des Monats.",h:"der Monat",r:"des Monats"},
 {s:"Aufgrund ___ Unfalls blieb die Straße gesperrt.",lv:"C1",o:["des","dem","den"],why:"aufgrund + Genitiv; maskulin → des Unfalls.",h:"der Unfall",r:"des Unfalls"},
 {s:"Angesichts ___ Lage müssen wir sofort handeln.",lv:"C1",o:["der","die","dem"],why:"angesichts + Genitiv; feminin → der.",h:"die Lage",r:"der Lage"},
 {s:"Infolge ___ Sturms fiel der Strom aus.",lv:"C1",o:["des","dem","den"],why:"infolge + Genitiv; maskulin → des Sturms.",h:"der Sturm",r:"des Sturms"},
 {s:"Bezüglich ___ Anfrage melden wir uns morgen.",lv:"C1",o:["Ihrer","Ihre","Ihrem"],why:"bezüglich + Genitiv; feminin → Ihrer.",h:"Ihre Anfrage",r:"Ihrer Anfrage"},
 {s:"Hinsichtlich ___ Preises sind wir flexibel.",lv:"C1",o:["des","dem","den"],why:"hinsichtlich + Genitiv; maskulin → des Preises.",h:"der Preis",r:"des Preises"}
];
/* ---------- Theorie: Artikel, Pronomen, Genitiv ---------- */
const pcs=(cls,list)=>'<div class="pcs">'+list.map(w=>'<span class="pc'+(cls?" "+cls:"")+'">'+chipA(w)+'</span>').join("")+'</div>';
const TH_ART=`
<div class="tc df"><h3>1 · Die einfache Regel <small>A1</small></h3><p class="memo">Jedes Nomen hat ein Genus. Lerne das Nomen <b>mit</b> seinem Artikel, als ein Wort. Der Plural ist immer <b>die</b>.</p><p class="tline">der Tisch · die Lampe · das Buch · die Bücher</p></div>
<div class="tc df"><h3>2 · Schritt für Schritt <small>A1–A2</small></h3><div class="rows"><div><span>1 Endung</span><span>-ung, -heit, -keit → die · -chen, -lein → das · -ling, -ismus → der</span></div><div><span>2 Bedeutung</span><span>Tage, Monate, Jahreszeiten → der · Metalle, Farben, Jungtiere → das</span></div><div><span>3 Kompositum</span><span>das letzte Wort entscheidet: die Haustür</span></div><div><span>4 Unsicher</span><span>nachschlagen und Artikel + Nomen als ein Wort lernen</span></div></div></div>
<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>B1–C1</small></h3><div class="rows"><div><span>Zwei Bedeutungen</span><span>der See (lake) · die See (sea) · das Steuer (wheel) · die Steuer (tax) · der Tor (fool) · das Tor (gate)</span></div><div><span>Österreich</span><span>das E-Mail in Österreich, die E-Mail in Deutschland</span></div><div><span>Verb als Nomen</span><span>immer das: das Lernen, das Reiten</span></div><div><span>Adjektiv als Nomen</span><span>der Deutsche · die Deutsche · das Gute</span></div></div></div>
<div class="tc df"><h3>Der wichtigste Tipp</h3><p>Lerne ein Nomen immer mit seinem Artikel und sprich es laut als ein Wort: <b>die Wand</b>, nie nur „Wand“.</p><p class="memo">Der Plural ist immer <b>die</b>. Den Artikel musst du im Singular lernen.</p></div>
<div class="tc df"><h3>Endungen → die</h3>`+pcs("",["-ung","-heit","-keit","-schaft","-ion","-tät","-ik","-ur","-ei","-ie","-in","-enz","-anz","-ade"])+`<p class="tline">Fast keine Ausnahmen. -e ist meist ebenfalls die (etwa 9 von 10): die Lampe, die Fassade.</p></div>
<div class="tc df"><h3>Endungen → das</h3>`+pcs("",["-chen","-lein","-ment","-um","-ma","-tum","Ge-","-nis","-o","-ett","-zeug","-men","-em","Verb als Nomen","Metalle","Farben","Brüche","Tierjunge"])+`<p class="tline">das Häuschen, das Fundament, das Zentrum, das Gebäude, das Ergebnis, das Reiten. Ausnahmen: die Erlaubnis, der Geruch.</p></div>
<div class="tc df"><h3>Endungen → der</h3>`+pcs("",["-ling","-ismus","-ist","-ig","-ant","-ent","-or","-iker","-eur","-är","-loge","-ast","Tage","Monate","Jahreszeiten","Wetter","Himmelsrichtungen","Automarken","Währungen"])+`<p class="tline">der Lehrling, der Praktikant, der Motor, der Montag, der Sommer, der Regen.</p></div>
<div class="tc df"><h3>Fallen</h3><div class="rows">
<div><span>-er</span><span>Personen und Werkzeuge sind der (der Lehrer, der Bohrer), aber <b>das</b> Fenster, <b>das</b> Zimmer, <b>die</b> Mauer.</span></div>
<div><span>-e</span><span>der Junge, der Name, das Auge, das Ende.</span></div>
<div><span>-tum</span><span>das Eigentum, das Brauchtum, aber <b>der</b> Reichtum, <b>der</b> Irrtum.</span></div>
<div><span>-nis</span><span>das Ergebnis, das Geheimnis, aber <b>die</b> Kenntnis, <b>die</b> Erkenntnis, <b>die</b> Finsternis.</span></div>
<div><span>Mädchen</span><span>das Mädchen: -chen schlägt die Bedeutung.</span></div></div></div>
<div class="tc df kzk rest"><h3>Satz korrigieren <small>A1–B1</small></h3>
<details><summary><s>Das</s> Wohnung ist hell.</summary><p class="lsg"><b>Die</b> Wohnung ist hell.<small>-ung → immer die.</small></p></details>
<details><summary><s>Die</s> Mädchen ist neun Jahre alt.</summary><p class="lsg"><b>Das</b> Mädchen ist neun Jahre alt.<small>-chen → immer das, auch bei Mädchen.</small></p></details>
<details><summary><s>Der</s> Fenster ist offen.</summary><p class="lsg"><b>Das</b> Fenster ist offen.<small>-er-Falle: das Fenster, das Zimmer.</small></p></details>
<details><summary><s>Der</s> Haustür ist offen.</summary><p class="lsg"><b>Die</b> Haustür ist offen.<small>Das letzte Wort entscheidet: die Tür → die Haustür.</small></p></details>
<p class="tline">Nomen immer mit Artikel lernen, als ein Wort.</p></div>
<div class="tc df"><h3>Komposita</h3><p class="memo">Der letzte Teil entscheidet: das Haus + die Tür = <b>die</b> Haustür.</p><p class="tline">der Stall + das Tor = das Stalltor · das Büro + der Stuhl = der Bürostuhl</p></div>`;
const TH_PRON=`
<div class="tc df"><h3>1 · Die einfache Regel <small>A1</small></h3><p class="memo">Pronomen ersetzen Nomen und ändern sich mit dem Fall: <b>ich – mich – mir</b>. Frage das Verb, welchen Fall es braucht.</p><p class="tline">Ich sehe ihn. · Ich helfe ihm.</p></div>
<div class="tc df"><h3>2 · Schritt für Schritt <small>A1–A2</small></h3><div class="rows"><div><span>1 Das Verb</span><span>geben → wer bekommt was?</span></div><div><span>2 Die Fragen</span><span>Wem? → Dativ · Was? → Akkusativ</span></div><div><span>3 Die Pronomen</span><span>er → ihm (Dativ) · das Buch → es (Akkusativ)</span></div><div><span>4 Aufschreiben</span><span>Ich gebe <b>es ihm</b>.</span></div></div></div>
<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>B1–C1</small></h3><div class="rows"><div><span>sie</span><span>sie (Singular), sie (Plural) oder förmliches Sie: Prüfe die Verbendung</span></div><div><span>es</span><span>kann leer sein: Es regnet. Es gibt einen Park.</span></div><div><span>Reihenfolge</span><span>Pronomen im Akkusativ vor Pronomen im Dativ: Ich gebe es ihm.</span></div><div><span>uns · euch</span><span>gleich in Akkusativ und Dativ</span></div><div><span>das</span><span>das steht für einen ganzen Gedanken: Das stimmt.</span></div></div></div>

<div class="tc df"><h3>Alle Formen</h3><div class="ptab"><span class="h">Nom.</span><span class="h a">Akk.</span><span class="h d">Dat.</span>`+PRON.map(([n,a,d])=>'<span>'+n+'</span><span class="a">'+a+'</span><span class="d">'+d+'</span>').join("")+`</div><p class="tline">Nur <b>uns</b> und <b>euch</b> sind in beiden Fällen gleich. <b>sie</b> (Singular) hat im Dativ <b>ihr</b>; <b>sie</b> (Plural) hat <b>ihnen</b>.</p></div>
<div class="tc df"><h3>Verben mit Dativ</h3>`+pcs("d",["helfen","danken","gefallen","gehören","antworten","folgen","gratulieren","passen","schmecken","fehlen","glauben","vertrauen","zuhören","begegnen","raten","verzeihen","zustimmen","widersprechen"])+`<p class="tline">Der Entwurf gefällt <b>mir</b> = I like the design. Das englische Subjekt wird im Deutschen zum Dativ.</p></div>
<div class="tc df"><h3>Zwei Objekte</h3><div class="rows">
<div><span>2 Nomen</span><span>Dativ zuerst: Ich gebe <mark class="d">dem Kind</mark> <mark class="a">den Ball</mark>.</span></div>
<div><span>1 Pronomen</span><span>Pronomen zuerst: Ich gebe <mark class="a">ihn</mark> <mark class="d">dem Kind</mark>.</span></div>
<div><span>2 Pronomen</span><span>Akkusativ zuerst: Ich gebe <mark class="a">es</mark> <mark class="d">ihm</mark>.</span></div></div><p class="tline">Typische Verben mit einer Person im Dativ und einer Sache im Akkusativ: geben, schenken, schicken, bringen, zeigen, erklären, erzählen, schreiben, leihen, empfehlen, sagen.</p></div>
<div class="tc df"><h3>Reflexiv: mich oder mir?</h3><div class="rows">
<div><span>mich</span><span>Kein weiteres Objekt: Ich freue <mark class="a">mich</mark>. Ich wasche <mark class="a">mich</mark>.</span></div>
<div><span>mir</span><span>Es gibt ein weiteres Objekt: Ich wasche <mark class="d">mir</mark> die Hände. Ich merke <mark class="d">mir</mark> das.</span></div></div></div>
<div class="tc df"><h3>Feste Ausdrücke mit Dativ</h3>`+pcs("",["Mir ist kalt.","Es tut mir leid.","Wie geht es dir?","Das ist mir egal.","Mir fällt ein …"])+`</div>`;
const TH_GEN=`
<div class="tc df"><h3>1 · Die einfache Regel <small>B1</small></h3><p class="memo">Der Genitiv zeigt, wem etwas gehört. Der Artikel wird zu <b>des</b> (maskulin, Neutrum) oder <b>der</b> (feminin, Plural). Maskuline und neutrale Nomen bekommen <b>-s</b> oder <b>-es</b>.</p><p class="tline">das Haus des Mannes · die Tür der Wohnung</p></div>
<div class="tc df"><h3>2 · Schritt für Schritt <small>B1</small></h3><div class="rows"><div><span>1 Besitzer</span><span>der Mann → maskulin</span></div><div><span>2 Artikel</span><span>des</span></div><div><span>3 Nomenendung</span><span>Mannes (-es anfügen)</span></div><div><span>4 Feminin oder Plural</span><span>der, und das Nomen bleibt: die Tür <b>der</b> Wohnung</span></div></div></div>
<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>B2–C1</small></h3><div class="rows"><div><span>Namen</span><span>Annas Pferd · kein Apostroph</span></div><div><span>n-Deklination</span><span>des Studenten, des Kollegen</span></div><div><span>Adjektiv</span><span>des neu<b>en</b> Plans</span></div><div><span>Gesprochen</span><span>das Auto von meinem Bruder (von + Dativ)</span></div><div><span>Mit Präpositionen</span><span>wegen des Regens · trotz des Wetters</span></div><div><span>Himmelsrichtungen</span><span>nördlich · südlich · östlich · westlich des Flusses (gesprochen auch: nördlich von …)</span></div><div><span>Mit Adjektiv</span><span>sich einer Sache bewusst sein · einer Sache würdig sein: Wir sind uns der Verantwortung bewusst.</span></div><div><span>Ohne Artikel</span><span>inklusive · einschließlich + Nomen: inklusive Anhang (Singular unverändert) · inklusive Anhängen (Plural meist Dativ)</span></div></div></div>

<div class="tc df"><h3>Die Formen</h3>`+pcs("g",["des Plans","der Wand","des Hauses","der Pläne","eines Plans","einer Wand"])+`<p class="memo">Maskulin und Neutrum: <b>des</b> + Nomen <b>-(e)s</b>. Feminin und Plural: <b>der</b>, Nomen unverändert.</p></div>
<div class="tc df"><h3>-s oder -es?</h3><div class="rows"><div><span>-es</span><span>nach s, ß, x, z, sch: des Hauses, des Platzes, des Tisches</span></div><div><span>-s</span><span>sonst: des Plans, des Entwurfs, des Gebäudes</span></div><div><span>-(e)n</span><span>schwache Nomen: des Kollegen, des Architekten, des Kunden, des Nachbarn · Sonderfall: des Namens</span></div></div></div>
<div class="tc df"><h3>Präpositionen mit Genitiv</h3>`+pcs("g",["wegen","trotz","während","statt","anstatt","aufgrund","innerhalb","außerhalb"])+`</div>
<div class="tc df"><h3>Mehr Präpositionen mit Genitiv <small>C1</small></h3><div class="nt" style="--nc:7.8em minmax(0,1fr)"><div class="hd"><span>GEN</span><span>Bedeutung · Beispiel</span></div>
<div><span class="g">angesichts</span><span>in view of · <i>angesichts der Kosten</i></span></div>
<div><span class="g">anhand</span><span>by means of, using · <i>anhand eines Beispiels</i></span></div>
<div><span class="g">anlässlich</span><span>on the occasion of · <i>anlässlich des Jubiläums</i></span></div>
<div><span class="g">bezüglich · hinsichtlich</span><span>regarding · <i>bezüglich Ihrer Anfrage</i></span></div>
<div><span class="g">infolge</span><span>as a result of · <i>infolge des Hochwassers</i></span></div>
<div><span class="g">mangels</span><span>for lack of · <i>mangels eindeutiger Beweise</i></span></div>
<div><span class="g">mittels · mithilfe</span><span>by means of · <i>mittels eines Krans</i></span></div>
<div><span class="g">kraft</span><span>by virtue of · <i>kraft seines Amtes</i></span></div>
<div><span class="g">seitens</span><span>on the part of · <i>seitens der Behörde</i></span></div>
<div><span class="g">ungeachtet</span><span>regardless of · <i>ungeachtet der Kritik</i></span></div>
<div><span class="g">zugunsten · zulasten</span><span>in favour of · at the cost of · <i>zugunsten der Anrainer</i></span></div>
<div><span class="g">zwecks</span><span>for the purpose of · <i>zwecks Klärung</i></span></div>
<div><span class="g">oberhalb · unterhalb</span><span>above · below · <i>oberhalb des Dorfes</i></span></div>
<div><span class="g">diesseits · jenseits</span><span>this side of · beyond · <i>jenseits der Grenze</i></span></div>
<div><span class="g">binnen</span><span>within · <i>binnen eines Monats</i></span></div>
<div><span class="g">entlang</span><span>along · <i>entlang des Flusses · den Fluss entlang (AKK)</i></span></div>
<div><span class="g">laut · dank</span><span>according to · thanks to · <i>laut eines Berichts · dank seiner Hilfe</i></span></div></div>
<p class="tline">Typisch für Briefe, Berichte und die C1-Prüfung. laut, dank, trotz und binnen stehen im Standarddeutsch auch mit Dativ. Ist der Genitiv nicht zu sehen (Plural ohne Artikel oder Adjektiv), nimm den Dativ: mangels Beweisen.</p></div>
<div class="tc df"><h3>Besitz</h3><p class="ex">das Büro <b>des Architekten</b> · die Fassade <b>des Gebäudes</b></p><p class="tline">Namen: Annas Pferd, Steuarts Büro, ohne Apostroph.</p></div>
<div class="tc df"><h3>Gesprochen oder geschrieben</h3><p>In der Alltagssprache in Österreich und Deutschland wird der Genitiv oft ersetzt: <b>von</b> + Dativ (das Auto von meinem Kollegen), <b>wegen dem</b> Regen.</p><p class="memo">Für die Prüfung, Briefe und Vorträge: den Genitiv benutzen.</p></div>
<div class="tc df"><h3>Verben mit Genitiv <small>C1</small></h3>`+pcs("g",["bedürfen","gedenken","sich bedienen","sich vergewissern","sich enthalten"])+`<p class="tline">Das bedarf einer Erklärung. Wir gedenken der Opfer.</p></div>`;


