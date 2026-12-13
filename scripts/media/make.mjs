// Turns a recorded chapter into a video. usage: MEDIA_WORK=<dir> node make.mjs <chapter> [seconds,to,preview]
// With times, only those frames are drawn, as JPEGs, to check a chapter before rendering it.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { clip } from './studio/clips.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const work = process.env.MEDIA_WORK;
const [name, preview] = process.argv.slice(2);
const { default: chapter } = await import(
  pathToFileURL(path.join(here, 'chapters', `${name}.mjs`)).href
);
const rec = path.join(work, 'rec', name);
const out = path.join(work, 'out', name);
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const raw = JSON.parse(fs.readFileSync(path.join(rec, 'timeline.json'), 'utf8'));

// Waiting that shows nothing is marked while recording and taken out here.
const cuts = [];
for (const e of raw.events) {
  if (e.type === 'cut') cuts.push({ from: e.t, to: raw.length });
  if (e.type === 'resume') cuts.at(-1).to = e.t;
}
const gone = (t) => cuts.reduce((n, c) => n + Math.max(0, Math.min(t, c.to) - c.from), 0);
const events = raw.events
  .filter((e) => !['cut', 'resume'].includes(e.type))
  .map((e) => ({ ...e, t: e.t - gone(e.t) }));
const length = raw.length - gone(raw.length);

const card = async (key, extra, tail) => {
  if (!chapter[key]) return undefined;
  const v = await clip(chapter[key], 'narrator', chapter.lang);
  return { voice: v, seconds: extra + v.seconds + tail };
};
const intro = await card('intro', 0.7, 0.7);
const outro = await card('outro', 0.5, 2.2);
const t0 = intro?.seconds ?? 0;
const site = path.resolve(here, '../..');
const font = path.resolve(
  site,
  '../client-app/node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'
);
const job = {
  ...raw,
  events,
  length,
  rec,
  out,
  tone: chapter.tone,
  clips: path.join(work, 'clip'),
  stage: path.join(work, 'stage'),
  logo: path.join(site, 'public/brand/logo.png'),
  fonts: { Inter: font },
  clock: chapter.clock,
  silent: chapter.silent,
  intro: intro && { seconds: intro.seconds, ...chapter.card },
  outro: outro && {
    seconds: outro.seconds,
    title: chapter.recapTitle ?? 'What you learned',
    points: chapter.recap,
    next: chapter.next,
  },
  video: path.join(out, 'picture.mp4'),
  only: preview && preview.split(',').map(Number),
};
const electron = path.join(work, 'app/node_modules/electron/dist/electron.exe');
fs.writeFileSync(path.join(out, 'job.json'), JSON.stringify(job));
execFileSync(electron, [path.join(here, 'compose/main.cjs')], {
  stdio: 'inherit',
  env: { ...process.env, OUT: out, JOB: path.join(out, 'job.json') },
});
if (preview) process.exit(0);

if (chapter.silent) {
  // A loop for a page: no sound, and the still that stands in for it until it plays.
  const file = path.join(work, 'out', `${name}.mp4`);
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-v',
      'error',
      '-i',
      job.video,
      '-an',
      '-c:v',
      'libx264',
      '-preset',
      'slow',
      '-crf',
      String(chapter.crf ?? 27),
      '-pix_fmt',
      'yuv420p',
      '-movflags',
      '+faststart',
      file,
    ],
    { stdio: 'inherit' }
  );
  execFileSync(
    'ffmpeg',
    [
      '-y',
      '-v',
      'error',
      '-ss',
      String(chapter.poster ?? length - 1.2),
      '-i',
      job.video,
      '-frames:v',
      '1',
      '-c:v',
      'libwebp',
      '-quality',
      '86',
      file.replace('.mp4', '.webp'),
    ],
    { stdio: 'inherit' }
  );
  console.log(name, length.toFixed(1), 's', (fs.statSync(file).size / 1e6).toFixed(1), 'MB');
  process.exit(0);
}

const voices = events
  .filter((e) => e.type === 'say' || e.type === 'voice')
  .map((e) => ({
    t: e.t + t0,
    file: e.file,
    call: e.who === 'interviewer' && !chapter.mock,
    gain: e.type === 'say' ? 1 : 0.92,
  }));
if (intro) voices.push({ t: 0.7, file: intro.voice.file });
if (outro) voices.push({ t: t0 + length + 0.5, file: outro.voice.file });
const effects = events.flatMap((e) =>
  e.type === 'click'
    ? [{ t: e.t + t0, kind: 'click' }]
    : e.type === 'keys'
      ? [{ t: e.t + t0, kind: e.keys.at(-1) === 'F9' ? 'shutter' : 'keys' }]
      : e.type === 'section'
        ? [{ t: e.t + t0, kind: 'section' }]
        : []
);
if (intro) effects.push({ t: 0.2, kind: 'start' }, { t: t0 - 0.35, kind: 'whoosh' });
if (outro) effects.push({ t: t0 + length, kind: 'done' });
const sound = {
  seconds: t0 + length + (outro?.seconds ?? 0),
  voices,
  effects,
  music: chapter.music && { ...chapter.music, file: path.join(work, 'music', chapter.music.file) },
  out: path.join(out, 'sound.wav'),
};
fs.writeFileSync(path.join(out, 'mix.json'), JSON.stringify(sound));
execFileSync(
  'uv',
  [
    'run',
    '--no-project',
    '--with',
    'numpy',
    'python',
    '-I',
    path.join(here, 'compose/mix.py'),
    path.join(out, 'mix.json'),
  ],
  { stdio: 'inherit' }
);

const [w, h] = chapter.output ?? [1920, 1080];
execFileSync(
  'ffmpeg',
  [
    '-y',
    '-v',
    'error',
    '-i',
    job.video,
    '-i',
    sound.out,
    '-vf',
    `scale=${w}:${h}:flags=lanczos`,
    '-c:v',
    'libx264',
    '-preset',
    'slow',
    '-crf',
    String(chapter.crf ?? 25),
    '-pix_fmt',
    'yuv420p',
    '-c:a',
    'aac',
    '-b:a',
    '128k',
    '-movflags',
    '+faststart',
    path.join(work, 'out', `${name}.mp4`),
  ],
  { stdio: 'inherit' }
);
// The opening card, once everything on it has arrived, is the poster.
execFileSync(
  'ffmpeg',
  `-y -v error -ss 3 -i`
    .split(' ')
    .concat(job.video, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '86')
    .concat(path.join(work, 'out', `${name}.webp`)),
  { stdio: 'inherit' }
);
console.log(
  name,
  sound.seconds.toFixed(1),
  's',
  (fs.statSync(path.join(work, 'out', `${name}.mp4`)).size / 1e6).toFixed(1),
  'MB'
);
