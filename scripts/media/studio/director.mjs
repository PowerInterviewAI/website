// The moves a chapter is written with. Everything is done through the window's own input events,
// timed against the narration, and logged for the compositor.
import fs from 'node:fs';
import path from 'node:path';

import { clip } from './clips.mjs';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const ease = (k) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2);

/** Targets are expressions run in the page that return an element. */
export const css = (selector, n = 0) =>
  `[...document.querySelectorAll(${JSON.stringify(selector)})].filter(__shown).at(${n})`;
export const named = (
  pattern,
  n = 0,
  scope = 'button,a,[role=button],[role=menuitem],[role=option],[role=combobox],[role=switch],[role=radio],[role=tab],label'
) =>
  `[...document.querySelectorAll(${JSON.stringify(scope)})].filter((e) => __shown(e) && ${pattern}.test(((e.getAttribute('aria-label') ?? '') + ' ' + (e.innerText ?? '')).trim())).at(${n})`;
export const text = (pattern, n = 0) =>
  `[...document.querySelectorAll('body *')].filter((e) => __shown(e) && ${pattern}.test(e.innerText ?? '') && ![...e.children].some((c) => ${pattern}.test(c.innerText ?? ''))).at(${n})`;

/** The bubble that says it, rather than the line inside. */
export const bubble = (pattern) => `(${text(pattern)})?.closest('.rounded-2xl')`;

