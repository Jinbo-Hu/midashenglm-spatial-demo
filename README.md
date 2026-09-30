# MiDashengLM-Gen Demo — Local Fork

This directory is a local, editable fork of the public
[MiDashengLM-Gen demo page](https://xingws.github.io/midashenglm-gen-demo/).
It includes the upstream page code, architecture image, and all 160 audio samples,
so the gallery works without depending on the original website at runtime.

## Preview locally

From this directory, run:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

Opening `index.html` directly is not recommended because browser media policies
and relative asset paths are more reliable through a local HTTP server.

## Where to edit

- `index.html` — page structure and the Overview, Architecture, Input Format, and Citation sections.
- `style.css` — typography, layout, colors, cards, tabs, and responsive behavior.
- `data.js` — paper metadata, external links, demo categories, captions, filters, and audio paths.
- `app.js` — tab/filter rendering and custom audio-player behavior.
- `assets/architecture.png` — architecture figure.
- `audio/` — all demo WAV files; `audio/inference_input.jsonl` contains the corresponding generation inputs.

The quickest way to rebrand the page is to update `MANIFEST.paper` and
`MANIFEST.sections` in `data.js`, then replace the overview copy in `index.html`.
Keep each sample in this shape:

```js
{
  wav: "audio/my-section/example.wav",
  fields: {
    caption: "Overall description",
    asr: "Optional transcript",
    speech: "Optional voice description",
    sfx: "Optional sound-effect description",
    music: "Optional music description",
    env: "Optional environment description"
  }
}
```

If you add a new top-level category, also add its ID to `SECTION_CONFIG` and
`TAB_ORDER` in `app.js`.

## Upstream and license

Upstream page: <https://github.com/xingws/midashenglm-gen-demo>

Original project/model repository:
<https://github.com/xiaomi-research/midashenglm-gen>

The upstream page states that it is licensed under the Apache License 2.0.
The included `LICENSE` preserves that license. Keep the upstream attribution and
license when redistributing a modified version, and clearly label your changes.

