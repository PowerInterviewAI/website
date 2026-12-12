/* global document, Image, createImageBitmap, Blob, Path2D */
// Draws a finished chapter: staged background, app window, cursor, zooms, keycaps, subtitles and
// the opening and closing cards. Units are the 1920x1080 picture; the app's desktop is 1280x720.
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const W = 1920,
  H = 1080,
  FPS = 30;
let K = 1.5; // picture pixels per desktop pixel, set from the size of the chapter's desktop
const FONT = 'Inter, "Yu Gothic UI", "Segoe UI", sans-serif';
const ORANGE = '#ff9a3c',
  INK = '#17110c',
  PAPER = '#fff8f0';
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (k) => ((k = clamp(k)), k * k * k * (k * (k * 6 - 15) + 10));
const out = (k) => 1 - (1 - clamp(k)) ** 3;
const back = (k) => ((k = clamp(k)), 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2);
const mix = (a, b, k) => a + (b - a) * k;

const bitmap = async (file) => createImageBitmap(new Blob([fs.readFileSync(file)]));
/** The newest few frames of a sequence, decoded on demand. */
class Frames {
  constructor(files) {
    this.files = files;
    this.have = new Map();
  }
  async at(i) {
    i = clamp(i, 0, this.files.length - 1);
    if (!this.have.has(i)) {
      this.have.set(i, await bitmap(this.files[i]));
      if (this.have.size > 4) {
        const k = this.have.keys().next().value;
        this.have.get(k).close();
        this.have.delete(k);
      }
    }
    return this.have.get(i);
  }
}
class Clip {
  constructor(dir, fps = 30) {
    this.frames = new Frames(
      fs
        .readdirSync(dir)
        .filter((f) => f.endsWith('.jpg'))
        .sort()
        .map((f) => path.join(dir, f))
    );
    this.n = this.frames.files.length;
    this.fps = fps;
  }
  /** Forwards and then backwards, so a short clip repeats without a jump. */
  at(t, loop = true) {
    const i = Math.floor(t * this.fps);
    if (!loop) return this.frames.at(Math.min(i, this.n - 1));
    const m = i % (2 * this.n - 2);
    return this.frames.at(m < this.n ? m : 2 * this.n - 2 - m);
  }
}

