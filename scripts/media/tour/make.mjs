// Renders the tour. usage: MEDIA_WORK=<dir> node tour/make.mjs [seconds,to,preview]
// The app windows in it come from recorded chapters 3, 5 and 7.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { clip } from '../studio/clips.mjs';
import { cues } from './cues.mjs';
import * as story from './story.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const work = process.env.MEDIA_WORK;
const out = path.join(work, 'out/tour');
const preview = process.argv[2];
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const lines = await Promise.all(
  story.lines.map(async (l) => ({ ...l, ...(await clip(l.say, l.who ?? 'narrator')) }))
);
const recs = {};
for (const [name, make] of Object.entries(cues)) {
  const dir = path.join(work, 'rec', name);
  const { events } = JSON.parse(fs.readFileSync(path.join(dir, 'timeline.json'), 'utf8'));
  recs[name] = { dir, shots: events.filter((e) => e.type === 'frame'), cues: make(events) };
}
const site = path.join(here, '../../..');
const job = {
  story: { shots: story.shots, lines, hellos: story.hellos },
  recs,
  out,
  length: story.LENGTH,
  drop: story.DROP,
  site: 'powerinterviewai.com',
  clips: path.join(work, 'clip'),
  stage: path.join(work, 'stage'),
  logo: path.join(site, 'public/brand/logo.png'),
  fonts: {
    Inter: path.resolve(
      site,
      '../client-app/node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'
    ),
  },
  video: path.join(out, 'picture.mp4'),
  only: preview && preview.split(',').map(Number),
};
fs.writeFileSync(path.join(out, 'job.json'), JSON.stringify(job));
execFileSync(
  path.join(work, 'app/node_modules/electron/dist/electron.exe'),
  [path.join(here, '../compose/main.cjs')],
  { stdio: 'inherit', env: { ...process.env, OUT: out, JOB: path.join(out, 'job.json') } }
);
if (preview) process.exit(0);
const sound = {
  seconds: story.LENGTH,
  lufs: -14,
  out: path.join(out, 'sound.wav'),
  effects: story.effects,
  voices: lines.map((l) => ({ t: l.t, file: l.file, call: l.who === 'interviewer' })),
  music: { ...story.music, file: path.join(work, 'music', story.music.file) },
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
    path.join(here, '../compose/mix.py'),
    path.join(out, 'mix.json'),
  ],
  { stdio: 'inherit' }
);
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
    'noise=alls=3:allf=t',
    '-c:v',
    'libx264',
    '-preset',
    'slow',
    '-crf',
    '21',
    '-pix_fmt',
    'yuv420p',
    '-c:a',
    'aac',
    '-b:a',
    '160k',
    '-movflags',
    '+faststart',
    path.join(work, 'out/tour.mp4'),
  ],
  { stdio: 'inherit' }
);
