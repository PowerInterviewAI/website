// The stills: documentation pictures at 1560x1020, the tour's cover, the report demo and the
// exported report as Word shows it. usage: MEDIA_WORK=<dir> node scripts/media/covers.mjs [name...]
// Needs the docs-app and docs-setup recordings, the h_report clip and stage/report.png.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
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
  tour: () =>
    page(
      `<style>
        .photo{position:absolute;inset:0;background:url(${uri(join(work, 'clip/h_report/0110.jpg'))}) 50% 40%/cover}
        .hold{position:absolute;inset:0;background:linear-gradient(90deg,rgba(10,6,8,.82),rgba(10,6,8,.5) 46%,rgba(10,6,8,0) 66%)}
        .app{position:absolute;left:84px;top:150px;width:1130px;border-radius:20px;overflow:hidden;${GLOW}}.app img{width:100%;opacity:.8}
      </style><div class="photo"></div><div class="hold"></div><div class="app"><img src="${uri(rec('docs-app', 'overview'))}"></div>`,
      1920,
      1080,
      join(media, 'demos/tour.webp')
    ),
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
