(function(){var q=function(s){return document.querySelector(s)};
function vis(e){return e&&e.offsetParent!==null&&e.getBoundingClientRect().height>0;}
function place(){var t=q('.tk.t'),b=q('.tk.b'),m=q('.tk.m');if(!t||!b)return;
 if(!m){m=document.createElement('i');m.className='tk m';(t.parentNode).appendChild(m);}
 var m2=q('.tk.m2');if(!m2){m2=document.createElement('i');m2.className='tk m2';(t.parentNode).appendChild(m2);}
 var off=function(e){return getComputedStyle(e).position==='fixed'?0:(e.offsetParent?e.offsetParent.getBoundingClientRect().top:0);};
 var tbs=[].filter.call(document.querySelectorAll('.titlebar'),vis),hl;
 if(tbs.length)hl=tbs[0].getBoundingClientRect().bottom;else{var hd=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--head'));hl=isNaN(hd)?null:hd;}
 var bars=[].filter.call(document.querySelectorAll('.hb,.pbar'),vis),last=bars[bars.length-1],hs=document.getElementById('hscroll');
 function set(e,top,h){if(top===null){e.style.removeProperty('top');e.style.removeProperty('height');e.style.removeProperty('bottom');return;}e.style.setProperty('top',Math.round(top-off(e))+'px','important');e.style.setProperty('bottom','auto','important');e.style.setProperty('height',h+'px','important');e.style.setProperty('display','block','important');}
 if(hl!==null)set(t,hl-(tbs.length?1:0),11);
 set(m,innerHeight/3-5.5,11);set(m2,2*innerHeight/3-5.5,11);
 var nv=q('nav.tabA');if(nv&&(nv.hidden||!nv.getBoundingClientRect().height))nv=null;if(nv&&hl!==null){var fb=nv.querySelector('button'),nt=fb?Math.round(fb.getBoundingClientRect().top):nv.getBoundingClientRect().top;set(b,nt-11,11);set(m,Math.round(hl+(nt-11-hl)/3),11);set(m2,Math.round(hl+2*(nt-11-hl)/3),11);}
 var bl=null;bars.forEach(function(x){var l=x.getBoundingClientRect().left;if(bl===null||l<bl)bl=l;});if(bl!==null)document.documentElement.style.setProperty('--tw',Math.max(4,Math.round(bl-8))+'px');if(last&&!nv){var rh=Math.round(last.getBoundingClientRect().height),bt=hs&&vis(hs)&&!last.classList.contains('pbar')?hs.getBoundingClientRect().bottom:innerHeight-(parseFloat(getComputedStyle(last).bottom)||0);set(b,bt-11,11);}else if(!nv)set(b,null);}
place();addEventListener('resize',place);setInterval(place,600);
})();