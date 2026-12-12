// Every spoken line, by voice and text. `audio/speak.mjs` makes the files first.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join(process.env.MEDIA_WORK, 'voice');
/** Deepgram Flux voices by role and language, with how animated each one is (-2 to 2). */
export const VOICES = {
  en: {
    narrator: ['hannah', 1],
    interviewer: ['colin', 0],
    mock: ['alexis', 0],
    candidate: ['heather', 0],
    man: ['cole', 0],
  },
  es: { narrator: ['aina', 1], interviewer: ['jaime', 0], candidate: ['carmen', 0] },
  ja: { narrator: ['ayumi', 0], interviewer: ['sayaka', 0], candidate: ['nozomi', 0] },
};
export const line = (text, who, lang = 'en') => {
  const [name, expressivity] = VOICES[lang][who] ?? VOICES.en[who];
  const voice = `flux-${name}-${lang}`;
  const id = crypto
    .createHash('sha1')
    .update(`${voice}|${expressivity}|${text}`)
    .digest('hex')
    .slice(0, 16);
  return { id, lang, voice, expressivity, speed: 1, text };
};
export async function clip(text, who, lang = 'en') {
  const { id } = line(text, who, lang);
  const meta = path.join(DIR, `${id}.json`);
  if (!fs.existsSync(meta)) throw new Error(`no clip for ${who}: ${text}`);
  return { file: path.join(DIR, `${id}.wav`), text, ...JSON.parse(fs.readFileSync(meta, 'utf8')) };
}
/** All the lines a chapter speaks. */
export const linesOf = (chapter) => [
  ...chapter.beats.filter((b) => b.say).map((b) => line(b.say, 'narrator', chapter.lang)),
  ...['intro', 'outro']
    .filter((k) => chapter[k])
    .map((k) => line(chapter[k], 'narrator', chapter.lang)),
  ...Object.values(chapter.call ?? {}).map((c) => line(c.say, c.voice ?? c.who, chapter.lang)),
  ...(chapter.mock?.questions ?? []).map((q) => line(q, 'mock', chapter.lang)),
];
