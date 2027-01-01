/* 01.01.2027 Karten: merkt an <html>, ob die Startseite im Studieren offen ist (grauer Grund, weiße Karten; Stil in 2720_karten.css) */
(function(){const h=document.documentElement,s=document.getElementById('home');if(!s)return;
 const m=()=>{const an=!s.hidden&&!h.classList.contains('zit');if(h.classList.contains('kheim')!==an)h.classList.toggle('kheim',an);};
 new MutationObserver(m).observe(s,{attributes:true,attributeFilter:['hidden']});new MutationObserver(m).observe(h,{attributes:true,attributeFilter:['class']});
 m();dispatchEvent(new Event('resize'));
})();
