(function(){
if(typeof renderHome!=="function")return;
var r=renderHome;
renderHome=function(){var x=r.apply(this,arguments);
 try{var all=GROUPS.reduce(function(a,g){return a.concat(g.t)},[]),n=all.filter(function(t){return score(t)!=null}).length;
  var b=document.querySelector("#hscroll>.hb");
  if(b&&/grammatik/i.test(b.textContent.replace(/\d+\s*von.*/,""))){var e=b.querySelector(".hbn");if(!e){e=document.createElement("span");e.className="hbn";b.appendChild(e);}e.textContent=n+" von "+all.length+" geübt";}
 }catch(e){}
 return x;};
try{renderHome();}catch(e){}
})();