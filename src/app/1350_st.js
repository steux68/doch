(function(){
function status(t){var b=score(t),M=typeof mistakes==="function"?mistakes():{},open=Object.keys(M).some(function(k){return M[k]&&M[k].t===t});
 if(b!=null&&b>=0.8&&!open)return ["sicher",1];if(b!=null)return ["geübt",0];if(store.seen&&store.seen[t])return ["gesehen",0];return ["neu",0];}
function deco(){try{document.querySelectorAll(".tt[data-t]").forEach(function(btn){var t=btn.dataset.t,em=btn.querySelector("em");if(!em)return;
  var s=status(t),pct=Math.round((score(t)||0)*100);em.innerHTML=(s[1]?'<span class="stb">'+s[0]+"</span>":'<span class="stw">'+s[0]+"</span>")+(s[0]==="neu"||s[0]==="gesehen"?"":" · "+pct+" %");});}catch(e){}}
if(typeof renderHome==="function"){var r=renderHome;renderHome=function(){var x=r.apply(this,arguments);deco();return x;};}
if(typeof setMode==="function"){var m=setMode;setMode=function(md){var x=m.apply(this,arguments);try{if(md==="learn"&&typeof T!=="undefined"&&T&&store){(store.seen||(store.seen={}))[T]=1;save();}}catch(e){}return x;};}
deco();})();