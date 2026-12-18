/* 18.12. Bausteine, Modul «Ein Satz»: ein Satz, in sieben Teile zerlegt (vorher unter „Was DOCH bietet“, Branch vor-ziel).
   Pfeile oder Antippen gehen von Teil zu Teil; „Warum“ sagt, was der Teil macht, der rote Verweis führt ins Thema. Grafik wie Spiel & Lernen: Kasten, Satz 22 px leicht, feine Punktlinien, Verb = Farbe der Satzklammer. */
(function(){
 const P=document.getElementById('p-bau'),sw=P&&P.querySelector('.bzmod');if(!P||!sw||document.getElementById('bzEin'))return;
 const $=id=>document.getElementById(id);
 /* k = Farbe (Verb, Fall, Angabe), w = Wort im Satz, s = Stelle, n = Teil, e = Erklärung, t = Thema */
 const TEILE=[
  {k:'v',w:'habe',s:'Platz 2',n:'Verb, gebeugt',e:'Das gebeugte Verb steht im Hauptsatz immer auf Platz 2. Daran hängt der ganze Satz.',t:'satz'},
  {k:'nom',w:'ich',s:'Vorfeld',n:'Wer? Nominativ',e:'Wer tut etwas? Ich. Im Vorfeld kann auch ein anderer Teil stehen: Gestern habe ich …',t:'fall'},
  {k:'v',w:'gegeben',s:'Ende',n:'Verb, Partizip',e:'Das Partizip steht ganz am Ende. habe … gegeben hält den Satz wie eine Klammer zusammen.',t:'perf'},
  {k:'dat',w:'dem Pferd',s:'Mittelfeld',n:'Wem? Dativ',e:'Wem habe ich etwas gegeben? Wer etwas bekommt, steht im Dativ.',t:'vkas'},
  {k:'ang',w:'gestern',s:'Mittelfeld',n:'Wann? Angabe',e:'Eine Angabe ist freiwillig. Bei mehreren gilt: wann, warum, wie, wo. Kurz: TeKaMoLo.',t:'tekamolo'},
  {k:'akk',w:'einen Apfel',s:'Mittelfeld',n:'Was? Akkusativ',e:'Was habe ich gegeben? Die Sache steht im Akkusativ, meist nach dem Dativ.',t:'vkas'},
  {k:'ang',w:'Doch,',s:'Vor dem Satz',n:'Antwort',e:'Doch antwortet auf eine verneinte Frage: Hast du dem Pferd nichts gegeben? Doch! Es zählt nicht als Platz 1.',t:'mpart'}];
 const SATZ=[6,1,0,3,4,5,2];/* Reihenfolge im Satz */
 const FELD=[['Vorfeld',[1]],['Platz 2',[0],1],['Mittelfeld',[3,4,5]],['Ende',[2],1]];
 let i=0;
 const thema=t=>{const x=typeof TOPICS!=='undefined'&&TOPICS.find(y=>y.t===t);return x?x.n.replace('TEKAMOLO','TeKaMoLo'):'';};
 const TB=document.createElement('button');TB.type='button';TB.className='svb svo fr';TB.setAttribute('role','tab');TB.dataset.m='e';TB.textContent='Ein Satz';sw.prepend(TB);sw.style.setProperty('--n',5);
 const T=document.createElement('div');T.id='bzEin';T.dataset.mod='e';T.hidden=true;sw.after(T);
 T.innerHTML='<div class="bzk"><span class="bzst"><span class="esz"><i>Stelle</i><b id="esS"></b></span><span class="esz"><i>Teil</i><b id="esT"></b></span></span><span class="bzn" id="esN"></span></div>'+
  '<p class="esq" id="esC"></p><div class="esl">Der Satz</div>'+
  '<div class="esg">'+FELD.map(([n,L,v])=>'<div class="esf'+(v?' v':'')+'"><i>'+n+'</i>'+L.map(x=>'<button type="button" class="esb '+TEILE[x].k+'" data-i="'+x+'">'+TEILE[x].w+'</button>').join('')+'</div>').join('')+'</div>'+
  '<div class="eswarum"><i>Warum</i><div><p id="esMsg" aria-live="polite"></p><button type="button" id="esGo"></button></div></div>';
 function zeig(n){i=(n+TEILE.length)%TEILE.length;const x=TEILE[i];
  /* Verb: beide Teile der Klammer tragen die Farbe, der gewählte ist fett */
  const kl=y=>TEILE[y].k+(y===i?' an':x.k==='v'&&TEILE[y].k==='v'?' mit':'');
  $('esS').textContent=x.s;$('esT').textContent=x.n;$('esN').textContent='Teil '+(i+1)+' / '+TEILE.length;$('esMsg').textContent=x.e;$('esGo').textContent=thema(x.t)+' →';
  $('esC').innerHTML='<span>'+SATZ.map(y=>'<button type="button" class="esw '+kl(y)+'" data-i="'+y+'">'+TEILE[y].w+(y===2?'.':'')+'</button>').join(' ')+'</span>';
  T.querySelectorAll('.esb').forEach(b=>{b.className='esb '+kl(+b.dataset.i);b.setAttribute('aria-pressed',String(+b.dataset.i===i));});}
 T.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)zeig(+b.dataset.i);});
 T.bzSchritt=d=>zeig(i+d);
 $('esGo').onclick=()=>{const t=TEILE[i].t;$('bzX').click();setTimeout(()=>openTopic(t),80);};
 zeig(0);
 {const st=(typeof store!=='undefined'&&store)||{};if(st.bau&&st.bau.m==='e'&&window.bzModus)window.bzModus('e');}
})();
