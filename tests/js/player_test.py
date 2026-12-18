"""Runs the player against static markup equal to the Twig output. Needs playwright and ffmpeg."""
import functools
import http.server
import pathlib
import shutil
import subprocess
import tempfile
import threading

from playwright.sync_api import sync_playwright

public = pathlib.Path(__file__).resolve().parents[2] / 'public'
tmp = pathlib.Path(tempfile.mkdtemp())

for name in ('playlist.js', 'playlist.css'):
    shutil.copy(public / name, tmp / name)

for i in (1, 2):
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'lavfi', '-i', f'sine=frequency={300 * i}:duration=3', str(tmp / f'{i}.wav')], check=True)


def playlist(title):
    rows = ''.join(
        f'<li class="kpl-track"><div class="kpl-info"><span class="kpl-title">{title} {i}</span></div>'
        f'<audio controls preload="none" src="{i}.wav"></audio></li>'
        for i in (1, 2)
    )
    return (f'<div class="content-playlist"><h3>{title}</h3><div class="kpl" data-kpl data-title="{title}" data-label-play="Abspielen" '
            f'data-label-pause="Pause" data-label-previous="Vorheriger Titel" data-label-next="Nächster Titel" data-label-seek="Position">'
            f'<div class="kpl-stage"></div><ol class="kpl-list">{rows}</ol></div></div>')


(tmp / 'index.html').write_text(
    '<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="playlist.css">'
    f'<div class="kpl-tabs" data-kpl-tabs data-label="Playlists">{playlist("Maritim")}{playlist("Chanson")}</div>'
    '<script src="playlist.js"></script>'
)

handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(tmp))
handler.log_message = lambda *args: None
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
threading.Thread(target=server.serve_forever, daemon=True).start()

with sync_playwright() as p:
    browser = p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    page = browser.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(f'http://127.0.0.1:{server.server_port}/index.html')
    playing = lambda: page.evaluate('[...document.querySelectorAll("audio")].map(a => !a.paused)')

    assert page.get_by_role('tab').all_inner_texts() == ['Maritim', 'Chanson']
    assert playing() == [False] * 4, 'nothing starts by itself'
    page.get_by_role('button', name='Abspielen: Maritim 1').first.click()
    page.wait_for_function('!document.querySelector("audio").paused')
    page.wait_for_function('document.querySelector(".kpl-time").textContent === "0:03"')
    page.get_by_role('button', name='Nächster Titel').first.click()
    page.wait_for_timeout(300)
    assert playing() == [False, True, False, False], playing()
    page.get_by_role('tab', name='Maritim').press('ArrowRight')
    assert page.get_by_role('button', name='Abspielen: Chanson 1').first.is_visible()
    page.get_by_role('button', name='Abspielen: Chanson 1').first.click()
    page.wait_for_timeout(300)
    assert playing() == [False, False, True, False], 'one track at a time across lists'
    page.get_by_role('button', name='Pause: Chanson 1').first.click()
    assert playing() == [False] * 4
    page.get_by_role('button', name='Abspielen: Chanson 1').first.click()
    page.wait_for_function('!document.querySelectorAll("audio")[3].paused', timeout=6000)
    assert not errors, errors
    browser.close()

server.shutdown()
shutil.rmtree(tmp)
print('OK')
