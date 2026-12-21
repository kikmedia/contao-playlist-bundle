# Sicherheit · Security

[Deutsch](#deutsch) · [English](#english)

## Deutsch

### Sicherheitslücke melden

Bitte keine öffentlichen Issues für Sicherheitslücken. Schreib an **office@kikmedia.de** oder nutze auf GitHub unter „Security“ den Punkt „Report a vulnerability“. Du bekommst in der Regel innerhalb weniger Tage eine Antwort.

### Unterstützte Versionen

Sicherheitskorrekturen gibt es für die jeweils neueste Version (`0.x`).

### Wie das Bundle geprüft wird

- Composer-Audit gegen Contao 5.7 und 6.0, wöchentlich und bei jedem Push
- Statische Analyse mit PHPStan, Coding Standard mit ECS (Contao-Regeln), ESLint für das JavaScript
- CodeQL für das JavaScript
- Dependabot für GitHub Actions, npm und die Prüfwerkzeuge

## English

### Reporting a vulnerability

Please do not open public issues for security vulnerabilities. Write to **office@kikmedia.de** or use "Report a vulnerability" under "Security" on GitHub. You can usually expect an answer within a few days.

### Supported versions

Security fixes are provided for the latest version (`0.x`).

### How the bundle is checked

- Composer audit against Contao 5.7 and 6.0, weekly and on every push
- Static analysis with PHPStan, coding standard with ECS (Contao rules), ESLint for the JavaScript
- CodeQL for the JavaScript
- Dependabot for GitHub Actions, npm and the check tools
