/* Testseite „zwei“ (01.01.2027): Kopie von 1835 mit Änderungen für hohe Spalten & zwei Seiten. Die App benutzt das Original. */
/* 29.12. Kartenliste in Lernen (2692) */
/* Wortkarte (2697) liegt über allem: Zurück schließt sie zuerst */
if(window.AppBack)AppBack.add({open:function(){return !!window.wkOffen&&wkOffen();},close:function(){wkZu();}});
if(window.AppBack)AppBack.add({open:function(){return !!window.klOffen&&klOffen();},close:function(){klZu();}});
/* Testseite: Themenkarte über den Spalten schließt zuerst */
if(window.AppBack)AppBack.add({open:function(){return !!window.zwKarte&&zwKarte();},close:function(){zwKarteZu();}});
/* 23.12. Seitenmenü (2561): oberste Ebene, vor Mein Ziel */
if(window.AppBack)AppBack.add({open:function(){return !!window.bmAuf&&bmAuf();},close:function(){bmZu();}});
/* 18.12. Mein Ziel (2471) bei der Zurück-Taste anmelden: vor common-wire (1840), damit es die oberste Ebene ist. Plan = 1, Auswahl über dem Plan = 2. */
[2,1].forEach(function(n){if(window.AppBack)AppBack.add({open:function(){return !!window.mzTief&&mzTief()>=n;},close:function(){mzZu();}});});
/* 30.12. Offene Theorie-Zeile (2695): Zurück klappt sie zuerst zu */
if(window.AppBack)AppBack.add({open:function(){return !!window.akOffen&&akOffen();},close:function(){akZu();}});
