# Contao Playlist Bundle

[Deutsch](README.md) · **English**

[![Tests](https://github.com/kikmedia/contao-playlist-bundle/actions/workflows/tests.yml/badge.svg)](https://github.com/kikmedia/contao-playlist-bundle/actions/workflows/tests.yml) [![Code quality](https://github.com/kikmedia/contao-playlist-bundle/actions/workflows/quality.yml/badge.svg)](https://github.com/kikmedia/contao-playlist-bundle/actions/workflows/quality.yml) [![Security](https://github.com/kikmedia/contao-playlist-bundle/actions/workflows/security.yml/badge.svg)](https://github.com/kikmedia/contao-playlist-bundle/actions/workflows/security.yml)

Audio playlists for Contao with a custom player: no external services, no cookies, no JavaScript framework.

> **Status: early version.** In use on one Contao 5.7 site. Contao 6 is covered by an automated test but has not been used in practice yet.

![The player in the front end: play button, progress bar, track list and round picture](docs/player.png)

## Features

- Content element **Playlist**: pick files and sort them by dragging
- Content element **Playlists with tabs**: several playlists as child elements
- Title and subtitle come from the file metadata (title, caption)
- Only one track plays at a time, the next one in the list follows
- Keyboard control, Media Session API for lock screen and headphones
- Without JavaScript the browser's own audio elements remain
- Twig templates
- Back end and player labels in German and English

## Requirements

Contao 5.7 with PHP 8.3 or newer, Contao 6.0 with PHP 8.4 or newer. Both versions are tested on every push in GitHub Actions.

## Installation

The package is not on Packagist yet. Until then, install it from the Git repository. In your project's `composer.json`:

```json
"repositories": [
    { "type": "vcs", "url": "https://github.com/kikmedia/contao-playlist-bundle" }
]
```

```bash
composer require kikmedia/contao-playlist-bundle:dev-main
php vendor/bin/contao-console contao:migrate
```

## Usage

1. Put audio files (MP3, M4A, OGG) into a **public** folder of the file manager.
2. Enter title and caption in the file's metadata.
3. Create a **Playlist** content element. Its headline becomes the tab name.
4. For tabs, first create **Playlists with tabs** and add the playlists inside it.

![The Playlist content element in the back end: audio files, playlist picture and template](docs/backend.png)

In the back end you choose the audio files and, optionally, a picture that is shown as a circle next to the play button. Maintain the picture's alt text in the file metadata.

## Customizing

Colors via CSS variables:

```css
.kpl, .kpl-tabs { --kpl-accent: #8c2f2b; --kpl-line: #eee; --kpl-muted: #666; }
```

The templates `content_element/playlist` and `content_element/playlist_tabs` can be overridden as usual.

## Quality and security

Every push runs in GitHub Actions: tests against Contao 5.7 and 6.0, PHPStan, coding standard (ECS with the Contao rules), ESLint, Composer audit and CodeQL. Dependabot keeps actions and tools up to date. Please report vulnerabilities as described in [SECURITY.md](SECURITY.md).

## Tests

`tests/js` checks the player in a browser (Playwright):

```bash
python3 tests/js/player_test.py
```

## Legal

Anyone publishing recordings has to clear the rights first. In Germany, protected compositions usually require a GEMA licence.

## License

LGPL-3.0-or-later
