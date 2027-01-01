(function(){
var TL=["#e3d8c8","#d3def0","#eaffae","#fffbd6"];
var D={
t:{n:"Zeitformen",o1:["lernen","gehen"],ab:["Plusq.","Prät.","Perf.","Präs.","Fut I","Fut II"],i0:3,
 bands:[["Vergangenheit",3,"#e3d8c8"],["Jetzt",1,"#eaffae"],["Zukunft",2,"#a9d3f0"]],
 nm:["Plusquamperfekt","Präteritum","Perfekt","Präsens","Futur I","Futur II"],
 st:["Vorvergangenheit","Vergangenheit","Vergangenheit","Gegenwart","Zukunft","Zukunft"],
 S:[
 [[[["Davor","t"],["hatte","v"],["ich","t"],["gelernt","e"]],[["Nachdem ich","t"],["gelernt","e"],["hatte","v"],[", ","t"],["ging","v"],["ich spazieren.","t"]]],
  [[["Davor","t"],["war","v"],["ich","t"],["gegangen","e"]],[["Nachdem sie","t"],["gegangen","e"],["war","v"],[", ","t"],["war","v"],["es still.","t"]]]],
 [[[["Damals","t"],["lernte","v"],["ich","t"]],[["Als ich jung","t"],["war","v"],[", ","t"],["lernte","v"],["ich jeden Abend.","t"]]],
  [[["Damals","t"],["ging","v"],["ich","t"]],[["Als es dunkel","t"],["wurde","v"],[", ","t"],["ging","v"],["ich nach Hause.","t"]]]],
 [[[["Gestern","t"],["habe","v"],["ich","t"],["gelernt","e"]],[["Obwohl ich müde","t"],["war","v"],[", ","t"],["habe","v"],["ich gestern lange","t"],["gelernt","e"],[".","t"]]],
  [[["Gestern","t"],["bin","v"],["ich","t"],["gegangen","e"]],[["Weil es","t"],["regnete","v"],[", ","t"],["bin","v"],["ich früh nach Hause","t"],["gegangen","e"],[".","t"]]]],
 [[[["Jetzt","t"],["lerne","v"],["ich","t"]],[["Weil morgen die Prüfung","t"],["ist","v"],[", ","t"],["lerne","v"],["ich jetzt.","t"]]],
  [[["Jetzt","t"],["gehe","v"],["ich","t"]],[["Wenn es","t"],["regnet","v"],[", ","t"],["gehe","v"],["ich nicht spazieren.","t"]]]],
 [[[["Morgen","t"],["werde","v"],["ich","t"],["lernen","e"]],[["Wenn ich Zeit","t"],["habe","v"],[", ","t"],["werde","v"],["ich morgen","t"],["lernen","e"],[".","t"]]],
  [[["Morgen","t"],["werde","v"],["ich","t"],["gehen","e"]],[["Wenn du","t"],["willst","v"],[", ","t"],["werde","v"],["ich mit dir","t"],["gehen","e"],[".","t"]]]],
 [[[["Bis Montag","t"],["werde","v"],["ich","t"],["gelernt haben","e"]],[["Bis die Prüfung","t"],["beginnt","v"],[", ","t"],["werde","v"],["ich alles","t"],["gelernt haben","e"],[".","t"]]],
  [[["Bis Montag","t"],["werde","v"],["ich","t"],["gegangen sein","e"]],[["Bis du","t"],["ankommst","v"],[", ","t"],["werde","v"],["ich schon","t"],["gegangen sein","e"],[".","t"]]]]],
 I:[["hatte / war + Partizip II","Vor einem anderen vergangenen Ereignis","nachdem, bevor, bereits"],["Stamm + -te oder neuer Vokal","Erzählungen, Berichte; war, hatte, konnte","damals, früher, als"],["habe / bin + Partizip II","Gesprochene Vergangenheit, Briefe, E-Mails","gestern, schon, gerade"],["Stamm + Endung","Jetzt, immer, geplante Zukunft","jetzt, heute, immer"],["werde + Infinitiv","Pläne, Prognosen, eine Vermutung über jetzt","bald, wohl"],["werde + Partizip II + haben / sein","Bis zu einem künftigen Zeitpunkt abgeschlossen; Vermutung über die Vergangenheit","bis morgen, sicher"]],
 L:["Bildung","Gebrauch","Signale"],leg:"Grün: konjugiertes Verb · Gelb: Rest des Verbs"},
k:{n:"Fälle",o1:["der Mann","die Frau","das Kind","die Kinder","der Student"],ab:["Nom","Akk","Dat","Gen"],i0:1,
 bands:[["Wer?",1,"#ededeb"],["Wen?",1,"#f0be83"],["Wem?",1,"#c3ccfc"],["Wessen?",1,"#a98ae0"]],
 nm:["Nominativ","Akkusativ","Dativ","Genitiv"],st:["Wer oder was?","Wen oder was?","Wem?","Wessen?"],
 F:[["der Mann","den Mann","dem Mann","des Mannes"],["die Frau","die Frau","der Frau","der Frau"],["das Kind","das Kind","dem Kind","des Kindes"],["die Kinder","die Kinder","den Kindern","der Kinder"],["der Student","den Studenten","dem Studenten","des Studenten"]],
 I:["Subjekt: wer es tut. Auch nach sein.","Direktes Objekt: sehen, finden, kaufen. Auch nach für, durch, ohne.","Indirektes Objekt: helfen, danken, gehören. Auch nach mit, bei, nach.","Zugehörigkeit: das Auto des Mannes. Auch nach wegen, trotz, während."],
 leg:"Der Artikel (und das Nomen) ändert sich mit dem Fall."}};
function cap(x){return x.charAt(0).toUpperCase()+x.slice(1)}
function parts(k,i,v,l){
 if(k==="t")return D.t.S[i][v][l];
 var f=D.k.F[v][i],pl=v==3;
 if(!l){if(i==0)return [[cap(f),"n0"],[pl?"kommen.":"kommt.","t"]];if(i==1)return [["Ich sehe","t"],[f,"n1"],[".","t"]];if(i==2)return [["Ich helfe","t"],[f,"n2"],[".","t"]];return [["Das ist das Auto","t"],[f,"n3"],[".","t"]];}
 if(i==0)return [["Ich weiß, dass","t"],[f,"n0"],[pl?"kommen.":"kommt.","t"]];
 if(i==1)return [["Ich weiß, dass er","t"],[f,"n1"],["sieht.","t"]];
 if(i==2)return [["Ich weiß, dass er","t"],[f,"n2"],["hilft.","t"]];
 return [["Ich weiß, dass das Auto","t"],[f,"n3"],["kaputt ist.","t"]];}
function fit(el){el.classList.remove("wr");el.style.fontSize="22px";var fs=22;while(el.scrollWidth>el.clientWidth+1&&fs>14){fs--;el.style.fontSize=fs+"px"}if(el.scrollWidth>el.clientWidth+1)el.classList.add("wr");}
/* [regler-sehen] */
var RGF={k:["#ededeb","#f0be83","#c3ccfc","#a98ae0"],t:["#e6dccb","#e6dccb","#e6dccb","#e4f7a0","#a9d3f0","#a9d3f0"]};
var RGB=["#e6dccb","#e4f7a0","#a9d3f0"];
var RGA='<svg class="ar" viewBox="-12 -12 24 24" aria-hidden="true"><path class="dt" transform="rotate(180)" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/></svg>',RGR='<svg class="ar" viewBox="-12 -12 24 24" aria-hidden="true"><path class="dt" d="M5.4 0L-4.6 -4.9L-2.2 0L-4.6 4.9Z"/></svg>';
function rgSel(key,label,opts,cur,flex,rich){
 return '<div class="snc1'+(rich?' rich':'')+'" style="flex:'+flex+'"><span class="snl3">'+label+'</span>'+(rich?'<div class="disp">'+opts.map(function(o,i){return i==cur?'<b>'+o+'</b>':o}).join('<i>/</i>')+'</div>':'')
  +'<select data-key="'+key+'" aria-label="'+label+'">'+opts.map(function(o,i){return '<option value="'+i+'"'+(i==cur?' selected':'')+'>'+o+'</option>'}).join('')+'</select></div>';}
window.tpxHTML=function(k){k=k||"t";var d=D[k],n=d.ab.length;
 var bd=(k=="t"?[["Vergangenheit",3],["Jetzt",1],["Zukunft",2]]:d.bands.map(function(b){return [b[0],1]})).map(function(b,q){return '<span class="svb" style="grid-column:span '+b[1]+';background:'+(k=="t"?RGB[q]:RGF.k[q])+'">'+b[0]+'</span>'}).join("");
 var chips=d.ab.map(function(a,j){return '<button type="button" class="svb svk fr" data-s="='+j+'" aria-label="'+d.nm[j]+'">'+a+'</button>'}).join("");
 return '<div class="rgc sv sn" data-k="'+k+'" data-i="'+d.i0+'" data-v="0" data-l="0"><div class="svg svbd" style="--n:'+n+'">'+bd+'</div><div class="svg" style="--n:'+n+'">'+chips+'</div>'
 +'<div class="snhw"><div class="snh"><span role="button" tabindex="0" class="svar l" data-s="-1" aria-label="zurück">'+RGA+'</span><div class="sns rgsn"></div><span role="button" tabindex="0" class="svar r" data-s="1" aria-label="weiter">'+RGR+'</span></div></div>'
 +'<div class="snctl">'+rgSel("v",k=="t"?"Verb":"Nomen",d.o1,0,1.2,false)+rgSel("l","Form",["Kurz","+ Nebensatz"],0,1.3,true)+'</div>'
 +'<div class="rgh"><b></b><small></small></div><div class="rgi"></div><svg class="svln" aria-hidden="true"><path class="rgp" fill="none" stroke="#b8b8b8" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="0.5 2.5"/></svg></div>';};
function rgLine(r){var pa=r.querySelector(".rgp"),on=r.querySelector(".svk.on"),w=r.querySelector(".rgsn .n0,.rgsn .n1,.rgsn .n2,.rgsn .n3,.rgsn .v");if(!pa)return;if(!on||!w){pa.setAttribute("d","");return;}
 var W=r.getBoundingClientRect(),c=on.getBoundingClientRect(),q=w.getBoundingClientRect(),x1=c.left+c.width/2-W.left,y1=c.bottom-W.top+2,x2=q.left+q.width/2-W.left,y2=q.top-W.top-3,ym=y1+Math.min(14,(y2-y1)/2);
 pa.setAttribute("d","M"+x1+" "+y1+" V"+ym+" H"+x2+" V"+y2);}
function draw(r){var k=r.dataset.k,d=D[k],i=+r.dataset.i,v=+r.dataset.v,l=+r.dataset.l,fill=RGF[k][i];
 var sn=r.querySelector(".rgsn");r.querySelector(".snhw").style.setProperty("--hl",fill);
 sn.innerHTML=parts(k,i,v,l).map(function(x){return '<span class="'+x[1]+(/^[,.]\s*$/.test(x[0])?' p':'')+'">'+x[0].trim()+'</span>'}).join(" ").replace(/ <span class="t p">/g,'<span class="t p">');
 r.querySelectorAll(".svk").forEach(function(b,j){var on=j==i;b.classList.toggle("on",on);b.style.background=on?RGF[k][j]:"";});
 r.querySelectorAll(".svar").forEach(function(a){var q=i+ +a.dataset.s;if(q<0||q>=d.nm.length)a.setAttribute("data-off","");else a.removeAttribute("data-off");});
 r.querySelector(".rgh b").textContent=d.nm[i];r.querySelector(".rgh small").textContent=d.st[i];
 r.querySelector(".rgi").innerHTML=k==="t"?d.I[i].map(function(t,j){return '<div><span>'+d.L[j]+'</span><span>'+t+'</span></div>'}).join(""):d.nm.map(function(n,j){return '<div'+(j==i?' class="on"':'')+'><span>'+n+'</span><span>'+d.F[v][j]+'</span></div>'}).join("")+'<div><span></span><span style="color:var(--muted);font-weight:400">'+d.I[i]+'</span></div>';
 fit(sn);rgLine(r);requestAnimationFrame(function(){rgLine(r)});setTimeout(function(){rgLine(r)},250);}
function step(r,x){var d=D[r.dataset.k],n=d.nm.length,i=+r.dataset.i;if(x[0]==="=")i=+x.slice(1);else i=Math.max(0,Math.min(n-1,i+ +x));r.dataset.i=i;draw(r);}
function all(){document.querySelectorAll(".rgc").forEach(function(r){if(!r.dataset.d){r.dataset.d=1;draw(r)}});}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".rgc [data-s]");if(!b)return;var r=b.closest(".rgc");step(r,b.dataset.s);});
document.addEventListener("change",function(e){var t=e.target;if(!t||!t.dataset||!t.dataset.key)return;var r=t.closest&&t.closest(".rgc");if(!r)return;r.dataset[t.dataset.key]=t.value;var q=t.closest(".snc1"),dp=q&&q.querySelector(".disp");if(dp)dp.innerHTML=[].map.call(t.options,function(o,j){return j==t.selectedIndex?'<b>'+o.text+'</b>':o.text}).join('<i>/</i>');draw(r);});
var X0=null;
document.addEventListener("touchstart",function(e){var s=e.target.closest&&e.target.closest(".rgc .snh");X0=s?e.touches[0].clientX:null;},{passive:true});
document.addEventListener("touchend",function(e){if(X0===null)return;var s=e.target.closest&&e.target.closest(".rgc");var dx=e.changedTouches[0].clientX-X0;X0=null;if(s&&Math.abs(dx)>40)step(s,dx<0?"1":"-1");},{passive:true});
document.addEventListener("keydown",function(e){var r=document.querySelector(".rgc");if(!r||!(e.key==="ArrowLeft"||e.key==="ArrowRight")||document.activeElement.closest(".rgc")===null)return;step(r,e.key==="ArrowRight"?"1":"-1");});
window.tpxCard=function(k){return {b:"Regler",st:tpxHTML(k),tx:"",gt:"",say:""};};
new MutationObserver(all).observe(document.documentElement,{childList:true,subtree:true});
window.addEventListener("resize",function(){document.querySelectorAll(".rgsn").forEach(fit);document.querySelectorAll(".rgc").forEach(rgLine)});
})();
GT.perf={name:"Zeitformen",badge:"Zeitform",tip:"Bewegung von A nach B oder Zustandsänderung → sein. Alles andere → haben.",src:["dudenk","dg20","dw"],
 lg:'<span><b class="wt v lgk">habe</b> … <b class="wt v lgk">gemacht</b> Satzklammer</span>',
 cards:[
 {b:"Überblick",st:TLZ,tx:"Sechs Zeitformen auf einer Linie",gt:"Im Gespräch brauchst du meistens drei: Präsens, Perfekt und das Präteritum von sein, haben und den Modalverben."},
 {b:"Perfekt",st:D("Ich~s|habe~v|den Plan|gezeichnet~v|.~p","1-3a:Perfekt"),tx:"haben oder sein + Partizip II",gt:"Die zwei Teile bilden die Verbklammer. Das ist die normale gesprochene Vergangenheit.",say:"Ich habe den Plan gezeichnet."},
 {b:"haben · sein",st:ruleSt("Wir sind nach Graz gefahren.",["Ich bin aufgestanden.","Das Pferd ist gewachsen.","Ich habe gearbeitet."]),tx:"sein: Bewegung von A nach B, Zustandsänderung",gt:"Auch sein, bleiben, werden, passieren. In Österreich auch liegen, sitzen, stehen: ich bin gesessen."},
 {b:"Partizip II",st:ruleSt("ge- … -t · ge- … -en",["machen → gemacht","schreiben → geschrieben","aufräumen → aufgeräumt","bezahlen → bezahlt","renovieren → renoviert"]),tx:"So wird das Partizip gebildet",gt:"Trennbare Verben setzen ge in die Mitte. Verben mit be-, ver-, er-, ent-, zer- und -ieren haben kein ge-."},
 {b:"Präteritum",st:ruleSt("war · hatte · konnte",["ich ging","ich kam","ich fuhr","es gab"]),tx:"Die geschriebene Vergangenheit",gt:"Wird in Texten und Berichten benutzt. Gesprochen vor allem bei sein, haben, den Modalverben und es gab."},
 {b:"Plusquamperfekt",st:D("Nachdem~k|ich|gegessen|hatte~v|,~p|ging~v|ich|in den Stall|.~p","3-5b:zuerst → dann@g"),tx:"Einen Schritt weiter zurück",gt:"hatte oder war + Partizip II. Für das, was vor einem anderen vergangenen Ereignis geschah.",say:"Nachdem ich gegessen hatte, ging ich in den Stall."},
 {b:"Futur",st:D("Morgen|werde~v|ich~s|den Plan|abgeben~v|.~p","1-4a:werden + Infinitiv"),tx:"werden + Infinitiv",gt:"Gesprochen ist das Präsens mit Zeitangabe häufiger: Morgen gebe ich den Plan ab.",say:"Morgen werde ich den Plan abgeben."}],
 q:[
 {s:"Wir ___ nach Graz gefahren. (fahren)",o:["sind","haben","werden"],why:"Bewegung von A nach B: sein.",lv:"A2"},
 {s:"Ich ___ den Plan gezeichnet. (zeichnen)",o:["habe","bin","war"],why:"Keine Bewegung, ein Objekt: haben.",lv:"A2"},
 {s:"Er ___ um sieben aufgestanden. (aufstehen)",o:["ist","hat","wird"],why:"aufstehen ist eine Lageänderung: sein.",lv:"A2"},
 {s:"Das Fohlen ___ schnell gewachsen. (wachsen)",o:["ist","hat","wurde"],why:"Zustandsänderung: sein.",lv:"B1"},
 {s:"Wir ___ den ganzen Tag im Büro geblieben. (bleiben)",o:["sind","haben","hatten"],why:"bleiben steht immer mit sein.",lv:"B1"},
 {s:"Ich habe die Rechnung ___. (bezahlen)",o:["bezahlt","gebezahlt","bezahlen"],why:"Verben mit be- haben kein ge-.",lv:"A2"},
 {s:"Wir haben das Zimmer ___. (aufräumen)",o:["aufgeräumt","geaufräumt","aufgeräumen"],why:"Trennbares Verb: auf-ge-räumt.",lv:"A2"},
 {s:"Sie hat Architektur ___. (studieren)",o:["studiert","gestudiert","studieret"],why:"Verben auf -ieren haben kein ge-.",lv:"A2"},
 {s:"Hast du den Brief schon ___? (schreiben)",o:["geschrieben","geschreibt","schrieben"],why:"Starkes Verb: ge- … -en.",lv:"A2"},
 {s:"Ich habe dich nicht ___. (verstehen)",o:["verstanden","geverstanden","verstehen"],why:"Verben mit ver- haben kein ge-.",lv:"B1"},
 {s:"Gestern ___ ich keine Zeit. (haben)",o:["hatte","habe","hätte"],why:"Vergangenheit von haben: hatte (Präteritum).",lv:"A2"},
 {s:"Als Kind ___ ich in Glasgow. (wohnen)",o:["wohnte","wohne","gewohnt"],why:"Ein vergangener Zustand im Schriftstil: Präteritum wohnte.",lv:"B1"},
 {s:"Nachdem er gegessen ___, ging er in den Stall. (haben)",o:["hatte","hat","ist"],why:"nachdem + Plusquamperfekt vor einem Präteritum.",lv:"B1"},
 {s:"Morgen ___ ich den Plan abgeben. (werden)",o:["werde","wurde","worden"],why:"Futur: werden + Infinitiv.",lv:"A2"},
 {s:"Wann ___ der Unfall passiert? (passieren)",o:["ist","hat","wird"],why:"passieren steht mit sein.",lv:"B1"},
 {s:"Ich bin lange im Café ___. (sitzen)",o:["gesessen","gesitzt","gesitzen"],why:"sitzen → gesessen. In Österreich mit sein, in Deutschland meist mit haben.",lv:"B1"},
 {s:"Bis Freitag ___ ich den Bericht geschrieben haben. (werden)",o:["werde","wurde","habe"],why:"Futur II: werden + Partizip + haben.",lv:"C1"},
 {s:"Sie ___ nach Hause gegangen. (gehen)",o:["ist","hat","wird"],why:"Bewegung: sein.",lv:"A2"},
 {s:"Ich ___ gestern den ganzen Tag gelesen. (lesen)",o:["habe","bin","war"],why:"lesen: haben.",lv:"A2"},
 {s:"Er ___ seinen Schlüssel verloren. (verlieren)",o:["hat","ist","wird"],why:"verlieren hat ein Objekt: haben.",lv:"A2"},
 {s:"Er ___ letzte Woche eingeschlafen. (einschlafen)",o:["ist","hat","wird"],why:"Änderung eines Zustands: sein.",lv:"A2"},
 {s:"Ich habe lange ___. (schlafen)",o:["geschlafen","geschlaft","schlief"],why:"schlafen → geschlafen.",lv:"A2"},
 {s:"Hast du das Buch schon ___? (lesen)",o:["gelesen","gelest","gelesst"],why:"lesen → gelesen.",lv:"A2"},
 {s:"Wir haben im Urlaub viel ___. (sehen)",o:["gesehen","gesieht","sah"],why:"sehen → gesehen.",lv:"A2"},
 {s:"Das Kind hat die Vase ___. (zerbrechen)",o:["zerbrochen","gebrochen","zerbricht"],why:"zerbrechen → zerbrochen (ohne ge-, weil zer- nicht trennbar ist).",lv:"B1"},
 {s:"Nachdem wir angekommen ___, haben wir gegessen. (sein)",o:["waren","haben","wurden"],why:"Plusquamperfekt: waren angekommen.",lv:"B1"},
 {s:"Als ich ankam, ___ der Zug schon abgefahren. (sein)",o:["war","hatte","wurde"],why:"Plusquamperfekt: war abgefahren.",lv:"B1"},
 {s:"Letzte Woche ___ ich im Theater. (sein)",o:["war","bin","wurde"],why:"Präteritum von sein: ich war.",lv:"A2"},
 {s:"Sie ___ drei Jahre in Graz gelebt. (haben)",o:["hat","ist","war"],why:"leben: haben.",lv:"A2"},
 {s:"Morgen um diese Zeit ___ wir schon gelandet sein. (werden)",o:["werden","wurden","haben"],why:"Futur II: werden + Partizip II + sein.",lv:"C1"}],
 th:`${tpxHTML('t')}<div class="tc df"><h3>1 · Die einfache Regel <small>A2</small></h3><p class="memo">Das Perfekt ist die gesprochene Vergangenheit: <b>haben</b> oder <b>sein</b> + Partizip II am Satzende.</p><p class="tline">Ich habe gelernt. · Ich bin gegangen.</p></div>
<div class="tc df"><h3>2 · Schritt für Schritt <small>A2</small></h3><div class="rows"><div><span>1 Hilfsverb</span><span>haben (die meisten Verben) · sein (Bewegung, Zustandsänderung)</span></div><div><span>2 Partizip II</span><span>ge-…-t (machen → gemacht) · ge-…-en (schreiben → geschrieben)</span></div><div><span>3 Stellung</span><span>Ich habe gestern gelernt.</span></div></div></div>
<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>B1–C1</small></h3><div class="rows"><div><span>sein</span><span>bleiben, sein, passieren: ist geblieben, ist gewesen, ist passiert</span></div><div><span>Kein ge-</span><span>studieren → studiert · verstehen → verstanden · besuchen → besucht</span></div><div><span>Trennbar</span><span>aufstehen → aufgestanden · anrufen → angerufen</span></div><div><span>Österreich</span><span>ich bin gesessen, ich bin gestanden (auch in Süddeutschland)</span></div><div><span>Mit Modalverb</span><span>…, weil er hat arbeiten müssen.</span></div></div></div>
<div class="tc df" data-pv="ich zeichnete · ich habe gezeichnet · ich zeichne"><h3>Sechs Zeitformen</h3>${TLZ}</div>
<div class="tc df"><h3>haben oder sein?</h3><div class="rows">
<div><span>sein</span><span>Bewegung von A nach B: gehen, fahren, fliegen, kommen, reiten (nach Hause)</span></div>
<div><span>sein</span><span>Zustandsänderung: aufstehen, einschlafen, wachsen, sterben, werden</span></div>
<div><span>sein</span><span>außerdem: sein, bleiben, passieren, gelingen</span></div>
<div><span>haben</span><span>alles andere, alle Verben mit Akkusativobjekt, alle reflexiven Verben</span></div>
<div><span>Österreich</span><span>liegen, sitzen, stehen mit sein: ich bin gestanden</span></div></div></div>
<div class="tc df"><h3>Partizip II</h3><div class="rows">
<div><span>schwach</span><span>ge-…-t: machen → gemacht, kaufen → gekauft</span></div>
<div><span>stark</span><span>ge-…-en, oft mit Vokalwechsel: schreiben → geschrieben, finden → gefunden</span></div>
<div><span>trennbar</span><span>ge in der Mitte: aufräumen → aufgeräumt, anrufen → angerufen</span></div>
<div><span>ohne ge-</span><span>be-, ver-, er-, ent-, zer-, ge-, miss- und -ieren: bezahlt, verstanden, renoviert</span></div></div></div>
<div class="tc df"><h3>Präteritum im Alltag</h3><div class="pcs">${["war","hatte","konnte","musste","wollte","durfte","sollte","es gab","ging","kam","fuhr","sah","nahm","schrieb","wusste"].map(w=>'<span class="pc">'+w+'</span>').join("")}</div><p class="tline">Gesprochen sind diese Formen häufiger als ihr Perfekt. Erzählungen und Berichte schreibst du im Präteritum.</p></div>
<div class="tc df"><h3>Zeitenfolge</h3><div class="rows">
<div><span>nachdem</span><span>Plusquamperfekt → Präteritum: Nachdem ich gegessen hatte, ging ich.</span></div>
<div><span>nachdem</span><span>Perfekt → Präsens: Nachdem ich gegessen habe, gehe ich.</span></div>
<div><span>Futur II</span><span>bis dahin abgeschlossen: Bis Freitag werde ich es geschafft haben. Auch eine Vermutung: Er wird den Zug verpasst haben.</span></div></div></div>
<div class="tc df"><h3>Warum? steht das Partizip am Ende <small>A2</small></h3><p class="memo">Auch hier gibt es eine <b>Klammer</b>: Das Hilfsverb (haben oder sein) steht an Platz 2, das <b>Partizip II</b> schließt den Satz. Dazwischen steht alles Übrige. Darum wartet man im Deutschen oft bis zum Schluss auf das Wichtigste.</p><p class="tline">Ich <b>habe</b> gestern lange mit Anna telefoniert<b>.</b></p></div>`};