window.run = async function run(job) {
  const canvas = document.getElementById('c');
  K = W / job.desk.width;
  const g = canvas.getContext('2d', { willReadFrequently: true, alpha: false });
  for (const [name, file] of Object.entries(job.fonts ?? {})) {
    const f = new FontFace(name, fs.readFileSync(file), { weight: '100 900' });
    await f.load();
    document.fonts.add(f);
  }
  const clips = {};
  const clip = (name) => (clips[name] ??= new Clip(path.join(job.clips, name)));
  const stills = {};
  const still = async (file) => (stills[file] ??= await bitmap(file));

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
    '14',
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

  // ---- helpers ------------------------------------------------------------------------------
  const rr = (x, y, w, h, r) => {
    const p = new Path2D();
    p.roundRect(x, y, w, h, r);
    return p;
  };
  const font = (size, weight = 500) => {
    g.font = `${weight} ${size}px ${FONT}`;
  };
  function cover(img, x, y, w, h, zoom = 1, fx = 0.5, fy = 0.5) {
    const s = Math.max(w / img.width, h / img.height) * zoom;
    const sw = w / s,
      sh = h / s;
    g.drawImage(img, (img.width - sw) * fx, (img.height - sh) * fy, sw, sh, x, y, w, h);
  }
  function wrap(text, max) {
    const cjk = /[\u3040-\u30ff\u4e00-\u9fff]/.test(text);
    const units = cjk
      ? (text.match(/[^\u3001\u3002\s]{1,4}[\u3001\u3002]?|\s/g) ?? [text])
      : text.split(/(?<=\s)/);
    const lines = [''];
    for (const u of units) {
      if (g.measureText(lines.at(-1) + u.trimEnd()).width > max && lines.at(-1)) lines.push('');
      lines[lines.length - 1] += u;
    }
    return lines.map((l) => l.trim());
  }
  const backdropCache = document.createElement('canvas');
  backdropCache.width = W;
  backdropCache.height = H;
  {
    const b = backdropCache.getContext('2d');
    const l = b.createLinearGradient(0, 0, W, H);
    const tones = {
      amber: ['#f6b26b', '#e8794a', '#7a3550'],
      dusk: ['#f2a65a', '#b4567a', '#3b2f63'],
      mint: ['#ffd9a8', '#f59f67', '#5a4a80'],
    }[job.tone ?? 'amber'];
    tones.forEach((c, i) => l.addColorStop(i / (tones.length - 1), c));
    b.fillStyle = l;
    b.fillRect(0, 0, W, H);
    for (const [x, y, r, c] of [
      [200, 100, 900, 'rgba(255,236,205,.55)'],
      [1750, 980, 800, 'rgba(60,30,90,.55)'],
      [1500, 80, 560, 'rgba(255,190,120,.4)'],
    ]) {
      const q = b.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, c);
      q.addColorStop(1, 'rgba(0,0,0,0)');
      b.fillStyle = q;
      b.fillRect(0, 0, W, H);
    }
  }

  // ---- the chapter's timeline ----------------------------------------------------------------
  const ev = job.events;
  const of = (type) => ev.filter((e) => e.type === type);
  const shots = of('frame');
  const frames = new Frames(shots.map((e) => path.join(job.rec, 'f', e.file)));
  const before = (list, t) => {
    let lo = -1;
    for (let i = 0; i < list.length && list[i].t <= t; i++) lo = i;
    return lo;
  };
  const windows = of('window'),
    moves = of('cursor'),
    clicks = of('click'),
    says = of('say'),
    keys = of('keys'),
    sections = of('section'),
    focuses = of('focus'),
    scenes = of('scene'),
    voices = of('voice');
  let shotIndex = -1;
  const T0 = job.intro?.seconds ?? 0,
    TB = job.length,
    T1 = job.outro?.seconds ?? 0;
  const total = T0 + TB + T1;

  function windowAt(t) {
    const i = before(windows, t);
    const b = windows[Math.max(0, i)];
    if (i < 1) return b;
    // Several events can belong to one move; ease from where the window was before them.
    let j = i;
    while (j > 0 && windows[i].t - windows[j - 1].t < 0.05) j--;
    const a = windows[Math.max(0, j - 1)];
    const k = smooth((t - windows[j].t) / 0.28);
    return {
      x: mix(a.x, b.x, k),
      y: mix(a.y, b.y, k),
      width: mix(a.width, b.width, k),
      height: mix(a.height, b.height, k),
      opacity: mix(a.opacity, b.opacity, k),
      focusable: b.focusable,
      taskbar: b.taskbar,
    };
  }
  function cursorAt(t) {
    const i = before(moves, t);
    if (i < 0) return moves[0] ? { ...moves[0].from } : null;
    const m = moves[i];
    const k = ((t - m.t) * 1000) / m.ms;
    const q = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * clamp(k) + 2) ** 3 / 2;
    const e = clamp(k) >= 1 ? 1 : q;
    const bow =
      Math.sin(Math.PI * clamp(k)) *
      Math.min(26, Math.hypot(m.to.x - m.from.x, m.to.y - m.from.y) * 0.05);
    return { x: mix(m.from.x, m.to.x, e) + bow * 0.4, y: mix(m.from.y, m.to.y, e) - bow };
  }
  function camera(t, win) {
    const at = (f) => {
      if (!f?.rect) return { x: W / 2, y: H / 2, z: 1 };
      const r = f.rect;
      const z = Math.min(f.zoom ?? 1.35, (W * 0.86) / (r.w * K), (H * 0.66) / (r.h * K));
      if (z <= 1.02) return { x: W / 2, y: H / 2, z: 1 };
      const cx = (win.x + r.x + r.w / 2) * K,
        cy = (win.y + r.y + r.h / 2) * K + 40 / z;
      return {
        x: clamp(cx, W / 2 / z, W - W / 2 / z),
        y: clamp(cy, H / 2 / z, H - H / 2 / z + 60),
        z,
      };
    };
    const i = before(focuses, t);
    if (i < 0) return at(null);
    const b = at(focuses[i]);
    const a = cams[i];
    const k = smooth((t - focuses[i].t) / 0.85);
    const z = mix(a.z, b.z, k);
    return { x: mix(a.x, b.x, k), y: mix(a.y, b.y, k), z };
  }
  const cams = []; // where the camera was as each focus began, so an interrupted move stays smooth
  for (let i = 0; i < focuses.length; i++) {
    cams[i] = { x: W / 2, y: H / 2, z: 1 };
    if (i) cams[i] = camera(focuses[i].t - 0.001, windowAt(focuses[i].t));
  }

  // ---- layers --------------------------------------------------------------------------------
  async function background(t, T) {
    const i = before(scenes, t);
    const s = scenes[i];
    const prev = scenes[i - 1];
    const draw = async (scene, alpha) => {
      if (alpha <= 0) return;
      g.save();
      g.globalAlpha = alpha;
      if (scene?.name === 'call') await call(t, T, scene);
      else if (scene?.name === 'clip') {
        cover(
          await clip(scene.clip).at(T),
          0,
          0,
          W,
          H,
          scene.zoom ?? 1.1,
          scene.fx ?? 0.5,
          scene.fy ?? 0.4
        );
        g.fillStyle = 'rgba(20,10,8,.18)';
        g.fillRect(0, 0, W, H);
      } else if (scene?.name === 'still') {
        g.drawImage(await still(scene.file), 0, 0, W, H);
        if (job.desk.bar) {
          g.fillStyle = '#20232a';
          g.fillRect(0, H - job.desk.bar * K, W, job.desk.bar * K);
          taskbar(t, H - job.desk.bar * K, job.desk.bar * K);
        }
      } else {
        g.drawImage(backdropCache, 0, 0);
        for (const [a, b, r, sp] of [
          [300, 900, 420, 0.13],
          [1650, 240, 380, 0.17],
          [980, 520, 520, 0.09],
        ]) {
          const x = a + Math.sin(T * sp) * 90,
            y = b + Math.cos(T * sp * 1.3) * 60;
          const q = g.createRadialGradient(x, y, 0, x, y, r);
          q.addColorStop(0, 'rgba(255,240,220,.16)');
          q.addColorStop(1, 'rgba(255,240,220,0)');
          g.fillStyle = q;
          g.fillRect(x - r, y - r, 2 * r, 2 * r);
        }
      }
      g.restore();
    };
    const k = s ? smooth((t - s.t) / (s.fade ?? 0.6)) : 1;
    if (k < 1) await draw(prev, 1);
    await draw(s, k);
  }
  /** A page shown instead of the app: a document that scrolls, or a browser window. */
  const paperAt = (t) => {
    const i = before(scenes, t);
    const on = (s) => (s?.name === 'paper' ? 1 : 0);
    return i < 0 ? 0 : mix(on(scenes[i - 1]), on(scenes[i]), smooth((t - scenes[i].t) / 0.6));
  };
  /** A scene marked `solo` is seen without the app in front of it. */
  const soloAt = (t) => {
    const i = before(scenes, t);
    const on = (s) => (s?.solo ? 1 : 0);
    return i < 0 ? 0 : mix(on(scenes[i - 1]), on(scenes[i]), smooth((t - scenes[i].t) / 0.5));
  };
  async function paper(t) {
    const i = before(scenes, t),
      s = scenes[i]?.name === 'paper' ? scenes[i] : scenes[i - 1];
    if (s?.name !== 'paper') return;
    const a = paperAt(t),
      img = await still(s.file),
      w = s.wide ? 1560 : 1180,
      x = W / 2 - w / 2,
      y = 44 + (1 - a) * 60,
      h = H - 190;
    const scale = w / img.width,
      spare = Math.max(0, img.height * scale - h),
      k = smooth((t - s.t - 3.2) / Math.max(5, spare / 260));
    g.save();
    g.globalAlpha = a;
    g.shadowColor = 'rgba(30,8,16,.55)';
    g.shadowBlur = 80;
    g.shadowOffsetY = 26;
    g.fillStyle = '#fff';
    g.fill(rr(x, y, w, h, 18));
    g.shadowColor = 'transparent';
    g.clip(rr(x, y, w, h, 18));
    g.imageSmoothingQuality = 'high';
    g.drawImage(img, x, y - spare * k, w, img.height * scale);
    g.restore();
  }
  const speaking = (t) => {
    const v = voices.find((v) => t >= v.t && t < v.t + v.seconds + 0.2);
    return v?.who;
  };
  async function call(t, T, s) {
    g.fillStyle = '#15171c';
    g.fillRect(0, 0, W, H);
    const bar = job.desk.bar * K;
    const bottom = H - bar - 86;
    const who = speaking(t);
    const video = clip(s.clip);
    cover(await video.at(T), 18, 18, W - 36, bottom - 30, 1.02, 0.5, 0.35);
    if (who === 'interviewer') {
      g.strokeStyle = '#7bd88f';
      g.lineWidth = 5;
      g.stroke(rr(18, 18, W - 36, bottom - 30, 14));
    }
    tag(40, bottom - 62, s.person ?? 'Interviewer');
    if (s.self) {
      const x = W - 372,
        y = bottom - 232,
        w = 336,
        h = 202;
      g.save();
      g.shadowColor = 'rgba(0,0,0,.45)';
      g.shadowBlur = 26;
      g.fillStyle = '#000';
      g.fill(rr(x, y, w, h, 14));
      g.restore();
      g.save();
      g.clip(rr(x, y, w, h, 14));
      cover(await clip(s.self).at(T + 1.3), x, y, w, h, 1, 0.5, 0.3);
      g.restore();
      g.strokeStyle = who === 'candidate' ? '#7bd88f' : 'rgba(255,255,255,.25)';
      g.lineWidth = who === 'candidate' ? 4 : 1.5;
      g.stroke(rr(x, y, w, h, 14));
      tag(x + 12, y + h - 42, s.selfName ?? 'You', 18);
    }
    const y = H - bar - 78;
    font(22, 600);
    g.fillStyle = 'rgba(255,255,255,.72)';
    g.textAlign = 'left';
    g.fillText(`${job.clock ?? '10:04 AM'}   |   ${s.title ?? 'Interview'}`, 40, y + 42);
    ['mic', 'cam', 'hand', 'screen', 'end'].forEach((n, i) => {
      const x = W / 2 - 190 + i * 84;
      g.fillStyle = n === 'end' ? '#e5484d' : '#2d3038';
      g.fill(rr(x, y + 6, n === 'end' ? 78 : 58, 54, 27));
      icon(n, x + (n === 'end' ? 39 : 29), y + 33);
    });
    if (bar) {
      g.fillStyle = '#20232a';
      g.fillRect(0, H - bar, W, bar);
      taskbar(t, H - bar, bar);
    }
  }
  function taskbar(t, y, h) {
    const on = windowAt(t).taskbar;
    const names = ['#4f8df5', '#e9b949', '#6cc08b', ...(on ? ['app'] : [])];
    const w = 52;
    names.forEach((c, i) => {
      const x = W / 2 - (names.length * w) / 2 + i * w;
      if (c === 'app') {
        if (job.logoImage) g.drawImage(job.logoImage, x + 9, y + h / 2 - 17, 34, 34);
        g.fillStyle = ORANGE;
        g.fill(rr(x + 15, y + h - 6, 22, 3, 2));
      } else {
        g.fillStyle = c;
        g.fill(rr(x + 11, y + h / 2 - 15, 30, 30, 7));
      }
    });
    font(18, 500);
    g.fillStyle = 'rgba(255,255,255,.8)';
    g.textAlign = 'right';
    g.fillText(job.clock ?? '10:04 AM', W - 26, y + h / 2 + 7);
    g.textAlign = 'left';
  }
  function icon(n, x, y) {
    g.save();
    g.translate(x, y);
    g.strokeStyle = '#fff';
    g.fillStyle = '#fff';
    g.lineWidth = 2.6;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.beginPath();
    if (n === 'mic') {
      g.roundRect(-5, -13, 10, 17, 5);
      g.moveTo(-10, -1);
      g.arc(0, -1, 10, Math.PI, 0, true);
      g.moveTo(0, 9);
      g.lineTo(0, 13);
    }
    if (n === 'cam') {
      g.roundRect(-14, -9, 19, 18, 4);
      g.moveTo(5, -2);
      g.lineTo(14, -8);
      g.lineTo(14, 8);
      g.lineTo(5, 2);
    }
    if (n === 'hand') {
      g.arc(0, -3, 10, 0, Math.PI * 2);
      g.moveTo(-4, -5);
      g.lineTo(-4, -4.6);
      g.moveTo(4, -5);
      g.lineTo(4, -4.6);
      g.moveTo(-4, 0);
      g.quadraticCurveTo(0, 4, 4, 0);
    }
    if (n === 'screen') {
      g.roundRect(-14, -10, 28, 19, 3);
      g.moveTo(0, 5);
      g.lineTo(0, -5);
      g.moveTo(-4, -1);
      g.lineTo(0, -5);
      g.lineTo(4, -1);
    }
    if (n === 'end') {
      g.lineWidth = 6;
      g.moveTo(-13, 4);
      g.quadraticCurveTo(0, -8, 13, 4);
    }
    g.stroke();
    g.restore();
  }
  function tag(x, y, text, size = 22) {
    font(size, 600);
    const w = g.measureText(text).width;
    g.fillStyle = 'rgba(15,16,20,.66)';
    g.fill(rr(x, y, w + 28, size * 1.75, 9));
    g.fillStyle = '#fff';
    g.textAlign = 'left';
    g.fillText(text, x + 14, y + size * 1.24);
  }
  /** Over a call or somebody's screen the app is an overlay: lit, with what is behind it held back. */
  const overlayAt = (t) => {
    const i = before(scenes, t);
    const on = (s) => (s && s.name !== 'paper' && s.name !== 'studio' && !s.solo ? 1 : 0);
    return i < 0 ? 0 : mix(on(scenes[i - 1]), on(scenes[i]), smooth((t - scenes[i].t) / 0.6));
  };
  /** Less while the interviewer speaks, so the eye goes to the face and then back to the answer. */
  const dimAt = (t) => {
    let look = 0;
    for (const v of voices)
      if (v.who === 'interviewer')
        look = Math.max(
          look,
          smooth((t - v.t + 0.2) / 0.5) * smooth((v.t + v.seconds + 0.5 - t) / 0.7)
        );
    return 0.16 - 0.1 * look;
  };
  async function appWindow(t, win) {
    const i = before(shots, t);
    shotIndex = Math.max(0, i);
    const img = await frames.at(shotIndex);
    const x = win.x * K,
      y = win.y * K,
      w = win.width * K,
      h = win.height * K,
      p = rr(x, y, w, h, 14);
    const over = overlayAt(t),
      glow = over * (0.82 + 0.18 * Math.sin(t * 2.1));
    g.save();
    g.globalAlpha = win.opacity;
    g.fillStyle = '#0c0c0e';
    g.shadowColor = 'rgba(12,5,10,.78)';
    g.shadowBlur = 90;
    g.shadowOffsetY = 34;
    g.fill(p);
    if (glow > 0) {
      g.shadowOffsetY = 0;
      g.shadowColor = `rgba(255,140,45,${0.85 * glow})`;
      g.shadowBlur = 64;
      g.fill(p);
      g.shadowBlur = 22;
      g.fill(p);
    }
    g.restore();
    g.save();
    g.globalAlpha = win.opacity;
    g.clip(p);
    g.imageSmoothingQuality = 'high';
    g.drawImage(img, x, y, w, h);
    g.restore();
    g.strokeStyle = `rgba(255,255,255,${0.16 * win.opacity * (1 - over)})`;
    g.lineWidth = 1.5;
    g.stroke(p);
    if (over > 0) {
      g.strokeStyle = `rgba(255,165,80,${over * win.opacity})`;
      g.lineWidth = 3.5;
      g.stroke(p);
    }
  }
  const POINTER = new Path2D('M0 0 L0 27 L6.6 21 L11 31 L15.8 29 L11.4 19.2 L20 18.6 Z');
  function cursor(t, win) {
    const c = cursorAt(t);
    if (!c || !win.focusable) return;
    const last = moves[before(moves, t)];
    const idle = last ? t - last.t - last.ms / 1000 : 0;
    const alpha = last ? clamp(1 - (idle - 3) / 0.5) : 0;
    if (alpha <= 0) return;
    const x = (win.x + c.x) * K,
      y = (win.y + c.y) * K;
    const click = clicks[before(clicks, t)];
    const since = click ? t - click.t : 9;
    if (since < 0.55) {
      const k = out(since / 0.55);
      g.strokeStyle = `rgba(255,154,60,${1 - k})`;
      g.lineWidth = 5 * (1 - k) + 1;
      g.beginPath();
      g.arc(x, y, 8 + 40 * k, 0, 7);
      g.stroke();
      g.fillStyle = `rgba(255,154,60,${0.3 * (1 - k)})`;
      g.fill();
    }
    const s = 1.5 * (since < 0.16 ? 0.86 : 1);
    g.save();
    g.globalAlpha = alpha;
    g.translate(x, y);
    g.scale(s, s);
    g.shadowColor = 'rgba(0,0,0,.45)';
    g.shadowBlur = 8;
    g.shadowOffsetY = 3;
    g.fillStyle = '#fff';
    g.fill(POINTER);
    g.shadowColor = 'transparent';
    g.strokeStyle = '#1b1b1f';
    g.lineWidth = 1.5;
    g.lineJoin = 'round';
    g.stroke(POINTER);
    g.restore();
  }
  function ring(t, win, cam) {
    const i = before(focuses, t),
      f = focuses[i];
    if (!f?.rect || !f.ring) return;
    const k = out((t - f.t - 0.35) / 0.4);
    if (k <= 0) return;
    const p = f.pad + (1 - k) * 16,
      r = f.rect;
    const pulse = 0.75 + 0.25 * Math.sin((t - f.t) * 3.2);
    g.save();
    g.globalAlpha = k * pulse;
    g.strokeStyle = ORANGE;
    g.lineWidth = (3.2 / cam.z) * 1.2;
    g.shadowColor = 'rgba(255,140,40,.8)';
    g.shadowBlur = 18;
    g.stroke(
      rr((win.x + r.x - p) * K, (win.y + r.y - p) * K, (r.w + 2 * p) * K, (r.h + 2 * p) * K, 16)
    );
    g.restore();
  }
  function keycaps(t) {
    const i = before(keys, t),
      e = keys[i];
    if (!e) return;
    let first = i;
    while (
      first > 0 &&
      keys[first].t - keys[first - 1].t < 1.1 &&
      keys[first].keys.join() === keys[first - 1].keys.join()
    )
      first--;
    const since = t - keys[first].t,
      gone = (t - e.t - 2.1) / 0.3;
    if (gone >= 1) return;
    const a = Math.min(out(since / 0.22), 1 - clamp(gone));
    const size = 42;
    font(size, 700);
    const sign = { Ctrl: 'Ctrl', Shift: 'Shift', Win: '⊞ Win', Alt: 'Alt' };
    const caps = e.keys.map((k) => sign[k] ?? k);
    const ws = caps.map((c) => Math.max(88, g.measureText(c).width + 52));
    const gap = 16;
    const inner = ws.reduce((x, y) => x + y, 0) + gap * (caps.length - 1);
    font(30, 600);
    const lw = e.label ? g.measureText(e.label).width : 0;
    const w = Math.max(inner, lw) + 76,
      h = e.label ? 188 : 136,
      mid = aside(e.t + 1).x,
      x = mid - w / 2,
      y = H - (job.desk.bar ? 226 : 178) - h + (1 - back(since / 0.35)) * 40;
    g.save();
    g.globalAlpha = a;
    g.shadowColor = 'rgba(0,0,0,.5)';
    g.shadowBlur = 50;
    g.fillStyle = 'rgba(24,18,15,.94)';
    g.fill(rr(x, y, w, h, 28));
    g.shadowColor = 'transparent';
    g.strokeStyle = 'rgba(255,180,110,.35)';
    g.lineWidth = 1.5;
    g.stroke(rr(x, y, w, h, 28));
    const press = t - e.t < 0.2 ? 5 : 0;
    let cx = mid - inner / 2;
    font(size, 700);
    g.textAlign = 'center';
    caps.forEach((c, n) => {
      const cy = y + 28 + press,
        hot = n === caps.length - 1;
      g.fillStyle = hot ? '#b85a12' : '#c9beb3';
      g.fill(rr(cx, y + 34, ws[n], 78, 15));
      g.fillStyle = hot ? ORANGE : PAPER;
      g.fill(rr(cx, cy, ws[n], 74, 15));
      g.fillStyle = INK;
      g.fillText(c, cx + ws[n] / 2, cy + 53);
      cx += ws[n] + gap;
    });
    if (e.label) {
      font(30, 600);
      g.fillStyle = PAPER;
      g.fillText(e.label, mid, y + 158);
    }
    g.textAlign = 'left';
    g.restore();
  }
  /** Where a caption goes: beside the app when there is room, so it never covers the app's own words. */
  function aside(t) {
    const win = windowAt(t),
      cam = camera(t, win),
      x = (v) => W / 2 + (v * K - cam.x) * cam.z;
    const left = x(win.x),
      right = x(win.x + win.width),
      middle = { x: W / 2, width: 1240 };
    if (!job.desk.bar || cam.z > 1.1 || paperAt(t) || soloAt(t) || win.opacity < 0.1) return middle;
    if (W - right > 640) return { x: (right + W) / 2, width: Math.min(1240, W - right - 130) };
    if (left > 640) return { x: left / 2, width: Math.min(1240, left - 130) };
    return middle;
  }
  /** Two lines at most, replaced as the voice reaches the next ones. */
  function cues(s) {
    if (s.cues) return s.cues;
    s.place = aside(s.t + s.seconds * 0.6);
    font(35, 600);
    let lines = wrap(s.text, s.place.width);
    // Narrower while it still fits, so a line never ends in one lonely word.
    if (lines.length % 2 === 0)
      for (let m = s.place.width - 40; m > 460; m -= 40) {
        const next = wrap(s.text, m);
        if (next.length > lines.length) break;
        lines = next;
      }
    const same = s.text === s.spoken;
    s.cues = [];
    let pos = 0;
    for (let i = 0; i < lines.length; i += 2) {
      const part = lines.slice(i, i + 2);
      const word = same ? s.words.find((w) => w.at > pos) : null;
      const start = i === 0 ? 0 : word ? word.start - 0.05 : (pos / s.text.length) * s.seconds;
      s.cues.push({ start, part });
      pos = s.text.indexOf(part.at(-1), pos) + part.at(-1).length;
    }
    return s.cues;
  }
  function subtitles(t) {
    const s = says[before(says, t)];
    if (!s || t > s.t + s.seconds + 0.45) return;
    const c = cues(s)
      .filter((c) => s.t + c.start <= t)
      .at(-1);
    if (!c) return;
    const a = Math.min(out((t - s.t) / 0.15), clamp((s.t + s.seconds + 0.45 - t) / 0.2));
    font(35, 600);
    const w = Math.max(...c.part.map((l) => g.measureText(l).width)) + 64,
      h = c.part.length * 48 + 26,
      y = H - 34 - h - (job.desk.bar ? 56 : 0);
    g.save();
    g.globalAlpha = a;
    g.fillStyle = 'rgba(18,13,11,.86)';
    g.fill(rr(s.place.x - w / 2, y, w, h, 20));
    g.fillStyle = '#fff';
    g.textAlign = 'center';
    c.part.forEach((l, i) => g.fillText(l, s.place.x, y + 47 + i * 48));
    g.textAlign = 'left';
    g.restore();
  }
  function section(t) {
    const s = sections[before(sections, t)];
    if (!s) return;
    const n = t - s.t;
    if (n > 3.4) return;
    const a = Math.min(out(n / 0.4), clamp((3.4 - n) / 0.35)),
      no = sections.indexOf(s) + 1;
    font(38, 700);
    const w = g.measureText(s.name).width + 130,
      x = 56 - (1 - a) * 60,
      y = 54;
    g.save();
    g.globalAlpha = a;
    g.shadowColor = 'rgba(0,0,0,.4)';
    g.shadowBlur = 30;
    g.fillStyle = PAPER;
    g.fill(rr(x, y, w, 82, 41));
    g.shadowColor = 'transparent';
    g.fillStyle = ORANGE;
    g.beginPath();
    g.arc(x + 43, y + 41, 27, 0, 7);
    g.fill();
    g.fillStyle = INK;
    g.textAlign = 'center';
    font(30, 800);
    g.fillText(String(no), x + 43, y + 52);
    g.textAlign = 'left';
    font(38, 700);
    g.fillText(s.name, x + 88, y + 54);
    g.restore();
  }
  function progress(t) {
    const k = clamp(t / TB);
    g.fillStyle = 'rgba(255,255,255,.22)';
    g.fillRect(0, H - 7, W, 7);
    g.fillStyle = ORANGE;
    g.fillRect(0, H - 7, W * k, 7);
    g.fillStyle = 'rgba(20,10,10,.5)';
    for (const s of sections.slice(1)) g.fillRect((W * s.t) / TB - 2, H - 7, 4, 7);
  }
  async function body(t, T) {
    const win = windowAt(t),
      cam = camera(t, win);
    g.save();
    g.translate(W / 2, H / 2);
    g.scale(cam.z, cam.z);
    g.translate(-cam.x, -cam.y);
    await background(t, T);
    const pa = paperAt(t),
      so = soloAt(t);
    if (pa < 1 && so < 1) {
      const dim = overlayAt(t) * (1 - pa) * (1 - so) * dimAt(t) * clamp(win.opacity * 1.3);
      if (dim > 0) {
        g.fillStyle = `rgba(9,6,10,${dim})`;
        g.fillRect(0, 0, W, H);
      }
      await appWindow(t, { ...win, opacity: win.opacity * (1 - pa) * (1 - so) });
      if (!pa && !so) {
        ring(t, win, cam);
        cursor(t, win);
      }
    }
    g.restore();
    if (pa) await paper(t);
    section(t);
    keycaps(t);
    subtitles(t);
    if (!job.silent) progress(t);
  }
  const logo = job.logo ? await still(job.logo) : null;
  job.logoImage = logo;
  async function brandline(x, y, color = INK) {
    if (logo) g.drawImage(logo, x, y, 58, 58);
    font(31, 700);
    g.fillStyle = color;
    g.fillText('Power Interview AI', x + 74, y + 40);
  }
  async function intro(t) {
    const c = job.intro;
    g.drawImage(backdropCache, 0, 0);
    const k = out(t / 0.8);
    // The presenter fills the right side; the picture keeps moving the whole time.
    g.save();
    const px = 850 + (1 - k) * 160;
    const path2 = new Path2D();
    path2.roundRect(px, 60, W - px + 60, H - 120, 46);
    g.shadowColor = 'rgba(40,10,20,.5)';
    g.shadowBlur = 80;
    g.fillStyle = '#222';
    g.fill(path2);
    g.shadowColor = 'transparent';
    g.clip(path2);
    cover(
      await clip(c.clip).at(t),
      px,
      60,
      W - px + 60,
      H - 120,
      1.02 + t * 0.006,
      c.fx ?? 0.5,
      0.3
    );
    g.restore();
    const panel = g.createLinearGradient(0, 0, 1080, 0);
    panel.addColorStop(0, 'rgba(255,248,240,.97)');
    panel.addColorStop(0.82, 'rgba(255,248,240,.93)');
    panel.addColorStop(1, 'rgba(255,248,240,.9)');
    g.save();
    g.globalAlpha = k;
    g.shadowColor = 'rgba(40,10,20,.35)';
    g.shadowBlur = 60;
    g.fillStyle = panel;
    g.fill(rr(70, 170, 900, 740, 44));
    g.restore();
    g.save();
    g.globalAlpha = out((t - 0.25) / 0.5);
    g.textAlign = 'left';
    await brandline(130, 232);
    const step = (d) => {
      const q = out((t - d) / 0.55);
      g.globalAlpha = q;
      return (1 - q) * 34;
    };
    let o = step(0.4);
    font(28, 700);
    const label = c.label;
    const lw = g.measureText(label).width + 44;
    g.fillStyle = ORANGE;
    g.fill(rr(130, 345 + o, lw, 56, 28));
    g.fillStyle = INK;
    g.fillText(label, 152, 383 + o);
    o = step(0.55);
    font(c.size ?? 78, 800);
    g.fillStyle = INK;
    const lines = wrap(c.title, 790);
    lines.forEach((l, i) => g.fillText(l, 128, 500 + i * (c.size ?? 78) * 1.12 + o));
    o = step(0.85);
    font(33, 500);
    g.fillStyle = '#5d4d42';
    wrap(c.note, 760).forEach((l, i) =>
      g.fillText(l, 130, 500 + lines.length * (c.size ?? 78) * 1.12 + 6 + i * 46 + o)
    );
    g.restore();
    if (t > T0 - 0.45) {
      g.fillStyle = `rgba(20,10,8,${smooth((t - T0 + 0.45) / 0.45)})`;
      g.fillRect(0, 0, W, H);
    }
  }
  async function outro(t) {
    const c = job.outro;
    g.drawImage(backdropCache, 0, 0);
    const k = out(t / 0.6);
    g.save();
    g.globalAlpha = k;
    g.shadowColor = 'rgba(40,10,20,.4)';
    g.shadowBlur = 80;
    g.fillStyle = 'rgba(255,248,240,.97)';
    g.fill(rr(W / 2 - 720, 120 + (1 - k) * 40, 1440, 840, 48));
    g.restore();
    g.save();
    g.globalAlpha = k;
    await brandline(W / 2 - 640, 186);
    font(64, 800);
    g.fillStyle = INK;
    g.fillText(c.title, W / 2 - 642, 362);
    c.points.forEach((p, i) => {
      const q = out((t - 0.5 - i * 0.45) / 0.45);
      g.globalAlpha = q;
      const y = 450 + i * 92,
        x = W / 2 - 640 + (1 - q) * 30;
      g.fillStyle = ORANGE;
      g.beginPath();
      g.arc(x + 26, y, 26, 0, 7);
      g.fill();
      g.strokeStyle = '#fff';
      g.lineWidth = 6;
      g.lineCap = 'round';
      g.lineJoin = 'round';
      g.beginPath();
      g.moveTo(x + 14, y);
      g.lineTo(x + 23, y + 9);
      g.lineTo(x + 39, y - 9);
      g.stroke();
      font(40, 600);
      g.fillStyle = '#3a2d25';
      g.fillText(p, x + 78, y + 14);
    });
    const q = out((t - 0.6 - c.points.length * 0.45) / 0.5);
    g.globalAlpha = q;
    font(36, 700);
    const w = g.measureText(c.next).width + 96;
    g.fillStyle = INK;
    g.fill(rr(W / 2 - 640, 812, w, 84, 42));
    g.fillStyle = PAPER;
    g.fillText(c.next, W / 2 - 592, 866);
    g.restore();
    if (t > T1 - 0.6) {
      g.fillStyle = `rgba(20,10,8,${smooth((t - T1 + 0.6) / 0.6)})`;
      g.fillRect(0, 0, W, H);
    }
  }

  const only = job.only;
  const N = Math.round(total * FPS);
  const started = performance.now();
  for (let n = 0; n < N; n++) {
    const T = n / FPS;
    if (only && !only.some((o) => Math.round(o * FPS) === n)) continue;
    g.globalAlpha = 1;
    g.textAlign = 'left';
    if (T < T0) await intro(T);
    else if (T < T0 + TB) {
      await body(T - T0, T);
      const k = (T - T0) / 0.35;
      if (T0 && k < 1) {
        g.fillStyle = `rgba(20,10,8,${1 - smooth(k)})`;
        g.fillRect(0, 0, W, H);
      }
    } else await outro(T - T0 - TB);
    if (only) {
      fs.writeFileSync(
        path.join(job.out, `at-${T.toFixed(1).padStart(6, '0')}.jpg`),
        Buffer.from(canvas.toDataURL('image/jpeg', 0.9).split(',')[1], 'base64')
      );
      continue;
    }
    const px = g.getImageData(0, 0, W, H).data;
    if (!ff.stdin.write(Buffer.from(px.buffer)))
      await new Promise((r) => ff.stdin.once('drain', r));
    if (n % 600 === 599)
      console.log(`${n + 1}/${N} ${((n * 1000) / (performance.now() - started)).toFixed(1)} fps`);
  }
  ff.stdin.end();
  if (only) {
    ff.kill();
    return;
  }
  const code = await new Promise((r) => ff.on('close', r));
  if (code) throw new Error('ffmpeg ' + code);
};
