// Runs the real desktop app with a sample backend, off the visible screen, and records one
// chapter: JPEG frames of the window plus a timeline (cursor, clicks, hotkeys, narration, voices,
// window moves) that compose/ turns into the finished video.
//
// The window is parked outside the display and its position, size and opacity are kept as virtual
// values, so the app's own window shortcuts work on a virtual 1280x720 desktop and nothing the
// person at the machine is doing is touched: no mouse, no keyboard, no focus.
import {
  BrowserWindow,
  app,
  desktopCapturer,
  dialog,
  globalShortcut,
  nativeImage,
  screen,
  shell,
} from 'electron';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import { startBackend } from './backend.mjs';
import { createDirector } from './director.mjs';

const env = process.env;
const root = app.getAppPath();
const out = env.OUT;
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'f'), { recursive: true });
const chapter = (await import(pathToFileURL(env.CHAPTER).href)).default;
const desk = { width: 1280, height: 720, ...chapter.desk, bar: chapter.taskbar ? 44 : 0 };
const size = { width: 1100, height: 606, ...chapter.window };
const userData = path.join(out, 'profile');
fs.mkdirSync(userData, { recursive: true });
app.setPath('userData', userData);
fs.writeFileSync(
  path.join(userData, 'config.json'),
  JSON.stringify({
    window: {
      bounds: { x: -9000, y: 0, width: size.width, height: size.height },
      zoomFactor: chapter.zoom ?? (chapter.window ? 1 : 1.14),
      stealthOpacity: chapter.stealthOpacity,
    },
    runtime: {
      sessionToken: chapter.signedOut ? '' : 'sample',
      uiLanguage: 'en',
      language: 'en',
      hintOnlyMode: true,
      rememberMe: false,
      audioInputDeviceName: '',
      ...chapter.config,
    },
  })
);

const keys = new Map();
globalShortcut.register = (accelerator, run) => {
  keys.set(accelerator, run);
  return true;
};
app.requestSingleInstanceLock = () => true;

const backend = await startBackend(chapter);
const timeline = { start: 0, events: [] };
const now = () => (performance.now() - timeline.start) / 1000;
const log = (type, data = {}) => timeline.events.push({ t: +now().toFixed(3), type, ...data });

const opened = [];
shell.openExternal = async (url) => void opened.push(url);
shell.openPath = async (file) => (opened.push(file), '');
shell.showItemInFolder = (file) => void opened.push(file);
dialog.showSaveDialog = async (...args) => {
  const options = args.at(-1);
  const filePath = path.join(out, path.basename(options.defaultPath ?? 'interview.docx'));
  log('save-dialog', { name: path.basename(filePath) });
  await new Promise((r) => setTimeout(r, chapter.saveDialogMs ?? 2600));
  return { canceled: false, filePath };
};

const view = {
  x: chapter.window?.x ?? Math.round((desk.width - size.width) / 2),
  y: chapter.window?.y ?? 10,
  ...size,
  opacity: 1,
  focusable: true,
  top: false,
  taskbar: true,
};
const moved = () => log('window', { ...view });
app.on('browser-window-created', (_, w) => {
  const real = Object.fromEntries(
    ['setBounds', 'setPosition', 'setSize'].map((k) => [k, w[k].bind(w)])
  );
  const apply = (b) => {
    const resized = (b.width && b.width !== view.width) || (b.height && b.height !== view.height);
    Object.assign(view, b);
    if (resized) real.setBounds({ x: -9000, y: 0, width: view.width, height: view.height });
    moved();
  };
  const box = () => ({ x: view.x, y: view.y, width: view.width, height: view.height });
  Object.assign(w, {
    getBounds: box,
    getNormalBounds: box,
    getPosition: () => [view.x, view.y],
    getSize: () => [view.width, view.height],
    setBounds: (b) => apply(b),
    setPosition: (x, y) => apply({ x, y }),
    setSize: (width, height) => apply({ width, height }),
    center: () =>
      apply({
        x: Math.round((desk.width - view.width) / 2),
        y: Math.round((desk.height - desk.bar - view.height) / 2),
      }),
    getOpacity: () => view.opacity,
    setOpacity: (opacity) => ((view.opacity = opacity), moved()),
    isFocusable: () => view.focusable,
    setFocusable: (v) => ((view.focusable = v), moved()),
    setIgnoreMouseEvents: () => {},
    isAlwaysOnTop: () => view.top,
    setAlwaysOnTop: (v) => ((view.top = v), moved()),
    setSkipTaskbar: (v) => ((view.taskbar = !v), moved()),
    setContentProtection: () => {},
    moveTop: () => {},
    focus: () => {},
    show: () => {},
    restore: () => {},
  });
  BrowserWindow.prototype.setSkipTaskbar.call(w, true);
  w.webContents.setAudioMuted(true);
});

await import(pathToFileURL(path.join(root, 'electron-dist/index.js')).href);
// After the app's own switches, which pin the scale to 1: the last one wins. At 2 Windows would
// shrink the window to fit a 1920 pixel display.
app.commandLine.appendSwitch('force-device-scale-factor', env.SCALE ?? '1.6');
app.commandLine.appendSwitch('use-fake-device-for-media-stream');
app.commandLine.appendSwitch('use-fake-ui-for-media-stream');
app.commandLine.appendSwitch('disable-features', 'CalculateNativeWinOcclusion');

const { appStateService } = await import(
  pathToFileURL(path.join(root, 'electron-dist/services/app-state.service.js')).href
);

