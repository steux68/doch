# 28.11.2026: Look-Audit (AUDIT_LOOK_2026-11-28.md), Punkte 1–2: Schriftgrößen nur 12/14/16, Versal-Labels .12em.
# „ENTDECKEN“ 10 -> 12 px; „mehr Hilfsmittel“ 13 -> 14 px; „Staunen [C] →“ .08 -> .12em.
# Knöpfe: klein 32 px (Neu, Ergänzen, Niveau), groß 44 px (Start); runde Punktlinien-Knöpfe -> eckig grau wie „Üben“.
# „mehr …“-Zeilen (.mrow): ohne Abstand und ohne Punktlinien direkt an den Abschnitt, eine Zeile „MEHR HILFSMITTEL“ (12 px, .12em, fett), ohne Vorschauzeile – wie dasein-design „ALLE PROJEKTE (11)“.
# Aufruf: python3 src/look_patch.py NEUE_VERSION   danach: python3 src/version_sync.py
import sys,re
VER=sys.argv[1];f='index.html';s=open(f,encoding='utf-8').read()
BLK=('<style id="look-css">/* 28.11. Look-Audit */'
 'html body .rcb small{font-size:12px!important;letter-spacing:.12em!important}'
 ''
 'html body .gwk{letter-spacing:.12em!important}'
 'html body .bks.bks{border-radius:0!important;border:0!important;background:#ebebeb!important;font-weight:700!important;font-size:14px!important;width:auto!important;min-width:72px!important;height:44px!important;padding:0 16px!important}'
 'html body .gn.gn{border-radius:0!important;border:0!important;background:#ebebeb!important;font-weight:700!important;font-size:14px!important;width:auto!important;min-width:0!important;height:32px!important;padding:0 12px!important;flex:none!important}'
 'html body .mrow.mrow.mrow{margin-top:-14px!important;position:relative!important;z-index:2!important;background-size:100% 0,100% 0,auto!important}'
 'html body .mrow.mrow .mt small{display:none!important}html body .mrow.mrow .l1 .cvt,html body .mrow.mrow .l1 b{font-size:12px!important;letter-spacing:.12em!important;text-transform:uppercase!important;font-weight:700!important;color:#222!important}'
 'html body .gs{white-space:normal!important}html body #bT#bT{height:32px!important;font-size:14px!important}html body .lvb.lvb,html body [id^=lv-]{height:32px!important}</style>')
s=re.sub(r'\n?<script id="usw-js">.*?</script>','',s,flags=re.S)
if 'id="look-css"' in s: s=re.sub(r'<style id="look-css">.*?</style>',lambda m:BLK,s,flags=re.S)
else: s=s.rstrip('\n')+'\n'+BLK+'\n'
s=s.replace(BLK,BLK+'<script id="usw-js">'+open('src/usw.js',encoding='utf-8').read().strip()+'</script>',1)
# Staunen-/Studieren-Balken: ein Wort weniger, dafür „usw...“ (Steuart 28.11.)
s=s.replace('zitate · redewendungen · grammatikwörter · geschichte','zitate · redewendungen · grammatikwörter usw...').replace('grammatik · tests · hilfsmittel','grammatik · tests usw...')
s=re.sub(r'(grammatikwörter|tests) usw\.(?!\.)',r'\1 usw...',s)
s=re.sub(r'(<meta name="app-version" content=")[^"]+(")',lambda m:m.group(1)+VER+m.group(2),s,count=1)
open(f,'w',encoding='utf-8').write(s);print(f,'ok',VER)
