# Contao Playlist-Bundle

**Deutsch** · [English](README.en.md)

[![Tests](https://github.com/kikmedia/contao-playlist-bundle/actions/workflows/tests.yml/badge.svg)](https://github.com/kikmedia/contao-playlist-bundle/actions/workflows/tests.yml) [![Code-Qualität](https://github.com/kikmedia/contao-playlist-bundle/actions/workflows/quality.yml/badge.svg)](https://github.com/kikmedia/contao-playlist-bundle/actions/workflows/quality.yml) [![Sicherheit](https://github.com/kikmedia/contao-playlist-bundle/actions/workflows/security.yml/badge.svg)](https://github.com/kikmedia/contao-playlist-bundle/actions/workflows/security.yml)

Audio-Playlists für Contao mit eigenem Player: keine externen Dienste, keine Cookies, kein JavaScript-Framework.

> **Status: frühe Version.** Im Einsatz auf einer Contao-5.7-Seite. Für Contao 6 gibt es einen automatischen Test, aber noch keinen Praxiseinsatz.

![Der Player im Frontend: Play-Knopf, Fortschrittsbalken, Titelliste und rundes Bild](docs/player.png)

## Funktionen

- Inhaltselement **Playlist**: Dateien wählen und per Ziehen sortieren
- Inhaltselement **Playlists mit Reitern**: mehrere Playlists als Unterelemente
- Titel und Untertitel aus den Datei-Metadaten (Titel, Bildunterschrift)
- Es läuft immer nur ein Titel, danach folgt der nächste der Liste
- Bedienung per Tastatur, Media Session API für Sperrbildschirm und Kopfhörer
- Ohne JavaScript bleiben die Audio-Elemente des Browsers
- Twig-Templates
- Texte im Backend und im Player auf Deutsch und Englisch

## Voraussetzungen

Contao 5.7 mit PHP 8.3 oder neuer, Contao 6.0 mit PHP 8.4 oder neuer. Beide Versionen werden bei jedem Push in GitHub Actions geprüft.

## Installation

Das Paket liegt auf [Packagist](https://packagist.org/packages/kikmedia/contao-playlist-bundle). Im Contao Manager unter „Pakete“ nach `kikmedia/contao-playlist-bundle` suchen und installieren, oder per Composer:

```bash
composer require kikmedia/contao-playlist-bundle
php vendor/bin/contao-console contao:migrate
```

## Verwendung

1. Audiodateien (MP3, M4A, OGG) in einen **öffentlichen** Ordner der Dateiverwaltung legen.
2. In den Metadaten der Datei Titel und Bildunterschrift eintragen.
3. Inhaltselement **Playlist** anlegen, die Überschrift wird zum Namen des Reiters.
4. Für Reiter zuerst **Playlists mit Reitern** anlegen und die Playlists darin.

![Das Inhaltselement Playlist im Backend: Audiodateien, Bild zur Playlist und Template](docs/backend.png)

Im Backend wählst du die Audiodateien und optional ein Bild, das rund neben dem Play-Knopf erscheint. Den Alternativtext des Bildes pflegst du in den Metadaten der Datei.

## Anpassen

Farben über CSS-Variablen:

```css
.kpl, .kpl-tabs { --kpl-accent: #8c2f2b; --kpl-line: #eee; --kpl-muted: #666; }
```

Die Templates `content_element/playlist` und `content_element/playlist_tabs` lassen sich wie üblich überschreiben.

## Qualität und Sicherheit

Bei jedem Push laufen in GitHub Actions: Tests gegen Contao 5.7 und 6.0, PHPStan, Coding Standard (ECS mit den Contao-Regeln), ESLint, Composer-Audit und CodeQL. Dependabot hält Actions und Werkzeuge aktuell. Sicherheitslücken bitte nach [SECURITY.md](SECURITY.md) melden.

## Tests

`tests/js` prüft den Player im Browser (Playwright):

```bash
python3 tests/js/player_test.py
```

## Rechtliches

Wer Aufnahmen veröffentlicht, muss die Rechte daran klären. In Deutschland ist für geschützte Kompositionen in der Regel eine GEMA-Lizenz nötig.

## Lizenz

LGPL-3.0-or-later
