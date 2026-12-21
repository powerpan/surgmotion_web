# SurgMotion project website

The [SurgMotion V1 project](https://surgmotion.cares-copilot.com/v1.html) and the SurgMotion V2 research page share a two-version homepage. The V2 abstract leads directly into experimental results across seven tasks, followed by video demonstrations, case studies, model architecture and citation.

## Run locally

The site uses HTML, CSS and JavaScript without a build step. Serve the `site/` directory as the document root.

```sh
git clone https://github.com/powerpan/surgmotion_web.git
cd surgmotion_web
python3 -m http.server 8427 --bind 127.0.0.1 --directory site
```

Open the [homepage](http://127.0.0.1:8427/) or the [V2 project](http://127.0.0.1:8427/v2/index.html). All figures, posters and demos are local. The [preview checkpoints](https://huggingface.co/CAIR-HKISI/SurgMotion-V2-Preview) require Hugging Face access.

## Project layout

| Path | Contents |
| --- | --- |
| `site/index.html`, `site/styles.css` | Version selector, shared layout and Times New Roman typography |
| `site/v2/index.html`, `site/v2/project.css` | Research page, overview table, case studies and citation |
| `site/v2/results.js` | Benchmark rows in manuscript order and precision |
| `site/v2/project.js` | Dataset selectors, cache estimate, timeline viewer, figure zoom, navigation and citation copy |
| `site/v2/figures/` | Paper figures, selected case frames and pen-and-watercolor illustrations |
| `site/assets/`, `site/showcase.js` | Homepage covers, eight demos across 12 MP4 files, posters and playback controls |

## Results and media

The results follow Tables 2–12 of *SurgMotion-V2: Video-native multimodal sequence learning for continuous surgical video understanding* (Wu et al., December 2026 manuscript). Each task uses a separately adapted checkpoint. The BibTeX entry describes the supplied manuscript. Replace it with the publication record when available.

| Section | Source and interpretation |
| --- | --- |
| [Architecture](http://127.0.0.1:8427/v2/index.html#method) | Figures 1a and 2. The duration slider uses 36,864 bytes per cached position, 180 patch positions or 19 compact positions per frame, one sequence at 1 fps and decimal GB. It estimates persistent self-attention KV storage only. |
| [Phase recognition](http://127.0.0.1:8427/v2/index.html#phase) | Tables 2–4 and 10–11. Public validation results weight ten datasets equally. The timeline plate from the materials package shows individual recordings, as in Figure C1. |
| [Action triplets](http://127.0.0.1:8427/v2/index.html#triplet) | Table 5 uses the five-video validation split. The CholecT45 frame and output come from a separate diagnostic run in the materials package. |
| [Bleeding recognition](http://127.0.0.1:8427/v2/index.html#bleeding) | Table 12 and three LC-HemSeg frames from Figure D8a. The two external cohorts use zero-shot transfer. |
| [Captioning](http://127.0.0.1:8427/v2/index.html#commentary) | Table 6. The 85.28% figure is the automated preference for V2 over its original backbone on SurgLaVi. Composite ratings and pairwise votes are different metrics. |
| [Streaming QA](http://127.0.0.1:8427/v2/index.html#streaming) | Table 9 and Figure C2. The study split covers 726 query steps in 66 cases, with timing evaluated on 51 groups. |
| [Offline QA](http://127.0.0.1:8427/v2/index.html#vqa) | Table 8 and Figure D7. ORena FOCUS covers HeiCo and LapChole. The four replays show selected moments from HeiCo recordings. |
| [Skill assessment](http://127.0.0.1:8427/v2/index.html#skill) | Table 7 and Figure C4. Aggregate scores use AIxSuture, LASANA and JIGSAWS. The worked example shows individual AIxSuture ratings. |

The V1 cover comes from the original project. The V2 homepage retains the separate project illustration. The V2 research page uses an illustrated cover. Select **Full overview** to inspect the original research figure.

The [video gallery](http://127.0.0.1:8427/v2/index.html#videos) uses 12 MP4 files from the November 2026 presentation. It groups four captioning examples and four HeiCo questions, each with an English and a Chinese recording. The baseline comparison uses the 70 seconds of intact video from slide 37. The embedded file ends before the advertised 5:04 duration.

The source presentation, manuscript PDF, internal reports and raw material archive are outside the site. Hospital results are aggregate values from the manuscript. Confirm external release permission for cohort results and benchmark media before publishing.

## Browser checks

- Verify both homepage links and the footer fit at desktop and phone sizes.
- Open the V2 author list, play the overview and enlarge the architecture diagram. At 60 minutes the two cache estimates should read 23.89 GB and 2.52 GB.
- Switch between all tasks and hospital cohorts. Change datasets and verify model rows, metric headings and evaluation groups together.
- Select a phase recording and follow its comparison link. Switch caption and QA clips while a video is playing. Only one player should remain active. Switch between English and Chinese in a QA replay and check that the question, answer and video change together without resetting playback.
- Open the citation and copy the complete BibTeX entry.

The [original acceptance screenshots](docs/screenshots/) document the earlier layout.

<details>
<summary>Earlier homepage and video QA screenshots</summary>

![Earlier desktop homepage](docs/screenshots/home-desktop.jpg)

<img src="docs/screenshots/home-mobile.jpg" alt="Earlier mobile homepage" width="390">

![Earlier ORena FOCUS replay](docs/screenshots/v2-video-qa.jpg)
</details>
