(function(){
var PRE={adj:["art","fall"],nebs:["satz","konn"],rel:["fall","nebs"],gen:["art","fall"],prep:["art","fall"],pfall:["fall"],vkas:["fall","pron"],komp:["adj"],zuinf:["modal","satz"],perf:["praes"],praet:["perf"],pron:["fall"],fall:["art"],konn:["satz"],mpart:["satz"],fokus:["satz"],anprep:["vprep"],dopp:["konn"],konn2:["konn"],tekamolo:["satz"]};
var tb=document.querySelector("#topic .seg");if(!tb||typeof openTopic!=="function")return;
var el=document.createElement("div");el.id="pre";el.hidden=true;document.getElementById("seg").after(el);
function nm(t){var x=TOPICS.find(function(y){return y.t===t});return x?x.n:null}
function upd(){var t=typeof T!=="undefined"?T:null,l=(PRE[t]||[]).filter(nm);
 var show=l.length&&!document.getElementById("topic").hidden;
 if(el.hidden===!!show)el.hidden=!show;if(!show){if(el.firstChild)el.innerHTML="";return}
 var h='<span class="pl">Zuerst</span>';
 l.forEach(function(x,i){h+=(i?'<span class="ps">·</span>':'')+'<button type="button" data-t="'+x+'">'+nm(x)+'</button>'});
 if(el.dataset.k!==t){el.innerHTML=h;el.dataset.k=t}}
el.addEventListener("click",function(e){var b=e.target.closest("button");if(b){el.dataset.k="";openTopic(b.dataset.t)}});
setInterval(upd,300);
})();