# Zeki TV

Öffentliche Fernseh- und Radiosender im Browser und in der Seitenleiste. Kostenlos, ohne Konto, ohne Tracking.

- **Ohne Werbung** (Standard): 26 Fernseh- und 32 Radiosender
- **Mit Werbung**: 29 Fernseh- und 43 Radiosender, zum Beispiel TRT, ZDF und ORF
- Favoriten, Suche, Vollbild, Bedienung mit der Fernbedienung

Im Browser: https://zeki-ai.com/tv/

## Plugin installieren

ZIP herunterladen oder selbst bauen (siehe unten):

- [Chrome, Edge, Brave](https://github.com/kamilsaylik-design/Zeki-TV-2/raw/main/download/zeki-tv-chrome-1.0.0.zip)
- [Firefox](https://github.com/kamilsaylik-design/Zeki-TV-2/raw/main/download/zeki-tv-firefox-1.0.0.zip)

**Chrome, Edge, Brave (ab Version 116):** ZIP entpacken, `chrome://extensions` öffnen, „Entwicklermodus“ einschalten,
„Entpackte Erweiterung laden“ wählen und den Ordner auswählen. Ein Klick auf das Symbol öffnet Zeki TV am Rand.

**Firefox (ab Version 140):** Dauerhaft geht es erst, wenn Mozilla das Plugin signiert hat. Zum Testen `about:debugging` öffnen,
„Dieser Firefox“, „Temporäres Add-on laden“ und die Datei `manifest.json` auswählen.

Das Plugin spielt, solange die Seitenleiste offen ist.

## Bauen und testen

    python3 plugin/baue.py          # braucht Pillow, Ergebnis in dist/
    node --test test/test_welt.js

`web/` ist die einzige Quelle. Das Plugin entsteht daraus.

## Senderliste

Die Liste steht in `web/welt.js`, mit Begründung. „Ohne Werbung“ heißt: gesetzlich werbefrei oder allgemein als werbefrei
bekannt. Wo ein amtlicher Beleg fehlt, steht das bei den türkischen Sendern in der Liste. Danach `web/sender.m3u` neu erzeugen.

## Rechte

Zeki TV speichert und verändert keine Sendungen. Es öffnet die Internet-Streams der Sender. Namen, Marken und Inhalte
gehören den Sendern. Zeki TV ist kein Angebot dieser Sender und nicht mit ihnen verbunden. Wer als Sender nicht aufgeführt sein
möchte, kann ein Issue öffnen. Die Lizenz unten gilt nur für den Programmcode, nicht für die Sendungen.

Code: MIT-Lizenz (`LICENSE`). Enthält [hls.js](https://github.com/video-dev/hls.js), Apache-Lizenz 2.0 (`LIZENZ-hls.js.txt`).
