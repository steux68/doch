#!/usr/bin/env python3
"""Baut index.html aus den Teilen in src/app/ (Reihenfolge: src/teile.json).

Aufruf:   python3 src/bauen.py            -> index.html + version.txt schreiben
          python3 src/bauen.py --pruefen  -> nur prüfen, ob index.html zum Stand der Teile passt

teile.json ist eine Liste. Jeder Eintrag hat
  "datei" (eine Datei) oder "dateien" (mehrere Stücke, werden direkt aneinandergehängt),
  optional "tag" (z. B. <style id="x">): dann kommt der Inhalt zwischen tag und </style> bzw. </script>,
  optional "danach": Text (meist ein Zeilenumbruch) nach dem schließenden Tag.
Neue Teile: Datei in src/app/ anlegen (Nummer zwischen die Nachbarn) & in teile.json eintragen.

Prüfungen (Abbruch bei Fehler):
  - jede Datei aus teile.json existiert, keine Datei in src/app/ fehlt in teile.json
  - in jedem CSS-Block gehen { } auf (Kommentare & Zeichenketten werden übersprungen)
  - kein Teil enthält selbst ein schließendes </style> bzw. </script>
Danach: Version aus <meta name="app-version"> nach version.txt & common.js?v=…

Testkopie:  python3 src/bauen.py --muster NAME  -> baut aus src/muster/NAME.json eine eigene Seite
  (z. B. muster-tabs.html). NAME.json: {"ziel": "muster-tabs.html", "ohne": [Dateien aus src/app, die
  wegfallen], "ersetze": {Datei aus src/app: Ersatz aus src/muster, gleiche Stelle}, "vorne": [Einträge gleich nach dem ersten Teil], "hinten": [Einträge am Ende],
  "nach": {Datei aus src/app: Datei aus src/muster, die direkt dahinter in denselben Block kommt}}.
  Die Muster-Dateien liegen in src/muster/. index.html & version.txt bleiben unberührt.
"""
import os, re, sys, json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, 'src', 'app')


def lies(f, ordner=APP):
    with open(os.path.join(ordner, f), encoding='utf-8', newline='') as h:
        return h.read()


def css_klammern(text):
    """Gibt die Tiefe am Ende zurück (0 = alles geht auf) oder die Stelle, an der sie negativ wird."""
    tiefe, i, n = 0, 0, len(text)
    while i < n:
        c = text[i]
        if text.startswith('/*', i):
            j = text.find('*/', i + 2)
            i = n if j < 0 else j + 2
            continue
        if c in '"\'':
            j = i + 1
            while j < n and text[j] != c:
                j += 2 if text[j] == '\\' else 1
            i = j + 1
            continue
        if c == '{':
            tiefe += 1
        elif c == '}':
            tiefe -= 1
            if tiefe < 0:
                return ('zu viele }', text.count('\n', 0, i) + 1)
        i += 1
    return None if tiefe == 0 else ('%d { nicht geschlossen' % tiefe, None)


def bauen(muster=None):
    teile = json.load(open(os.path.join(ROOT, 'src', 'teile.json'), encoding='utf-8'))
    MU = os.path.join(ROOT, 'src', 'muster')
    if muster:
        for e in teile:
            e['ordner'] = APP
        mj = json.load(open(os.path.join(MU, muster + '.json'), encoding='utf-8'))
        ohne = set(mj.get('ohne', []))
        for e in teile:  # "ersetze": {"datei.js": "andere.js"} -> gleiche Stelle, Inhalt aus src/muster
            if e.get('datei') in mj.get('ersetze', {}):
                e['datei'] = mj['ersetze'][e['datei']]; e['ordner'] = MU
        for alt, neu in mj.get('nach', {}).items():  # neue Datei mitten in einem Block (z. B. ein neues Thema)
            for e in teile:
                if alt in (e.get('dateien') or []):
                    d = e['dateien'] = list(e['dateien']); d.insert(d.index(alt) + 1, 'muster/' + neu)
        for e in mj.get('vorne', []) + mj.get('hinten', []):
            e['ordner'] = MU
        teile = ([e for e in teile[:1]] + mj.get('vorne', []) +
                 [e for e in teile[1:] if not (set(e.get('dateien') or [e['datei']]) & ohne)] + mj.get('hinten', []))
    fehler, benutzt, out = [], set(), []
    for e in teile:
        dateien = e.get('dateien') or [e['datei']]
        ordner = e.get('ordner', APP)
        stuecke = []
        for f in dateien:
            ordner = MU if f.startswith('muster/') else e.get('ordner', APP)
            f = f[7:] if f.startswith('muster/') else f
            if not os.path.exists(os.path.join(ordner, f)):
                fehler.append('fehlt: ' + os.path.relpath(os.path.join(ordner, f), ROOT)); continue
            if ordner == APP:
                benutzt.add(f)
            stuecke.append((f, lies(f, ordner)))
        inhalt = ''.join(t for _, t in stuecke)
        tag = e.get('tag')
        if tag:
            art = 'style' if tag.lower().startswith('<style') else 'script'
            if ('</%s' % art) in inhalt.lower():
                fehler.append('%s enthält </%s>' % (dateien[0], art))
            if art == 'style':
                r = css_klammern(inhalt)
                if r:
                    # die Datei mit dem Problem suchen
                    wo = dateien[0]
                    for f, t in stuecke:
                        if css_klammern(t):
                            wo = f; break
                    fehler.append('CSS-Klammern in %s: %s%s' % (wo, r[0], '' if r[1] is None else ' (Zeile %d im Block)' % r[1]))
            out.append(tag + inhalt + '</%s>' % art)
        else:
            out.append(inhalt)
        out.append(e.get('danach', ''))
    uebrig = sorted(set(os.listdir(APP)) - benutzt)
    if uebrig and not muster:
        fehler.append('nicht in teile.json: ' + ', '.join(uebrig))
    if fehler:
        sys.exit('Bau abgebrochen:\n  ' + '\n  '.join(fehler))
    s = ''.join(out)
    from filigran import filigran
    s = filigran(s)
    v = re.search(r'name="app-version" content="([^"]+)"', s).group(1)
    s = re.sub(r'src="common\.js\?v=[^"]*"', 'src="common.js?v=%s"' % v, s)
    return s, v


def main():
    if '--muster' in sys.argv:
        name = sys.argv[sys.argv.index('--muster') + 1]
        s, v = bauen(name)
        ziel = json.load(open(os.path.join(ROOT, 'src', 'muster', name + '.json'), encoding='utf-8'))['ziel']
        open(os.path.join(ROOT, ziel), 'w', encoding='utf-8', newline='').write(s)
        print('Testkopie %s (%d Zeichen)' % (ziel, len(s))); return
    s, v = bauen()
    ziel = os.path.join(ROOT, 'index.html')
    alt = open(ziel, encoding='utf-8', newline='').read() if os.path.exists(ziel) else None
    if '--pruefen' in sys.argv:
        vt = open(os.path.join(ROOT, 'version.txt'), encoding='utf-8').read().strip()
        if alt != s or vt != v:
            sys.exit('index.html oder version.txt passt nicht zu den Teilen: bitte python3 src/bauen.py')
        print('ok: index.html passt zu den Teilen (Version %s)' % v); return
    if alt != s:
        open(ziel, 'w', encoding='utf-8', newline='').write(s)
    open(os.path.join(ROOT, 'version.txt'), 'w', encoding='utf-8').write(v + '\n')
    print('%s index.html (%d Zeichen), Version %s' % ('neu:' if alt != s else 'gleich:', len(s), v))


if __name__ == '__main__':
    main()
