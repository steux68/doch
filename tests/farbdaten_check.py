"""Prüft die Farbdaten (src/app/2371_farbdaten.js): jedes Wort steht im ausgefüllten Satz, Klasse ist erlaubt, Satz existiert."""
import json,re,subprocess,sys,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen([sys.executable,'-m','http.server','8793','-d','.'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
bad=[]
with sync_playwright() as p:
  b=p.chromium.launch(args=['--no-sandbox']);pg=b.new_page();pg.route(re.compile(r'^https?://(?!localhost)'),lambda r:r.abort())
  pg.goto('http://localhost:8793/index.html');pg.wait_for_timeout(1500)
  d=pg.evaluate("(function(){var m={};Object.keys(GT).forEach(function(k){GT[k].q.forEach(function(q){m[q.s]={a:q.o[q.c||0],t:k}})});return {F:window.FARB,m:m}})()")
  b.close()
srv.terminate()
for s,f in d['F'].items():
  m=d['m'].get(s)
  if not m: bad.append(('Satz fehlt',s));continue
  full=s.replace('___',m['a'])
  for w,c in (x.split('>') for x in f.split()):
    if c not in ('k','v','ng','x','r','a','s'): bad.append(('Klasse',s,c))
    if not re.search(r'(^|[^A-Za-zÄÖÜäöüß])'+re.escape(w)+r'(?![A-Za-zÄÖÜäöüß])',full): bad.append(('Wort fehlt',s,w))
print('Farbdaten:',len(d['F']),'Fragen geprüft,',len(bad),'Fehler')
for x in bad[:20]: print(' ',x)
sys.exit(1 if bad else 0)
