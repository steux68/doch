/* 2605 Kleine Bilder der Gruppen (01.01.2027, Steuart): höchstens fünf Quadrate erklären, worum es geht. Dasselbe Bild steht auf der Grammatik-Seite (2614) & in der Übersicht (2611).
   Satz = Verb an 2 & am Ende · Verbinden = das Wort in der Mitte · Fälle & Zeiten in ihren Farben · Präpositionen = in, auf, unter, neben · Stil = Kasten im Kasten. Immer mit Namen, nie allein. */
window.KBILD=(()=>{
const q=(i,o={})=>`<rect x="${i*26+.5}" y=".5" width="23" height="23" fill="${o.f||'#fff'}" stroke="${o.s||'#8a8a86'}" stroke-width="${o.w||.75}" ${o.d?'stroke-dasharray="1 2"':''}/>`+(o.t?`<text x="${i*26+12}" y="${o.y||17}" text-anchor="middle" font-family="Carlito" font-weight="${o.b||700}" font-size="${o.z||14}" fill="${o.c||'#1a1a1a'}">${o.t}</text>`:'');
const five=f=>[0,1,2,3,4].map(f).join('');
const S=x=>`<svg class="grbild" viewBox="0 0 128 28" aria-hidden="true">${x}</svg>`;
const dot=(i,x,y)=>`<circle cx="${i*26+x}" cy="${y}" r="3.5" fill="#1a1a1a"/>`;
const TF=[SVP,SVP,SVN,SVF,SVF];/* Zeitfarben aus 0650 */
const BI={
 Satz:S(five(i=>q(i,i===1||i===4?{s:'#e30613',w:1.5}:{}))+'<path d="M38 24v3.2h78V24" fill="none" stroke="#e30613" stroke-width="1"/>'),
 Verbinden:S(q(0)+q(1)+q(2,{f:'#1a1a1a',s:'#1a1a1a'})+q(3)+q(4)+'<path d="M50 12h2M76 12h2" stroke="#1a1a1a" stroke-width="1.5"/>'),
 'Nomen & Fälle':S(q(0,{f:'#ededeb',t:'N'})+q(1,{f:'#f0be83',t:'A'})+q(2,{f:'#c3ccfc',t:'D'})+q(3,{f:'#a98ae0',t:'G'})),
 Adjektiv:S(`<rect x=".5" y=".5" width="75" height="23" fill="#fff" stroke="#8a8a86" stroke-width=".75"/><text x="38" y="17" text-anchor="middle" font-family="CarlitoLeicht,Carlito" font-weight="300" font-size="16" fill="#1a1a1a">schön</text>`+q(3,{t:'e',f:'#ebebeb',z:16})),
 'Präpositionen':S(q(0)+dot(0,12,12)+q(1)+'<path d="M26.5 23.5h23" stroke="#1a1a1a" stroke-width="2"/>'+dot(1,12,19)+q(2)+'<path d="M52.5 .9h23" stroke="#1a1a1a" stroke-width="2"/>'+dot(2,12,6)+q(3)+'<path d="M90.5 .5v23" stroke="#1a1a1a" stroke-width="2"/>'+dot(3,18,12)),
 Verb:S(five(i=>q(i,{f:TF[i],s:TF[i]}))+'<path d="M12 12h104" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="1 2"/>'+dot(2,12,12)),
 'Stil · C1':S(q(0)+`<rect x="26.5" y=".5" width="75" height="23" fill="#ebebeb" stroke="#1a1a1a" stroke-width="1"/>`+[0,1,2].map(i=>`<rect x="${31+i*24}" y="5" width="14" height="14" fill="#fff" stroke="#8a8a86" stroke-width=".75"/>`).join('')+q(4)),
 'Wort & Schrift':S([...'Wort,'].map((c,i)=>`<rect x="${i*23+.5}" y=".5" width="23" height="23" fill="${i===4?'#ebebeb':'#fff'}" stroke="#8a8a86" stroke-width=".75"/><text x="${i*23+12}" y="17" text-anchor="middle" font-family="Carlito" font-weight="${i===4?700:400}" font-size="16">${c}</text>`).join('')),
 Tests:S(five(i=>q(i,i===4?{d:1}:i===2?{s:'#e30613',t:'✕',c:'#e30613'}:{f:'#ebebeb',s:'#ebebeb',t:'✓'}))),
 Hilfsmittel:S([0,1,2].map(i=>q(i,{t:'↗',z:16,b:400})).join('')),
 Zitate:S(q(0,{t:'„',z:22,y:17})+q(1,{f:'#ebebeb',s:'#ebebeb'})+q(2,{f:'#ebebeb',s:'#ebebeb'})+q(3,{f:'#ebebeb',s:'#ebebeb'})+q(4,{t:'“',z:22,y:23})),
 Geschichte:S('<path d="M0 12h128" stroke="#1a1a1a" stroke-width="1"/>'+[[0,0],[1,13],[2,0],[3,13],[4,0]].map(([i,y])=>`<rect x="${i*26+6}" y="${y+.5}" width="11" height="11" fill="${i===2?'#3a3c37':'#fff'}" stroke="#3a3c37" stroke-width=".75"/>`).join('')),
 'Wörter':S(q(0,{d:1})+q(1,{d:1})+'<path d="M55 12h17m-5-5 5 5-5 5" fill="none" stroke="#1a1a1a" stroke-width="1.5"/>'+q(3,{f:'#ebebeb',s:'#1a1a1a'})+q(4,{f:'#ebebeb',s:'#1a1a1a'})),
};

BI['Mein Ziel']=S([0,1,2,3,4].map(i=>q(i,i===4?{f:'#1a1a1a',s:'#1a1a1a'}:{d:1})).join('')+'<path d="M12 12h88" stroke="#1a1a1a" stroke-width="1" stroke-dasharray="1 2"/>'+dot(0,12,12));
return BI;})();
