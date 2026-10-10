/* MiDashengLM-Spatial Demo — AF3-style stacked sections with tables */

(function () {
    'use strict';

    // --- Helpers ---

    function escapeHtml(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function audioType(path) {
        var ext = path.split('.').pop().toLowerCase();
        if (ext === 'flac') return 'audio/flac';
        if (ext === 'mp3') return 'audio/mpeg';
        if (ext === 'ogg') return 'audio/ogg';
        return 'audio/wav';
    }

    // --- Hero ---

    function renderHero() {
        var p = MANIFEST.paper;
        document.querySelector('.affiliation').textContent = p.affiliation;
        var linksEl = document.querySelector('.links');
        var links = p.links;
        var items = [
            { key: 'arxiv',       label: 'Paper',        icon: 'assets/icons/arxiv.svg' },
            { key: 'huggingface', label: 'Model', icon: 'assets/icons/huggingface.svg' },
            { key: 'github',      label: 'Code',       icon: 'assets/icons/github.svg' }
        ];
        for (var i = 0; i < items.length; i++) {
            var item = items[i];
            var url = links[item.key];
            if (!url || url === 'TBD') continue;
            linksEl.innerHTML += '<a href="' + url + '" target="_blank" rel="noopener">' +
                '<img src="' + item.icon + '" alt="' + item.label + ' logo">' +
                '<span>' + item.label + '</span></a>';
        }
    }

    // --- Demo sections ---

    // Sections with long text render as dialogue blocks (AF3 chat style)
    var CHAT_SECTIONS = {
        'spatial_audio_caption': true,
        'spatial_speech_transcription': true
    };

    function renderAudioEl(wav) {
        return '<audio controls preload="none" controlslist="nodownload">' +
            '<source src="' + escapeHtml(wav) + '" type="' + audioType(wav) + '">' +
            'Your browser does not support the audio element.' +
        '</audio>';
    }

    function renderSampleRow(sample) {
        var f = sample.fields;
        var pred = escapeHtml(f.prediction);
        // Highlight short (e.g. multiple-choice) answers like AF3 does
        if (f.prediction && f.prediction.length <= 80) {
            pred = '<span class="mc-answer">' + pred + '</span>';
        }
        return '<tr>' +
            '<td class="audio-cell">' + renderAudioEl(sample.wav) + '</td>' +
            '<td>' + escapeHtml(f.prompt) + '</td>' +
            '<td>' + escapeHtml(f.ground_truth) + '</td>' +
            '<td class="pred-cell">' + pred + '</td>' +
        '</tr>';
    }

    function renderChatRow(sample) {
        var f = sample.fields;
        return '<tr><td class="chat-cell">' +
            '<div class="chat-audio">' + renderAudioEl(sample.wav) + '</div>' +
            '<span class="chat-label chat-user">User</span>: <span class="chat-user">' + escapeHtml(f.prompt) + '</span><br>' +
            '<span class="chat-label chat-gt">Ground-truth</span>: ' + escapeHtml(f.ground_truth) + '<br>' +
            '<span class="chat-label chat-model">MiDashengLM-Spatial</span>: ' + escapeHtml(f.prediction) +
        '</td></tr>';
    }

    function renderSection(section) {
        var isChat = CHAT_SECTIONS[section.id];
        var rows = section.samples.map(isChat ? renderChatRow : renderSampleRow).join('\n');
        var table;
        if (isChat) {
            table = '<table class="demo-table chat-table"><tbody>' + rows + '</tbody></table>';
        } else {
            table = '<table class="demo-table">' +
                '<thead><tr>' +
                    '<th>Audio</th>' +
                    '<th>Prompt</th>' +
                    '<th>Ground Truth</th>' +
                    '<th>MiDashengLM-Spatial</th>' +
                '</tr></thead>' +
                '<tbody>' + rows + '</tbody>' +
            '</table>';
        }
        return '<div class="demo-section" id="' + escapeHtml(section.id) + '">' +
            '<h3>' + escapeHtml(section.title) + '</h3>' +
            '<p class="demo-desc">' + escapeHtml(section.description) + '</p>' +
            '<div class="card demo-table-wrap">' + table + '</div>' +
        '</div>';
    }

    function renderDemos() {
        var container = document.getElementById('demo-sections');
        container.innerHTML = MANIFEST.sections.map(renderSection).join('\n');
    }

    // --- Init ---
    document.addEventListener('DOMContentLoaded', function () {
        renderHero();
        renderDemos();
    });
})();