/* ===== Verben mit Präpositionen ===== */
GT.vprep={name:"Verben mit Präpositionen",badge:"Präposition",tip:"Lerne Verb, Präposition und Fall zusammen als eine Einheit, mit einem Beispielsatz.",src:["dwds","duden","dg20"],
 lg:'<span><b class="wt v lgk">warten</b> + <b class="wt k lgk">auf</b> fest verbunden</span>',
 cards:[
 {b:"fest",st:D("Wir~s|warten~v|auf~k|die Genehmigung~a|.~p","1-2a:fest;2-3b:+ Akk@a"),tx:"Die Präposition gehört zum Verb",gt:"Hier gilt keine Wo/Wohin-Logik: warten auf steht immer mit Akkusativ.",say:"Wir warten auf die Genehmigung."},
 {b:"+ Dativ",st:D("Ich~s|beschäftige~v|mich|mit~k|dem Entwurf~d|.~p","1-3a:fest;3-4b:+ Dat@d"),tx:"mit, von, nach, zu, bei, aus: immer Dativ",gt:"Sie behalten ihren normalen Fall: sich beschäftigen mit, abhängen von, fragen nach.",say:"Ich beschäftige mich mit dem Entwurf."},
 {b:"an · auf · über",st:ruleSt("meistens + Akkusativ",["denken an + A","warten auf + A","sprechen über + A"]),tx:"Wechselpräpositionen haben hier meistens den Akkusativ",gt:"Lerne die Dativ-Ausnahmen: teilnehmen an, arbeiten an, zweifeln an, leiden an, basieren auf, bestehen auf, Angst haben vor, warnen vor. Bei Adjektiven & Nomen ist es anders: siehe Feste Präpositionen."},
 {b:"da- · wo-",st:D("Ich~s|warte~v|darauf~k|,~p|dass~k|die Genehmigung|kommt~v|.~p","2-4a:verweist auf"),tx:"Für Sachen: darauf, daran, wofür …",gt:"darauf, dass … verweist auf einen ganzen Satz. Vor einem Vokal kommt ein r dazu: da-r-auf, wo-r-an.",say:"Ich warte darauf, dass die Genehmigung kommt."},
 {b:"Personen",st:ruleSt("Auf wen wartest du? Auf ihn.",["Worauf wartest du? Darauf.","An wen denkst du? An sie.","Woran denkst du? Daran."]),tx:"Bei Personen bleibt die Präposition",gt:"Sachen: wo-/da-Formen. Personen: Präposition + wen/wem oder ein Pronomen."},
 {b:"freuen",st:ruleSt("sich freuen auf · über",["auf das Wochenende (kommt noch)","über das Geschenk (schon da)"]),tx:"Dasselbe Verb, andere Präposition, andere Bedeutung",gt:"Außerdem: sprechen mit / über, bestehen aus / auf."}],
 q:[
 {s:"Wir warten noch ___ die Genehmigung.",o:["auf","an","für"],why:"warten auf + Akkusativ.",lv:"A2"},
 {s:"Denk bitte ___ den Termin!",o:["an","auf","über"],why:"denken an + Akkusativ.",lv:"A2"},
 {s:"Ich interessiere mich ___ Architektur.",o:["für","an","über"],why:"sich interessieren für.",lv:"A2"},
 {s:"Sie hat sich ___ die Stelle beworben.",o:["um","für","auf"],why:"sich bewerben um.",lv:"B1"},
 {s:"Das hängt ___ Budget ab.",o:["vom","am","zum"],why:"abhängen von + Dativ: vom.",lv:"B1"},
 {s:"Wir nehmen ___ Wettbewerb teil.",o:["am","im","beim"],why:"teilnehmen an + Dativ: am.",lv:"B1"},
 {s:"Ich freue mich schon ___ das Wochenende.",o:["auf","über","an"],why:"Etwas, das noch kommt: sich freuen auf.",lv:"B1"},
 {s:"Ich habe mich sehr ___ dein Geschenk gefreut.",o:["über","auf","an"],why:"Etwas, das schon da ist: sich freuen über.",lv:"B1"},
 {s:"Kannst du dich ___ das Pferd kümmern?",o:["um","für","an"],why:"sich kümmern um.",lv:"B1"},
 {s:"Er fragt ___ dem Weg.",o:["nach","für","über"],why:"fragen nach + Dativ.",lv:"A2"},
 {s:"Wir haben lange ___ das Projekt gesprochen.",o:["über","von","an"],why:"sprechen über + Akkusativ (Thema).",lv:"A2"},
 {s:"Ich bedanke mich ___ die Einladung.",o:["für","über","auf"],why:"sich bedanken für.",lv:"A2"},
 {s:"Hast du Angst ___ Pferden?",o:["vor","von","für"],why:"Angst haben vor + Dativ.",lv:"B1"},
 {s:"Der Entwurf basiert ___ einer Studie.",o:["auf","an","über"],why:"basieren auf + Dativ (Ausnahme).",lv:"B2"},
 {s:"Ich zweifle nicht ___ seiner Kompetenz.",o:["an","über","auf"],why:"zweifeln an + Dativ (Ausnahme).",lv:"B2"},
 {s:"___ wartest du? Auf den Bus.",o:["Worauf","Wofür","Woran"],why:"Eine Sache: wo + r + auf.",lv:"B1"},
 {s:"Ich warte ___, dass du anrufst.",o:["darauf","dafür","daran"],why:"warten auf → darauf, dass …",lv:"B2"},
 {s:"___ denkst du gerade? An meine Mutter.",o:["An wen","Woran","Worüber"],why:"Eine Person: an wen.",lv:"B1"},
 {s:"Die Fassade besteht ___ Lärchenholz.",o:["aus","auf","von"],why:"bestehen aus = zusammengesetzt sein aus.",lv:"B1"},
 {s:"Ich träume ___ einem eigenen Haus.",o:["von","über","an"],why:"träumen von + Dativ.",lv:"B1"},
 {s:"Er hat mich ___ Hilfe gebeten.",o:["um","für","auf"],why:"bitten um + Akkusativ.",lv:"B1"},
 {s:"Sie hat sich ___ ihre Kollegin geärgert.",o:["über","auf","an"],why:"sich ärgern über + Akkusativ.",lv:"B1"},
 {s:"Wir gratulieren dir ___ Geburtstag.",o:["zum","für","am"],why:"gratulieren zu + Dativ: zum.",lv:"A2"},
 {s:"___ ärgerst du dich? Über den Lärm.",o:["Worüber","Woran","Wofür"],why:"sich ärgern über → worüber.",lv:"B1"},
 {s:"Die Firma sucht ___ neuen Mitarbeitern.",o:["nach","für","um"],why:"suchen nach + Dativ.",lv:"B1"},
 {s:"Sie verlässt sich ___ ihren Mann.",o:["auf","an","für"],why:"sich verlassen auf + Akkusativ.",lv:"B1"},
 {s:"Ich halte ihn ___ einen guten Architekten.",o:["für","als","zu"],why:"halten für + Akkusativ.",lv:"B2"},
 {s:"Es handelt sich ___ einen Irrtum.",o:["um","über","von"],why:"sich handeln um + Akkusativ.",lv:"B2"},
 {s:"Sie entscheidet sich ___ das rote Kleid.",o:["für","auf","zu"],why:"sich entscheiden für + Akkusativ.",lv:"B1"},
 {s:"Wie reagierst du ___ Kritik?",o:["auf","für","an"],why:"reagieren auf + Akkusativ.",lv:"B2"}],
 th:`<div class="tc df"><h3>1 · Die einfache Regel <small>A2</small></h3><p class="memo">Viele Verben haben eine feste Präposition. Lerne <b>Verb + Präposition + Fall</b> als einen Block.</p><p class="tline">warten auf den Bus</p></div>
<div class="tc df"><h3>2 · Schritt für Schritt <small>A2–B1</small></h3><div class="rows"><div><span>1 Der Block</span><span>warten + auf</span></div><div><span>2 Der Fall</span><span>mit auf, über, für, um, gegen: Akkusativ · mit mit, von, nach, zu, bei: Dativ</span></div><div><span>3 Frage</span><span>Worauf wartest du? (Sache) · Auf wen wartest du? (Person)</span></div><div><span>4 Antwort</span><span>Ich warte <b>darauf</b>. · Ich warte <b>auf ihn</b>.</span></div></div></div>
<div class="tc df"><h3>3 · Ausnahmen &amp; mehr <small>B1–C1</small></h3><div class="rows"><div><span>Dativ bei an · auf</span><span>teilnehmen an, zweifeln an, bestehen auf (Dativ)</span></div><div><span>Gleiches Verb, neue Bedeutung</span><span>sich freuen auf (kommt noch) · sich freuen über (schon da)</span></div><div><span>Mit dass oder zu</span><span>Ich freue mich <b>darauf</b>, dich zu sehen.</span></div><div><span>halten von</span><span>Was hältst du <b>davon</b>? von hat den Dativ.</span></div></div></div>
<div class="tc df"><h3>Die Regel</h3>${D("warten~v|auf~k|den Bus~a","0-1a:fest;1-2b:Akk@a")}<p class="memo">Bei <b>an, auf, über</b> gewinnt der Akkusativ. <b>mit, von, nach, zu, bei, aus</b> bleiben Dativ. <b>für, um, gegen</b> bleiben Akkusativ.</p></div>
<div class="tc df" data-pv="teilnehmen an · arbeiten an · Angst haben vor"><h3>Dativ-Ausnahmen</h3><div class="pcs">${["teilnehmen an","arbeiten an","zweifeln an","leiden an","sterben an","basieren auf","bestehen auf","Angst haben vor","warnen vor","sich fürchten vor","schützen vor"].map(w=>'<span class="pc d">'+w+'</span>').join("")}</div></div>
<div class="tc df"><h3>Nach Präposition</h3><div class="rows">
<div><span>auf + A</span><span>warten, achten, hoffen, verzichten, sich freuen (Zukunft), sich verlassen, sich vorbereiten, sich konzentrieren</span></div>
<div><span>an + A</span><span>denken, sich erinnern, sich gewöhnen, sich wenden, glauben</span></div>
<div><span>über + A</span><span>sprechen, nachdenken, sich freuen (Gegenwart), sich ärgern, diskutieren, sich informieren</span></div>
<div><span>für + A</span><span>sich interessieren, sich entscheiden, sich bedanken, sich entschuldigen, sorgen</span></div>
<div><span>um + A</span><span>bitten, sich kümmern, sich bewerben, es geht um</span></div>
<div><span>mit + D</span><span>anfangen, aufhören, sich beschäftigen, telefonieren, rechnen, sich auseinandersetzen</span></div>
<div><span>von + D</span><span>abhängen, träumen, erzählen, sich erholen</span></div>
<div><span>nach + D</span><span>fragen, suchen, sich erkundigen, riechen</span></div>
<div><span>zu + D</span><span>gehören, beitragen, gratulieren, passen</span></div></div></div>
<div class="tc df"><h3>da- &amp; wo-</h3><div class="rows">
<div><span>Sache</span><span>Worauf wartest du? Ich warte darauf.</span></div>
<div><span>Person</span><span>Auf wen wartest du? Ich warte auf ihn.</span></div>
<div><span>Satz</span><span>Ich freue mich darauf, dich zu sehen. · Ich warte darauf, dass du kommst.</span></div>
<div><span>-r-</span><span>vor einem Vokal: darauf, daran, darüber, worum (aber: damit, dafür, davon, wofür)</span></div></div></div>
<div class="tc df kzk vp"><h3>Satz korrigieren <small>A2–B2</small></h3>
<details><summary>Ich warte <s>für</s> den Bus.</summary><p class="lsg">Ich warte <b>auf</b> den Bus.<small>warten auf: Verb und Präposition gehören fest zusammen.</small></p></details>
<details><summary><s>Wofür</s> wartest du? Auf meinen Freund.</summary><p class="lsg"><b>Auf wen</b> wartest du? Auf meinen Freund.<small>Bei Personen bleibt die Präposition: auf wen, nicht wo-.</small></p></details>
<details><summary>Ich denke <s>über</s> dich.</summary><p class="lsg">Ich denke <b>an</b> dich.<small>denken an. (nachdenken über ist ein anderes Verb.)</small></p></details>
<details><summary>Ich interessiere mich <s>an</s> Architektur.</summary><p class="lsg">Ich interessiere mich <b>für</b> Architektur.<small>sich interessieren für: die Präposition ist nicht übersetzbar, lerne sie mit dem Verb.</small></p></details>
<p class="tline">Verb und Präposition immer als Block lernen.</p></div>
<div class="tc df"><h3>Gleiches Verb, andere Bedeutung</h3><div class="rows">
<div><span>sich freuen</span><span>auf (kommt noch) · über (schon da)</span></div>
<div><span>sprechen</span><span>mit (mit jemandem) · über (über etwas)</span></div>
<div><span>bestehen</span><span>aus (zusammengesetzt sein aus) · auf (auf etwas beharren)</span></div>
<div><span>sich halten</span><span>an (eine Regel befolgen) · für (sich selbst einschätzen)</span></div></div></div>`};

