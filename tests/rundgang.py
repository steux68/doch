#!/usr/bin/env python3
"""Rundgang durch alle Ansichten von DOCH: jede Ansicht öffnen, Bild machen, JS-Fehler sammeln.

Aufruf:
  python3 tests/rundgang.py                      -> Bilder nach tests/bilder/, Abbruch bei JS-Fehlern
  python3 tests/rundgang.py --vergleich ALT.html -> dieselben Ansichten auch mit ALT.html,
                                                    Bild für Bild vergleichen (tests/bilder/*_diff.png)
Braucht: pip install playwright pillow && playwright install chromium
Ohne Netz: alle Anfragen außer file:// werden blockiert, Zufall & Uhr sind festgelegt,
damit zwei Läufe dasselbe Bild ergeben."""
import os, sys, shutil
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BILDER = os.path.join(ROOT, 'tests', 'bilder')

# Zufall & Datum festlegen (Zitat des Tages usw. sonst jedes Mal anders); die Uhr läuft ab 29.11.2026 10:00 weiter
FEST = """(()=>{let s=12345;Math.random=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646};
const T=new Date('2026-11-29T10:00:00+01:00').getTime(),D=Date;
const N=()=>T+performance.now();window.Date=class extends D{constructor(...a){super(...(a.length?a:[N()]))}static now(){return N()}};})();"""

# erst direkt vor dem Bild: Endlos-Animationen (pulsierende Ringe, Cursor) abschalten
STILL = """()=>{const st=document.createElement('style');
st.textContent='*,*::before,*::after{animation:none!important;caret-color:transparent!important}';
document.head.appendChild(st)}"""

# auf Bilder (auch CSS-Hintergründe) & Schriften warten
WARTEN = """()=>{const lade=u=>new Promise(r=>{const i=new Image();i.onload=i.onerror=()=>(i.decode?i.decode().catch(()=>0):0).then(r);i.src=u;setTimeout(r,4000)});
const urls=new Set();for(const e of document.querySelectorAll('*')){for(const p of ['::before','::after',null]){
const b=getComputedStyle(e,p).backgroundImage;if(b&&b!=='none')for(const m of b.matchAll(/url\\(["']?([^"')]+)/g))urls.add(m[1]);}}
return Promise.all([document.fonts.ready,...[...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,4000)})),...[...urls].filter(u=>!u.startsWith('data:')).map(lade)])}"""


def klick(sel):
    """echter Klick auf das erste sichtbare Element (wie ein Finger)"""
    return ('klick', sel)


# (Name, Schritte) – Schritt = klick(...) oder JS, das im Browser läuft; danach kurz warten
def tab(alt, neu):
    """Bereich öffnen: neue Tab-Leiste (nav.tabA) oder – in alten Ständen – die Balken .hb"""
    return klick('nav.tabA button[data-k="%s"], .hb[data-k="%s"]' % (neu, alt))


def schalter():
    return klick('#dsw4')


def zu(id_):
    return "()=>{const e=document.getElementById('%s');const s=document.getElementById('hscroll');if(e&&s&&document.documentElement.classList.contains('tabs'))s.scrollTo(0,e.getBoundingClientRect().top-s.getBoundingClientRect().top+s.scrollTop-4)}" % id_


ANSICHTEN = [
    ('01_start', []),
    ('02_grammatik', [tab('home', 'g')]),
    ('03_tests', [tab('test', 't')]),
    ('04_hilfsmittel', [tab('links', 'h')]),
    ('05_staunen', [schalter()]),
    ('06_zitate', [schalter(), "()=>document.getElementById('hscroll').scrollTo(0,400)"]),
    ('07_redewendungen', [tab('wow', 'w'), zu('p-rede')]),
    ('08_grammatikwoerter', [tab('wow', 'w')]),
    ('09_geschichte', [tab('hist', 'z')]),
    ('10_gruppe_satz', [tab('home', 'g'), klick('#g0')]),
    ('11_thema', ["()=>openTopic(Object.keys(GT)[0])"]),
    ('12_lueckentext', [tab('test', 't'), klick('#goLueck')]),
    ('13_text_pruefen', [tab('test', 't'), klick('#goWrite')]),
    ('14_einstellungen', [tab('test', 't'), klick('#goSet')]),
    ('15_impressum', ["()=>document.getElementById('cogb').click()"]),
    ('16_modalverben', ["()=>{openTopic('modal');idx=3;render()}"]),  # 13.12.: Wer schiebt? ist jetzt Lernkarte 4
    ('17_modalverben_wie_sicher', ["()=>{openTopic('modal');idx=9;render()}"]),
    ('18_mein_ziel_themen', [klick('#szC .szgo'), klick('#mzPop [data-l="B1"]'), klick('#mzPop [data-m="b"]')]),
    ('19_mein_ziel_plan', ["()=>{store.ziel=[{l:'C1',t:null}];save()}", klick('#szC .szgo')]),
    ('20_bausteine_satz', ['()=>bzAuf()', klick('#bzPop [data-m="e"]'), klick('#bzEin .sx-r')]),
    ('21_seitenmenue', [tab('home', 'g'), klick('#bmG')]),
    ('22_seitenmenue_thema', ["()=>openTopic('modal')", klick('#bmG')]),
]


