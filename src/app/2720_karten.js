/* 01.01.2027 Karten: merkt an <html>, ob die Startseite im Studieren offen ist (weiße Karten mit Schatten; Stil in 2720_karten.css) */
(function(){const h=document.documentElement,s=document.getElementById('home');if(!s)return;
 const m=()=>{const an=!s.hidden&&!h.classList.contains('zit');if(h.classList.contains('kheim')!==an)h.classList.toggle('kheim',an);if(h.classList.contains('kart')===s.hidden)h.classList.toggle('kart',!s.hidden);/* kart: auch im Staunen */};
 new MutationObserver(m).observe(s,{attributes:true,attributeFilter:['hidden']});new MutationObserver(m).observe(h,{attributes:true,attributeFilter:['class']});
 m();dispatchEvent(new Event('resize'));
})();
/* Kante über der unteren Leiste (01.01.2027): liegt dort gerade die Lücke zwischen zwei Karten, verschwindet sie; --kl & --kr sind die Kartenränder, von der Leiste aus gemessen */
(function(){const n=document.querySelector("nav.tabA"),r=e=>e.getBoundingClientRect();if(!n)return;let w=0;
 const karten=()=>{if(document.documentElement.classList.contains("zit"))return ["stnT","p-quotes"].map(i=>r(document.getElementById(i))).map(b=>[b.top,b.bottom,b.left,b.right]);
  const S=document.getElementById("hscroll"),K=[],t=r(document.getElementById("p-title")),z=document.getElementById("szC");K.push([t.top+12,t.bottom,t.left,t.right]);if(z){const b=r(z);K.push([b.top-18,b.top+78]);}
  S.querySelectorAll(":scope>h2.secH").forEach(h=>{const s=h.nextElementSibling;if(h.offsetHeight&&s)K.push([r(h).top,r(s).bottom]);});return K;};
 const pruef=()=>{w=0;if(n.hidden||!(document.documentElement.classList.contains("kart")))return;const N=r(n),K=karten(),y=N.top-4;if(!N.height||!K.length)return;
  n.style.setProperty("--kl",K[0][2]-N.left+"px");n.style.setProperty("--kr",N.right-K[0][3]+"px");n.classList.toggle("luecke",!K.some(k=>y>k[0]&&y<=k[1]+1));};
 const bald=()=>{if(!w)w=requestAnimationFrame(pruef);};
 document.getElementById("hscroll").addEventListener("scroll",bald,{passive:true});addEventListener("resize",bald);new MutationObserver(bald).observe(n,{attributes:true,attributeFilter:["hidden"]});new MutationObserver(bald).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
 [0,400,1500].forEach(t=>setTimeout(bald,t));
})();
