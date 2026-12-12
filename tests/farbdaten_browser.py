"""Spielt jede Frage mit Farbdaten im Browser durch und zählt, ob alle Einträge im Satz wirklich gefärbt werden."""
import sys,subprocess,time,re
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,'-m','http.server','8794','-d','.'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
bad=[];n=0;errs=[];keyfehlt=[];ueber=[]
with sync_playwright() as p:
  b=p.chromium.launch(args=['--no-sandbox']);pg=b.new_page(viewport={'width':390,'height':844});pg.route(re.compile(r'^https?://(?!localhost)'),lambda r:r.abort())
  pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://localhost:8794/index.html');pg.wait_for_timeout(1500)
  tops=pg.evaluate("Object.keys(GT).filter(t=>GT[t].q.some(q=>window.FARB[q.s]))")
  for t in tops:
    pg.evaluate("openTopic('%s')"%t);pg.wait_for_timeout(400);pg.evaluate("document.getElementById('goGame').click()");pg.wait_for_timeout(500)
    cnt=pg.evaluate("(t)=>{MC.list=fullPool(t).filter(q=>window.FARB[q.s]).map(mix);return MC.list.length}",t)
    for i in range(cnt):
      r=pg.evaluate("""(i)=>new Promise(res=>{MC.i=i;MC.done=false;mcRender();const q=MC.list[i];mcAnswer(q.c);
        setTimeout(()=>{const f=window.FARB[q.s],want=f==='-'?0:f.split(' ').length,got=document.querySelectorAll('#tx .wt:not(#sxKey .wt)').length;
        const k=document.getElementById('sxKey');let ov=0;if(k){const kt=k.getBoundingClientRect().top,w=document.createTreeWalker(document.getElementById('tx'),NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(n.parentNode.closest('#sxKey')||n.parentNode.closest('.sx-n'))continue;const r=document.createRange();r.selectNodeContents(n);[...r.getClientRects()].forEach(x=>{if(x.height&&x.bottom>kt+1)ov++;});}}
        res([q.s,want,got,f,k?1:0,ov])},120)})""",i)
      n+=1
      if r[1]!=r[2]: bad.append((t,)+tuple(r))
      if r[1]>0 and not r[4]: keyfehlt.append((t,r[0]))
      if r[5]: ueber.append((t,r[0]))
  b.close()
srv.terminate()
print('Browser:',n,'Fragen gespielt,',len(bad),'Abweichungen,',len(errs),'JS-Fehler,',len(keyfehlt),'ohne Schlüssel,',len(ueber),'Schlüssel überdeckt Satz')
for x in (keyfehlt+ueber)[:20]: print(' ',x)
for x in bad[:40]: print(' ',x)
for e in errs[:5]: print(' ',e)
sys.exit(1 if bad or errs or keyfehlt or ueber else 0)
