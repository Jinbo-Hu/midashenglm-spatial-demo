/* MiDashengLM-Spatial Demo Gallery — App Logic (Tabbed Pagination) */

(function () {
    'use strict';

    var currentAudio = null;
    var currentCard = null;

    // --- State ---
    var STATE = {
        activeSection: 'sfx',
        activeFilter: null
    };

    // --- Section configs ---
    var SECTION_CONFIG = {
        'sfx':          { label: 'Sound Effects',              hasFilter: false },
        'music':        { label: 'Music',                      hasFilter: false },
        'mixed':        { label: 'Mixed Audio',                hasFilter: false },
        'multilingual': { label: 'Multilingual Speech',        hasFilter: true,  filterField: '_lang',  extract: function(v) { return (v||'').toLowerCase(); } },
        'emotion':      { label: 'Emotional Speech',           hasFilter: true,  filterField: '_emotion', extract: function(v) { return (v||'').toLowerCase(); } },
        'hard':         { label: 'Hard Pronunciation Speech',  hasFilter: true,  filterField: '_lang',  extract: function(v) { var m = /\((\w+)\)/.exec(v||''); return m ? m[1].toLowerCase() : ''; } }
    };

    var TAB_ORDER = ['sfx', 'music', 'mixed', 'multilingual', 'emotion', 'hard'];

    // --- Helpers ---

    function escapeHtml(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function formatTime(sec) {
        if (!sec || isNaN(sec)) return '0:00';
        var m = Math.floor(sec / 60);
        var s = Math.floor(sec % 60);
        return m + ':' + (s < 10 ? '0' : '') + s;
    }

    function getSection(id) {
        for (var i = 0; i < MANIFEST.sections.length; i++) {
            if (MANIFEST.sections[i].id === id) return MANIFEST.sections[i];
        }
        return null;
    }

    function getFilterOptions(sectionId) {
        var config = SECTION_CONFIG[sectionId];
        if (!config || !config.hasFilter) return [];

        var section = getSection(sectionId);
        if (!section) return [];

        var seen = {};
        var options = [];
        for (var i = 0; i < section.samples.length; i++) {
            var fields = section.samples[i].fields;
            var rawVal = fields[config.filterField];
            var key = config.extract(rawVal);
            if (key && !seen[key]) {
                seen[key] = true;
                options.push(key);
            }
        }
        return options;
    }

    function getFilteredSamples(sectionId) {
        var section = getSection(sectionId);
        if (!section) return [];

        var config = SECTION_CONFIG[sectionId];
        if (!config || !config.hasFilter || !STATE.activeFilter) {
            return section.samples;
        }

        var filtered = [];
        for (var i = 0; i < section.samples.length; i++) {
            var fields = section.samples[i].fields;
            var rawVal = fields[config.filterField];
            var key = config.extract(rawVal);
            if (key === STATE.activeFilter) {
                filtered.push(section.samples[i]);
            }
        }
        return filtered;
    }

    // --- Rendering ---

    function renderHero() {
        var p = MANIFEST.paper;
        document.querySelector('.authors').textContent = p.authors;
        document.querySelector('.affiliation').textContent = p.affiliation;
        var linksEl = document.querySelector('.links');
        var links = p.links;
        if (links.arxiv) {
            var arxivUrl = links.arxiv === 'TBD' ? '#' : links.arxiv;
            linksEl.innerHTML += '<a href="' + arxivUrl + '">arXiv</a>';
        }
        if (links.demo) {
            linksEl.innerHTML += '<a href="' + links.demo + '">Demo Page</a>';
        }
        if (links.huggingface) {
            linksEl.innerHTML += '<a href="' + links.huggingface + '">Hugging Face</a>';
        }
        if (links.github) {
            linksEl.innerHTML += '<a href="' + links.github + '">GitHub</a>';
        }
    }

    function renderTabs() {
        var container = document.getElementById('demo-tabs');
        container.innerHTML = '';
        for (var i = 0; i < TAB_ORDER.length; i++) {
            var id = TAB_ORDER[i];
            var config = SECTION_CONFIG[id];
            if (!config) continue;
            var btn = document.createElement('button');
            btn.className = 'demo-tab' + (id === STATE.activeSection ? ' active' : '');
            btn.textContent = config.label;
            btn.dataset.section = id;
            btn.addEventListener('click', function () {
                var sid = this.dataset.section;
                STATE.activeSection = sid;
                STATE.activeFilter = null;
                renderTabs();
                renderFilter();
                renderActive();
            });
            container.appendChild(btn);
        }
    }

    function renderFilter() {
        var container = document.getElementById('demo-filter');
        container.innerHTML = '';

        var config = SECTION_CONFIG[STATE.activeSection];
        if (!config || !config.hasFilter) return;

        var options = getFilterOptions(STATE.activeSection);
        if (options.length <= 1) return;

        if (!STATE.activeFilter) {
            STATE.activeFilter = options[0];
        }

        for (var i = 0; i < options.length; i++) {
            var btn = document.createElement('button');
            btn.className = 'filter-btn' + (options[i] === STATE.activeFilter ? ' active' : '');
            btn.textContent = capitalize(options[i]);
            btn.dataset.filter = options[i];
            btn.addEventListener('click', function () {
                STATE.activeFilter = this.dataset.filter;
                renderFilter();
                renderActive();
            });
            container.appendChild(btn);
        }
    }

    function capitalize(str) {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    function renderActive() {
        var container = document.getElementById('demo-active');
        container.innerHTML = '';

        var section = getSection(STATE.activeSection);
        if (!section) return;

        var samples = getFilteredSamples(STATE.activeSection);

        var grid = document.createElement('div');
        grid.className = 'demo-grid';

        for (var i = 0; i < samples.length; i++) {
            grid.appendChild(renderCard(samples[i]));
        }

        container.appendChild(grid);
    }

    function renderCard(sample) {
        var fields = sample.fields;
        var wav = sample.wav;

        var card = document.createElement('div');
        card.className = 'demo-card';

        // All 6 fields as sub-fields (no tags, no main title)
        var subFieldsHtml = '';
        var fieldLabels = {
            'caption': 'Caption',
            'asr': 'ASR',
            'speech': 'Speech',
            'sfx': 'SFX',
            'music': 'Music',
            'env': 'Env'
        };
        for (var key in fieldLabels) {
            if (fields[key]) {
                subFieldsHtml += '<div class="caption-field">' +
                    '<span class="field-label">' + fieldLabels[key] + '</span>' +
                    '<span class="field-value">' + escapeHtml(fields[key]) + '</span>' +
                    '</div>';
            }
        }
        if (subFieldsHtml) {
            subFieldsHtml = '<div class="caption-fields">' + subFieldsHtml + '</div>';
        }

        card.innerHTML =
            '<div class="audio-player">' +
                '<button class="play-btn" data-wav="' + escapeHtml(wav) + '">&#9654;</button>' +
                '<div class="audio-bar"><div class="audio-progress"></div></div>' +
                '<span class="audio-time">0:00</span>' +
            '</div>' +
            subFieldsHtml;

        var playBtn = card.querySelector('.play-btn');
        var progressBar = card.querySelector('.audio-progress');
        var timeLabel = card.querySelector('.audio-time');
        var audioBar = card.querySelector('.audio-bar');

        playBtn.addEventListener('click', function () {
            togglePlay(card, playBtn, progressBar, timeLabel, wav);
        });

        audioBar.addEventListener('click', function (e) {
            if (currentCard === card && currentAudio) {
                var rect = audioBar.getBoundingClientRect();
                var ratio = (e.clientX - rect.left) / rect.width;
                currentAudio.currentTime = ratio * currentAudio.duration;
            }
        });

        return card;
    }

    function togglePlay(card, btn, progressBar, timeLabel, wav) {
        if (currentAudio) {
            currentAudio.pause();
            if (currentCard) {
                currentCard.classList.remove('playing');
                var prevBtn = currentCard.querySelector('.play-btn');
                if (prevBtn) {
                    prevBtn.innerHTML = '&#9654;';
                    prevBtn.classList.remove('playing');
                }
            }
            if (currentCard === card) {
                currentAudio = null;
                currentCard = null;
                return;
            }
        }

        var audio = new Audio(wav);
        currentAudio = audio;
        currentCard = card;

        card.classList.add('playing');
        btn.innerHTML = '&#9646;&#9646;';
        btn.classList.add('playing');

        audio.addEventListener('timeupdate', function () {
            if (audio.duration) {
                var pct = (audio.currentTime / audio.duration) * 100;
                progressBar.style.width = pct + '%';
                timeLabel.textContent = formatTime(audio.currentTime) + ' / ' + formatTime(audio.duration);
            }
        });

        audio.addEventListener('loadedmetadata', function () {
            timeLabel.textContent = '0:00 / ' + formatTime(audio.duration);
        });

        audio.addEventListener('ended', function () {
            card.classList.remove('playing');
            btn.innerHTML = '&#9654;';
            btn.classList.remove('playing');
            progressBar.style.width = '0%';
            timeLabel.textContent = formatTime(audio.duration);
            currentAudio = null;
            currentCard = null;
        });

        audio.play().catch(function (e) {
            console.error('Playback failed:', e);
            card.classList.remove('playing');
            btn.innerHTML = '&#9654;';
            btn.classList.remove('playing');
        });
    }

    // --- Init ---
    document.addEventListener('DOMContentLoaded', function () {
        renderHero();
        renderTabs();
        renderFilter();
        renderActive();
    });
})();
