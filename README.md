# Contao Playlist-Bundle

Audio-Playlists für Contao mit eigenem Player: keine externen Dienste, keine Cookies, kein JavaScript-Framework.

> **Status: frühe Version.** Im Einsatz auf einer Contao-5.7-Seite, noch nicht auf anderen Versionen getestet.

## Funktionen

- Inhaltselement **Playlist**: Dateien wählen und per Ziehen sortieren
- Inhaltselement **Playlists mit Reitern**: mehrere Playlists als Unterelemente
- Titel und Untertitel aus den Datei-Metadaten (Titel, Bildunterschrift)
- Es läuft immer nur ein Titel, danach folgt der nächste der Liste
- Bedienung per Tastatur, Media Session API für Sperrbildschirm und Kopfhörer
- Ohne JavaScript bleiben die Audio-Elemente des Browsers
- Twig-Templates

## Voraussetzungen

PHP 8.3 oder neuer, Contao 5.7. Contao 6 wird nach einem Test ergänzt.

## Installation

Das Paket ist noch nicht auf Packagist. Bis dahin per Git-Repository, in der `composer.json` des Projekts:

```json
"repositories": [
    { "type": "vcs", "url": "https://github.com/kikmedia/contao-playlist-bundle" }
]
```

```bash
composer require kikmedia/contao-playlist-bundle:dev-main
php vendor/bin/contao-console contao:migrate
```

## Verwendung

1. Audiodateien (MP3, M4A, OGG) in einen **öffentlichen** Ordner der Dateiverwaltung legen.
2. In den Metadaten der Datei Titel und Bildunterschrift eintragen.
3. Inhaltselement **Playlist** anlegen, die Überschrift wird zum Namen des Reiters.
4. Für Reiter zuerst **Playlists mit Reitern** anlegen und die Playlists darin.

## Anpassen

Farben über CSS-Variablen:

```css
.kpl, .kpl-tabs { --kpl-accent: #8c2f2b; --kpl-line: #eee; --kpl-muted: #666; }
```

Die Templates `content_element/playlist` und `content_element/playlist_tabs` lassen sich wie üblich überschreiben.

## Tests

`tests/js` prüft den Player im Browser (Playwright):

```bash
python3 tests/js/player_test.py
```

## Rechtliches

Wer Aufnahmen veröffentlicht, muss die Rechte daran klären. In Deutschland ist für geschützte Kompositionen in der Regel eine GEMA-Lizenz nötig.

## Lizenz

LGPL-3.0-or-later
