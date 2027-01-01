/* Adjektiv & Nomen + Präposition (01.01.2027). Zwei Bilder zum Antippen: 1 Verb · Nomen · Adjektiv als Turm aus Quadraten (gleiche Präposition = ein Feld), 2 die Waage Dativ | Akkusativ. */
(function(){
const Q=(s,o,why,lv)=>({s:s,o:o,why:why,lv:lv});
const rows=a=>'<div class="rows">'+a.map(r=>'<div><span>'+r[0]+'</span><span>'+r[1]+'</span></div>').join("")+'</div>';
const P=w=>'<b class="anp-p">'+w+'</b>',F=(w,c)=>'<span class="anp-f '+c+'">'+w+'</span>';
const ART=['Verb','Nomen','Adjektiv'],FN={akk:'Akkusativ',dat:'Dativ'};
/* Zeile: Wort, Präposition, Fall, Artikel, Nomen, Satz */
const T=[
 {r:'interessiert',m:'Das Verb ist anders.',z:[
  ['sich interessieren','für','akk','das','Projekt',(p,f)=>'Ich interessiere mich '+p+' '+f+'.'],
  ['das Interesse','an','dat','dem','Projekt',(p,f)=>'Mein Interesse '+p+' '+f+' ist groß.'],
  ['interessiert','an','dat','dem','Projekt',(p,f)=>'Ich bin '+p+' '+f+' interessiert.']]},
 {r:'begeistert',m:'Nur das Adjektiv ist anders.',z:[
  ['sich begeistern','für','akk','den','Plan',(p,f)=>'Sie begeistert sich '+p+' '+f+'.'],
  ['die Begeisterung','für','akk','den','Plan',(p,f)=>'Die Begeisterung '+p+' '+f+' ist groß.'],
  ['begeistert','von','dat','dem','Plan',(p,f)=>'Sie ist '+p+' '+f+' begeistert.']]},
 {r:'neidisch',m:'Das Verb ist anders.',z:[
  ['beneiden','um','akk','den','Garten',(p,f)=>'Ich beneide dich '+p+' '+f+'.'],
  ['der Neid','auf','akk','den','Garten',(p,f)=>'Der Neid '+p+' '+f+' ist groß.'],
  ['neidisch','auf','akk','den','Garten',(p,f)=>'Er ist '+p+' '+f+' neidisch.']]},
 {r:'abhängig',m:'Alle drei sind gleich.',z:[
  ['abhängen','von','dat','der','Bank',(p,f)=>'Alles hängt '+p+' '+f+' ab.'],
  ['die Abhängigkeit','von','dat','der','Bank',(p,f)=>'Die Abhängigkeit '+p+' '+f+' ist groß.'],
  ['abhängig','von','dat','der','Bank',(p,f)=>'Alles ist '+p+' '+f+' abhängig.']]}];
/* Waage: d = Dativ, a = Akkusativ, von unten nach oben; je Wort: Wort, Satz davor, Nomen, Satz danach */
const W=[
 {r:'an',m:'an: meistens Dativ',d:[['interessiert','Ich bin','dem Haus','interessiert.'],['Kritik','Die Kritik','dem Plan','war hart.'],['Mangel','Der Mangel','gutem Holz','ist groß.'],['Bedarf','Der Bedarf','neuem Wohnraum','steigt.']],a:[['gewöhnt','Ich bin','den Lärm','gewöhnt.'],['Erinnerung','Die Erinnerung','den Sommer','bleibt.']]},
 {r:'auf',m:'auf: fast immer Akkusativ',d:[],a:[['stolz','Ich bin','das Haus','stolz.'],['angewiesen','Wir sind','den Kran','angewiesen.'],['Hoffnung','Die Hoffnung','einen Auftrag','bleibt.'],['Recht','Er hat ein Recht','einen Anwalt','.']]},
 {r:'über',m:'über: fast immer Akkusativ',d:[],a:[['froh','Ich bin','den Brief','froh.'],['wütend','Er ist','den Fehler','wütend.'],['Freude','Die Freude','den Preis','ist groß.'],['Überblick','Sie hat den Überblick','den Bau','.']]},
 {r:'in',m:'in: je nach Wort',d:[['gut','Er ist','seinem Beruf','gut.'],['erfahren','Sie ist','ihrem Beruf','erfahren.']],a:[['verliebt','Er ist','die Stadt','verliebt.'],['Vertrauen','Das Vertrauen','die Firma','ist groß.']]}];
const S={turm:{t:0,z:1},waage:{t:0,f:'d',z:0}};
function turm(){const b=T[S.turm.t],n=S.turm.z;let q='';
 b.z.forEach((x,i)=>{const o=b.z[i-1],gl=o&&o[1]===x[1]&&o[2]===x[2];
  q+='<span class="anp-q '+x[2]+(gl?' zu':'')+'" style="grid-row:'+(i+1)+'"><b>'+x[1]+'</b><i>'+FN[x[2]].slice(0,3)+'</i></span>';});
 const z=b.z.map((x,i)=>'<button type="button" class="anp-z'+(i===n?' an':'')+'" style="grid-row:'+(i+1)+'" data-z="'+i+'" aria-pressed="'+(i===n)+'" aria-label="'+x[0]+' '+x[1]+' '+x[3]+' '+x[4]+', '+ART[i]+', '+FN[x[2]]+'"><span><b>'+x[0]+'</b><i>'+ART[i]+'</i></span><span></span><span><b>'+x[3]+' '+x[4]+'</b><i>&nbsp;</i></span></button>').join('');
 const y=b.z[n];
 return '<div class="anp-t">'+z+q+'</div><p class="anp-m">'+b.m+'</p><p class="anp-s" aria-live="polite"><span>'+y[5](P(y[1]),F(y[3]+' '+y[4],y[2]))+'</span></p>';}
function waage(){const b=W[S.waage.t],v=S.waage;if(!b[v.f][v.z]){v.f=b.d.length?'d':'a';v.z=0;}
 const sp=(k,c,n)=>'<div class="anp-sp">'+b[k].map((x,i)=>{const an=v.f===k&&v.z===i;return '<button type="button" class="anp-w'+(an?' an':'')+'" data-f="'+k+'" data-z="'+i+'" aria-pressed="'+an+'" aria-label="'+x[0]+' '+b.r+', '+FN[c]+'">'+x[0]+'</button>';}).reverse().join('')+'<span class="anp-q '+c+(b[k].length?'':' leer')+'"><b>'+n+'</b></span></div>';
 const y=b[v.f][v.z],c=v.f==='d'?'dat':'akk';
 return '<div class="anp-wg">'+sp('d','dat','Dat')+sp('a','akk','Akk')+'</div><p class="anp-m">'+b.m+'</p><p class="anp-s" aria-live="polite"><span>'+y[1]+' '+P(b.r)+' '+F(y[2],c)+(y[3]==='.'?'':' ')+y[3]+'</span></p>';}
const inhalt=k=>k==='turm'?turm():waage();
const html=k=>'<div class="anp" data-k="'+k+'"><div class="svg svtg anp-r" role="group" aria-label="'+(k==='turm'?'Wort':'Präposition')+' wählen">'+(k==='turm'?T:W).map((x,i)=>'<button type="button" class="svb svo'+(i===S[k].t?' on':'')+'" aria-pressed="'+(i===S[k].t)+'" data-r="'+i+'">'+x.r+'</button>').join('')+'</div><div class="anp-i">'+inhalt(k)+'</div></div>';
document.addEventListener('click',ev=>{const x=ev.target.closest&&ev.target.closest('.anp button');if(!x)return;const e=x.closest('.anp'),k=e.dataset.k;
 if(x.dataset.r!==undefined){const i=+x.dataset.r;if(i===S[k].t)return;S[k].t=i;e.querySelectorAll('.anp-r button').forEach((y,j)=>{y.classList.toggle('on',j===i);y.setAttribute('aria-pressed',j===i);});}
 else{S[k].z=+x.dataset.z;if(x.dataset.f)S[k].f=x.dataset.f;}
 const n=x.dataset.z,fo=x.dataset.f;if(x.dataset.r!==undefined&&k==='waage')S[k].f='d',S[k].z=0;e.querySelector('.anp-i').innerHTML=inhalt(k);if(n!==undefined)e.querySelector('.anp-i button[data-z="'+n+'"]'+(fo?'[data-f="'+fo+'"]':'')).focus({preventScroll:true});});
const bild=(b,k,tx,gt,say)=>Object.defineProperty({b:b,tx:tx,gt:gt,say:say},'st',{get:()=>html(k),enumerable:true});
GT.anprep={name:"Feste Präpositionen",badge:"Präposition",tip:"Lerne Wort, Präposition & Fall zusammen: interessiert an + Dativ.",src:["dwds","duden","dg20"],
 cards:[
 bild("Verb · Nomen · Adjektiv","turm","Eine Familie, nicht immer dieselbe Präposition","Ein Feld heißt: gleiche Präposition. Eine Fuge heißt: Hier wechselt sie. Tippe auf eine Zeile.","Mein Interesse an dem Projekt ist groß."),
 bild("Welcher Fall?","waage","Bei an, auf, über & in musst du den Fall lernen","Tippe auf ein Wort. Bei Verben ist es bei an umgekehrt: meistens Akkusativ, wie denken an.","Ich bin an dem Haus interessiert."),
 {b:"bekannt",st:ruleSt("Ein Wort, drei Präpositionen",["bekannt für die gute Küche (dafür gelobt)","bekannt mit dem Nachbarn (man kennt sich)","bekannt durch einen Film (der Grund)"]),tx:"Andere Präposition, andere Bedeutung",gt:"Ebenso: verantwortlich für das Haus, aber verantwortlich gegenüber dem Bauherrn.",say:"Das Hotel ist bekannt für die gute Küche."},
 {b:"darauf, dass",st:D("Ich~s|bin~v|stolz|darauf~k|,~p|dass~k|es|klappt~v|.~p","3-5a:verweist auf"),tx:"Ein ganzer Satz statt eines Nomens",gt:"Wie bei den Verben: stolz auf wird zu darauf, dass. Auch mit zu: Ich bin dazu bereit, euch zu helfen.",say:"Ich bin stolz darauf, dass es klappt."},
 {b:"Der Platz",st:ruleSt("Davor oder dahinter?",["Wir sind auf Hilfe angewiesen.","Wir sind angewiesen auf Hilfe.","Ihre Hoffnung auf Hilfe ist groß."]),tx:"Beim Adjektiv beides, beim Nomen nur dahinter",gt:"Steht das Adjektiv vor einem Nomen, kommt alles davor: die auf Hilfe angewiesene Familie.",say:"Wir sind auf Hilfe angewiesen."}],
 q:[
 Q("Ich bin ___ dem Projekt interessiert.",["an","für","auf"],"interessiert an + Dativ. Nur das Verb hat für.","B1"),
 Q("Die Kritik ___ dem Entwurf war hart.",["an","für","gegen"],"Kritik an + Dativ.","B2"),
 Q("Sie ist ___ dem neuen Büro begeistert.",["von","für","auf"],"begeistert von + Dativ. Verb & Nomen haben für.","B2"),
 Q("Er ist an ___ Lärm gewöhnt.",["den","dem","der"],"gewöhnt an hat den Akkusativ: eine Ausnahme bei an.","B2"),
 Q("Der Bedarf an ___ Wohnraum steigt.",["bezahlbarem","bezahlbaren","bezahlbarer"],"Bedarf an + Dativ: bezahlbarem Wohnraum.","C1"),
 Q("Die Nachfrage ___ kleinen Wohnungen ist groß.",["nach","an","für"],"Nachfrage nach + Dativ.","B2"),
 Q("Das Wetter hat großen Einfluss auf ___ Bau.",["den","dem","des"],"Einfluss auf + Akkusativ.","B2"),
 Q("Alle Angestellten haben Anspruch ___ Urlaub.",["auf","an","nach"],"Anspruch auf = ein Recht. Ansprüche an = was man verlangt.","C1"),
 Q("Der Bauherr stellt hohe Ansprüche ___ die Firma.",["an","auf","für"],"Ansprüche an jemanden stellen = viel verlangen.","C1"),
 Q("Die Forderung ___ einer neuen Schule ist alt.",["nach","auf","für"],"Forderung nach + Dativ. Das Verb fordern hat keine Präposition.","C1"),
 Q("Wir sind ___ angewiesen, dass alle mitmachen.",["darauf","daran","dafür"],"angewiesen auf → darauf, dass …","C1"),
 Q("Das ist eine ___ Familie.",["auf Hilfe angewiesene","angewiesene auf Hilfe","angewiesen auf Hilfe"],"Vor dem Nomen steht alles, was zum Adjektiv gehört, davor. Die Endung kommt ans Adjektiv.","C1"),
 Q("Wer ist ___ die Statik verantwortlich?",["für", "von", "auf"],"verantwortlich für + Akkusativ.","B1"),
 Q("Ich bin ___ dem Vorschlag einverstanden.",["mit", "von", "für"],"einverstanden mit + Dativ.","B1"),
 Q("Das Grundstück ist ___ einen Holzbau geeignet.",["für", "auf", "an"],"geeignet für + Akkusativ.","B2"),
 Q("Das Land ist reich ___ Wasser.",["an", "auf", "für"],"reich an + Dativ.","B2"),
 Q("Die Angst ___ dem Umzug ist groß.",["vor", "von", "über"],"Angst vor + Dativ.","B1"),
 Q("Die Stadt ist ___ ihre Gärten bekannt.",["für", "mit", "an"],"bekannt für = dafür gelobt. bekannt mit = man kennt sich.","B1"),
 Q("Der Verzicht ___ einen Keller spart Geld.",["auf", "an", "von"],"Verzicht auf + Akkusativ, wie das Verb: verzichten auf.","C1"),
 Q("Die Abhängigkeit ___ einer einzigen Firma ist riskant.",["von", "an", "auf"],"Abhängigkeit von + Dativ, wie abhängen von & abhängig von.","C1"),
 Q("Die ___ den Lärm gewöhnten Nachbarn schlafen gut.",["an", "mit", "für"],"gewöhnt an + Akkusativ. Vor dem Nomen steht alles davor.","C1"),
 Q("Ich beneide dich ___ deinen Garten.",["um", "auf", "für"],"Das Verb hat um: beneiden um. Aber: neidisch auf, Neid auf.","B2"),
 Q("Ich bin ___ dem Ergebnis zufrieden.",["mit", "über", "von"],"zufrieden sein mit + Dativ.","B1"),
 Q("Er ist ___ seine Arbeit stolz.",["auf", "über", "für"],"stolz sein auf + Akkusativ.","B1"),
 Q("Wir sind ___ dem Ergebnis überrascht.",["von", "auf", "für"],"überrascht sein von + Dativ.","B2"),
 Q("Ich bin ___ meinen Chef neidisch.",["auf", "an", "für"],"neidisch sein auf + Akkusativ.","B2"),
 Q("Sie ist ___ ihn eifersüchtig.",["auf", "an", "über"],"eifersüchtig sein auf + Akkusativ.","B1"),
 Q("Er ist ___ Mathematik begabt.",["für", "auf", "an"],"begabt für + Akkusativ. Auch möglich: in Mathematik begabt.","B2")],
 th:'<div class="tc df"><h3>1 · Die einfache Regel <small>B1</small></h3><p class="memo">Viele Adjektive & Nomen haben eine feste Präposition. Lerne <b>Wort + Präposition + Fall</b> als einen Block.</p><p class="tline">interessiert an dem Projekt · Angst vor dem Hund</p>'+rows([["immer Dativ","mit, von, zu, nach, vor"],["immer Akkusativ","für, um"],["an","meistens Dativ"],["auf, über","fast immer Akkusativ"],["in","je nach Wort"]])+'</div>'
 +'<div class="tc df"><h3>2 · Verb, Nomen, Adjektiv <small>B2</small></h3>'+rows([["Interesse","sich interessieren für · Interesse an · interessiert an"],["Begeisterung","sich begeistern für · Begeisterung für · begeistert von"],["Neid","beneiden um · Neid auf · neidisch auf"],["ohne Präposition","kritisieren, aber: Kritik an · fordern, aber: Forderung nach"]])+'</div>'
 +'<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>C1</small></h3>'+rows([["an + Akkusativ","gewöhnt an, Erinnerung an, Glaube an"],["Anspruch","auf Urlaub (ein Recht) · Ansprüche an die Firma (was man verlangt)"],["Forderung","nach einer Schule (was) · an die Stadt (wer es tun soll)"]])+'</div>'};
TOPICS.push({t:"anprep",n:"Feste Präpositionen",tag:"stolz auf · Interesse an",ds:"feste Präpositionen: stolz auf, Interesse an, Bedarf an · B1–C1"});
/* muss vor 0663_gruppen.js geladen werden: Dort steht der Platz (Adjektiv) */
GROUPS.find(x=>x.t.includes("adj")).t.push("anprep");
})();
