/* Weg (Probe) bei der Zurück-Taste anmelden: oberste Ebene */
[2,1].forEach(function(n){if(window.AppBack)AppBack.add({open:function(){return !!window.wgTief&&wgTief()>=n;},close:function(){wgZu();}});});
/* 23.12. Seitenmenü (2561): oberste Ebene, vor Mein Ziel */
if(window.AppBack)AppBack.add({open:function(){return !!window.bmAuf&&bmAuf();},close:function(){bmZu();}});
/* 18.12. Mein Ziel (2471) bei der Zurück-Taste anmelden: vor common-wire (1840), damit es die oberste Ebene ist. Plan = 1, Auswahl über dem Plan = 2. */
[2,1].forEach(function(n){if(window.AppBack)AppBack.add({open:function(){return !!window.mzTief&&mzTief()>=n;},close:function(){mzZu();}});});
