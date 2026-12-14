/* global document, createDesktop, Path2D, W, H, FPS, FONT, ORANGE, INK, PAPER, clamp, smooth, out, back, mix, bitmap, Clip, Frames, fs, path, spawn */
// Draws the tour from tour/story.mjs. Loaded after compose/draw.js, whose helpers it uses.
window.runTour = async (job) => {
  const canvas = document.querySelector('#c');
  const g = canvas.getContext('2d', { willReadFrequently: true });
  for (const [name, file] of Object.entries(job.fonts)) {
    const f = new FontFace(name, fs.readFileSync(file), { weight: '100 900' });
    await f.load();
    document.fonts.add(f);
  }
  const clips = {};
  const clip = (n) => (clips[n] ??= new Clip(path.join(job.clips, n)));
  const logo = await bitmap(job.logo);
  const recs = {};
  const rec = (n) =>
    (recs[n] ??= (() => {
      const e = job.recs[n];
      return { ...e, frames: new Frames(e.shots.map((s) => path.join(e.dir, 'f', s.file))) };
    })());
  const ff = spawn('ffmpeg', [
    '-y',
    '-v',
    'error',
    '-f',
    'rawvideo',
    '-pix_fmt',
    'rgba',
    '-s',
    `${W}x${H}`,
    '-r',
    String(FPS),
    '-i',
    '-',
    '-c:v',
    'libx264',
    '-preset',
    'veryfast',
    '-crf',
    '13',
    '-pix_fmt',
    'yuv420p',
    '-colorspace',
    'bt709',
    '-color_primaries',
    'bt709',
    '-color_trc',
    'bt709',
    job.video,
  ]);
  ff.stderr.on('data', (d) => console.log('ffmpeg ' + d));
  const rr = (x, y, w, h, r) => {
    const p = new Path2D();
    p.roundRect(x, y, w, h, r);
    return p;
  };
  const font = (size, weight = 600) => {
    g.font = `${weight} ${size}px ${FONT}`;
  };
  const cover = (img, x, y, w, h, zoom = 1, fx = 0.5, fy = 0.4) => {
    const s = Math.max(w / img.width, h / img.height) * zoom,
      sw = w / s,
      sh = h / s;
    g.drawImage(img, (img.width - sw) * fx, (img.height - sh) * fy, sw, sh, x, y, w, h);
  };
  const stills = {};
  const still = async (file) => (stills[file] ??= await bitmap(file));
  const desktop = createDesktop({ g, stage: job.stage, still, cover, logo });
  const clock = '10:04 AM';
  const { shots, lines } = job.story;
  shots.forEach((s, i) => (s.end_ = shots[i + 1]?.t ?? job.length));

  const layer = document.createElement('canvas');
  layer.width = W / 6;
  layer.height = H / 6;
  const lg = layer.getContext('2d');
  async function picture(s, t) {
    if (s.black || s.words) return ground(t);
    if (s.end) return ending(s, t - s.t);
    const n = t - s.t,
      k = clamp(n / (s.end_ - s.t));
    const [za, zb] = s.zoom ?? [1.02, 1.08];
    if (s.call || s.desk) {
      if (s.call) await callFrame(t, n);
      else {
        g.drawImage(await desktop.page(s.desk), 0, 0);
        await desktop.taskbar({ y: H - 53, h: 53, app: false, clock });
      }
      return appWindow(s, t, n);
    }
    const img = await clip(s.clip).at(n + (s.from ?? 0.2));
    const z = mix(za, zb, k);
    if (s.back) {
      // the person stays in view beside the app, softened behind it
      const left = s.app.side === 'right';
      lg.filter = 'blur(5px)';
      lg.drawImage(img, -10, -6, W / 6 + 20, H / 6 + 12);
      g.drawImage(layer, 0, 0, W, H);
      g.fillStyle = 'rgba(16,9,8,.2)';
      g.fillRect(0, 0, W, H);
      const a = s.app.full ? 620 : 660,
        x = left ? 70 : W - 70 - a,
        q = out(n / 0.6);
      g.save();
      g.globalAlpha = q;
      g.shadowColor = 'rgba(0,0,0,.5)';
      g.shadowBlur = 60;
      g.fillStyle = '#000';
      const p = rr(x, 130, a, 820, 36);
      g.fill(p);
      g.clip(p);
      cover(img, x, 130, a, 820, z, 0.5, 0.4);
      g.restore();
    } else cover(img, 0, 0, W, H, z, s.fx ?? 0.5, 0.4);
    if (s.night) {
      g.fillStyle = 'rgba(18,28,64,.16)';
      g.fillRect(0, 0, W, H);
    }
    if (s.app) await appWindow(s, t, n);
    if (s.score) score(s, n);
    if (s.clock) {
      const a = out((n - 0.4) / 0.6) * clamp((s.end_ - t) / 0.5);
      g.save();
      g.globalAlpha = a;
      font(44, 700);
      g.fillStyle = '#fff';
      g.shadowColor = 'rgba(0,0,0,.6)';
      g.shadowBlur = 18;
      g.textAlign = 'right';
      g.fillText(s.clock, W - 90, 120);
      g.restore();
    }
    if (s.tag) {
      // They sit on the left of their pictures, so the name of the job goes to the right.
      const q = back(n / 0.35);
      font(76, 800);
      const w = g.measureText(s.tag).width + 96;
      g.save();
      g.globalAlpha = clamp(n / 0.12);
      g.translate(W - 100 - w + (1 - q) * 60, 96);
      g.shadowColor = 'rgba(60,25,5,.35)';
      g.shadowBlur = 40;
      g.fillStyle = ORANGE;
      g.fill(rr(0, 0, w, 124, 62));
      g.shadowColor = 'transparent';
      g.fillStyle = INK;
      g.fillText(s.tag, 48, 89);
      g.restore();
    }
  }
  async function callFrame(t, n) {
    const asked = lines.find((l) => l.who === 'interviewer');
    const asking = t > asked.t && t < asked.t + asked.seconds;
    await desktop.call({
      them: await clip('iv_man').at(n + 0.2),
      self: await clip('h_call').at(n + 1.5),
      person: 'Daniel, Hiring Manager',
      selfName: 'Emma',
      title: 'Product interview',
      clock,
      who: asking ? 'interviewer' : undefined,
    });
    // The eye goes to the face while the question is asked, then to the answer.
    const held = 0.04 + 0.1 * smooth((t - asked.t - asked.seconds + 0.3) / 0.8);
    g.fillStyle = `rgba(9,6,10,${held * smooth(n / 0.6)})`;
    g.fillRect(0, 0, W, H);
  }
  async function appWindow(s, t, n) {
    const r = rec(s.app.rec),
      cue = r.cues[s.app.at];
    const k = out((n - 0.12) / 0.7);
    const at = cue.map.reduce((p, [film, real], i) => {
      const q = cue.map[i + 1];
      return n >= film
        ? q
          ? real + ((n - film) / (q[0] - film)) * (q[1] - real)
          : real + (n - film)
        : p;
    }, cue.map[0][1]);
    let i = 0;
    while (i + 1 < r.shots.length && r.shots[i + 1].t <= at) i++;
    const img = await r.frames.at(i);
    const crop = cue.crop ?? [0, 0, 1, 1];
    const sw = img.width * crop[2],
      sh = img.height * crop[3];
    const w = s.app.width ?? 1090,
      h = (w * sh) / sw;
    const x0 = s.app.x ?? (s.app.side === 'right' ? W - w - 60 : 60),
      y = s.app.y ?? (H - h) / 2 - 20;
    const x = x0 + (s.app.side === 'right' ? 1 : -1) * (1 - k) * 260;
    const glow = 0.82 + 0.18 * Math.sin(t * 2.1);
    const p = rr(x, y, w, h, 20);
    g.save();
    desktop.around(p);
    g.globalAlpha = k;
    g.shadowColor = 'rgba(0,0,0,.75)';
    g.shadowBlur = 90;
    g.shadowOffsetY = 34;
    g.fillStyle = '#0c0c0e';
    g.fill(p);
    g.shadowOffsetY = 0;
    g.shadowColor = `rgba(255,140,45,${0.9 * glow})`;
    g.shadowBlur = 70;
    g.fill(p);
    g.shadowBlur = 24;
    g.fill(p);
    g.restore();
    g.save();
    g.globalAlpha = k * (s.app.opacity ?? 1);
    g.clip(p);
    g.imageSmoothingQuality = 'high';
    g.drawImage(img, img.width * crop[0], img.height * crop[1], sw, sh, x, y, w, h);
    g.restore();
    g.save();
    g.globalAlpha = k;
    g.strokeStyle = 'rgba(255,165,80,.95)';
    g.lineWidth = 4;
    g.stroke(p);
    g.restore();
  }
  function score(s, n) {
    const a = out((n - 0.7) / 0.5);
    if (a <= 0) return;
    const [from, to] = s.score;
    const k = smooth((n - 1.6) / 1.7);
    const v = Math.round(mix(from, to, k));
    const x = 590,
      y = 790;
    g.save();
    g.globalAlpha = a;
    g.shadowColor = 'rgba(0,0,0,.5)';
    g.shadowBlur = 40;
    g.fillStyle = PAPER;
    g.beginPath();
    g.arc(x, y, 122 * back((n - 0.7) / 0.5), 0, 7);
    g.fill();
    g.shadowColor = 'transparent';
    g.lineWidth = 16;
    g.lineCap = 'round';
    g.strokeStyle = '#f0dfcf';
    g.beginPath();
    g.arc(x, y, 98, 0, 7);
    g.stroke();
    g.strokeStyle = ORANGE;
    g.beginPath();
    g.arc(x, y, 98, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * v) / 100);
    g.stroke();
    g.fillStyle = INK;
    g.textAlign = 'center';
    font(84, 800);
    g.fillText(String(v), x, y + 30);
    g.restore();
  }
  function ground(t) {
    g.fillStyle = '#140d0c';
    g.fillRect(0, 0, W, H);
    for (const [a, b, r, sp, c] of [
      [500, 900, 900, 0.5, 'rgba(255,130,50,.30)'],
      [1500, 200, 800, 0.37, 'rgba(160,60,120,.30)'],
    ]) {
      const x = a + Math.sin(t * sp) * 160,
        y = b + Math.cos(t * sp) * 90;
      const q = g.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, c);
      q.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = q;
      g.fillRect(0, 0, W, H);
    }
  }
  function words(s, t) {
    const n = t - s.t;
    const all = job.story.hellos;
    const cols = 6;
    all.forEach((w, i) => {
      const cx = (i % cols) + 0.5,
        cy = Math.floor(i / cols) + 0.5;
      const order = ((i * 7) % all.length) / all.length;
      const k = back((n - order * 1.5) / 0.4);
      if (n < order * 1.5) return;
      const row = Math.floor(i / cols);
      font(52, 700);
      g.textAlign = 'center';
      g.globalAlpha = clamp((n - order * 1.5) / 0.15) * 0.92;
      g.fillStyle = i % 5 === 2 ? ORANGE : '#fff';
      g.save();
      g.translate(70 + ((W - 140) / cols) * cx + (row % 2 ? 1 : -1) * (n - 2) * 16, 110 + cy * 185);
      g.scale(k, k);
      g.fillText(w, 0, 0);
      g.restore();
    });
    g.globalAlpha = 1;
    g.textAlign = 'left';
  }
  function bigText(s, t) {
    const n = t - s.t,
      d = s.end_ - s.t;
    const a = clamp(n / 0.15) * clamp((Math.min(d, 3.4) - n) / 0.3);
    if (a <= 0 || s.night === true) return;
    const z = 1 + n * 0.02;
    g.save();
    g.globalAlpha = a;
    g.translate(W * (s.at?.[0] ?? 0.5), s.at ? H * s.at[1] : s.black ? H / 2 + 50 : 250);
    g.scale(z * (0.9 + 0.1 * back(n / 0.4)), z * (0.9 + 0.1 * back(n / 0.4)));
    font(s.black ? 170 : 132, 800);
    g.textAlign = 'center';
    g.shadowColor = 'rgba(0,0,0,.55)';
    g.shadowBlur = 50;
    g.fillStyle = '#fff';
    s.big.split('\n').forEach((line, i) => g.fillText(line, 0, i * 136));
    g.restore();
  }
  /** Captions come in word by word with the voice; *starred* words are the ones to remember. */
  function caption(t) {
    const l = lines.find((l) => t >= l.t - 0.05 && t < l.t + l.seconds + 0.55);
    if (!l) return;
    const s = l.show === undefined ? l.say : l.show;
    if (!s) return;
    const iv = l.who === 'interviewer';
    const size = iv ? 40 : 60;
    font(size, iv ? 600 : 800);
    let hot = false;
    const parts = s.split(/(\*)/).flatMap((p) =>
      p === '*'
        ? ((hot = !hot), [])
        : p
            .split(/(?<=\s)/)
            .filter(Boolean)
            .map((w) => ({ w, hot }))
    );
    const total = parts.reduce((n, p) => n + g.measureText(p.w).width, 0);
    const gone = clamp((l.t + l.seconds + 0.55 - t) / 0.25);
    let x = W / 2 - total / 2;
    const y = H - 72;
    g.save();
    if (iv) {
      g.globalAlpha = gone * out((t - l.t) / 0.2);
      g.fillStyle = 'rgba(14,14,18,.8)';
      g.fill(rr(x - 34, y - 52, total + 68, 76, 20));
      g.fillStyle = '#fff';
      g.fillText('“' + s + '”', x - 12, y);
      g.restore();
      return;
    }
    const shade = g.createLinearGradient(0, H - 260, 0, H);
    shade.addColorStop(0, 'rgba(12,7,6,0)');
    shade.addColorStop(1, 'rgba(12,7,6,.82)');
    g.globalAlpha = gone * out((t - l.t + 0.05) / 0.3);
    g.fillStyle = shade;
    g.fillRect(0, H - 260, W, 260);
    parts.forEach((p, i) => {
      const due = l.t + (i / parts.length) * l.seconds * 0.8;
      const k = out((t - due) / 0.22);
      g.globalAlpha = k * gone;
      g.fillStyle = p.hot ? ORANGE : '#fff';
      g.shadowColor = 'rgba(0,0,0,.6)';
      g.shadowBlur = 16;
      g.fillText(p.w, x, y + (1 - k) * 20);
      x += g.measureText(p.w).width;
    });
    g.restore();
  }
  async function ending(s, n) {
    const l = g.createLinearGradient(0, 0, W, H);
    ['#f6b26b', '#e8794a', '#7a3550'].forEach((c, i) => l.addColorStop(i / 2, c));
    g.fillStyle = l;
    g.fillRect(0, 0, W, H);
    const k = out(n / 0.7);
    const px = 1010 + (1 - k) * 200;
    g.save();
    const p = rr(px, 60, W - px + 80, H - 120, 46);
    g.shadowColor = 'rgba(40,10,20,.5)';
    g.shadowBlur = 80;
    g.fillStyle = '#222';
    g.fill(p);
    g.clip(p);
    cover(await clip(s.clip).at(n), px, 60, W - px + 80, H - 120, 1.02 + n * 0.005, 0.5, 0.35);
    g.restore();
    g.save();
    g.globalAlpha = k;
    g.shadowColor = 'rgba(40,10,20,.35)';
    g.shadowBlur = 60;
    g.fillStyle = 'rgba(255,248,240,.97)';
    g.fill(rr(70, 130, 1060, 820, 48));
    g.restore();
    const step = (d) => {
      const q = out((n - d) / 0.5);
      g.globalAlpha = q;
      return (1 - q) * 40;
    };
    let o = step(0.2);
    g.drawImage(logo, 140, 200 + o, 84, 84);
    font(46, 700);
    g.fillStyle = INK;
    g.fillText('Power Interview AI', 246, 258 + o);
    o = step(0.45);
    font(112, 800);
    g.fillText('Walk in ready.', 136, 440 + o);
    o = step(0.8);
    font(37, 500);
    g.fillStyle = '#5d4d42';
    g.fillText('Practise out loud. Get live help where it is allowed.', 140, 520 + o);
    o = step(1.4);
    const q = 1 + 0.018 * Math.sin(n * 4);
    g.save();
    g.translate(440, 650 + o);
    g.scale(q, q);
    g.fillStyle = ORANGE;
    g.shadowColor = 'rgba(230,110,30,.5)';
    g.shadowBlur = 36;
    g.fill(rr(-300, -54, 600, 108, 54));
    g.shadowColor = 'transparent';
    g.fillStyle = INK;
    font(41, 800);
    g.textAlign = 'center';
    g.fillText('Start with 15 free minutes', 0, 16);
    g.restore();
    o = step(1.9);
    font(44, 700);
    g.fillStyle = INK;
    g.fillText(job.site, 140, 792 + o);
    font(29, 500);
    g.fillStyle = '#7a685b';
    g.fillText('No credit card  |  Windows and macOS  |  97 interview languages', 140, 854 + o);
    g.globalAlpha = 1;
    if (n > job.length - s.t - 0.8) {
      g.fillStyle = `rgba(15,8,7,${smooth((n - (job.length - s.t - 0.8)) / 0.8)})`;
      g.fillRect(0, 0, W, H);
    }
  }
  const vignette = document.createElement('canvas');
  vignette.width = W;
  vignette.height = H;
  {
    const v = vignette.getContext('2d');
    const q = v.createRadialGradient(W / 2, H / 2, H * 0.55, W / 2, H / 2, H * 1.15);
    q.addColorStop(0, 'rgba(0,0,0,0)');
    q.addColorStop(1, 'rgba(0,0,0,.42)');
    v.fillStyle = q;
    v.fillRect(0, 0, W, H);
  }
  const hold = document.createElement('canvas');
  hold.width = W;
  hold.height = H;
  const hg = hold.getContext('2d');
  const started = performance.now();
  const N = Math.round(job.length * FPS);
  for (let f = 0; f < N; f++) {
    const t = f / FPS;
    if (job.only && !job.only.some((o) => Math.round(o * FPS) === f)) continue;
    let i = shots.length - 1;
    while (shots[i].t > t) i--;
    const s = shots[i],
      n = t - s.t,
      soft = t < job.drop ? 0.5 : 0.12;
    g.globalAlpha = 1;
    g.textAlign = 'left';
    // Slow dissolves before the drop, quick ones after it. The same picture carries on without one.
    if (i && n < soft && !s.black && shots[i - 1].clip !== s.clip) {
      await picture(shots[i - 1], t);
      hg.drawImage(canvas, 0, 0);
      g.globalAlpha = 1;
      await picture(s, t);
      g.globalAlpha = 1 - smooth(n / soft);
      g.drawImage(hold, 0, 0);
      g.globalAlpha = 1;
    } else await picture(s, t);
    if (!s.end) g.drawImage(vignette, 0, 0);
    if (s.words) words(s, t);
    if (s.big) bigText(s, t);
    if (!s.end && !s.black) caption(t);
    if (Math.abs(t - job.drop) < 0.35 && t >= job.drop) {
      g.fillStyle = `rgba(255,240,215,${0.8 * (1 - (t - job.drop) / 0.35)})`;
      g.fillRect(0, 0, W, H);
    }
    if (t < 0.9) {
      g.fillStyle = `rgba(8,5,6,${1 - smooth(t / 0.9)})`;
      g.fillRect(0, 0, W, H);
    }
    if (job.only) {
      fs.writeFileSync(
        path.join(job.out, `at-${t.toFixed(1).padStart(6, '0')}.jpg`),
        Buffer.from(canvas.toDataURL('image/jpeg', 0.9).split(',')[1], 'base64')
      );
      continue;
    }
    const px = g.getImageData(0, 0, W, H).data;
    if (!ff.stdin.write(Buffer.from(px.buffer)))
      await new Promise((r) => ff.stdin.once('drain', r));
    if (f % 600 === 599)
      console.log(`${f + 1}/${N} ${((f * 1000) / (performance.now() - started)).toFixed(1)} fps`);
  }
  ff.stdin.end();
  if (job.only) return void ff.kill();
  const code = await new Promise((r) => ff.on('close', r));
  if (code) throw new Error('ffmpeg ' + code);
};
