/* 21.12.2026 (PROBE): Nummern der Titelseite an die Kapitel (Pins in 1170_stack3-pins.js) & Nordpfeil für „nach oben“ */
(function(){const NR={Grammatik:'01',Tests:'02','Grammatikwörter':'03',Redewendungen:'B',Geschichte:'04',Hilfsmittel:'05'};
 document.querySelectorAll('#hscroll>h2.secH').forEach(h=>{const n=NR[(h.dataset.t||h.textContent).trim()];if(n)h.dataset.nr=n;});
 const s=document.querySelector('#toTop svg');if(s){s.setAttribute('viewBox','0 0 34 34');s.innerHTML='<circle class="nk" cx="17" cy="17" r="15.5"/><path class="nd" d="M17 5L25 26L17 21Z"/><path class="nk" d="M17 5L9 26L17 21Z"/>';}
})();
