# Changelog

**Deutsch** · [English](CHANGELOG.en.md)

## [0.2.4] - 2026-12-28

- Cover wird mit 320 × 320 Pixeln statt 480 × 480 erzeugt (kleinere Dateien, reicht für die Anzeige bis etwa 160 Pixel bei doppelter Pixeldichte)

## [0.2.2] - 2026-12-21

- Englische Fassungen von README und Changelog, zweisprachige SECURITY.md, zweisprachige Beschreibung in der `composer.json`

## [0.2.1] - 2026-12-21

- Prüfungen in GitHub Actions: PHPStan, ECS (Contao-Regeln), ESLint, Composer-Audit, CodeQL, Browsertest des Players; Dependabot und SECURITY.md
- README mit Screenshots von Player und Backend

## [0.2.0] - 2026-12-18

- Contao 6 erlaubt (`contao/core-bundle ^5.7 || ^6.0`), genutzte Symfony-Komponenten in `composer.json` eingetragen
- GitHub Actions: Prüfung gegen Contao 5.7 und 6.0 auf PHP 8.3 bis 8.5

## [0.1.0] - 2026-12-18

Erste Veröffentlichung.

- Inhaltselement "Playlist": MP3-, M4A- und OGG-Dateien wählen und sortieren, Titel und Untertitel aus den Datei-Metadaten
- Inhaltselement "Playlists mit Reitern": mehrere Playlists als Unterelemente
- Eigener Player ohne externe Dienste und ohne Cookies, bedienbar per Tastatur, mit Media Session API
- Ohne JavaScript bleiben die Audio-Elemente des Browsers
- Twig-Templates, Texte auf Deutsch und Englisch
- Voraussetzungen: PHP 8.3, Contao 5.7
