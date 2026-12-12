// Renders the pages that stand behind the app in the coding and diagram chapters.
// usage: MEDIA_WORK=<dir> node stage/render.mjs
import fs from 'node:fs';
import path from 'node:path';

import { openRenderer } from '../../lib/render-html.mjs';

const out = path.join(process.env.MEDIA_WORK, 'stage');
fs.mkdirSync(out, { recursive: true });
const W = 1600,
  H = 900,
  BAR = 44;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const css = `*{box-sizing:border-box;margin:0}body{width:${W}px;height:${H}px;font:15px/1.6 'Segoe UI',sans-serif;color:#22262e;background:#dfe3ea;overflow:hidden}
.tabs{height:42px;background:#d5dae3;display:flex;align-items:flex-end;padding:0 12px}.tab{background:#fff;border-radius:10px 10px 0 0;height:34px;padding:6px 18px;font-size:13px;width:280px}
.url{height:42px;background:#fff;display:flex;align-items:center;gap:14px;padding:0 18px;border-bottom:1px solid #e2e5eb;color:#717886}.url b{flex:1;font-weight:400;background:#f0f2f6;border-radius:16px;padding:4px 16px;font-size:13px}
.page{height:${H - BAR - 84}px;display:flex;background:#f3f5f8}`;
const frame = (title, url, body, extra = '') =>
  `<!doctype html><meta charset="utf8"><style>${css}${extra}</style><div class="tabs"><div class="tab">${title}</div></div><div class="url">&#8592;&nbsp;&nbsp;&#8594;&nbsp;&nbsp;&#8635;<b>${url}</b></div><div class="page">${body}</div>`;

export const CODE = `def merge_meetings(meetings):
    meetings.sort()
    merged = []
    for start, end in meetings:
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged`.split('\n');
const paint = (l) =>
  esc(l)
    .replace(/\b(def|for|in|if|and|else|return)\b/g, '<i>$1</i>')
    .replace(/\b(max|append|sort)\b/g, '<u>$1</u>')
    .replace(/(\b\d\b)/g, '<s>$1</s>');
const problem = `<h1>Merge overlapping meetings</h1><p class="meta"><span>Medium</span> Practice set 4 &middot; Arrays and sorting</p>
<p>You are given a list of meetings, each as <code>[start, end]</code>. Join every group of meetings that overlap, and return the busy blocks that are left, in order.</p>
<p>Meetings that only touch, like <code>[9, 10]</code> and <code>[10, 11]</code>, count as overlapping.</p>
<h2>Example 1</h2><pre>Input:  [[1, 3], [2, 6], [8, 10], [15, 18]]
Output: [[1, 6], [8, 10], [15, 18]]</pre><p>The first two meetings overlap, so they become one block from 1 to 6.</p>
<h2>Example 2</h2><pre>Input:  [[9, 10], [10, 11]]
Output: [[9, 11]]</pre><p>The first ends as the second begins, so they are one block.</p>
<h2>Example 3</h2><pre>Input:  [[4, 7], [1, 4]]
Output: [[1, 7]]</pre><p>The list is not sorted for you.</p>
<h2>Constraints</h2><ul><li>1 to 10,000 meetings</li><li>0 &le; start &le; end &le; 100,000</li><li>Aim for better than O(n&sup2;)</li></ul>
<h2>Follow-up</h2><p>How would you answer if new meetings kept arriving one at a time?</p>`;
const codeCss = `.left{width:53.4%;padding:26px 34px;background:#fff;overflow:hidden;position:relative;border-right:10px solid #f3f5f8}.in{position:absolute;left:34px;right:34px}.left h1{font-size:25px}.meta{color:#7a818d;margin:4px 0 14px}.meta span{background:#fff0d9;color:#a5650b;border-radius:10px;padding:2px 10px;font-weight:600}h2{font-size:16px;margin:18px 0 6px}p{margin:0 0 10px}pre{background:#f5f6f9;border-radius:8px;padding:12px 16px;font:14px/1.6 Consolas,monospace;margin-bottom:8px}code{background:#f1f3f7;border-radius:4px;padding:1px 6px;font:14px Consolas,monospace}
.right{flex:1;display:flex;flex-direction:column;background:#1d2129;color:#dfe4ec}.bar{height:44px;display:flex;align-items:center;gap:12px;padding:0 16px;background:#262b35;font-size:13px}.bar b{margin-left:auto;background:#2f9e62;color:#fff;border-radius:6px;padding:5px 18px;font-weight:600}.ed{flex:1;padding:16px 0;font:17px/1.75 Consolas,monospace;white-space:pre}.ed div{padding-left:64px;position:relative}.ed div:before{content:attr(n);position:absolute;left:24px;color:#5b6373}i{color:#ff9e64;font-style:normal}u{color:#7dcfff;text-decoration:none}s{color:#c3a6ff;text-decoration:none}.car{display:inline-block;width:2px;height:21px;background:#ffb35c;vertical-align:-4px}
.res{height:196px;background:#171a21;border-top:1px solid #323947;padding:16px 22px;font-size:14px;color:#98a1b1}.res h3{color:#5fd08d;font-size:18px;margin-bottom:8px}.ok{display:inline-block;background:#1f3a2b;color:#7fe0a6;border-radius:8px;padding:8px 16px;margin:6px 8px 0 0}`;
const coding = (scroll, lines, ran) =>
  frame(
    'Practice: Merge overlapping meetings',
    'practice.example/problems/merge-overlapping-meetings',
    `<div class="left"><div class="in" style="top:${26 - scroll}px">${problem}</div></div><div class="right"><div class="bar">Python 3 <b>&#9654;&nbsp; Run</b></div><div class="ed">${CODE.slice(
      0,
      Math.max(1, lines)
    )
      .map(
        (l, i) =>
          `<div n="${i + 1}">${lines ? paint(l) : ''}${i === Math.max(1, lines) - 1 ? '<span class="car"></span>' : ''}</div>`
      )
      .join(
        ''
      )}</div><div class="res">${ran ? '<h3>All examples passed</h3><span class="ok">&#10003; Example 1</span><span class="ok">&#10003; Example 2</span><span class="ok">&#10003; Example 3</span><p style="margin-top:14px">Finished in 31 ms</p>' : 'Run your code to see the results here.'}</div></div>`,
    codeCss
  );

