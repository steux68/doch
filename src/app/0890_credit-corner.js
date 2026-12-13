(function(){var f=document.querySelector('#home ~ footer.copy'),h=document.getElementById('hscroll');if(!f||!h)return;
function upd(){var on=h.offsetParent!==null&&h.getBoundingClientRect().height>0,t=h.scrollTop<h.clientHeight*.2,end=h.scrollTop+h.clientHeight>=h.scrollHeight-6&&h.scrollTop>h.clientHeight*.5,m=innerHeight*.5,b=innerHeight;
 [].forEach.call(h.querySelectorAll('.hb'),function(x){var r=x.getBoundingClientRect();if(r.top>m&&r.top<b)b=r.top;});
 /* credit-hoch */var up=(on&&t)?72:0;f.style.setProperty('--cb',(Math.max(60,innerHeight-b+14)+up)+'px');f.style.setProperty('--cbh','10px');
 /* 13.12.: 'cv' schaltet allein 2080_tabs-extra.js (Titelseite sichtbar) – zwei Schalter zankten sich */ var cg=document.getElementById('cogb');if(cg){var bb=0;[].forEach.call(f.children,function(c){var r=c.getBoundingClientRect();if(r.width>0&&r.height>0&&r.bottom>bb)bb=r.bottom;});cg.style.setProperty('--cogb',Math.max(10,innerHeight-(bb||innerHeight-Math.max(60,innerHeight-b+14)))+'px');cg.classList.toggle('cv',on&&t);}f.classList.toggle('ch',on&&!t&&end);}
upd();h.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);setInterval(upd,400);
})();