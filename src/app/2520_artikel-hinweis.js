/* 21.12. Artikel-Spiel: Plural unter dem Wort, Tipp vor der Antwort, nach der Antwort der entscheidende Wortteil & welche der fünf Fragen hilft.
   Zeile: Nomen|Plural (– = keiner)|Frage 1–5 (0 = keine Regel)|Hinweis (Endung, letzter Teil oder leer)|eigener Satz (leer = Text aus ART) */
(function(){
 const D={};`
Plan|Pläne|5
Entwurf|Entwürfe|5
Grundriss|Grundrisse|2|riss
Architekt|Architekten|3
Bauherr|Bauherren|2|herr
Sattel|Sättel|5
Stall|Ställe|5
Verbrauch|–|5
Montag|Montage|3
Lehrling|Lehrlinge|1|ling
Motor|Motoren|1|or
Bohrer|Bohrer|1|er
Termin|Termine|5
Schnitt|Schnitte|5
Maßstab|Maßstäbe|2|stab
Sommer|Sommer|3
Zeichnung|Zeichnungen|1|ung
Wohnung|Wohnungen|1|ung
Planung|Planungen|1|ung
Möglichkeit|Möglichkeiten|1|keit
Konstruktion|Konstruktionen|1|ion
Qualität|Qualitäten|1|tät
Architektur|Architekturen|1|ur
Statik|–|1|ik
Fassade|Fassaden|4|e
Treppe|Treppen|4|e
Wand|Wände|0
Tür|Türen|5
Haustür|Haustüren|2|tür
Genehmigung|Genehmigungen|1|ung
Weide|Weiden|4|e
Mähne|Mähnen|4|e
Fenster|Fenster|0
Zimmer|Zimmer|0
Gebäude|Gebäude|4|Ge
Fundament|Fundamente|1|ment
Dokument|Dokumente|1|ment
Zentrum|Zentren|1|um
Museum|Museen|1|um
Ergebnis|Ergebnisse|1|nis
Pferd|Pferde|0
Zeichnen|–|1|en
Dach|Dächer|5
Haus|Häuser|5
Stalltor|Stalltore|2|tor
Mädchen|Mädchen|1|chen
Modell|Modelle|0
Büro|Büros|1|o|-o → meist das
Musiker|Musiker|1|iker
Chemiker|Chemiker|1|iker
Elektriker|Elektriker|1|iker
Chauffeur|Chauffeure|1|eur
Friseur|Friseure|1|eur
Millionär|Millionäre|1|är
Biologe|Biologen|1|loge
Gast|Gäste|1|ast
Kontrast|Kontraste|1|ast
Pianist|Pianisten|1|ist
Tourist|Touristen|1|ist
Student|Studenten|1|ent
Realismus|–|1|ismus
Olympiade|Olympiaden|1|ade
Eleganz|–|1|anz
Bilanz|Bilanzen|1|anz
Foto|Fotos|1|o
Konto|Konten|1|o
Problem|Probleme|1|em
System|Systeme|1|em
Thema|Themen|1|ma
Schicksal|Schicksale|1|sal
Flugzeug|Flugzeuge|1|zeug
Werkzeug|Werkzeuge|1|zeug
Duett|Duette|1|ett
Skelett|Skelette|1|ett
Volumen|Volumen|1|men
Phänomen|Phänomene|1|men
Geheimnis|Geheimnisse|1|nis
Eigentum|–|1|tum
Brauchtum|–|1|tum
Reichtum|Reichtümer|0|tum
Irrtum|Irrtümer|0|tum
Kenntnis|Kenntnisse|0|nis
Erkenntnis|Erkenntnisse|0|nis
Finsternis|Finsternisse|0|nis
Tisch|Tische|5
Stuhl|Stühle|5
Apfel|Äpfel|5
Bahnhof|Bahnhöfe|2|hof
Hund|Hunde|5
Bruder|Brüder|3||Männliche Person: der
Schule|Schulen|4|e
Mutter|Mütter|3||Weibliche Person: die
Stadt|Städte|0
Uhr|Uhren|5
Auto|Autos|1|o|-o → meist das
Buch|Bücher|5
Brot|Brote|0
Wasser|–|0
Kind|Kinder|5
Flughafen|Flughäfen|2|hafen
Urlaub|Urlaube|5
Mittwoch|Mittwoche|3
Regen|–|3
Reise|Reisen|4|e
Küche|Küchen|4|e
Woche|Wochen|4|e
Gabel|Gabeln|5
Hotel|Hotels|0
Restaurant|Restaurants|0
Wochenende|Wochenenden|2|ende
Paket|Pakete|0
Käse|Käse|0|e
Name|Namen|0|e
Buchstabe|Buchstaben|0|e
Gedanke|Gedanken|0|e
Wunsch|Wünsche|5
Vorschlag|Vorschläge|2|schlag
Beruf|Berufe|5
Verkehr|–|5
Lärm|–|5
Butter|–|0
Fähigkeit|Fähigkeiten|1|keit
Gelegenheit|Gelegenheiten|1|heit
Umwelt|–|2|welt
Verantwortung|Verantwortungen|1|ung
Entscheidung|Entscheidungen|1|ung
Erlaubnis|Erlaubnisse|0|nis
Angebot|Angebote|0
Ereignis|Ereignisse|1|nis
Verhältnis|Verhältnisse|1|nis
Gefühl|Gefühle|4|Ge|Ge- → meist das
Ende|Enden|0|e
Interesse|Interessen|0|e
Gebirge|Gebirge|4|Ge
Abitur|–|0|ur
Mosaik|Mosaike|0|ik
Atem|–|0|em|Ausnahme: -em, aber der
Aspekt|Aspekte|5
Nachweis|Nachweise|5
Verlauf|Verläufe|5
Mauer|Mauern|5
Lawine|Lawinen|4|e
Pflicht|Pflichten|5
Beziehung|Beziehungen|1|ung
Absicht|Absichten|5
Chance|Chancen|4|e|-e → meist die
Kamera|Kameras|1|a
Wachstum|–|1|tum|-tum → meist das
Bakterium|Bakterien|1|ium
Stadium|Stadien|1|ium
Kriterium|Kriterien|1|ium
Mittel|Mittel|0
Gesetz|Gesetze|4|Ge
Verfahren|Verfahren|1|en
Viertel|Viertel|1|tel|Brüche auf -tel → das
Prinzip|Prinzipien|0
Risiko|Risiken|1|o
Tempo|Tempos|1|o
Kompromiss|Kompromisse|5
Sachverhalt|Sachverhalte|5
Rückschlag|Rückschläge|2|schlag
Anspruch|Ansprüche|2|spruch
Vorbehalt|Vorbehalte|5
Kontext|Kontexte|2|text
Verdacht|–|5
Nachlass|Nachlässe|5
Schwerpunkt|Schwerpunkte|2|punkt
Verzicht|Verzichte|5
Beleg|Belege|5
Konsens|Konsense|5
Verbund|Verbünde|5
Vorschrift|Vorschriften|2|schrift
Befugnis|Befugnisse|0|nis
Bedingung|Bedingungen|1|ung
Gegebenheit|Gegebenheiten|1|heit
Zuständigkeit|Zuständigkeiten|1|keit
Voraussetzung|Voraussetzungen|1|ung
Auslegung|Auslegungen|1|ung
Verjährung|Verjährungen|1|ung
Zumutung|Zumutungen|1|ung
Ausnahme|Ausnahmen|4|e
Tendenz|Tendenzen|1|enz|-enz → die
Gewähr|–|0
Kulisse|Kulissen|4|e
Prämisse|Prämissen|4|e
Hypothese|Hypothesen|4|e
Synthese|Synthesen|4|e
Nuance|Nuancen|4|e
Allianz|Allianzen|1|anz|-anz → die
Gutachten|Gutachten|0
Ermessen|–|1|en
Verzeichnis|Verzeichnisse|1|nis
Versäumnis|Versäumnisse|1|nis
Bedürfnis|Bedürfnisse|1|nis
Hindernis|Hindernisse|1|nis
Zeugnis|Zeugnisse|1|nis
Anliegen|Anliegen|1|en
Vorhaben|Vorhaben|1|en
Versprechen|Versprechen|1|en
Dilemma|Dilemmas|1|ma
Paradoxon|Paradoxa|0
Plenum|Plenen|1|um
Fazit|Fazits|0
Gremium|Gremien|1|ium
Vakuum|Vakuen|1|um
Gelände|Gelände|4|Ge
`.trim().split('\n').forEach(z=>{const [w,p,f,t,s]=z.split('|');D[w]={p:p==='–'?'':p,f:+f,t:t||'',s:s||''};});
 window.ARTPLUS=D;
 const FR=['Keine der fünf Fragen hilft','Frage 1 von 5: Sichere Endung?','Frage 2 von 5: Zusammengesetzt?','Frage 3 von 5: Klare Bedeutung?','Frage 4 von 5: -e oder Ge-?','Frage 5 von 5: Hilft der Plural?'];
 const gross=t=>t.charAt(0).toUpperCase()+t.slice(1),mk=(a,t)=>'<b class="ah-m ah-'+a+'">'+t+'</b>',punkt=t=>/[.!?]$/.test(t)?t:t+'.';
 /* Was verrät der Plural? er · en · um(laut) · '' */
 function art(w,p){
  if(!p)return '';if(/[äöü]/i.test(p.replace(new RegExp((w.match(/[äöü]/gi)||[]).join('|')||'^$','gi'),''))&&!/er$/.test(p))return 'um';
  if(p===w+'er'||/er$/.test(p)&&!/er$/.test(w))return 'er';if(p===w+'n'||p===w+'en')return 'en';return p===w?'gl':'e';}
 function plural(q,d,rev){
  if(!d.p)return 'meist ohne Plural';let h=d.p;const a=q.o[q.c],k=art(q.noun,d.p);
  if(rev&&d.f===5){if(k==='er')h=d.p.slice(0,-2)+mk(a,'er');else if(k==='en'){const n=d.p.length-q.noun.length;h=d.p.slice(0,-n)+mk(a,d.p.slice(-n));}
   else if(k==='um'){let i=0;while(i<q.noun.length&&d.p[i]===q.noun[i])i++;h=d.p.slice(0,i)+mk(a,d.p[i])+d.p.slice(i+1);}}
  return 'Plural: '+h;}
 function wort(q,d){
  const w=q.noun,a=q.o[q.c],t=d.t;if(!t||!d.f)return null;
  if(t==='Ge')return mk(a,'Ge')+'<i class="ah-l">'+w.slice(2)+'</i>';
  return '<i class="ah-l">'+w.slice(0,-t.length)+'</i>'+mk(a,w.slice(-t.length));}
 function warum(q,d){
  const a=q.o[q.c],L='Lerne <b>'+a+' '+q.noun+'</b> als ein Wort.';let kopf=FR[d.f],s;
  if(d.f===2)s='Der letzte Teil entscheidet: <b>'+a+'</b> '+gross(d.t)+'.';
  else if(d.f===5){const k=art(q.noun,d.p);
   s=k==='er'?'Plural auf -er: nie die, meist <b>das</b>.':k==='en'?'Plural auf -n oder -en: meist <b>die</b>.':k==='um'?'Plural mit Umlaut: fast nie das, meist <b>der</b>.':d.p?'Der Plural spricht gegen die. Dann rate <b>der</b>.':'Kein Hinweis im Wort. Dann rate <b>der</b>.';}
  else if(d.f===1&&d.t==='nis'){kopf='Frage 1 von 5: Endung, aber nicht sicher';s='-nis ist meist <b>das</b>, manchmal die: die Erlaubnis, die Kenntnis.';}
  else if(d.f)s=punkt(d.s||q.why);
  else{let x=d.s||(/^Keine Regel/.test(q.why)?'':q.why);if(/Ausnahme/.test(x))kopf='Ausnahme';x=x.replace(/^Ausnahme: /,'').replace(/: Ausnahme/,'');s=(x?punkt(x)+' ':'')+L;}
  return '<b class="ah-k">'+kopf+'</b><span class="ah-s">'+s+'</span>';}
 function tipp(d){return d.f===1?'Schau auf das Ende des Wortes.':d.f===2?'Schau auf den letzten Teil des Wortes.':d.f===3?'Denk an die Bedeutung: Person, Tag oder Wetter?':d.f===4?(d.t==='Ge'?'Schau auf den Anfang des Wortes.':'Schau auf das Ende des Wortes.'):d.f===5?(d.p?'Schau auf den Plural.':'Kein Hinweis im Wort. Welcher Artikel ist dann der beste Tipp?'):d.t?'Vorsicht: Die Endung täuscht.':'Hier hilft keine der fünf Fragen.';}
 const $=id=>document.getElementById(id);
 const frage=()=>{try{const q=MC.list[MC.i];return q&&q.t==='art'&&D[q.noun]?q:null;}catch(e){return null;}};
 const alt=STAGE.art;
 STAGE.art=function(q,rev){
  alt(q,rev);const d=D[q.noun],st=$('stage'),n=st&&st.querySelector('.noun');if(!d||!n)return;
  const p=document.createElement('p');p.className='ah-p';p.innerHTML=plural(q,d,rev);n.querySelector('.nw').after(p);n.classList.add('ah');
  if(!rev)return;
  const h=wort(q,d),nw=n.querySelector('.nw');if(h){const a=nw.querySelector('.art');nw.textContent='';nw.append(a,' ');const s=document.createElement('span');s.innerHTML=h;nw.append(s);}
  const gt=$('gt');if(gt){const zeit=/^Zeit ist um/.test(gt.textContent),th=$('mTheo'),da=th&&th.getClientRects().length;
   gt.classList.add('ah-g');gt.innerHTML=(zeit?'Zeit ist um. ':'')+warum(q,d);
   if(da){const b=document.createElement('button');b.type='button';b.className='wxl ah-r';b.textContent='Regel →';b.onclick=()=>th.click();gt.lastElementChild.append(' ',b);}}};
 /* Zeile „Tipp“ vor der Antwort; ruft 2370 (kasten) bei jedem Lauf auf */
 window.artTipp=function(rows){
  const q=frage(),an=!!(q&&!MC.done);let z=rows.querySelector('.ah-t');
  if(!an){if(z)z.remove();return;}
  if(!z){z=document.createElement('div');z.className='ah-t';z.innerHTML='<span class="sx-k">Tipp</span><button type="button" aria-expanded="false"><span></span><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>';rows.prepend(z);
   z.querySelector('button').onclick=e=>{const b=e.currentTarget,o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);b.firstElementChild.textContent=o?tipp(D[frage().noun]):'Wo hinschauen?';};}
  const k=MC.i+'|'+q.noun;if(z.dataset.q!==k){z.dataset.q=k;const b=z.querySelector('button');b.setAttribute('aria-expanded','false');b.firstElementChild.textContent='Wo hinschauen?';}
 };
})();