void (async () => {
  await app.whenReady();
  const area = { x: 0, y: 0, width: desk.width, height: desk.height - desk.bar };
  const display = {
    id: 1,
    bounds: { x: 0, y: 0, width: desk.width, height: desk.height },
    workArea: area,
    workAreaSize: { width: area.width, height: area.height },
    size: { width: desk.width, height: desk.height },
    scaleFactor: 1,
  };
  for (const k of ['getPrimaryDisplay', 'getDisplayMatching', 'getDisplayNearestPoint'])
    screen[k] = () => display;
  screen.getAllDisplays = () => [display];

  // What is behind the app on the virtual desktop stands in for the screen grab.
  desktopCapturer.getSources = async () => {
    const file = backend.behind ?? chapter.behind;
    await new Promise((r) => setTimeout(r, 120));
    const image = nativeImage.createFromPath(file);
    backend.images.push(image.resize({ width: 480 }).toPNG());
    return [{ id: 'screen:1', display_id: '1', name: 'Screen', thumbnail: image }];
  };

  let win;
  while (!(win = BrowserWindow.getAllWindows()[0])) await new Promise((r) => setTimeout(r, 50));
  const errors = [];
  win.webContents.on('console-message', (e) => {
    if (String(e.message) === 'studio:playing' && backend.spoken) {
      const { text, voice } = backend.spoken;
      log('voice', {
        who: 'interviewer',
        text,
        file: voice.file,
        seconds: voice.seconds,
        words: voice.words,
      });
    }
    if (e.level === 'error') errors.push(String(e.message).slice(0, 240));
  });
  const ready = new Promise((r) => win.webContents.once('did-finish-load', r));
  if (win.webContents.isLoading()) await ready;
  await win.webContents.executeJavaScript(
    `localStorage.setItem('theme', ${JSON.stringify(chapter.theme ?? 'dark')})`
  );
  const bug = win.webContents.debugger;
  bug.attach('1.3');
  await bug.sendCommand('Emulation.setFocusEmulationEnabled', { enabled: true });
  await bug.sendCommand('Page.enable');
  // Chromium names its test microphones "Fake Audio Input"; viewers should see real ones.
  await bug.sendCommand('Page.addScriptToEvaluateOnNewDocument', {
    source: `{ const list = MediaDevices.prototype.enumerateDevices; const names = ['Headset microphone', 'Laptop microphone', 'USB microphone'];
      MediaDevices.prototype.enumerateDevices = async function () { let n = 0; return (await list.call(this)).map((d) => ({ deviceId: d.deviceId, groupId: d.groupId, kind: d.kind, label: d.kind === 'audioinput' && /fake/i.test(d.label) ? (names[n++] ?? d.label) : d.label, toJSON() { return this; } })); }; }`,
  });
  win.webContents.reload();
  await new Promise((r) => setTimeout(r, 4500));

  // A mock interviewer's voice starts when the app plays it, which is what puts it on the timeline.
  await win.webContents.executeJavaScript(
    `{ const play = Audio.prototype.play; Audio.prototype.play = function () { this.addEventListener('playing', () => console.log('studio:playing'), { once: true }); return play.call(this); } } 0`
  );

  let n = 0;
  let last = '';
  let newest = 0;
  const keep = (data) => {
    newest = performance.now();
    const hash = crypto.createHash('md5').update(data).digest('hex');
    if (hash === last) return;
    last = hash;
    const file = `${String(++n).padStart(6, '0')}.jpg`;
    log('frame', { file });
    fs.writeFile(path.join(out, 'f', file), Buffer.from(data, 'base64'), () => {});
  };
  bug.on('message', (_, method, p) => {
    if (method !== 'Page.screencastFrame') return;
    void bug.sendCommand('Page.screencastFrameAck', { sessionId: p.sessionId }).catch(() => {});
    keep(p.data);
  });
  // The screencast can go quiet with the last change unsent, which would leave an old screen up.
  const pulse = setInterval(async () => {
    if (!timeline.start || performance.now() - newest < 220) return;
    newest = performance.now();
    const shot = await bug
      .sendCommand('Page.captureScreenshot', { format: 'jpeg', quality: 92 })
      .catch(() => null);
    if (shot) keep(shot.data);
  }, 120);

  const director = createDirector({
    win,
    keys,
    log,
    now,
    backend,
    chapter,
    view,
    desk,
    opened,
    appStateService,
    out,
  });
  let failed;
  try {
    await director.prepare();
    timeline.start = performance.now();
    const staged = timeline.events.filter((e) => e.type === 'scene').at(-1);
    timeline.events.length = 0;
    if (staged) timeline.events.push({ ...staged, t: 0 });
    moved();
    await bug.sendCommand('Page.startScreencast', {
      format: 'jpeg',
      quality: 92,
      maxWidth: 2600,
      maxHeight: 1600,
      everyNthFrame: 1,
    });
    await director.play();
    clearInterval(pulse);
    await bug.sendCommand('Page.stopScreencast').catch(() => {});
  } catch (error) {
    failed = error;
    console.error('CHAPTER FAILED', error);
    const image = await win.webContents.capturePage();
    fs.writeFileSync(path.join(out, 'failed.png'), image.toPNG());
  }
  await new Promise((r) => setTimeout(r, 400));
  fs.writeFileSync(
    path.join(out, 'timeline.json'),
    JSON.stringify({
      id: chapter.id,
      title: chapter.title,
      lang: chapter.lang ?? 'en',
      desk,
      length: +now().toFixed(3),
      events: timeline.events,
    })
  );
  console.log(
    'frames',
    n,
    'seconds',
    now().toFixed(1),
    'errors',
    JSON.stringify([...new Set(errors)])
  );
  app.exit(failed ? 1 : 0);
})();
