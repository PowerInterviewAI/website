// The stills: documentation pictures at 1560x1020, the tour's cover, the report demo and the
// exported report as Word shows it. usage: MEDIA_WORK=<dir> node scripts/media/covers.mjs [name...]
// Needs the docs-app, docs-setup and demo-live recordings, the h_call clip and stage/report.png.
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

import { ROOT, openRenderer } from '../lib/render-html.mjs';

const work = process.env.MEDIA_WORK;
const media = join(ROOT, 'public/media');
const rec = (chapter, name) => join(work, 'rec', chapter, `${name}.png`);
const ffmpeg = (...args) =>
  execFileSync('ffmpeg', ['-y', '-v', 'error', ...args], { stdio: 'inherit' });
const uri = (file) =>
  `data:image/${file.endsWith('png') ? 'png' : 'jpeg'};base64,${readFileSync(file).toString('base64')}`;
const renderer = await openRenderer();
const page = async (html, width, height, output) => {
  const png = join(work, 'cover.png');
  await renderer.render({
    html: `<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0}body{width:${width}px;height:${height}px;overflow:hidden;position:relative;font-family:Inter,'Segoe UI',sans-serif}img{display:block}</style>${html}`,
    width,
    height,
    output: png,
  });
  ffmpeg('-i', png, '-c:v', 'libwebp', '-quality', '88', output);
};
const GLOW =
  'border:3px solid #ffa550;box-shadow:0 0 34px 4px rgba(255,140,45,.75),0 0 120px 10px rgba(255,140,45,.4),0 50px 120px 10px rgba(0,0,0,.75)';

const DOCS = {
  'docs/app/account.png': ['docs-app', 'account'],
  'docs/app/overview.jpg': ['docs-app', 'overview'],
  'docs/app/audio-options.png': ['docs-app', 'audio-options'],
  'docs/app/language-menu.png': ['docs-app', 'language-menu'],
  'docs/app/save-dialog.png': ['docs-app', 'save-dialog'],
  'docs/app/first-run-setup.png': ['docs-setup', 'first-run-setup'],
  'docs/mock/setup.png': ['docs-app', 'setup'],
  'docs/mock/session.png': ['docs-app', 'session'],
  'docs/mock/report.png': ['docs-app', 'report'],
};
const jobs = {
  docs() {
    for (const [file, from] of Object.entries(DOCS))
      ffmpeg(
        '-i',
        rec(...from),
        '-vf',
        'scale=1560:1020:flags=lanczos',
        ...(file.endsWith('.jpg') ? ['-q:v', '2'] : ['-pred', 'mixed', '-compression_level', '9']),
        join(media, file)
      );
  },
  report: () =>
    ffmpeg(
      '-i',
      rec('docs-app', 'report-detail'),
      '-vf',
      'scale=1920:-2:flags=lanczos,crop=1920:1080:0:0',
      '-frames:v',
      '1',
      '-c:v',
      'libwebp',
      '-quality',
      '88',
      join(media, 'demos/report.webp')
    ),
  tour() {
    const photo = uri(join(work, 'clip/h_call/0120.jpg'));
    const frames = join(work, 'rec/demo-live/f');
    const app = uri(join(frames, readdirSync(frames).sort().at(-1)));
    // She is moved right, clear of the window, and the curtain behind her is carried on to the left.
    return page(
      `<style>
        .fill{position:absolute;inset:-60px auto -60px -60px;width:660px;background:url(${photo}) 0 0/38400px 100%;filter:blur(26px)}
        .photo{position:absolute;left:520px;top:0;width:1920px;height:1080px;background:url(${photo}) 0 0/cover;-webkit-mask-image:linear-gradient(90deg,transparent,#000 90px)}
        .app{position:absolute;left:70px;top:146px;width:1130px;border-radius:20px;overflow:hidden;outline:3px solid #ffa550}.app img{width:100%;opacity:.78}
        .glow{position:absolute;left:70px;top:146px;width:1130px;height:788px;border-radius:20px;${GLOW};clip-path:path(evenodd,'M-300 -300H1500V1200H-300ZM3 20a17 17 0 0 1 17 -17H1110a17 17 0 0 1 17 17V768a17 17 0 0 1 -17 17H20a17 17 0 0 1 -17 -17Z')}
      </style><div class="fill"></div><div class="photo"></div><div class="glow"></div><div class="app"><img src="${app}"></div>`,
      1920,
      1080,
      join(media, 'demos/tour.webp')
    );
  },
  example: () =>
    ffmpeg(
      '-i',
      join(work, 'stage/report.png'),
      '-vf',
      'scale=1280:-2:flags=lanczos,crop=1280:887:0:90',
      '-frames:v',
      '1',
      join(media, 'docs/export/example.png')
    ),
};
for (const name of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(jobs)) {
  await jobs[name]();
  console.log(name);
}
await renderer.close();
process.exit(0);
