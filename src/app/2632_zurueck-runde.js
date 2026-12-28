/* Zurück zur Runde (28.12.2026): „Regel →“ behält die Runde; ein Knopf führt an dieselbe Stelle zurück. */
(function(){
 const B=document.createElement('button');B.type='button';B.id='rzB';B.innerHTML='<span>← Zurück zur Runde</span><small></small>';document.body.appendChild(B);
 let alt=null;
 const zeig=ja=>{B.classList.toggle('da',ja);document.documentElement.classList.toggle('rzan',ja);};
 const weg=()=>{alt=null;zeig(false);};
 document.addEventListener('click',e=>{
   const t=e.target.closest&&e.target.closest('#nf .wxl,#gt .ah-r,#sxRows .sx-reg button,.erg [data-a=r]');
   if(!t||typeof MC==='undefined'||!MC||MC.t!==T||mode!=='game')return;
   const res=!!document.querySelector('#stage .erg'),fertig=document.getElementById('stage').classList.contains('res');
   if(fertig&&!res)return;
   alt={t:T,mc:MC,res};},true);
 const s0=setMode;setMode=function(m){
   const x=s0.apply(this,arguments);
   if(!alt)return x;
   if(alt.t!==T){weg();return x;}
   if(m!=='game'){B.lastChild.textContent=alt.res?'Ergebnis':'Frage '+(alt.mc.i+1)+' von '+alt.mc.list.length;zeig(true);return x;}
   const a=alt,war=a.mc.done;weg();MC=a.mc;
   if(!a.res&&war&&MC.i<MC.list.length-1){MC.i++;mcRender();return x;}
   mcRender();
   if(a.res){MC.done=true;document.getElementById('stage').classList.add('res');ergZeigen();}
   else if(war){MC.done=true;mcNext();}
   return x;};
 B.onclick=()=>setMode('game');
 const g0=goHome;goHome=function(){weg();return g0.apply(this,arguments);};
 const o0=openTopic;openTopic=function(){weg();return o0.apply(this,arguments);};
})();
