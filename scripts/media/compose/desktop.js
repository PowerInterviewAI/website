/* global Path2D, W, H, ORANGE, path */
// What is behind the app: a call in a browser, and the taskbar. Pages come from stage/render.mjs;
// the people, the names and the time are drawn here because they change.
window.createDesktop = ({ g, stage, still, cover, logo }) => {
  const page = (name) => still(path.join(stage, `${name}.png`));
  const rr = (x, y, w, h, r) => {
    const p = new Path2D();
    p.roundRect(x, y, w, h, r);
    return p;
  };
  const type = (size, weight, color, align = 'left') => {
    g.font = `${weight} ${size}px "Segoe UI", "Yu Gothic UI", sans-serif`;
    g.fillStyle = color;
    g.textAlign = align;
  };
  function name(x, y, text, size) {
    type(size, 600, '#fff');
    const w = g.measureText(text).width;
    g.fillStyle = 'rgba(15,16,20,.62)';
    g.fill(rr(x, y - size * 1.75, w + 24, size * 1.75, 8));
    g.fillStyle = '#fff';
    g.fillText(text, x + 12, y - size * 0.52);
  }
  async function taskbar({ y, h, app, clock }) {
    g.drawImage(await page('taskbar'), 0, y, W, h);
    if (app && logo) {
      g.drawImage(logo, W / 2 + 130, y + h / 2 - 17, 34, 34);
      g.fillStyle = ORANGE;
      g.fill(rr(W / 2 + 137, y + h - 5, 20, 3, 2));
    }
    type(15, 400, '#e6e8ec', 'right');
    g.fillText(clock, W - 24, y + h / 2 - 3);
    g.fillText('12/3/2026', W - 24, y + h / 2 + 17);
    g.textAlign = 'left';
  }
  /** `them` and `self` are the frames to show; `bar` is the height of the taskbar, or 0. */
  async function call({ them, self, person, selfName, title, clock, who, bar = 0, app }) {
    const bottom = H - bar - 98;
    const main = [18, 120, W - 36, bottom - 120];
    const small = [W - 382, bottom - 220, 346, 202];
    const lit = (on, p) => {
      g.strokeStyle = on ? '#8ab4f8' : 'rgba(255,255,255,.14)';
      g.lineWidth = on ? 5 : 1.5;
      g.stroke(p);
    };
    const tile = (img, box, r, on) => {
      const p = rr(...box, r);
      g.save();
      g.clip(p);
      cover(img, ...box, 1, 0.5, 0.3);
      g.restore();
      lit(on, p);
    };
    g.drawImage(await page(bar ? 'call-taskbar' : 'call'), 0, 0);
    type(15, 400, '#dfe1e6');
    g.fillText(title, 56, 35);
    tile(them, main, 16, who === 'interviewer');
    name(36, bottom - 18, person, 21);
    if (self) {
      g.save();
      g.shadowColor = 'rgba(0,0,0,.5)';
      g.shadowBlur = 26;
      g.fillStyle = '#000';
      g.fill(rr(...small, 14));
      g.restore();
      tile(self, small, 14, who === 'candidate');
      name(small[0] + 12, bottom - 30, selfName, 18);
    }
    type(21, 400, '#e8eaee');
    g.fillText(`${clock}   |   ${title}`, 36, H - bar - 42);
    if (bar) await taskbar({ y: H - bar, h: bar, app, clock });
  }
  /** Everything but the window, so its shadow and glow do not fill in a see-through one. */
  function around(p) {
    const area = new Path2D();
    area.rect(-W, -H, 3 * W, 3 * H);
    area.addPath(p);
    g.clip(area, 'evenodd');
  }
  return { page, call, taskbar, around };
};
