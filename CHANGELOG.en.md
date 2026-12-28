# Changelog

[Deutsch](CHANGELOG.md) · **English**

## [0.2.4] - 2026-12-28

- The cover is generated at 320 × 320 pixels instead of 480 × 480 (smaller files, enough for display up to about 160 pixels at double pixel density)

## [0.2.2] - 2026-12-21

- English README and changelog, bilingual SECURITY.md, bilingual description in `composer.json`

## [0.2.1] - 2026-12-21

- Checks in GitHub Actions: PHPStan, ECS (Contao rules), ESLint, Composer audit, CodeQL, browser test of the player; Dependabot and SECURITY.md
- README with screenshots of the player and the back end

## [0.2.0] - 2026-12-18

- Contao 6 allowed (`contao/core-bundle ^5.7 || ^6.0`), directly used Symfony components listed in `composer.json`
- GitHub Actions: tests against Contao 5.7 and 6.0 on PHP 8.3 to 8.5

## [0.1.0] - 2026-12-18

First release.

- Content element "Playlist": choose and sort MP3, M4A and OGG files, title and subtitle from the file metadata
- Content element "Playlists with tabs": several playlists as child elements
- Custom player without external services and without cookies, keyboard accessible, with Media Session API
- Without JavaScript the browser's own audio elements remain
- Twig templates, texts in German and English
- Requirements: PHP 8.3, Contao 5.7
