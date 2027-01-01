/* 22.12.2026 (Steuart): jedes Kapitel kennt seinen Reiter (g t w z h) für die Kapitelfarbe */
(function(){const K={Grammatik:'g',Tests:'t','Grammatikwörter':'w',Redewendungen:'w',Kurioses:'w',Geschichte:'z',Hilfsmittel:'h'};
 document.querySelectorAll('#hscroll>h2.secH').forEach(h=>{const k=K[(h.dataset.t||h.textContent).trim()];if(k)h.dataset.kk=k;});
})();
