(function(){
var F={"der":"Nom. m. · Dat. f. · Gen. f./pl.","die":"Nom./Akk. f. · Nom./Akk. pl.","das":"Nom./Akk. n.","den":"Akk. m. · Dat. pl.","dem":"Dat. m./n.","des":"Gen. m./n.",
"ein":"Nom. m./n. · Akk. n.","eine":"Nom./Akk. f.","einen":"Akk. m.","einem":"Dat. m./n.","einer":"Dat./Gen. f.","eines":"Gen. m./n.",
"mein":"Nom. m./n. · Akk. n.","meine":"Nom./Akk. f./pl.","meinen":"Akk. m. · Dat. pl.","meinem":"Dat. m./n.","meiner":"Dat./Gen. f.",
"sein":"Nom. m./n. · Akk. n.","seine":"Nom./Akk. f./pl.","seinen":"Akk. m. · Dat. pl.","seinem":"Dat. m./n.","seiner":"Dat./Gen. f.",
"im":"in + dem · Dat. m./n.","ins":"in + das · Akk. n.","am":"an + dem · Dat. m./n.","ans":"an + das · Akk. n.","zum":"zu + dem · Dat. m./n.","zur":"zu + der · Dat. f.","beim":"bei + dem · Dat. m./n.","vom":"von + dem · Dat. m./n.","aufs":"auf + das · Akk. n.",
"ihm":"Dat. er/es","ihn":"Akk. er","ihr":"Dat. sie (f.)","mir":"Dat. ich","mich":"Akk. ich","dir":"Dat. du","dich":"Akk. du","ihnen":"Dat. sie (pl.)","uns":"Akk./Dat. wir"};
var A={"e":"Nom. m. (der) · Nom./Akk. f. · Nom./Akk. n. (das) · pl. ohne Artikel","en":"nach Artikel: Akk. m., Dat., Gen., pl. · ohne Artikel: Akk. m., Gen. m./n., Dat. pl.","er":"Nom. m. nach ein- · Dat./Gen. f. ohne Artikel","es":"Nom./Akk. n. nach ein- oder ohne Artikel","em":"Dat. m./n. ohne Artikel"};
var CT={"im":"in dem","ins":"in das","am":"an dem","ans":"an das","zum":"zu dem","zur":"zu der","beim":"bei dem","vom":"von dem","aufs":"auf das"};
function hook(){if(typeof mcAnswer==="function"&&!mcAnswer.__wx){var o=mcAnswer;
 mcAnswer=function(i){var r=o.apply(this,arguments);try{
  var q=MC&&MC.list&&MC.list[MC.i];if(!q||i==null||i<0||i===q.c||!q.o||q.o[i]==null)return r;
  var w=String(q.o[i]),g=document.getElementById("gt");
  if(g&&/^Nicht ganz\. /.test(g.textContent))g.textContent="Nicht „"+w+"“. "+g.textContent.slice(12);
  var nf=document.getElementById("nf");if(!nf)return r;
  var k=q.t==="adj"?A[w.replace(/^-/,"").toLowerCase()]:F[w.toLowerCase()];
  var h=nf.innerHTML.trim();
  var CN={nom:"Nominativ",akk:"Akkusativ",dat:"Dativ",gen:"Genitiv"},cs=(q.cs&&k&&q.t!=="adj")?" · hier: <b>"+(CN[String(q.cs).toLowerCase()]||q.cs)+"</b>":"";
  if(k&&h.indexOf(" = ")<0)h="<b>"+(q.t==="adj"?"-"+w.replace(/^-/,""):w)+"</b> = "+k+cs+(h?" · "+h:"");
  if(q.t==="art"&&q.noun){var G={"der":"maskulin","die":"feminin (oder Plural)","das":"neutral"},c0=q.o[q.c];if(G[w]&&G[c0])h="<b>"+w+"</b> = "+G[w]+" · <b>"+q.noun+"</b> ist "+G[c0].replace(" (oder Plural)","")+": <b>"+c0+"</b>";}
  var wr=window.WX&&WX[q.s+"|"+w];if(wr)h='<span class="wxr">'+wr+"</span>"+(h?"<br>"+h:"");
  if(!nf.querySelector(".wxl"))h+=(h?" · ":"")+'<button type="button" class="wxl">Regel →</button>';
  nf.innerHTML=h;
 }catch(e){}return r;};mcAnswer.__wx=1;}
 if(typeof judge==="function"&&!judge.__wx){var oj=judge;
  judge=function(a,b,w){var r=oj(a,b,w);if(r[0]!=="ok"&&CT[b]&&String(a).trim().replace(/\s+/g," ").toLowerCase()===CT[b])return["ok",""];return r;};judge.__wx=1;}}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("#nf .wxl");if(b&&typeof setMode==="function"){e.preventDefault();setMode("learn");}});
hook();setInterval(hook,500);
})();