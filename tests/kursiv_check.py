"""Prüft, ob jede Kursiv-Markierung (2694_kursiv.js) noch auf einen Erklärtext trifft."""
import threading,functools,http.server,pathlib,sys
from playwright.sync_api import sync_playwright
W=pathlib.Path(__file__).resolve().parent.parent
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
s=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(H,directory=str(W)))
threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':384,'height':760})
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(f'http://127.0.0.1:{s.server_port}/');pg.wait_for_timeout(1800)
    r=pg.evaluate("""async()=>{const z=ms=>new Promise(r=>setTimeout(r,ms)),seen=new Map();
    const sammeln=()=>document.querySelectorAll('i.kv').forEach(i=>{const e=i.parentElement,t=e.textContent.trim();if(KURSIV.has(t))seen.set(t,e.querySelectorAll('i.kv').length)});
    for(const k of TOPICS.map(t=>t.t)){if(["test","links","write","lueck","sehen"].includes(k))continue;for(const m of ['learn','theo']){openTopic(k);setMode(m);await z(150);sammeln();
      if(m==='learn')for(let n=0;n<60;n++){const b=document.getElementById('bW');if(!b)break;b.click();await z(25);sammeln()}}}
    for(const k of TOPICS.map(t=>t.t)){if(!TH[k])continue;const d=document.createElement('div');try{d.innerHTML=TH[k]()}catch(e){continue}document.body.append(d);await z(30);sammeln();d.remove()}
    return [...KURSIV].filter(([t])=>!KURSIV_DA.has(t)).map(([t,sp])=>[t.slice(0,60),sp.length])}""")
    print("ok: alle",pg.evaluate("KURSIV.size"),"Texte kursiv" if not r else "FEHLT:",r or "",errs[:3]);s.shutdown()
    sys.exit(1 if r or errs else 0)
