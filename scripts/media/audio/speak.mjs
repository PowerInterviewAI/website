// Speaks every listed line once with Deepgram Flux, then has Deepgram transcribe it: that gives the
// time of each word, and catches a line that came out wrong, which is spoken again.
// usage: DEEPGRAM_ENV=<file with DEEPGRAM_API_KEY> node audio/speak.mjs <lines.json> <out dir>
import fs from 'node:fs';
import path from 'node:path';

const [file, out] = process.argv.slice(2);
const key = /^DEEPGRAM_API_KEY=\s*["']?([^"'\s]+)/m.exec(
  fs.readFileSync(process.env.DEEPGRAM_ENV, 'utf8')
)?.[1];
if (!key) throw new Error('no DEEPGRAM_API_KEY in DEEPGRAM_ENV');
const SR = 48000;
fs.mkdirSync(out, { recursive: true });

async function ask(url, init) {
  for (let i = 0; ; i++) {
    const res = await fetch(url, {
      method: 'POST',
      ...init,
      headers: { Authorization: `Token ${key}`, ...init.headers },
    });
    if (res.ok) return res;
    if (i > 4 || (res.status < 500 && res.status !== 429))
      throw new Error(`${res.status} ${(await res.text()).slice(0, 300)}`);
    await new Promise((r) => setTimeout(r, 1500 * 2 ** i));
  }
}
const plain = (w) =>
  w
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\p{L}\p{N}]/gu, '');

async function speak(line, expressivity) {
  const q = new URLSearchParams({
    model: line.voice,
    encoding: 'linear16',
    container: 'none',
    sample_rate: SR,
    expressivity,
  });
  if (line.speed !== 1) q.set('speed', line.speed);
  const raw = Buffer.from(
    await (
      await ask(`https://api.deepgram.com/v2/speak?${q}`, {
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ text: line.text }),
      })
    ).arrayBuffer()
  );
  const at = raw.subarray(0, 4).toString() === 'RIFF' ? raw.indexOf('data') + 8 : 0;
  const pcm = new Int16Array(
    raw.buffer.slice(raw.byteOffset + at, raw.byteOffset + at + ((raw.length - at) & ~1))
  );
  let a = 0,
    b = pcm.length - 1;
  while (a < b && Math.abs(pcm[a]) < 260) a++;
  while (b > a && Math.abs(pcm[b]) < 260) b--;
  return pcm.slice(Math.max(0, a - SR * 0.04), Math.min(pcm.length, b + SR * 0.15));
}
function wav(pcm) {
  const h = Buffer.alloc(44);
  h.write('RIFF', 0);
  h.writeUInt32LE(36 + pcm.byteLength, 4);
  h.write('WAVEfmt ', 8);
  h.writeUInt32LE(16, 16);
  h.writeUInt16LE(1, 20);
  h.writeUInt16LE(1, 22);
  h.writeUInt32LE(SR, 24);
  h.writeUInt32LE(SR * 2, 28);
  h.writeUInt16LE(2, 32);
  h.writeUInt16LE(16, 34);
  h.write('data', 36);
  h.writeUInt32LE(pcm.byteLength, 40);
  return Buffer.concat([h, Buffer.from(pcm.buffer, pcm.byteOffset, pcm.byteLength)]);
}
async function hear(audio, lang) {
  const q = new URLSearchParams({ model: 'nova-3', language: lang });
  const r = await (
    await ask(`https://api.deepgram.com/v1/listen?${q}`, {
      headers: { 'content-type': 'audio/wav' },
      body: audio,
    })
  ).json();
  return r.results.channels[0].alternatives[0].words ?? [];
}
/** Matches written words to heard ones in order; what was not matched is placed between its neighbours. */
function time(text, heard, seconds) {
  const spaced = /\s/.test(text.trim()) && !/[\u3040-\u30ff]/.test(text);
  const units = [...text.matchAll(spaced ? /\S+/g : /.{1,4}/gsu)];
  const starts = new Array(units.length).fill(null);
  let matched = 0;
  if (spaced) {
    const A = units.map((u) => plain(u[0])),
      B = heard.map((h) => plain(h.word));
    const L = Array.from({ length: A.length + 1 }, () => new Array(B.length + 1).fill(0));
    for (let i = A.length - 1; i >= 0; i--)
      for (let j = B.length - 1; j >= 0; j--)
        L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    for (let i = 0, j = 0; i < A.length && j < B.length;) {
      if (A[i] === B[j]) {
        starts[i] = heard[j].start;
        matched++;
        i++;
        j++;
      } else if (L[i + 1][j] >= L[i][j + 1]) i++;
      else j++;
    }
  } else if (heard.length) {
    const total = heard.reduce((n, h) => n + h.word.length, 0);
    units.forEach((u, i) => {
      let left = (u.index / text.length) * total;
      const h = heard.find((h) => (left -= h.word.length) < 0) ?? heard.at(-1);
      starts[i] = h.start;
    });
    matched = Math.round(
      units.length * Math.min(1, total / text.replace(/[、。？！\s]/g, '').length)
    );
  }
  const known = [
    { i: -1, t: 0 },
    ...starts.flatMap((t, i) => (t === null ? [] : [{ i, t }])),
    { i: units.length, t: seconds },
  ];
  const begin = units.map((_, i) => {
    const n = known.findIndex((k) => k.i >= i),
      a = known[n - 1],
      b = known[n];
    return b.i === i ? b.t : a.t + ((b.t - a.t) * (i - a.i)) / (b.i - a.i);
  });
  return {
    score: matched / units.length,
    words: units.map((u, i) => ({
      at: u.index + u[0].length,
      start: +begin[i].toFixed(3),
      end: +Math.min(seconds, begin[i + 1] ?? seconds).toFixed(3),
    })),
  };
}

const lines = JSON.parse(fs.readFileSync(file, 'utf8')).filter(
  (l) => !fs.existsSync(path.join(out, `${l.id}.json`))
);
let done = 0;
await Promise.all(
  [0, 1, 2].map(async () => {
    for (let l; (l = lines.shift());) {
      let best;
      for (const e of [l.expressivity, 0, 0]) {
        const pcm = await speak(l, e),
          audio = wav(pcm),
          seconds = pcm.length / SR;
        const heard = await hear(audio, l.lang),
          t = time(l.text, heard, seconds);
        if (!best || t.score > best.score)
          best = { ...t, audio, seconds, said: heard.map((h) => h.word).join(' ') };
        if (best.score > 0.84) break;
      }
      fs.writeFileSync(path.join(out, `${l.id}.wav`), best.audio);
      fs.writeFileSync(
        path.join(out, `${l.id}.json`),
        JSON.stringify({
          seconds: +best.seconds.toFixed(3),
          words: best.words,
          score: +best.score.toFixed(2),
          said: best.said,
        })
      );
      done++;
      if (best.score < 0.8)
        console.log(
          `CHECK ${best.score.toFixed(2)} ${l.voice}\n  wrote: ${l.text}\n  heard: ${best.said}`
        );
    }
  })
);
console.log('spoke', done);
