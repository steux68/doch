/* 13.12. Bausteine, Modul TeKaMoLo: Angaben in die vier Felder des Mittelfelds legen (Te wann · Ka warum · Mo wie · Lo wo).
   Steine mit gestrichelter Linie (Angaben), keine neuen Farben. Tippe einen Stein an, dann ein Feld. Prüfen per Knopf. */
(function(){
 const P=document.getElementById('p-bau'),sw=P&&P.querySelector('.bzmod');if(!P||!sw||document.getElementById('bzTkml'))return;
 const $=id=>document.getElementById(id);
 const E=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const TB=document.createElement('button');TB.type='button';TB.className='svb svo fr';TB.setAttribute('role','tab');sw.style.setProperty('--n',4);TB.dataset.m='t';TB.textContent='TeKaMoLo';sw.appendChild(TB);
 const T=document.createElement('div');T.id='bzTkml';T.dataset.mod='t';T.hidden=true;(P.querySelector('[data-mod="z"]')||P.querySelector('[data-mod="f"]')).after(T);
 let st=(typeof store!=='undefined'&&store)||{};
 const FN=[['te','Te · wann'],['ka','Ka · warum'],['mo','Mo · wie'],['lo','Lo · wo']];
 const FR={te:'wann?',ka:'warum?',mo:'wie?',lo:'wo? / wohin?'};
 /* c = Satzanfang (Vorfeld + Platz 2), a = Angaben in der richtigen Reihenfolge [Feld, Text] */
 const S=[
  {c:'Der Reiter reitet',a:[['te','heute'],['ka','wegen des Regens'],['mo','langsam'],['lo','in der Halle']]},
  {c:'Wir fahren',a:[['te','morgen'],['ka','wegen der Arbeit'],['mo','mit dem Zug'],['lo','nach Wien']]},
  {c:'Sie wartet',a:[['te','seit einer Stunde'],['mo','ungeduldig'],['lo','am Bahnhof']]},
  {c:'Er arbeitet',a:[['te','heute'],['ka','wegen der Prüfung'],['mo','konzentriert'],['lo','in der Bibliothek']]},
  {c:'Ich lese',a:[['te','jeden Abend'],['mo','gern'],['lo','im Bett']]},
  {c:'Die Kinder spielen',a:[['te','am Nachmittag'],['ka','wegen des Wetters'],['lo','drinnen']]},
  {c:'Das Pferd steht',a:[['te','seit gestern'],['mo','ruhig'],['lo','auf der Weide']]},
  {c:'Wir treffen uns',a:[['te','morgen'],['mo','mit großer Freude'],['lo','vor dem Kino']]}];
 let si=Math.min(S.length-1,Math.max(0,+(st.bau&&st.bau.t)||0)),F,sel,done,ERR,ST;
 T.innerHTML='<div class="bzk"><span class="bzst" id="tkSt">Reihenfolge der Angaben</span><span class="bzn" id="tkN"></span></div>'+
  '<div class="bzl">Der Satz</div><p class="zzt" id="tkC"></p><div class="bzr" id="tkR"></div>'+
  '<div class="bzl">Steine</div><div class="bzt" id="tkTr"></div>'+
  '<p class="bzm" id="tkMsg" aria-live="polite"></p>'+
  '<div class="bza"><button type="button" class="bzb" id="tkP">Prüfen</button></div>'+
  '<p class="bzd" id="tkD" hidden></p>'+
  '<div class="bza" id="tkA" hidden><button type="button" class="bzb" id="tkW">Nächster Satz →</button></div>';
 const mix=a=>{/* feste Mischung ohne Zufall: Reihenfolge 2,0,3,1 …; nie schon richtig */ const o=a.map((x,i)=>i),r=[];let k=1;while(o.length){k=(k+2)%o.length;r.push(o.splice(k,1)[0]);}
  if(r.every((v,i)=>v===i)&&r.length>1)r.reverse();return r;};
 function msg(t){$('tkMsg').textContent=t;}
 function load(){const s=S[si];ST=mix(s.a).map(i=>({id:'t'+i,f:s.a[i][0],t:s.a[i][1]}));F={te:null,ka:null,mo:null,lo:null};sel=null;done=false;ERR={};
  $('tkN').textContent='Satz '+(si+1)+' / '+S.length;$('tkC').textContent=s.c+' …';
  msg('Tippe einen Stein an, dann ein Feld. Reihenfolge: Te wann → Ka warum → Mo wie → Lo wo.');
  try{st.bau=st.bau||{};st.bau.t=si;if(typeof save==='function')save();}catch(e){}render();}
 const stn=id=>ST.find(x=>x.id===id);
 function put(f){if(!sel)return;for(const k in F)if(F[k]===sel)F[k]=null;
  if(F[f])F[f]=null;F[f]=sel;sel=null;ERR={};done=false;msg('Gelegt. Wenn alle Steine liegen: Prüfen.');render();}
 function stone(o,inField){const b=document.createElement('button');b.type='button';b.dataset.id=o.id;
  b.className='bzs ang'+(sel===o.id?' sel':'')+(ERR[o.id]?' err':'');b.textContent=o.t;b.setAttribute('aria-label',o.t+', Angabe');
  b.onclick=e=>{e.stopPropagation();
   if(inField){if(sel&&sel!==o.id){const f=Object.keys(F).find(k=>F[k]===o.id);put(f);return;}
    for(const k in F)if(F[k]===o.id)F[k]=null;sel=null;ERR={};done=false;msg('Zurück zu den Steinen.');render();return;}
   sel=sel===o.id?null:o.id;if(sel)msg('„'+o.t+'“ – in welches Feld?');else msg('Tippe einen Stein an, dann ein Feld.');render();};return b;}
 function render(){const R=$('tkR');R.innerHTML='';
  FN.forEach(([f,lb])=>{const d=document.createElement('div');d.className='bzf mf'+(sel?' hot':'');d.dataset.f=f;d.innerHTML='<span class="lb">'+lb+'</span>';
   if(F[f])d.appendChild(stone(stn(F[f]),true));
   d.onclick=()=>{if(sel)put(f);};
   if(sel){d.setAttribute('role','button');d.tabIndex=0;d.setAttribute('aria-label','Hierhin: '+lb);d.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();put(f);}};}
   R.appendChild(d);});
  const Tr=$('tkTr');Tr.innerHTML='';ST.forEach(o=>{if(!Object.values(F).includes(o.id))Tr.appendChild(stone(o,false));});
  $('tkD').hidden=!done;$('tkA').hidden=!done;$('tkP').hidden=done;
  if(done)$('tkD').textContent=S[si].c+' '+S[si].a.map(x=>x[1]).join(' ')+'.';}
 function pruef(){ERR={};const out=[];
  const lose=ST.filter(o=>!Object.values(F).includes(o.id));
  if(lose.length)return ['Es liegen noch Steine unten. Lege jeden Stein in ein Feld.'];
  ST.forEach(o=>{const f=Object.keys(F).find(k=>F[k]===o.id);if(f!==o.f){ERR[o.id]=1;
   const nm=FN.find(x=>x[0]===o.f)[1].split(' · ')[0];
   out.push('„'+o.t+'“ antwortet auf „'+FR[o.f]+'“ – das ist '+nm+'.');}});
  return out;}
 $('tkP').onclick=()=>{const e=pruef();done=!e.length;
  msg(done?'Richtig! Te wann → Ka warum → Mo wie → Lo wo.':(e.length>1?e.length+' Fehler. ':'')+e[0]);render();};
 $('tkW').onclick=()=>{si=(si+1)%S.length;load();};T.bzSchritt=d=>{si=(si+d+S.length)%S.length;load();};
 T._tk={S,FN};/* für tests/ */
 load();
 if(st.bau&&st.bau.m==='t'&&window.bzModus)window.bzModus('t');
})();
