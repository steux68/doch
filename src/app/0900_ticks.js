(function(){var q=function(s){return document.querySelector(s)};
function vis(e){return e&&e.offsetParent!==null&&e.getBoundingClientRect().height>0;}
function place(){var t=q('.tk.t'),b=q('.tk.b'),m=q('.tk.m');if(!t||!b)return;
 if(!m){m=document.createElement('i');m.className='tk m';(t.parentNode).appendChild(m);}
 var m2=q('.tk.m2');if(!m2){m2=document.createElement('i');m2.className='tk m2';(t.parentNode).appendChild(m2);}
 var off=function(e){return getComputedStyle(e).position==='fixed'?0:(e.offsetParent?e.offsetParent.getBoundingClientRect().top:0);};
 var tbs=[].filter.call(document.querySelectorAll('.titlebar'),vis),hl;
 if(tbs.length)hl=tbs[0].getBoundingClientRect().bottom;else{var hd=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head'));hl=isNaN(hd)?null:hd;}
 var bars=[].filter.call(document.querySelectorAll('.hb,.pbar'),vis),last=bars[bars.length-1],hs=document.getElementById('hscroll');
 /* 18.12.: Ziele erst sammeln, am Ende nur schreiben, was sich geändert hat (vorher 2× hin & her, alle 0,6 s) */
 var Z=[];function set(e,top,h){for(var i=0;i<Z.length;i++)if(Z[i][0]===e){Z[i]=[e,top,h];return;}Z.push([e,top,h]);}
 function sp(e,k,v){if(v===null){if(e.style.getPropertyValue(k))e.style.removeProperty(k);}else if(e.style.getPropertyValue(k)!==v||e.style.getPropertyPriority(k)!=='important')e.style.setProperty(k,v,'important');}
 function put(){Z.map(function(z){return z[1]===null?null:Math.round(z[1]-off(z[0]))+'px';}).forEach(function(t,i){var e=Z[i][0];sp(e,'top',t);sp(e,'height',t===null?null:Z[i][2]+'px');sp(e,'bottom',t===null?null:'auto');if(t!==null)sp(e,'display','block');});}
 if(hl!==null)set(t,hl-(tbs.length?1:0),11);
 set(m,innerHeight/3-5.5,11);set(m2,2*innerHeight/3-5.5,11);
 var nv=q('nav.tabA');if(nv&&(nv.hidden||!nv.getBoundingClientRect().height))nv=null;if(nv&&hl!==null){var fb=nv.querySelector('button'),nt=fb?Math.round(fb.getBoundingClientRect().top):nv.getBoundingClientRect().top;set(b,nt-11,11);set(m,Math.round(hl+(nt-11-hl)/3),11);set(m2,Math.round(hl+2*(nt-11-hl)/3),11);}
 var bl=null;bars.forEach(function(x){var l=x.getBoundingClientRect().left;if(bl===null||l<bl)bl=l;});if(bl!==null){var tw=Math.max(4,Math.round(bl-8))+'px',de=document.documentElement.style;if(de.getPropertyValue('--tw')!==tw)de.setProperty('--tw',tw);}if(last&&!nv){var rh=Math.round(last.getBoundingClientRect().height),bt=hs&&vis(hs)&&!last.classList.contains('pbar')?hs.getBoundingClientRect().bottom:innerHeight-(parseFloat(getComputedStyle(last).bottom)||0);set(b,bt-11,11);}else if(!nv)set(b,null);put();}
place();addEventListener('resize',place);setInterval(place,600);
})();