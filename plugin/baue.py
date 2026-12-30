#!/usr/bin/env python3
"""Baut aus web/ die Browser-Plugins: dist/chrome (auch Edge, Brave) und dist/firefox, dazu je ein ZIP.
Aufruf: python3 plugin/baue.py   (braucht Pillow für die Symbole)"""
import json, pathlib, shutil, zipfile
from PIL import Image

HIER = pathlib.Path(__file__).resolve().parent
WEB, DIST = HIER.parent / "web", HIER.parent / "dist"


def ersetze(text, alt, neu):
    assert text.count(alt) == 1, f"{text.count(alt)}x gefunden: {alt[:60]}"
    return text.replace(alt, neu)


def seite():
    """welt.html -> leiste.html + leiste.js (Plugins erlauben kein Skript direkt in der Seite)."""
    html = (WEB / "welt.html").read_text("utf-8")
    vorn, rest = html.split("<script>\n", 1)
    js, hinten = rest.split("</script>", 1)
    html = vorn + '<script src="leiste.js"></script>' + hinten
    html = ersetze(html, '<link rel="manifest" href="welt.webmanifest">\n', "")
    html = ersetze(html, '<link rel="apple-touch-icon" href="welt-icon.png">\n', "")
    html = ersetze(html, 'href="welt-icon.png"', 'href="icon-32.png"')
    html = ersetze(html, '⛶ Vollbild</button>', '⛶ Vollbild</button><button id="imTab">↗ Großer Tab</button>')
    html = html.replace('href="../', 'target="_blank" rel="noreferrer" href="https://zeki-ai.com/')
    zeilen = js.split("\n")
    rest = [z for z in zeilen if "serviceWorker" not in z]
    assert len(zeilen) - len(rest) == 1
    js = ersetze("\n".join(rest), "new Hls()", "new Hls({ enableWorker: false })")
    js += ('\n// Nur im Plugin: dieselbe Ansicht groß in einem eigenen Tab\n'
           'document.getElementById("imTab").onclick = () => { document.getElementById("vid").pause(); window.open("leiste.html"); };\n')
    return html, js


html, js = seite()
grund = json.loads((HIER / "manifest.json").read_text("utf-8"))
eigen = {
    "chrome": {"minimum_chrome_version": "116", "permissions": ["sidePanel"],
               "side_panel": {"default_path": "leiste.html"}, "background": {"service_worker": "hintergrund.js"}},
    "firefox": {"sidebar_action": {"default_panel": "leiste.html", "default_title": "Zeki TV",
                                   "default_icon": "icon-32.png", "open_at_install": False},
                "background": {"scripts": ["hintergrund.js"]},
                "browser_specific_settings": {"gecko": {"id": "zeki-tv@zeki-ai.com", "strict_min_version": "140.0",
                                                        "data_collection_permissions": {"required": ["none"]}}}},
}
for name, mehr in eigen.items():
    ziel = DIST / name
    shutil.rmtree(ziel, ignore_errors=True)
    ziel.mkdir(parents=True)
    (ziel / "manifest.json").write_text(json.dumps(grund | mehr, ensure_ascii=False, indent=2), "utf-8")
    (ziel / "leiste.html").write_text(html, "utf-8")
    (ziel / "leiste.js").write_text(js, "utf-8")
    shutil.copy(HIER / f"hintergrund-{name}.js", ziel / "hintergrund.js")
    for d in ("welt.js", "hls.min.js"):
        shutil.copy(WEB / d, ziel / d)
    shutil.copy(HIER.parent / "LIZENZ-hls.js.txt", ziel)
    bild = Image.open(WEB / "welt-icon.png").convert("RGBA")
    for g in (16, 32, 48, 128):
        bild.resize((g, g), Image.LANCZOS).save(ziel / f"icon-{g}.png")
    with zipfile.ZipFile(DIST / f"zeki-tv-{name}-{grund['version']}.zip", "w", zipfile.ZIP_DEFLATED) as z:
        for d in sorted(ziel.iterdir()):
            z.write(d, d.name)
    print("fertig:", name)
