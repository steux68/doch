/* 08.12. Artikel-Spiel im Stil der Sehen-Seite: merkt sich das offene Thema als data-topic an .app (nur für die Gestaltung). */
(function(){
 if(typeof openTopic!=='function')return;
 const app=document.querySelector('.app');if(!app)return;
 const o=openTopic;openTopic=function(t){app.dataset.topic=t;return o.apply(this,arguments);};
 if(typeof goHome==='function'){const g=goHome;goHome=function(){delete app.dataset.topic;return g.apply(this,arguments);};}
})();
