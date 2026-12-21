# Sicherheit

## Sicherheitslücke melden

Bitte keine öffentlichen Issues für Sicherheitslücken. Schreib an **office@kikmedia.de** oder nutze auf GitHub unter „Security“ den Punkt „Report a vulnerability“. Du bekommst in der Regel innerhalb weniger Tage eine Antwort.

## Unterstützte Versionen

Sicherheitskorrekturen gibt es für die jeweils neueste Version (`0.x`).

## Wie das Bundle geprüft wird

- Composer-Audit gegen Contao 5.7 und 6.0, wöchentlich und bei jedem Push
- Statische Analyse mit PHPStan, Coding Standard mit ECS (Contao-Regeln), ESLint für das JavaScript
- CodeQL für das JavaScript
- Dependabot für GitHub Actions, npm und die Prüfwerkzeuge
