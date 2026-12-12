# Public assets

Everything in `public/` is served at a public URL, so notes about these files live here rather
than beside them.

```text
public/
  favicon.ico, apple-touch-icon.png   Paths browsers request by convention
  manifest.json, llms.txt             Files that crawlers and browsers expect at the root
  google*.html                        Search Console verification, do not move
  brand/                              Logo, favicons, Open Graph card
  media/
    demos/                            Product demos and their posters
    tutorials/                        Narrated video tutorials and their posters
    lifestyle/                        Ambient practice loop
    roles/                            Role videos: generated person + real UI
    testimonials/                     Testimonial avatars
    docs/
      app/                            App screenshots
      mock/                           Mock interview screenshots
      install/                        Installer screenshots
      macos/                          macOS permission screenshots
      export/                         Sample exported report
      diagrams/                       Hand-authored SVG diagrams
```

## Rules

- Use kebab-case names that describe the content, with no tooling suffixes.
- When a deployed asset moves, add its old URL to `LEGACY_ASSET_REDIRECTS` in
  `src/config/routes.ts`.
- Alt text is the visible caption in the docs, so write a real description.
- Markdown cannot carry image sizes. `src/lib/media.ts` reads PNG, JPEG, WebP and SVG headers.
  An embedded `.mp4` needs a poster entry in `VIDEO_POSTERS` (a tutorial's `.webp` beside it is
  found by name).

## How the product media is made

Everything that shows the app is recorded from the real desktop app in `../client-app` by
`scripts/media/`. The app runs unmodified, in a window parked outside the display, against a local
stand-in for the backend (`studio/backend.mjs`) with a fictional sample account, so nothing on the
machine is touched and no real call or account is involved. A chapter in `chapters/` is a script:
what is said, what is clicked and which keys are pressed. The compositor then draws the cursor, the
zooms, the call behind the window, the subtitles and the cards, and lights the app as the overlay.

```bash
export MEDIA_WORK=<scratch folder>             # recordings, voices, clips and renders, never committed
export DEEPGRAM_ENV=<file with DEEPGRAM_API_KEY> # read at run time only
node scripts/media/build-app.mjs               # builds ../client-app into $MEDIA_WORK/app
scripts/media/speak.sh 03-live-interview       # narration and call voices
scripts/media/record.sh 03-live-interview
node scripts/media/make.mjs 03-live-interview 5,20,60   # three frames, to check
node scripts/media/make.mjs 03-live-interview           # $MEDIA_WORK/out/03-live-interview.mp4
```

A recording is timed to its voices, so after a change to what is said, speak and record again.
Re-record when the app's interface changes.

| Files                                                   | Chapter                                      |
| ------------------------------------------------------- | -------------------------------------------- |
| `tutorials/NN-<slug>.mp4` + `.webp`                     | `NN-<slug>`                                  |
| `demos/{live,mock,coding}.mp4` + `.webp` (silent loops) | `demo-*`                                     |
| `docs/app/*`, `docs/mock/*`, `demos/report.webp`        | `docs-app`, `docs-setup`                     |
| `roles/*`                                               | `role-*`, then `role.py`                     |
| `demos/tour.mp4`                                        | `tour/make.mjs`, from chapters 03, 05 and 07 |
| `demos/tour.webp`, `docs/export/example.png`            | `covers.mjs`                                 |

**Voices** are Deepgram Flux, chosen per role and language in `studio/clips.mjs`. Every line is
transcribed back by Deepgram, which gives the word times for the subtitles and reports a line that
was not said as written. **Music** was generated locally with ACE-Step 1.5.

## Video tutorials

`media/tutorials/NN-<slug>.mp4` are the twelve narrated tutorials on `/docs/video-tutorials`: ten in
English, then the live interview again in Spanish and Japanese, with the call, the narration and the
subtitles in that language. Three are also embedded in the Live Interview and Mock Interview docs.
1920x1080, 30 fps, burned-in subtitles. Each `.webp` is the opening card, used as the poster. Their
order and titles are repeated in `hero/constants.ts` and `hero.demo.tutorials`.

## Tour video

`media/demos/tour.mp4` is the 90-second film played by `TourPlayer` in the hero (click to play, with
sound; nothing downloads before that). `tour/story.mjs` holds its lines, shots and times, which are
cut to the music. Live help is only ever described as something for interviews where AI tools are
allowed. `media/demos/tour.webp` is its cover. `TourPlayer` centres its play button, so the cover
keeps that spot free of faces and text.

## Open Graph image

`brand/open-graph.png` is 1200x630 and is rendered from the real report screenshot by
`node scripts/generate-og.mjs`. Re-run it when the language count or the report screen changes.
Social platforms cache this image by URL, so a replacement may take time to appear on links that
were already shared.

## Social covers

`brand/social/*.png` (outside `public/`, since the site never serves them) are the profile
banners for X, LinkedIn (profile and company page), Facebook, YouTube, the GitHub social preview
and the Product Hunt gallery. `node scripts/generate-covers.mjs [name...]` renders them from the
same real screenshots as the Open Graph card; each platform's size and safe area is listed at the
top of the script. Both scripts share `scripts/lib/render-html.mjs`. Re-run them together when the
hero copy or the language count changes.

## People

The stories are fictional, and so is everyone in the videos, the role clips and
`media/lifestyle/*`. They were generated locally in ComfyUI: Qwen Image Edit 2511 for the still, a
Z-Image Turbo pass for camera-like skin and light, Wan 2.2 for motion and FILM for 30 fps. A picture
that does not pass for a photograph is thrown away. Different pictures show different people; only
the two leads of the tour come back, as the presenters of the tutorials. Never caption anyone as a
customer. The copy beside the tour says they are fictional.

Behind the app the picture stays bright, so the dark window and its glow stand out. The app window
is never narrow enough for its bottom bar to take a second row; the recorder refuses one that is.

Stock footage may replace a generated clip only if its own page allows commercial use. On Mixkit
most clips of people are under the Restricted licence, which does not.

Each role has a 16:9 desktop video and a 4:5 phone video, both a 12-second loop.

## Testimonials

`media/testimonials/*.jpg` are fictional 700x900 phone-style selfies generated
locally in ComfyUI (Qwen Image Edit 2511, Lightning 4-step, text-to-image), with
light grain added in ffmpeg. They pair with the fictional entries in `src/config/testimonials.ts`,
are used for a school demo and must never reach `main`. They currently render with no
"Fictional example" badge (the `sample` flag that drove it was removed), so they read as real quotes.
