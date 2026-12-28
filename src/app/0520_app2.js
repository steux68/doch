/* ---------- helpers ---------- */
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const mk=(s,c)=>esc(s).replace(/\[(.+?)\]/g,'<mark class="'+c+'">$1</mark>');
const plain=s=>s.replace(/[\[\]]/g,"");
const norm1=w=>w.toLowerCase().replace(/ß/g,"ss").replace(/januar/g,"jänner").replace(/[.,?!;:"„“”'’()]/g,"");
const normS=s=>s.trim().split(/\s+/).map(norm1).filter(Boolean);
const eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
function lev(a,b){const m=a.length,n=b.length,d=Array.from({length:m+1},(_,i)=>[i]);for(let j=1;j<=n;j++)d[0][j]=j;for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n];}
function speak(t){try{const s=speechSynthesis;s.cancel();const u=new SpeechSynthesisUtterance(t);const vs=s.getVoices();const v=vs.find(v=>/^de-AT/i.test(v.lang))||vs.find(v=>/^de/i.test(v.lang));if(v)u.voice=v;u.lang=v?v.lang:"de-DE";u.rate=.9;s.speak(u);}catch(e){}}
let store={};try{store=JSON.parse(localStorage.getItem("deutsch.v1")||"{}")}catch(e){}store.grp=0;
const save=()=>{try{localStorage.setItem("deutsch.v1",JSON.stringify(store))}catch(e){}};
function btn(id,label,cls,fn){const b=document.createElement("button");b.id=id;b.textContent=label;if(cls)b.className=cls;b.onclick=fn;return b;}
function setBtns(row,list){const r=$(row);r.innerHTML="";list.forEach(b=>r.appendChild(b));r.hidden=!list.length;}


/* ---------- Theorie ---------- */
const TH_PREP=`
<div class="tc df"><h3>Warum Wo? DAT und Wohin? AKK</h3><p>Ein altes Muster, älter als das Deutsche: Das Lateinische machte es genauso – in + Akkusativ hieß „hinein“, in + Ablativ hieß „in“.</p><p class="tline">Der Akkusativ ist der Fall des Ziels (wohin etwas geht), also antwortet er auf Wohin?. Der germanische Dativ hat den alten Ortsfall aufgenommen, also antwortet er auf Wo?. Das Englische braucht dafür zwei Wörter: into / in, onto / on.</p></div>
<div class="tc df"><h3>Die wichtigsten zuerst</h3><p>Diese acht kommen ständig vor. Lerne sie zuerst, mit ihrem Fall.</p>
<div class="pcs"><span class="pc w star">in</span><span class="pc w star">an</span><span class="pc w star">auf</span><span class="pc d star">mit</span><span class="pc d star">zu</span><span class="pc d star">von</span><span class="pc a star">für</span><span class="pc d star">bei</span></div>
<p class="tline">Blau = Dativ · Orange = Akkusativ · Grau = beide Fälle</p></div>
<div class="tc df"><h3>Die 25 häufigsten <small>A1–B1</small></h3><div class="nt" style="--nc:5.4em minmax(0,1fr)"><div class="hd"><span>Fall</span><span>Präpositionen</span></div>
<div><span class="g">DAT</span><span>von · mit · zu · bei · nach · aus · seit</span></div>
<div><span class="g">AKK</span><span>für · um · durch · bis · gegen · ohne</span></div>
<div><span class="g">Wo? DAT<br>Wohin? AKK</span><span>in · auf · an · über · vor · unter · zwischen · hinter · neben</span></div>
<div><span class="g">GEN</span><span>wegen · während · trotz</span></div></div>
<p class="tline">Ungefähr nach Häufigkeit: in, von, mit, zu, auf, für, an, bei, nach, aus, um, über, durch, vor, bis, unter, seit, gegen, ohne, zwischen, wegen, während, hinter, neben, trotz. Je nach Korpus ist die Reihenfolge etwas anders.</p></div>

<div class="tc df"><h3>Immer Akkusativ <small>7</small></h3>
<div class="pcs"><span class="pc a">durch</span><span class="pc a">ohne</span><span class="pc a">gegen</span><span class="pc a">für</span><span class="pc a">um</span><span class="pc a">bis</span><span class="pc a">entlang</span></div>
<p class="memo">Merkhilfe: <b>DOGFU + bis</b> = durch, ohne, gegen, für, um, bis</p>
<p class="tline"><b>entlang</b> steht nach dem Nomen: den Fluss entlang. <b>bis</b> hat meist keinen Artikel (bis Montag) oder steht mit zu: bis zum Bahnhof.</p></div>

<div class="tc df"><h3>Immer Dativ <small>10</small></h3>
<div class="pcs"><span class="pc d">ab</span><span class="pc d">aus</span><span class="pc d">außer</span><span class="pc d">bei</span><span class="pc d">mit</span><span class="pc d">nach</span><span class="pc d">seit</span><span class="pc d">von</span><span class="pc d">zu</span><span class="pc d">gegenüber</span></div>
<p class="memo">Merkhilfe, wie ein Sprechgesang: <b>aus – bei – mit – nach – seit – von – zu</b></p></div>

<div class="tc df"><h3>Wechselpräpositionen <small>9</small></h3>
<div class="pcs"><span class="pc w">an</span><span class="pc w">auf</span><span class="pc w">hinter</span><span class="pc w">in</span><span class="pc w">neben</span><span class="pc w">über</span><span class="pc w">unter</span><span class="pc w">vor</span><span class="pc w">zwischen</span></div>
<p class="memo"><b style="color:var(--dat)">Wo?</b> → Dativ (Ort) · <b style="color:var(--akk)">Wohin?</b> → Akkusativ (Bewegung)</p>
<p>Alle beschreiben einen Ort: Du könntest jede in einem Raum zeichnen. So erkennst du sie.</p></div>

<div class="tc df"><h3>Das Verb verrät den Fall</h3>
<div class="rows"><div><span style="color:var(--dat)">liegen</span><span>Das Buch liegt auf <mark class="d">dem</mark> Tisch.</span></div><div><span style="color:var(--akk)">legen</span><span>Ich lege das Buch auf <mark class="a">den</mark> Tisch.</span></div>
<div><span style="color:var(--dat)">stehen</span><span>Die Vase steht auf <mark class="d">dem</mark> Regal.</span></div><div><span style="color:var(--akk)">stellen</span><span>Ich stelle die Vase auf <mark class="a">das</mark> Regal.</span></div>
<div><span style="color:var(--dat)">sitzen</span><span>Ich sitze auf <mark class="d">dem</mark> Pferd.</span></div><div><span style="color:var(--akk)">setzen</span><span>Ich setze mich auf <mark class="a">das</mark> Pferd.</span></div>
<div><span style="color:var(--dat)">hängen</span><span>Das Bild hängt an <mark class="d">der</mark> Wand.</span></div><div><span style="color:var(--akk)">hängen</span><span>Ich hänge das Bild an <mark class="a">die</mark> Wand.</span></div>
<div><span style="color:var(--dat)">lehnen</span><span>Die Leiter lehnt an <mark class="d">der</mark> Wand.</span></div><div><span style="color:var(--akk)">lehnen</span><span>Ich lehne die Leiter an <mark class="a">die</mark> Wand.</span></div></div>
<p class="tline">Positionsverben sind stark (lag, stand, saß). Verben des Hinlegens und Hinstellens sind schwach (legte, stellte, setzte).</p>
<p class="tline">hängen und lehnen gehören zu beiden Gruppen: ohne Objekt zeigen sie den Ort (Dativ), mit Objekt oder reflexiv die Richtung (Akkusativ). Ich lehne mich an die Wand.</p>
<p class="memo">Österreich: liegen, stehen, sitzen nehmen <b>sein</b> im Perfekt: Ich <b>bin</b> lange gesessen. In Deutschland: Ich habe lange gesessen.</p></div>

<div class="tc df kzk wp"><h3>Satz korrigieren <small>A2–B1</small></h3>
<details><summary>Ich lege das Buch <s>auf dem</s> Tisch.</summary><p class="lsg">Ich lege das Buch auf <mark class="a">den</mark> Tisch.<small>Wohin? Bewegung → Akkusativ.</small></p></details>
<details><summary>Das Bild hängt <s>an die</s> Wand.</summary><p class="lsg">Das Bild hängt an <mark class="d">der</mark> Wand.<small>Wo? Es hängt schon dort → Dativ.</small></p></details>
<details><summary>Er setzt sich <s>auf dem</s> Stuhl.</summary><p class="lsg">Er setzt sich auf <mark class="a">den</mark> Stuhl.<small>Wohin? setzen = Bewegung → Akkusativ.</small></p></details>
<details><summary>Die Vase steht <s>auf das</s> Regal.</summary><p class="lsg">Die Vase steht auf <mark class="d">dem</mark> Regal.<small>Wo? stehen = Position → Dativ.</small></p></details>
<p class="tline">Erst fragen: Wo? oder Wohin? Dann den Artikel wählen.</p></div>

<div class="tc df"><h3>Wo · Wohin · Woher <small>B1–B2</small></h3><div class="www">
<span></span><span class="h">Wohin?</span><span class="h">Wo?</span><span class="h">Woher?</span>
<span class="k">Räume, Länder mit Artikel</span><span>in den Park<br>in die Schweiz</span><span>im Park<br>in der Schweiz</span><span>aus dem Park<br>aus der Schweiz</span>
<span class="k">Städte, Länder ohne Artikel</span><span>nach Wien</span><span>in Wien</span><span>aus Wien</span>
<span class="k">Rand, Wasser</span><span>an den Strand<br>ans Meer</span><span>am Strand<br>am Fluss</span><span>vom Strand</span>
<span class="k">Fläche, Amt</span><span>auf den Platz<br>auf die Weide</span><span>auf dem Platz<br>auf der Weide</span><span>vom Platz</span>
<span class="k">Personen, Firmen</span><span>zum Arzt<br>zu Anna</span><span>beim Arzt<br>bei Anna</span><span>vom Arzt<br>von Anna</span>
<span class="k">Zuhause</span><span>nach Hause</span><span>zu Hause</span><span>von zu Hause</span></div>
<p class="tline">aus und von haben immer den Dativ.</p></div>
<div class="tc df"><h3>Kurzformen</h3>
<div class="rows"><div><span style="color:var(--dat)">am · im</span><span>an dem · in dem</span></div><div><span style="color:var(--dat)">beim · vom · zum</span><span>bei dem · von dem · zu dem</span></div><div><span style="color:var(--dat)">zur</span><span>zu der</span></div><div><span style="color:var(--akk)">ans · ins</span><span>an das · in das</span></div></div></div>

<div class="tc df"><h3>Tipps &amp; Fallen</h3>
<div class="rows">
<div><span>an / auf</span><span><b>an</b> = senkrecht oder am Rand (an der Wand). <b>auf</b> = oben auf einer Fläche (auf dem Tisch).</span></div>
<div><span>nach / in / zu</span><span><b>nach</b> Wien, nach Österreich (ohne Artikel) · <b>in</b> die Schweiz (mit Artikel) · <b>zum</b> Arzt, zu Freunden (Personen, Geschäfte, Orte)</span></div>
<div><span>Haus</span><span>Ich gehe <b>nach Hause</b> (Bewegung) · Ich bin <b>zu Hause</b> (Ort)</span></div>
<div><span>seit</span><span>Mit Präsens: Ich wohne <b>seit</b> 2010 in Wien. Im Englischen heißt es „have lived“.</span></div>
<div><span>Zug</span><span><b>mit</b> dem Zug, nie „bei“. <b>bei</b> = bei jemandem: beim Arzt, bei Anna.</span></div>
<div><span>Zeit</span><span><b>am</b> Montag · <b>im</b> Juni · <b>um</b> 8 Uhr · <b>vor</b> einer Woche (Dativ: so lange her)</span></div>
</div></div>

<div class="tc df"><h3>Verben mit fester Präposition <small>B2–C1</small></h3>
<p>Hier gehört die Präposition zum Verb, also gilt Wo/Wohin nicht. Lerne Verb, Präposition und Fall zusammen.</p>
<p class="memo">Bei <b>an, auf, über</b> gewinnt meistens der <b style="color:var(--akk)">Akkusativ</b>. Lerne die <b style="color:var(--dat)">Dativ</b>-Ausnahmen.</p>
<div class="rows">
<div><span style="color:var(--akk)">warten auf</span><span>Wir warten auf <mark class="a">die</mark> Genehmigung.</span></div>
<div><span style="color:var(--akk)">denken an</span><span>Denk bitte an <mark class="a">den</mark> Termin.</span></div>
<div><span style="color:var(--akk)">sich freuen auf</span><span>Ich freue mich auf <mark class="a">das</mark> Wochenende.</span></div>
<div><span style="color:var(--dat)">teilnehmen an</span><span>Er nimmt an <mark class="d">der</mark> Sitzung teil.</span></div>
<div><span style="color:var(--dat)">basieren auf</span><span>Der Entwurf basiert auf <mark class="d">einer</mark> Studie.</span></div>
<div><span style="color:var(--dat)">bestehen auf</span><span>Der Bauherr besteht auf <mark class="d">einem</mark> Flachdach.</span></div>
<div><span style="color:var(--dat)">zweifeln an</span><span>Ich zweifle nicht an <mark class="d">seiner</mark> Kompetenz.</span></div>
<div><span style="color:var(--dat)">sich beteiligen an</span><span>Wir beteiligen uns <mark class="d">am</mark> Wettbewerb.</span></div>
</div>
<p class="tline">Pronomen: Für Sachen benutze da-/wo-: Worauf wartest du? Ich warte <b>darauf</b>. Bei Personen bleibt die Präposition: Auf wen? <b>Auf ihn.</b></p></div>

<div class="tc df"><h3>Mit Genitiv <small>B1–C1</small></h3>
<div class="pcs"><span class="pc g">wegen</span><span class="pc g">trotz</span><span class="pc g">während</span><span class="pc g">statt</span><span class="pc g">innerhalb</span><span class="pc g">außerhalb</span></div>
<p class="ex">Wegen <b>des</b> Regens bleiben wir drinnen.</p>
<p class="tline">Gesprochen benutzen Österreicher und Deutsche hier oft den Dativ (wegen dem Regen). Für Prüfungen und Texte nimm den Genitiv.</p></div>`;

const TH_SATZ=`
<div class="tc df"><h3>Warum steht das Verb am Ende?</h3><p class="memo">Whenever the literary German dives into a sentence, that is the last you are going to see of him till he emerges on the other side of his Atlantic with his verb in his mouth.</p><p class="tline">Mark Twain, A Connecticut Yankee, 1889. Das Englische funktionierte früher genauso – Spuren bleiben in „Never have I seen …“ und „Here comes the bus“ (Verb an Position 2). Das Deutsche behielt die Klammer, das Englische gab sie auf.</p></div>
<div class="tc df"><h3>Wortarten <small>A1</small></h3><div class="nt" style="--nc:7.2em minmax(0,1fr) 4.6em"><div class="hd"><span>Wortart</span><span>Beispiel</span><span>ändert sich?</span></div>
<div><span class="g">Nomen</span><span>der Plan, die Wand</span><span>ja</span></div>
<div><span class="g">Artikel</span><span>der, ein, kein</span><span>ja</span></div>
<div><span class="g">Pronomen</span><span>ich, mich, mir, dieser</span><span>ja</span></div>
<div><span class="g">Verb</span><span>zeichnen, ist, hat</span><span>ja</span></div>
<div><span class="g">Adjektiv</span><span>neu, groß, schön</span><span>ja</span></div>
<div><span class="g">Adverb</span><span>heute, hier, gern</span><span>nein</span></div>
<div><span class="g">Präposition</span><span>in, mit, wegen</span><span>nein</span></div>
<div><span class="g">Konjunktion</span><span>und, weil, dass</span><span>nein</span></div>
<div><span class="g">Partikel</span><span>doch, ja, mal</span><span>nein</span></div>
<div><span class="g">Zahlwort</span><span>zwei, drei, erste</span><span>meist nein</span></div></div>
<p class="tline">Fünf Wortarten verändern ihre Form (Nomen, Artikel, Pronomen, Verb, Adjektiv). Die anderen nie, aber sie steuern den Satz: Eine Präposition wählt den Fall, eine Konjunktion wie weil schickt das Verb ans Ende.</p></div>
<div class="tc df"><h3>Das Feldermodell</h3><p>Jeder deutsche Satz passt in denselben Rahmen. Die beiden Verbteile bilden eine Klammer um die Mitte.</p>
<div class="grid"><div class="cell vf"><small>Vorfeld</small><span>Heute</span></div><div class="cell v1"><small>Verb 1</small><span>habe</span></div><div class="cell mf"><small>Mittelfeld</small><span>ich das Pferd</span></div><div class="cell v2"><small>Verb 2</small><span>geputzt</span></div></div>
<p class="memo">Merkhilfe: <b>ein Satzteil</b> vor dem Verb, dann das Verb, dann alles andere, dann der Rest des Verbs.</p></div>

<div class="tc df"><h3>Drei Verbpositionen</h3>
<div class="rows">
<div><span >Position 2</span><span>Aussagen und W-Fragen: Morgen <b>fahre</b> ich nach Graz. Wann <b>kommst</b> du?</span></div>
<div><span >Position 1</span><span>Ja/Nein-Fragen und Befehle: <b>Kommst</b> du mit? <b>Komm</b> mit!</span></div>
<div><span >Am Ende</span><span>Nebensätze: …, weil ich morgen nach Graz <b>fahre</b>.</span></div></div></div>

<div class="tc df"><h3>W-Fragen <small>A1–B1</small></h3><div class="nt wq" style="--nc:6.6em 3.6em minmax(0,1fr)"><div class="hd"><span>Frage</span><span>Fall</span><span>Beispiel</span></div>
<div><span class="g">Wer?</span><span>NOM</span><span><b>Wer</b> kommt mit? <button class="go" data-go="fall">Fälle →</button></span></div>
<div><span class="g">Wen? Was?</span><span>AKK</span><span><b>Wen</b> siehst du? <b>Was</b> zeichnest du? <button class="go" data-go="fall">Fälle →</button></span></div>
<div><span class="g">Wem?</span><span>DAT</span><span><b>Wem</b> gehört das Pferd? <button class="go" data-go="fall">Fälle →</button></span></div>
<div><span class="g">Wessen?</span><span>GEN</span><span><b>Wessen</b> Plan ist das? <button class="go" data-go="gen">Genitiv →</button></span></div>
<div><span class="g">Wo?</span><span>DAT</span><span><b>Wo</b> liegt der Plan? – Auf <b>dem</b> Tisch. <button class="go" data-go="prep">Wo oder wohin? →</button></span></div>
<div><span class="g">Wohin?</span><span>AKK</span><span><b>Wohin</b> legst du ihn? – Auf <b>den</b> Tisch. <button class="go" data-go="prep">Wo oder wohin? →</button></span></div>
<div><span class="g">Woher?</span><span>DAT</span><span><b>Woher</b> kommst du? – <b>Aus</b> Wien. (aus, von + Dativ) <button class="go" data-go="prep">Wo oder wohin? →</button></span></div>
<div><span class="g">Wann?</span><span>Zeit</span><span><b>Wann</b> kommst du? <b>Seit wann</b>? <b>Wie lange</b>? <button class="go" data-go="perf">Zeitformen →</button></span></div>
<div><span class="g">Warum?</span><span>Grund</span><span><b>Warum</b>? – Weil ich müde <b>bin</b>. <button class="go" data-go="konn">Konnektoren →</button></span></div>
<div><span class="g">Wie?</span><span>Art</span><span><b>Wie</b> fährst du? – Mit dem Rad.</span></div>
<div><span class="g">Wofür? Worauf?</span><span>Sache</span><span><b>Worauf</b> wartest du? – Auf den Bus. Person: <b>Auf wen</b>? <button class="go" data-go="vprep">Verben mit Präp. →</button></span></div>
<div><span class="g">Mit wem?</span><span>DAT</span><span><b>Mit wem</b> gehst du ins Kino? <b>Von wem</b> ist das Geschenk? <b>Bei wem</b> wohnst du?</span></div>
<div><span class="g">Für wen?</span><span>AKK</span><span><b>Für wen</b> ist das? <b>Gegen wen</b> spielt ihr? <b>Um wen</b> geht es?</span></div>
<div><span class="g">Wie viel?</span><span>Maß</span><span><b>Wie viel</b> kostet das? <b>Wie viele</b> Zimmer? <b>Wie oft</b>? <b>Wie spät</b> ist es?</span></div>
<div><span class="g">Welcher?</span><span>wie der</span><span><b>Welchen</b> Plan meinst du? Den neu<b>en</b>. <button class="go" data-go="adj">Adjektive →</button></span></div></div>
<p class="tline">Das Fragewort fragt nach dem Fall oder der Präposition. Das Verb bleibt an Position 2: Wann kommst du? Eine Ja/Nein-Frage beginnt mit dem Verb: Kommst du?</p></div>
<div class="tc df" data-pv="gemacht · machen · an · gemacht werden"><h3>Was füllt Verb 2?</h3>
<div class="pcs"><span class="pc k">Partizip: gemacht</span><span class="pc k">Infinitiv: machen</span><span class="pc k">Präfix: an, auf, mit</span><span class="pc k">Passiv: gemacht werden</span></div>
<p>Modalverben, Perfekt, Futur, Passiv und trennbare Verben schließen die Klammer am Ende.</p></div>

<div class="tc df"><h3>Konnektoren: wohin geht das Verb?</h3>
<div class="rows">
<div><span style="color:var(--muted)">Position 0</span><span><b>und, aber, oder, denn, sondern</b>: keine Wirkung auf die Wortstellung. Merkhilfe: <b>ADUSO</b></span></div>
<div><span >Verb ans Ende</span><span><b>weil, dass, ob, wenn, als, obwohl, damit, während, bevor, nachdem</b> und alle Relativpronomen</span></div>
<div><span >Im Vorfeld</span><span><b>deshalb, trotzdem, dann, danach, außerdem, sonst</b>: Sie stehen im Vorfeld, also folgt das Verb sofort. Deshalb <b>bleibe</b> ich zu Hause.</span></div></div></div>

<div class="tc df"><h3>Ordnung im Mittelfeld</h3>
<p class="memo">Merkhilfe: <b>TeKaMoLo</b> = Temporal, Kausal, Modal, Lokal</p>
<p class="ex">Ich fahre <b>morgen</b> <b>wegen der Prüfung</b> <b>mit dem Zug</b> <b>nach Wien</b>.</p>
<p class="tline">Wann? Warum? Wie? Wo? Das ist eine Grundregel, kein Gesetz, aber es klingt immer natürlich.</p></div>

<div class="tc df"><h3>Typische Fehler für Englischsprachige</h3>
<div class="rows">
<div><span>✗ Heute ich arbeite</span><span>✓ Heute <b>arbeite</b> ich. Nur ein Element vor dem Verb.</span></div>
<div><span>✗ weil ich bin müde</span><span>✓ weil ich müde <b>bin</b>. Das Verb geht ans Ende.</span></div>
<div><span>✗ Weil es regnet, wir bleiben</span><span>✓ Weil es regnet, <b>bleiben</b> wir. Der Nebensatz ist das Vorfeld.</span></div>
<div><span>✗ Ich habe gemacht es</span><span>✓ Ich habe es <b>gemacht</b>. Das Partizip schließt die Klammer.</span></div></div></div>`;

/* ---------- data: Artikel ---------- */
const ART=[
 ["der","Plan","plan","","A2"],["der","Entwurf","design, draft","","B1"],["der","Grundriss","floor plan","","B2"],["der","Architekt","architect","Personen auf -ant/-ent/-ekt sind meist der.","A2"],["der","Bauherr","client","","C1"],["der","Sattel","saddle","","B1"],["der","Stall","stable","","B1"],["der","Verbrauch","consumption","","B2"],["der","Montag","Monday","Wochentage sind der.","A1"],["der","Lehrling","apprentice","-ling → der","B1"],["der","Motor","engine","-or → der","A2"],["der","Bohrer","drill","Werkzeuge auf -er → der","B1"],["der","Termin","appointment","","A1"],["der","Schnitt","section","","B2"],["der","Maßstab","scale","","B2"],["der","Sommer","summer","Jahreszeiten sind der.","A1"],
 ["die","Zeichnung","drawing","-ung → die","A2"],["die","Wohnung","flat","-ung → die","A1"],["die","Planung","planning","-ung → die","B1"],["die","Möglichkeit","possibility","-keit → die","A2"],["die","Konstruktion","construction","-ion → die","B1"],["die","Qualität","quality","-tät → die","B1"],["die","Architektur","architecture","-ur → die","B1"],["die","Statik","structural engineering","-ik → die","C1"],["die","Fassade","façade","-e → meist die","B2"],["die","Treppe","stairs","-e → meist die","A2"],["die","Wand","wall","","A2"],["die","Tür","door","","A1"],["die","Haustür","front door","Zusammensetzung: die Tür entscheidet.","A2"],["die","Genehmigung","permit","-ung → die","B2"],["die","Weide","pasture","-e → meist die","B1"],["die","Mähne","mane","-e → meist die","B2"],
 ["das","Fenster","window","-er-Falle: das Fenster.","A1"],["das","Zimmer","room","-er-Falle: das Zimmer.","A1"],["das","Gebäude","building","Ge- → meist das","A2"],["das","Fundament","foundation","-ment → das","B2"],["das","Dokument","document","-ment → das","B1"],["das","Zentrum","centre","-um → das","A2"],["das","Museum","museum","-um → das","A1"],["das","Ergebnis","result","-nis → meist das","B1"],["das","Pferd","horse","","A1"],["das","Zeichnen","drawing (the activity)","Verb als Nomen → das","A2"],["das","Dach","roof","","A2"],["das","Haus","house","","A1"],["das","Stalltor","stable gate","Zusammensetzung: das Tor entscheidet.","B1"],["das","Mädchen","girl","-chen → immer das","A1"],["das","Modell","model","","B1"],["das","Büro","office","","A1"],["der","Musiker","musician","-iker → der","B1"],["der","Chemiker","chemist","-iker → der","B2"],["der","Elektriker","electrician","-iker → der","B1"],["der","Chauffeur","driver","-eur → der","B2"],["der","Friseur","hairdresser","-eur → der","B1"],["der","Millionär","millionaire","-är → der","B2"],["der","Biologe","biologist","-loge → der","C1"],["der","Gast","guest","-ast → der","A2"],["der","Kontrast","contrast","-ast → der","B2"],["der","Pianist","pianist","-ist → der","B1"],["der","Tourist","tourist","-ist → der","A2"],["der","Student","student","-ent → der","A1"],["der","Realismus","realism","-ismus → der","B2"],["die","Olympiade","Olympic Games","-ade → die","B2"],["die","Eleganz","elegance","-anz → die","B2"],["die","Bilanz","balance sheet","-anz → die","C1"],["das","Foto","photo","-o → meist das","A1"],["das","Konto","account","-o → meist das","A2"],["das","Problem","problem","-em → das","A2"],["das","System","system","-em → das","B1"],["das","Thema","topic","-ma → das","A2"],["das","Schicksal","fate","-sal → meist das","B2"],["das","Flugzeug","aeroplane","-zeug → das","A2"],["das","Werkzeug","tool","-zeug → das","B1"],["das","Duett","duet","-ett → das","C1"],["das","Skelett","skeleton","-ett → das","C1"],["das","Volumen","volume","-men → das","C1"],["das","Phänomen","phenomenon","-men → das","C1"],["das","Geheimnis","secret","-nis → meist das","B1"],["das","Eigentum","property","-tum → meist das","B2"],["das","Brauchtum","custom","-tum → meist das","C1"],["der","Reichtum","wealth","Ausnahme: -tum, aber der","B2"],["der","Irrtum","mistake","Ausnahme: -tum, aber der","B2"],["die","Kenntnis","knowledge","Ausnahme: -nis, aber die","B2"],["die","Erkenntnis","insight","Ausnahme: -nis, aber die","C1"],["die","Finsternis","darkness","Ausnahme: -nis, aber die","C1"],
 ["der","Tisch","table","","A1"],["der","Stuhl","chair","","A1"],["der","Apfel","apple","","A1"],["der","Bahnhof","station","","A1"],["der","Hund","dog","","A1"],["der","Bruder","brother","-er bei Personen: meist der","A1"],["die","Schule","school","Auf -e: meist die","A1"],["die","Mutter","mother","","A1"],["die","Stadt","city","","A1"],["die","Uhr","clock, watch","","A1"],["das","Auto","car","","A1"],["das","Buch","book","","A1"],["das","Brot","bread","","A1"],["das","Wasser","water","","A1"],["das","Kind","child","Junge Menschen: meist das","A1"],["der","Flughafen","airport","Flughafen: Grundwort Hafen → der","A2"],["der","Urlaub","holiday","","A2"],["der","Mittwoch","Wednesday","Wochentage: immer der","A2"],["der","Regen","rain","Wetter: meist der","A2"],["die","Reise","trip","Auf -e: meist die","A2"],["die","Küche","kitchen","Auf -e: meist die","A2"],["die","Woche","week","Auf -e: meist die","A2"],["die","Gabel","fork","Plural auf -n: meist die","A2"],["das","Hotel","hotel","","A2"],["das","Restaurant","restaurant","","A2"],["das","Wochenende","weekend","Ende ist das, also auch Wochenende","A2"],["das","Paket","parcel","","A2"],["der","Käse","cheese","Auf -e, aber der: Ausnahme","B1"],["der","Name","name","Auf -e, aber der: Ausnahme (n-Deklination)","B1"],["der","Buchstabe","letter","Auf -e, aber der: Ausnahme (n-Deklination)","B1"],["der","Gedanke","thought","Auf -e, aber der: Ausnahme (n-Deklination)","B1"],["der","Wunsch","wish","","B1"],["der","Vorschlag","suggestion","","B1"],["der","Beruf","profession","","B1"],["der","Verkehr","traffic","","B1"],["der","Lärm","noise","","B1"],["die","Butter","butter","","B1"],["die","Fähigkeit","ability","-keit → die","B1"],["die","Gelegenheit","opportunity","-heit → die","B1"],["die","Umwelt","environment","","B1"],["die","Verantwortung","responsibility","-ung → die","B1"],["die","Entscheidung","decision","-ung → die","B1"],["die","Erlaubnis","permission","Ausnahme: -nis, aber die","B1"],["das","Angebot","offer","","B1"],["das","Ereignis","event","-nis → meist das","B1"],["das","Verhältnis","relationship","-nis → meist das","B1"],["das","Gefühl","feeling","","B1"],["das","Ende","end","Auf -e, aber das: Ausnahme","B1"],["das","Interesse","interest","Auf -e, aber das: Ausnahme","B1"],["das","Gebirge","mountains","Ge- → meist das","B1"],["das","Abitur","school-leaving exam","Ausnahme: -ur, aber das","B1"],["das","Mosaik","mosaic","Ausnahme: -ik, aber das","B1"],["der","Atem","breath","","B2"],["der","Aspekt","aspect","","B2"],["der","Nachweis","proof","","B2"],["der","Verlauf","course","","B2"],["die","Mauer","wall","","B2"],["die","Lawine","avalanche","Auf -e: meist die","B2"],["die","Pflicht","duty","","B2"],["die","Beziehung","relationship","-ung → die","B2"],["die","Absicht","intention","","B2"],["die","Chance","chance","","B2"],["die","Kamera","camera","Auf -a: oft die","B2"],["das","Wachstum","growth","-tum → meist das","B2"],["das","Bakterium","bacterium","-ium → das","B2"],["das","Stadium","stage","-ium → das","B2"],["das","Kriterium","criterion","-ium → das","B2"],["das","Mittel","means","","B2"],["das","Gesetz","law","Ge- → meist das","B2"],["das","Verfahren","procedure","Verb als Nomen: das","B2"],["das","Viertel","quarter","","B2"],["das","Prinzip","principle","","B2"],["das","Risiko","risk","-o → oft das","B2"],["das","Tempo","pace","-o → oft das","B2"],["der","Kompromiss","compromise","","C1"],["der","Sachverhalt","facts of the case","","C1"],["der","Rückschlag","setback","","C1"],["der","Anspruch","claim, entitlement","","C1"],["der","Vorbehalt","reservation","","C1"],["der","Kontext","context","","C1"],["der","Verdacht","suspicion","","C1"],["der","Nachlass","estate","","C1"],["der","Schwerpunkt","focus","","C1"],["der","Verzicht","renunciation","","C1"],["der","Beleg","evidence, receipt","","C1"],["der","Konsens","consensus","","C1"],["der","Verbund","network, alliance","","C1"],["die","Vorschrift","regulation","","C1"],["die","Befugnis","authority, power","Ausnahme: -nis, aber die","C1"],["die","Bedingung","condition","-ung → die","C1"],["die","Gegebenheit","circumstance","-heit → die","C1"],["die","Zuständigkeit","responsibility, competence","-keit → die","C1"],["die","Voraussetzung","prerequisite","-ung → die","C1"],["die","Auslegung","interpretation","-ung → die","C1"],["die","Verjährung","statute of limitations","-ung → die","C1"],["die","Zumutung","imposition","-ung → die","C1"],["die","Ausnahme","exception","Auf -e: meist die","C1"],["die","Tendenz","tendency","","C1"],["die","Gewähr","guarantee","","C1"],["die","Kulisse","backdrop","Auf -e: meist die","C1"],["die","Prämisse","premise","Auf -e: meist die","C1"],["die","Hypothese","hypothesis","Auf -e: meist die","C1"],["die","Synthese","synthesis","Auf -e: meist die","C1"],["die","Nuance","nuance","Auf -e: meist die","C1"],["die","Allianz","alliance","","C1"],["das","Gutachten","expert opinion","","C1"],["das","Ermessen","discretion","Verb als Nomen: das","C1"],["das","Verzeichnis","directory, register","-nis → meist das","C1"],["das","Versäumnis","omission","-nis → meist das","C1"],["das","Bedürfnis","need","-nis → meist das","C1"],["das","Hindernis","obstacle","-nis → meist das","C1"],["das","Zeugnis","certificate","-nis → meist das","C1"],["das","Anliegen","concern, request","Verb als Nomen: das","C1"],["das","Vorhaben","plan, project","Verb als Nomen: das","C1"],["das","Versprechen","promise","Verb als Nomen: das","C1"],["das","Dilemma","dilemma","-ma → das","C1"],["das","Paradoxon","paradox","","C1"],["das","Plenum","plenary","-um → meist das","C1"],["das","Fazit","conclusion","","C1"],["das","Gremium","committee","-ium → das","C1"],["das","Vakuum","vacuum","-um → meist das","C1"],["das","Gelände","terrain","Ge- → meist das","C1"]
];