def rundgang(datei, endung, pw):
    b = pw.chromium.launch()
    fehler = []
    for name, schritte in ANSICHTEN:
        ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=1,
                            reduced_motion='reduce', locale='de-AT', timezone_id='Europe/Vienna')
        ctx.add_init_script(FEST)
        pg = ctx.new_page()
        pg.on('pageerror', lambda e, n=name: fehler.append('%s: %s' % (n, e)))
        pg.route('**/*', lambda r: r.continue_() if r.request.url.startswith('file:') else r.abort())
        pg.goto('file://' + datei)
        pg.wait_for_timeout(900)
        for js in schritte:
            try:
                if isinstance(js, tuple):
                    pg.locator(js[1]).locator('visible=true').first.click(timeout=3000)
                else:
                    pg.evaluate(js)
            except Exception as e:
                fehler.append('%s: %s' % (name, str(e).splitlines()[0]))
            pg.wait_for_timeout(700)
        # warten, bis Bilder & Schriften da sind und nichts mehr nachlädt
        pg.evaluate(WARTEN)
        pg.wait_for_timeout(1500)
        pg.evaluate(STILL)
        pg.wait_for_timeout(150)
        pg.screenshot(path=os.path.join(BILDER, name + endung + '.png'))
        ctx.close()
    b.close()
    return fehler


TOLERANZ = 300  # so viele Pixel dürfen sich unterscheiden (Pendel, Kantenglättung)


def vergleich():
    from PIL import Image, ImageChops
    anders = []
    for name, _ in ANSICHTEN:
        a = Image.open(os.path.join(BILDER, name + '_alt.png')).convert('RGB')
        n = Image.open(os.path.join(BILDER, name + '.png')).convert('RGB')
        if a.size != n.size:
            anders.append('%s: andere Größe %s / %s' % (name, a.size, n.size)); continue
        # nur deutliche Unterschiede zählen (Kantenglättung ignorieren)
        d = ImageChops.difference(a, n).convert('L').point(lambda v: 255 if v > 40 else 0)
        box = d.getbbox()
        px = d.histogram()[255]
        if px > TOLERANZ:
            d.save(os.path.join(BILDER, name + '_diff.png'))
            anders.append('%s: %d Pixel anders (Bereich %s)' % (name, px, box))
        elif px:
            print('  %s: %d Pixel anders – unter der Toleranz (Bewegung/Kanten)' % (name, px))
    return anders


def main():
    if os.path.isdir(BILDER):
        shutil.rmtree(BILDER)
    os.makedirs(BILDER)
    alt = sys.argv[sys.argv.index('--vergleich') + 1] if '--vergleich' in sys.argv else None
    with sync_playwright() as pw:
        fehler = rundgang(os.path.join(ROOT, 'index.html'), '', pw)
        if alt:
            # neben index.html legen, damit img/, common.js usw. gefunden werden
            kopie = os.path.join(ROOT, '_vergleich_alt.html')
            shutil.copyfile(alt, kopie)
            try:
                fehler_alt = rundgang(kopie, '_alt', pw)
            finally:
                os.remove(kopie)
    print('%d Ansichten, Bilder in tests/bilder/' % len(ANSICHTEN))
    if alt:
        anders = vergleich()
        print('Vergleich mit %s: %s' % (alt, 'alle Bilder gleich' if not anders else '%d Ansichten anders' % len(anders)))
        for z in anders:
            print('  ' + z)
        neu = [f for f in fehler if f not in fehler_alt]
        if fehler_alt:
            print('(alte Fassung hatte schon %d Fehler)' % len(fehler_alt))
        fehler = neu
    if fehler:
        sys.exit('JS-Fehler:\n  ' + '\n  '.join(fehler))
    print('keine JS-Fehler')
    import subprocess
    sys.exit(subprocess.call([sys.executable, os.path.join(ROOT, 'tests', 'banner_check.py')]))


if __name__ == '__main__':
    main()