const box = (x, y, w, t, s, c = '#fff') =>
  `<g><rect x="${x}" y="${y}" width="${w}" height="78" rx="14" fill="${c}" stroke="#5c6b86" stroke-width="2"/><text x="${x + w / 2}" y="${y + 35}" class="t">${t}</text><text x="${x + w / 2}" y="${y + 58}" class="s">${s}</text></g>`;
const line = (d, t = '', x = 0, y = 0) =>
  `<path d="${d}" fill="none" stroke="#5c6b86" stroke-width="2.4" marker-end="url(#a)"/>${t ? `<text x="${x}" y="${y}" class="l">${t}</text>` : ''}`;
const diagram = frame(
  'Ride dispatch, whiteboard',
  'whiteboard.example/ride-dispatch',
  `<svg width="${W}" height="${H - BAR - 84}" style="background:#fcfcfa"><defs><marker id="a" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9z" fill="#5c6b86"/></marker><pattern id="d" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#dadde3"/></pattern></defs><style>.t{font:600 18px 'Segoe UI';text-anchor:middle;fill:#222833}.s{font:14px 'Segoe UI';text-anchor:middle;fill:#6a7484}.l{font:14px 'Segoe UI';fill:#8a5a12}</style><rect width="100%" height="100%" fill="url(#d)"/><text x="60" y="62" style="font:700 28px 'Segoe UI';fill:#222833">Ride dispatch</text>
${box(60, 180, 190, 'Rider app', 'asks for a ride', '#fff6e6')}${box(60, 470, 190, 'Driver app', 'location every 4 s', '#fff6e6')}${box(360, 320, 190, 'API gateway', 'auth, rate limits')}${box(680, 180, 220, 'Dispatch service', 'finds a driver', '#e9f4ff')}${box(680, 470, 220, 'Location service', '1 instance', '#ffeaea')}${box(1080, 180, 200, 'Trips database', 'Postgres', '#eef8ee')}${box(1080, 470, 200, 'Locations', 'same Postgres', '#ffeaea')}${box(1080, 640, 200, 'Notifications', 'push to phones')}
${line('M250 230C310 240 320 330 356 345', 'request', 268, 222)}${line('M250 500C310 490 320 400 356 378', 'GPS', 285, 512)}${line('M550 345C620 330 620 230 676 222')}${line('M550 372C620 390 620 500 676 508')}${line('M790 258V466', 'nearest drivers?', 802, 368)}${line('M900 219H1076', 'save trip', 955, 209)}${line('M900 509H1076', '10k writes / s', 935, 499)}${line('M1180 258C1340 400 1340 620 1284 676')}</svg>`
);

const r = await openRenderer();
const shot = (name, html) =>
  r.render({ html, width: W, height: H, output: path.join(out, `${name}.png`) });
for (const [i, s] of [0, 330, 640].entries()) await shot(`code-top${i}`, coding(s, 0, false));
for (let n = 1; n <= CODE.length; n++) await shot(`code-line${n}`, coding(640, n, false));
await shot('code-ran', coding(640, CODE.length, true));
await shot('diagram', diagram);
await r.close();
console.log(fs.readdirSync(out).length, 'pages');
