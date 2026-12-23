/* Schritt 3 (Muster aus PASSAGE): Copyright nur auf der Titelseite, rote Scroll-Anzeige */
(function(){var $=function(i){return document.getElementById(i)},SC=$('hscroll'),T=$('p-title'),f=document.querySelector('footer.copy');if(!SC||!T)return;
 function cp(){if(!f)return;var r=T.getBoundingClientRect();f.classList.toggle('cv',r.bottom>innerHeight*.6&&r.top<innerHeight*.4);}
 cp();SC.addEventListener('scroll',cp,{passive:true});addEventListener('resize',cp);[300,1200,2500].forEach(function(ms){setTimeout(cp,ms)});
 /* 12.12.2026: Impressum ist kein Kapitel mehr, sondern ein Knopf auf der Titelseite, der das Info-Fenster öffnet (RAHMEN_DESIGN_GEMEINSAM.md) */
 var ind=document.createElement('i');ind.className='scrR';ind.setAttribute('aria-hidden','true');document.body.appendChild(ind);
 var RR=document.querySelector('.rule.r'),raf=0;
 function pick(){var th=document.getElementById('theo'),tp=document.getElementById('topic');return(tp&&!tp.hidden&&th&&!th.hidden&&th.offsetParent!==null)?th:SC;}
 /* roter Balken nur, wenn die Seite deutlich laenger ist als der Bildschirm (ab 1,5-fach); knapp darueber braucht es ihn nicht */
 function upd(){raf=0;var S=pick(),isT=S!==SC,nav=document.querySelector('nav.tabA'),r=S.getBoundingClientRect(),top=Math.max(r.top,0)+8,
  nh=(!isT&&nav&&!nav.hidden)?nav.offsetHeight:0,bot=Math.min(r.bottom,innerHeight)-nh-8,H=bot-top,t=S.scrollHeight,h=S.clientHeight;
  if(H<40||(isT&&S.querySelector('#llv,#wlv'))||t<=h*1.5||(!isT&&nav&&nav.hidden)){ind.classList.remove('on');return;}
  var th=Math.max(14,Math.min(40,H*h/t)),x=RR?RR.getBoundingClientRect().left-1:innerWidth-9;
  ind.style.height=th+'px';ind.style.left=x+'px';ind.style.top=(top+(S.scrollTop/(t-h))*(H-th))+'px';ind.classList.add('on');}
 var req=function(){if(!raf)raf=requestAnimationFrame(upd);};
 document.addEventListener('scroll',req,{capture:true,passive:true});addEventListener('resize',req);setInterval(req,1000);req();
})();