export function createDirector(ctx) {
  const { win, keys, log, now, backend, chapter, view, appStateService } = ctx;
  const page = win.webContents;
  page.session.setSpellCheckerEnabled(false);
  const js = (code) => page.executeJavaScript(code, true);
  let at = { x: view.width * 0.62, y: view.height * 0.72 };

  const helper = () =>
    js(
      `window.__shown = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 1 && r.height > 1 && s.visibility !== 'hidden' && r.bottom > 0 && r.top < innerHeight; }; 1`
    );
  const zoom = () => js('outerWidth / innerWidth').catch(() => 1);
  // `named` only finds what is on screen, so a button under the fold is wheeled into view first.
  const unfold = (target) =>
    js(
      `(() => { const was = window.__shown; window.__shown = (e) => e.getBoundingClientRect().width > 1; const e = ${target}; window.__shown = was; if (!e) return; const r = e.getBoundingClientRect(); const mid = r.top + r.height / 2; if (mid > 8 && mid < innerHeight - 8) return; e.scrollIntoView({ block: 'center', behavior: 'smooth' }); return true; })()`
    )
      .then((moved) => moved && sleep(700))
      .catch(() => {});
  async function rect(target, timeout = 12000) {
    const end = Date.now() + timeout;
    await helper();
    await unfold(target);
    for (;;) {
      await helper();
      const r = await js(
        `(() => { const e = ${target}; if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, off: !!e.disabled }; })()`
      ).catch(() => null);
      if (r && !r.off) {
        const k = view.width / (await js('innerWidth'));
        return { x: r.x * k, y: r.y * k, w: r.w * k, h: r.h * k };
      }
      if (Date.now() > end) throw new Error('not on screen: ' + target.slice(0, 220));
      await sleep(120);
    }
  }
  /** A bottom bar that takes a second row looks broken in a film, so a window that narrow is refused. */
  async function oneRow() {
    const wraps = await js(
      `[...document.querySelectorAll('.flex-wrap')].some((bar) => { const r = bar.getBoundingClientRect(); if (r.top < innerHeight * 0.6 || r.bottom < innerHeight - 60 || r.bottom > innerHeight + 2) return false; const mids = [...bar.children].map((c) => c.getBoundingClientRect()).filter((c) => c.width > 2).map((c) => c.top + c.height / 2); return Math.max(...mids) - Math.min(...mids) > 20; })`
    ).catch(() => false);
    if (wraps) throw new Error('window too narrow: the bottom bar wraps');
  }
  const mouse = (type, extra = {}) =>
    page.sendInputEvent({ type, x: Math.round(at.x), y: Math.round(at.y), ...extra });

  const d = {
    ...ctx,
    js,
    sleep,
    rect,
    state: () => appStateService.getState(),
    async waitFor(expression, timeout = 20000) {
      const end = Date.now() + timeout;
      for (;;) {
        await helper();
        if (await js(`!!(${expression})`).catch(() => false)) return true;
        if (Date.now() > end) throw new Error('never happened: ' + expression.slice(0, 200));
        await sleep(100);
      }
    },
    async move(target) {
      const r = typeof target === 'string' ? await rect(target) : target;
      const to = { x: r.x + Math.min(r.w / 2, r.w - 14), y: r.y + r.h / 2 };
      const from = { ...at };
      const far = Math.hypot(to.x - from.x, to.y - from.y);
      const ms = Math.min(950, 380 + far * 0.75);
      log('cursor', { from, to, ms });
      const start = performance.now();
      for (let k = 0; k < 1;) {
        k = Math.min(1, (performance.now() - start) / ms);
        at = { x: from.x + (to.x - from.x) * ease(k), y: from.y + (to.y - from.y) * ease(k) };
        mouse('mouseMove');
        await sleep(30);
      }
      return r;
    },
    async click(target) {
      await d.move(target);
      await sleep(140);
      log('click', { ...at });
      mouse('mouseDown', { button: 'left', clickCount: 1 });
      await sleep(70);
      mouse('mouseUp', { button: 'left', clickCount: 1 });
      await sleep(260);
    },
    async type(target, value, { paste = false, pace = 46, replace = false } = {}) {
      if (target) await d.click(target);
      if (replace) page.selectAll();
      if (paste) {
        await page.insertText(value);
        await sleep(350);
        return;
      }
      for (const c of value) {
        await page.insertText(c);
        await sleep(pace * (0.6 + Math.random() * 0.8));
      }
      await sleep(250);
    },
    async press(key, modifiers = []) {
      page.sendInputEvent({ type: 'keyDown', keyCode: key, modifiers });
      if (key === 'Enter') page.sendInputEvent({ type: 'char', keyCode: '\r' });
      page.sendInputEvent({ type: 'keyUp', keyCode: key, modifiers });
      await sleep(200);
    },
    async wheel(target, dy, steps = 14) {
      const r = await d.move(target);
      for (let i = 0; i < steps; i++) {
        page.sendInputEvent({
          type: 'mouseWheel',
          x: Math.round(r.x + r.w / 2),
          y: Math.round(r.y + r.h / 2),
          deltaX: 0,
          deltaY: -dy / steps,
        });
        await sleep(34);
      }
    },
    /** A global shortcut: shown as keycaps, and run through what the app registered. */
    async chord(list, label = '', { times = 1, gap = 420, local = false } = {}) {
      for (let i = 0; i < times; i++) {
        log('keys', { keys: list, label });
        await sleep(170);
        if (local) {
          await d.press(
            list.at(-1),
            list.slice(0, -1).map((k) => (k === 'Ctrl' ? 'control' : k.toLowerCase()))
          );
        } else {
          const name = list
            .map(
              (k) =>
                ({
                  Ctrl: 'Control',
                  Win: 'Super',
                  '+': '=',
                  '←': 'Left',
                  '→': 'Right',
                  '↑': 'Up',
                  '↓': 'Down',
                })[k] ?? k
            )
            .join('+');
          const wanted = [...keys.keys()].find(
            (k) =>
              k.split('+').filter(Boolean).sort().join() ===
              name.split('+').filter(Boolean).sort().join()
          );
          if (!wanted) throw new Error('no such shortcut: ' + name);
          void keys.get(wanted)();
        }
        await sleep(gap);
      }
    },
    /** Scrolls the page itself until something is in the middle of it. */
    async reveal(selector) {
      await js(
        `document.querySelector(${JSON.stringify(selector)}).scrollIntoView({ block: 'center', behavior: 'smooth' }); 0`
      );
      await sleep(700);
    },
    /** The camera leans in on something until the next `focus()` or the next section. */
    async focus(target, { zoom: z = 1.35, pad = 10, ring = true } = {}) {
      if (!target) return log('focus', { rect: null });
      log('focus', { rect: await rect(target), zoom: z, pad, ring });
    },
    /** Runs something that only waits, and leaves it out of the video. */
    async cut(run) {
      log('cut');
      await run();
      log('resume');
    },
    /** A picture of the window on its own, for the docs. */
    async shoot(name, settle = 900) {
      await js(`document.activeElement?.blur(); 0`);
      page.sendInputEvent({ type: 'mouseMove', x: view.width - 3, y: Math.round(view.height / 2) });
      await sleep(settle);
      await oneRow();
      const { data } = await page.debugger.sendCommand('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(ctx.out, `${name}.png`), Buffer.from(data, 'base64'));
    },
    scene: (name, data = {}) => log('scene', { name, ...data }),
    /** One line of the call: the voice is logged, its words arrive as the recogniser sends them. */
    async line(key, { wait = true } = {}) {
      const { who, say, voice: cast = who } = chapter.call[key];
      const voice = await clip(say, cast, chapter.lang);
      const t0 = performance.now();
      log('voice', {
        who,
        text: say,
        file: voice.file,
        seconds: voice.seconds,
        words: voice.words,
      });
      const play = (async () => {
        const shown = voice.words.length ? voice.words : [];
        let count = 0;
        for (const w of shown) {
          const due = w.end * 1000 + 180 - (performance.now() - t0);
          if (due > 0) await sleep(due);
          if (++count % 2 === 0 && count < shown.length)
            backend.speech(who, 'partial', say.slice(0, w.at).trim());
        }
        const left = voice.seconds * 1000 + 260 - (performance.now() - t0);
        if (left > 0) await sleep(left);
        backend.speech(who, 'final', say);
      })();
      if (wait) await play;
      return play;
    },
    async answered(timeout = 25000) {
      const end = Date.now() + timeout;
      await sleep(900);
      while (Date.now() < end) {
        const s = d.state();
        const open = [...(s.liveSuggestions ?? []), ...(s.actionSuggestions ?? [])].some((x) =>
          ['pending', 'loading'].includes(x.state)
        );
        if (!open) return;
        await sleep(120);
      }
    },
    async prepare() {
      mouse('mouseMove');
      await chapter.before?.(d);
      await sleep(600);
    },
    async play() {
      for (const beat of chapter.beats) {
        if (beat.section) log('section', { name: beat.section });
        if (beat.focus === null || beat.section) log('focus', { rect: null });
        if (beat.pre) await beat.pre(d);
        await oneRow();
        const voice = beat.say ? await clip(beat.say, 'narrator', chapter.lang) : null;
        const t0 = performance.now();
        if (voice)
          log('say', {
            text: beat.show ?? beat.say,
            spoken: beat.say,
            file: voice.file,
            seconds: voice.seconds,
            words: voice.words,
          });
        const when =
          voice && beat.at ? cueTime(voice, beat.at) : (beat.delay ?? (beat.say ? 0.35 : 0));
        const due = when * 1000 - (performance.now() - t0);
        if (due > 0) await sleep(due);
        if (beat.focus) await d.focus(beat.focus, beat.lens);
        if (beat.keys) await d.chord(beat.keys, beat.label, beat.chord);
        if (beat.do) await beat.do(d);
        if (voice) {
          const left = voice.seconds * 1000 - (performance.now() - t0);
          if (left > 0) await sleep(left);
        }
        await sleep(beat.hold ?? 420);
        console.log(now().toFixed(1), beat.section ?? '', (beat.say ?? '').slice(0, 60));
      }
      log('focus', { rect: null });
      await sleep(500);
    },
  };
  void zoom;
  return d;
}

/** When a phrase inside a clip starts, from its word times (or by proportion without them). */
function cueTime(voice, phrase) {
  const i = voice.text.toLowerCase().indexOf(phrase.toLowerCase());
  if (i < 0) throw new Error(`"${phrase}" is not in "${voice.text}"`);
  const word = voice.words.find((w) => w.at > i);
  return word ? word.start : (i / voice.text.length) * voice.seconds;
}
