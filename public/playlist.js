(function () {
    'use strict';

    let current = null;

    function formatTime(seconds) {
        if (!Number.isFinite(seconds)) {
            return '';
        }

        const total = Math.round(seconds);

        return Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0');
    }

    function create(tag, className, label) {
        const element = document.createElement(tag);
        element.className = className;

        if (tag === 'button') {
            element.type = 'button';
        }

        if (label) {
            element.setAttribute('aria-label', label);
        }

        return element;
    }

    function play(audio) {
        audio.play().catch(function () {});
    }

    function initList(player) {
        const labels = player.dataset;
        const stage = player.querySelector('.kpl-stage');
        const tracks = Array.from(player.querySelectorAll('.kpl-track')).map(function (row) {
            return { row: row, audio: row.querySelector('audio'), title: row.querySelector('.kpl-title').textContent };
        });

        if (!tracks.length || !stage) {
            return;
        }

        let selected = 0;

        const toggle = create('button', 'kpl-toggle');
        const next = create('button', 'kpl-next', labels.labelNext);
        const timeline = create('div', 'kpl-timeline');
        const elapsed = create('span', 'kpl-elapsed');
        const seek = create('input', 'kpl-seek', labels.labelSeek);
        const total = create('span', 'kpl-total');

        seek.type = 'range';
        seek.min = '0';
        seek.max = '1000';
        seek.value = '0';
        elapsed.textContent = '0:00';
        timeline.append(elapsed, seek, total);
        stage.append(toggle);

        if (tracks.length > 1) {
            stage.append(next);
        }

        stage.append(timeline);

        function toggleTrack(index) {
            const audio = tracks[index].audio;

            if (audio.paused) {
                play(audio);
            } else {
                audio.pause();
            }
        }

        function render() {
            const track = tracks[selected];
            const audio = track.audio;
            const ratio = Number.isFinite(audio.duration) && audio.duration ? audio.currentTime / audio.duration : 0;

            tracks.forEach(function (item, index) {
                const playing = !item.audio.paused && !item.audio.ended;
                item.row.classList.toggle('kpl-active', index === selected);
                item.row.classList.toggle('kpl-playing', playing);
                item.button.setAttribute('aria-label', (playing ? labels.labelPause : labels.labelPlay) + ': ' + item.title);
            });

            const playing = !audio.paused && !audio.ended;
            stage.classList.toggle('kpl-playing', playing);
            toggle.setAttribute('aria-label', (playing ? labels.labelPause : labels.labelPlay) + ': ' + track.title);
            next.disabled = selected === tracks.length - 1;
            seek.value = String(Math.round(ratio * 1000));
            seek.style.setProperty('--kpl-progress', (ratio * 100) + '%');
            elapsed.textContent = formatTime(audio.currentTime);
            total.textContent = formatTime(audio.duration);
            seek.setAttribute('aria-valuetext', elapsed.textContent + ' / ' + total.textContent);
        }

        function mediaSession(index) {
            if (!('mediaSession' in navigator)) {
                return;
            }

            navigator.mediaSession.metadata = new MediaMetadata({ title: tracks[index].title, album: labels.title || '' });
            navigator.mediaSession.setActionHandler('play', function () { play(tracks[index].audio); });
            navigator.mediaSession.setActionHandler('pause', function () { tracks[index].audio.pause(); });
            navigator.mediaSession.setActionHandler('previoustrack', index > 0 ? function () { play(tracks[index - 1].audio); } : null);
            navigator.mediaSession.setActionHandler('nexttrack', index < tracks.length - 1 ? function () { play(tracks[index + 1].audio); } : null);
        }

        tracks.forEach(function (track, index) {
            const audio = track.audio;
            const info = track.row.querySelector('.kpl-info');
            const time = create('span', 'kpl-time');

            track.button = create('button', 'kpl-select');
            track.button.append(info, time);
            track.row.prepend(track.button);
            audio.removeAttribute('controls');

            track.button.addEventListener('click', function () {
                selected = index;
                toggleTrack(index);
                render();
            });

            audio.addEventListener('play', function () {
                if (current && current !== audio) {
                    current.pause();
                }

                current = audio;
                selected = index;
                render();
                mediaSession(index);
            });
            audio.addEventListener('pause', render);
            audio.addEventListener('timeupdate', render);
            audio.addEventListener('loadedmetadata', function () {
                time.textContent = formatTime(audio.duration);
                render();
            });
            audio.addEventListener('ended', function () {
                if (index < tracks.length - 1) {
                    play(tracks[index + 1].audio);
                } else {
                    render();
                }
            });
        });

        toggle.addEventListener('click', function () { toggleTrack(selected); });
        next.addEventListener('click', function () { play(tracks[selected + 1].audio); });
        seek.addEventListener('input', function () {
            const audio = tracks[selected].audio;

            if (Number.isFinite(audio.duration)) {
                audio.currentTime = seek.value / 1000 * audio.duration;
                render();
            }
        });

        player.classList.add('kpl-ready');
        render();

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver(function (entries) {
                if (!entries.some(function (entry) { return entry.isIntersecting; })) {
                    return;
                }

                observer.disconnect();
                tracks.forEach(function (track) {
                    if (track.audio.paused && track.audio.readyState === 0) {
                        track.audio.preload = 'metadata';
                        track.audio.load();
                    }
                });
            });
            observer.observe(player);
        }
    }

    function initTabs(wrapper, number) {
        const panels = Array.from(wrapper.children).filter(function (child) { return child.querySelector('[data-kpl]'); });

        if (panels.length < 2) {
            return;
        }

        const tablist = create('div', 'kpl-tablist', wrapper.dataset.label);
        tablist.setAttribute('role', 'tablist');

        const tabs = panels.map(function (panel, index) {
            const list = panel.querySelector('[data-kpl]');
            const headline = panel.querySelector('h1, h2, h3, h4, h5, h6');
            const tab = create('button', 'kpl-tab');
            const id = 'kpl-' + number + '-' + index;

            tab.textContent = list.dataset.title || String(index + 1);
            tab.id = id + '-tab';
            tab.setAttribute('role', 'tab');
            panel.id = panel.id || id;
            tab.setAttribute('aria-controls', panel.id);
            panel.setAttribute('role', 'tabpanel');
            panel.setAttribute('aria-labelledby', tab.id);

            if (headline) {
                headline.hidden = true;
            }

            tablist.append(tab);

            return tab;
        });

        function select(selected) {
            tabs.forEach(function (tab, index) {
                tab.setAttribute('aria-selected', String(index === selected));
                tab.tabIndex = index === selected ? 0 : -1;
                panels[index].hidden = index !== selected;
            });
        }

        tabs.forEach(function (tab, index) {
            tab.addEventListener('click', function () { select(index); });
            tab.addEventListener('keydown', function (event) {
                const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];

                if (!step) {
                    return;
                }

                event.preventDefault();
                const target = (index + step + tabs.length) % tabs.length;
                select(target);
                tabs[target].focus();
            });
        });

        wrapper.prepend(tablist);
        select(0);
    }

    document.querySelectorAll('[data-kpl]').forEach(initList);
    document.querySelectorAll('[data-kpl-tabs]').forEach(initTabs);
})();
