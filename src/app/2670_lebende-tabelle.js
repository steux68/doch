/* Lebende Tabelle (28.12.2026, Steuart: „Yes, push it“). Artikel, Adjektivendungen & Relativpronomen in Lernen.
   Ein Gedanke: Die 16 Quadrate stehen still, nur die Wörter wechseln. Reiter wählen die Wörter, ein Quadrat zeigt seinen Satz.
   w = 16 Felder „Stamm|Endung“ (Nom, Akk, Dat, Gen je mask., neutr., fem., Plural), s(r,c) = [davor, danach], f = Frage je Fall.
   Klasse heißt ltab, nicht lt: .lt sind die hellen Länder der Karte. Zurück: beide Teile 2670 aus teile.json nehmen (Branch vor-lebende-tabelle) */
(function(){
 const FN=['Nom','Akk','Dat','Gen'],FK=['nom','akk','dat','gen'],FRAGE=['Wer? · Nominativ','Wen? · Akkusativ','Wem? · Dativ','Wessen? · Genitiv'],GE=['maskulin','neutral','feminin','Plural'];
 const zeilen=t=>t.trim().split('/').map(z=>z.trim().split(/\s+/));
 /* ---- Artikel ---- */
 const LEUTE=[['Mann','Kind','Frau','Kinder'],['Mann','Kind','Frau','Kinder'],['Mann','Kind','Frau','Kinder<b>n</b>'],['Mann<b>es</b>','Kind<b>es</b>','Frau','Kinder']];
 const satzL=(r,c)=>[['','Ich sehe ','Ich helfe ',c===3?'die Namen ':'der Name '][r],' '+LEUTE[r][c]+(r===0?(c===3?' sind hier.':' ist hier.'):r===3?'':'.')];
 const ohnePl=['Kinder sind hier.','Ich sehe Kinder.','Ich helfe Kinder<b>n</b>.','die Namen von Kinder<b>n</b>'];
 /* ---- Adjektiv ---- */
 const BAU=[['Plan','Haus','Brücke','Pläne'],['Plan','Haus','Brücke','Pläne'],['Plan','Haus','Brücke','Pläne<b>n</b>'],['Plan<b>s</b>','Haus<b>es</b>','Brücke','Pläne']];
 const vor=A=>(r,c)=>[['','Ich sehe ','mit ','wegen '][r]+A[r][c]+' ',' '+BAU[r][c]+(r===0?(c===3?' sind gut.':' ist gut.'):r===1?'.':'')];
 const ART=zeilen('der das die die / den das die die / dem dem der den / des des der der'),EIN=zeilen('ein ein eine meine / einen ein eine meine / einem einem einer meinen / eines eines einer meiner');
 const ESSEN=[['Kaffee','Brot','Milch','Äpfel'],['Kaffee','Brot','Milch','Äpfel'],['Kaffee','Brot','Milch','Äpfel<b>n</b>'],['Kaffee<b>s</b>','Brot<b>es</b>','Milch','Äpfel']];
 const satzE=(r,c)=>[[c===3?'Das sind ':'Das ist ','Ich mag ','mit ','der Duft '][r],' '+ESSEN[r][c]+(r<2?'.':'')];
 const end=(k,stamm)=>ADJ_T[k].map(z=>z.map(e=>stamm+'|'+e));
 /* ---- Relativ ---- */
 const wer=['der Mann, ','das Kind, ','die Frau, ','die Kinder, '],satzR=(r,c)=>[wer[c],[c===3?' hier sind':' hier ist',' ich sehe',' ich helfe',' Namen ich kenne'][r]];
 const DER=zeilen('d|er d|as d|ie d|ie / d|en d|as d|ie d|ie / d|em d|em d|er d|en / d|es d|es d|er d|er');
 const T={
  art:{start:0,feld:[1,0],reiter:[
   {l:'der',w:DER,plusn:1,s:satzL,tx:'Jeder Artikel in einer Zeichnung',gt:'Nur das Maskulinum ändert sich im Akkusativ: der → den. Sonst sind Nominativ & Akkusativ gleich.'},
   {l:'ein',w:zeilen('ein| ein| ein|e – / ein|en ein| ein|e – / ein|em ein|em ein|er – / ein|es ein|es ein|er –'),leer:ohnePl,leerT:'ein hat keinen Plural',s:satzL,tx:'ein: dieselben Endungen',gt:'An drei Stellen keine Endung: ein Mann, ein Kind, ein Kind (Akk). Sonst endet es wie der, die, das.'},
   {l:'mein',w:zeilen('mein| mein| mein|e mein|e / mein|en mein| mein|e mein|e / mein|em mein|em mein|er mein|en / mein|es mein|es mein|er mein|er'),plusn:0,s:satzL,tx:'mein & kein gehen wie ein',gt:'Dazu dein, sein, ihr, unser, euer. Mit ihnen gibt es auch einen Plural: meine Kinder, keine Kinder.'}]},
  adj:{start:0,feld:[1,0],nurEndung:1,reiter:[
   {l:'nach der',f:['Was? · Nominativ','Was? · Akkusativ','mit + Dativ','wegen + Genitiv'],w:end('best','neu'),s:vor(ART),tx:'Nach der, die, das: nur <span class="ganz">-e</span> oder <span class="ganz">-en</span>',gt:'An fünf Stellen -e: Nominativ Singular & Akkusativ neutral, feminin. Überall sonst -en.'},
   {l:'nach ein',f:['Was? · Nominativ','Was? · Akkusativ','mit + Dativ','wegen + Genitiv'],w:end('unb','neu'),s:vor(EIN),tx:'Nach ein, kein, mein: Das Adjektiv zeigt das Genus',gt:'ein hat an drei Stellen keine Endung. Dort übernimmt sie das Adjektiv: -er, -es. Sonst -e oder -en wie vorher.'},
   {l:'ohne Artikel',f:['Was? · Nominativ','Was? · Akkusativ','mit + Dativ','Wessen? · Genitiv'],w:end('ohne','frisch'),s:satzE,tx:'Ohne Artikel: Das Adjektiv übernimmt die Aufgabe des Artikels',gt:'Die Endungen kopieren der, das, die, dem: -er, -es, -e, -em. Ausnahme: Genitiv maskulin & Neutrum -en.'}]},
  rel:{start:1,feld:[2,3],reiter:[
   {l:'Artikel',w:DER,plusn:1,s:satzL,tx:'Der Artikel, zum Vergleich',gt:'Tippe auf „Relativpronomen“ & schau, welche Felder sich bewegen.'},
   {l:'Relativpronomen',w:zeilen('d|er d|as d|ie d|ie / d|en d|as d|ie d|ie / d|em d|em d|er d|enen / d|essen d|essen d|eren d|eren'),s:satzR,tx:'Fast gleich wie der, die, das',gt:'Neu sind nur <b>denen</b> (Dativ Plural) & <b>dessen / deren</b> (Genitiv).'}]}};
 const Z={};Object.keys(T).forEach(k=>Z[k]={t:T[k].start,r:T[k].feld[0],c:T[k].feld[1]});
 const teil=w=>w.split('|'),ganz=w=>w.replace('|','');
 function feld(k,r,c){const x=T[k].reiter[Z[k].t],w=x.w[r][c];if(w==='–')return '–';const [a,b]=teil(w);
  return T[k].nurEndung?(b==='en'?'-en':'<b>-'+b+'</b>'):a+(b?'<b>'+b+'</b>':'')+(x.plusn&&r===2&&c===3?'<small>+n</small>':'');}
 function satz(k){const z=Z[k],x=T[k].reiter[z.t],w=x.w[z.r][z.c];
  if(w==='–')return '<p class="ltabS">'+x.leer[z.r]+'</p><p class="ltabF">'+x.leerT+'</p>';
  let [a,b]=teil(w);const [v,n]=x.s(z.r,z.c);let vv=v;if(z.r===0&&k!=='rel'){if(v)vv=v[0].toUpperCase()+v.slice(1);else a=a[0].toUpperCase()+a.slice(1);}
  if(k==='rel'&&x.s===satzL&&z.r===0&&!v)a=a[0].toUpperCase()+a.slice(1);
  return '<p class="ltabS">'+vv+'<span class="ltabW '+FK[z.r]+'">'+a+(b?'<b>'+b+'</b>':'')+'</span>'+n+'</p><p class="ltabF">'+(x.f||FRAGE)[z.r]+' · '+GE[z.c]+'</p>';}
 const leise=(k,r,c)=>T[k].nurEndung&&teil(T[k].reiter[Z[k].t].w[r][c])[1]==='en'||T[k].reiter[Z[k].t].w[r][c]==='–';
 const name=(k,r,c)=>{const w=T[k].reiter[Z[k].t].w[r][c];return FN[r]+' '+GE[c]+': '+(w==='–'?'kein Wort':ganz(w));};
 function html(k){const z=Z[k];return '<div class="ltab" data-ltab="'+k+'"><div class="svg svtg ltabT" role="group" aria-label="Wörter wählen">'+T[k].reiter.map((x,i)=>'<button type="button" class="svb svo'+(i===z.t?' on':'')+'" aria-pressed="'+(i===z.t)+'" data-i="'+i+'">'+x.l+'</button>').join('')+'</div>'+
  '<div class="box"><span class="bh"></span>'+['mask.','neutr.','fem.','Plural'].map(x=>'<span class="bh">'+x+'</span>').join('')+FN.map((f,r)=>'<span class="bl">'+f+'</span>'+[0,1,2,3].map(c=>'<button type="button" class="c '+FK[r]+(leise(k,r,c)?' leise':'')+(r===z.r&&c===z.c?' sel':'')+'" aria-pressed="'+(r===z.r&&c===z.c)+'" aria-label="'+name(k,r,c)+'" data-f="'+r+c+'"><span>'+feld(k,r,c)+'</span></button>').join('')).join('')+'</div>'+
  '<div class="ltabU" aria-live="polite" aria-atomic="true">'+satz(k)+'</div></div>';}
 /* Karten: eine Tabelle statt mehrerer */
 const karte={};
 function setze(L,b,k,weg){const i=L.findIndex(c=>c.b===b);if(i<0){console.warn('tabelle: Karte fehlt',b);return;}
  const c=L[i];karte[k]=c;c.b=({art:'Artikel',adj:'Endungen',rel:'Formen'})[k];Object.defineProperty(c,'st',{get:()=>html(k),configurable:true});
  ['tx','gt'].forEach(f=>Object.defineProperty(c,f,{get:()=>T[k].reiter[Z[k].t][f],configurable:true}));
  weg.forEach(w=>{const j=L.findIndex(x=>x.b===w);if(j>=0)L.splice(j,1);else console.warn('tabelle: Karte fehlt',w);});}
 setze(FALL_CARDS,'Überblick','art',['ein · kein']);setze(ADJ_CARDS,'der · die · das','adj',['ein · kein · mein','ohne Artikel']);setze(GT.rel.cards,'Formen','rel',[]);
 /* alt = Felder vor dem Wechsel. Nicht mit innerHTML vergleichen: 2360_leicht.js hängt dort Klassen an */
 function feldern(e,k,neu,alt){e.querySelectorAll('.c').forEach((b,n)=>{const r=+b.dataset.f[0],c=+b.dataset.f[1],an=r===Z[k].r&&c===Z[k].c,h=feld(k,r,c),s=b.firstElementChild;
   b.classList.toggle('sel',an);b.setAttribute('aria-pressed',an);
   if(neu&&alt[n]!==h){s.innerHTML=h;b.classList.toggle('leise',!!leise(k,r,c));b.setAttribute('aria-label',name(k,r,c));s.classList.remove('neu');void s.offsetWidth;s.classList.add('neu');}else if(neu)s.classList.remove('neu');});
  e.querySelector('.ltabU').innerHTML=satz(k);}
 document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('.ltab button');if(!b)return;const e=b.closest('.ltab'),k=e.dataset.ltab;
  if(b.dataset.f){Z[k].r=+b.dataset.f[0];Z[k].c=+b.dataset.f[1];feldern(e,k,false);return;}
  const i=+b.dataset.i;if(i===Z[k].t)return;const alt=[...e.querySelectorAll('.c')].map(x=>feld(k,+x.dataset.f[0],+x.dataset.f[1]));Z[k].t=i;e.querySelectorAll('.ltabT button').forEach((x,j)=>{x.classList.toggle('on',j===i);x.setAttribute('aria-pressed',j===i);});
  feldern(e,k,true,alt);const x=T[k].reiter[i],tx=document.getElementById('tx'),gt=document.getElementById('gt');if(tx)tx.innerHTML=x.tx;if(gt)gt.innerHTML=x.gt;});
})();
