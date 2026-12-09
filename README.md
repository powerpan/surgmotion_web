# SurgMotion Project Website

The SurgMotion homepage introduces both project versions. The V1 image opens the original project page. The V2 image opens a results page with seven playable demos and benchmarks for surgical video question answering, streaming commentary, and phase recognition.

## Run locally

The site uses plain HTML, CSS, and JavaScript. Clone the repository and serve `site/` with Python 3.

```sh
git clone https://github.com/powerpan/surgmotion_web.git
cd surgmotion_web
python3 -m http.server 8427 --bind 127.0.0.1 --directory site
```

Open the [homepage](http://127.0.0.1:8427/) or go directly to the [V2 results page](http://127.0.0.1:8427/v2/index.html). `site/` is the document root for static hosting.

## Project layout

| Path | Contents |
| --- | --- |
| `site/index.html` | Homepage with links to V1 and V2 |
| `site/v2/index.html` | V2 overview, video demos, and benchmark results |
| `site/styles.css` | Times New Roman typography and responsive layouts |
| `site/showcase.js` | Case selection and video playback coordination |
| `site/assets/` | Cover figures, video posters, and MP4 demos |
| `docs/screenshots/` | Browser acceptance screenshots |

## Acceptance screenshots

### Desktop homepage · 1440 × 900

Both version links, cover figures, and the footer fit in the initial viewport. The two rows share the same left-text, right-image layout.

![SurgMotion homepage at 1440 × 900](docs/screenshots/home-desktop.jpg)

### Mobile homepage · 390 × 844

In portrait, the text appears above the corresponding image. Both versions and the footer fit in the initial viewport. The same checks passed at 320 × 568 in portrait and 568 × 320 in landscape.

<img src="docs/screenshots/home-mobile.jpg" alt="SurgMotion homepage at 390 × 844" width="390">

### V2 video question answering

Selecting **Four clips in one frame** updates the clip, question, and model answer. The 15-second clip played in the browser. ORena FOCUS results appear below the demo. The separate commentary replay selector was also tested.

![V2 video question answering case selector and ORena FOCUS accuracy](docs/screenshots/v2-video-qa.jpg)

## Media and results

- The V1 cover comes from the original SurgMotion project overview. [SurgMotion V1 project page](https://surgmotion.cares-copilot.com/)
- The V2 architecture figure and video demos are selected extracts from the SurgMotion V2 project presentation. The figure credits the Wikimedia Commons operating-room photo under CC BY-SA 3.0 and the timeline frames to PitVis. The ORena video question-answering examples use HeiCo footage.
- The commentary percentages are automated pairwise preference scores against the named baselines. The evaluator used machine-generated reference captions. Phase recognition reports accuracy and F1 against SurgMotion-V1-G on BernBypass70 and StrasBypass70.
