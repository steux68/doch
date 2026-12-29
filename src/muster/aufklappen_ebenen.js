/* 29.12. Kartenliste in Lernen (2692) */
if(window.AppBack)AppBack.add({open:function(){return !!window.klOffen&&klOffen();},close:function(){klZu();}});
/* 23.12. Seitenmenü (2561): oberste Ebene, vor Mein Ziel */
if(window.AppBack)AppBack.add({open:function(){return !!window.bmAuf&&bmAuf();},close:function(){bmZu();}});
/* 18.12. Mein Ziel (2471) bei der Zurück-Taste anmelden: vor common-wire (1840), damit es die oberste Ebene ist. Plan = 1, Auswahl über dem Plan = 2. */
[2,1].forEach(function(n){if(window.AppBack)AppBack.add({open:function(){return !!window.mzTief&&mzTief()>=n;},close:function(){mzZu();}});});

/* 30.12. Probe: offene Theorie-Zeile (aufklappen.js), Zurück klappt sie zuerst zu */
if(window.AppBack)AppBack.add({open:function(){return !!window.akOffen&&akOffen();},close:function(){akZu();}});
