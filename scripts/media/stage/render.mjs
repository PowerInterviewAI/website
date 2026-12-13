// Renders the pages that stand behind the app in the coding and diagram chapters.
// usage: MEDIA_WORK=<dir> node stage/render.mjs
import fs from 'node:fs';
import path from 'node:path';

import { openRenderer } from '../../lib/render-html.mjs';
import { CHROME, browser, callPage, icon, taskbar } from './desktop.mjs';

const out = path.join(process.env.MEDIA_WORK, 'stage');
fs.mkdirSync(out, { recursive: true });
const W = 1600,
  H = 900,
  BAR = 44;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const frame = (tab, url, body, css = '') =>
  browser({
    width: W,
    height: H - BAR,
    tab,
    url,
    body,
    css,
    tabs: [
      { icon: 'calendar-days', color: '#3f7fe0', title: 'Calendar' },
      { icon: 'mail', color: '#d9772b', title: 'Inbox (3)' },
    ],
  });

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
<h2>Follow-up</h2><p>How would you answer if new meetings kept arriving one at a time?</p>
<div class="more"><h2>Hints</h2><ul><li>What changes when the meetings are in order of start time?</li><li>Which of the blocks so far can the next meeting touch?</li><li>Try the smallest list that breaks your first idea.</li></ul>
<h2>Where this comes up</h2><p>Calendars use it to show when somebody is busy. The same idea joins time ranges in logs, bookings for a room, and pages that were loaded twice.</p>
<h2>Related problems</h2><ul><li>Find a free slot for everybody</li><li>How many rooms are needed?</li><li>Insert one meeting into a sorted list</li></ul></div>`;
const codeCss = `.body{background:#eef1f6;color:#22262e;font-size:15px;line-height:1.6}.top{height:46px;background:#fff;border-bottom:1px solid #dde2ea;display:flex;align-items:center;gap:10px;padding:0 20px;font-size:14px;color:#68707f}.top strong{color:#22262e;font-weight:600}.top .logo{width:26px;height:26px;border-radius:7px;background:#2c6bd8;color:#fff;display:grid;place-items:center}.top .end{margin-left:auto;display:flex;align-items:center;gap:14px}.run{background:#238a52;color:#fff;border-radius:7px;padding:5px 16px;font-weight:600;display:flex;gap:7px;align-items:center}.ghost{border:1px solid #ccd2dc;border-radius:7px;padding:4px 14px;color:#3a404c}
.cols{display:flex;gap:8px;padding:8px;height:${H - BAR - CHROME - 46}px}.card{background:#fff;border:1px solid #dde2ea;border-radius:10px;overflow:hidden;display:flex;flex-direction:column}.heads{height:40px;flex:none;border-bottom:1px solid #e6eaf0;background:#f8f9fb;display:flex;align-items:center;gap:22px;padding:0 20px;font-size:13.5px;color:#737b89}.heads b{color:#22262e;font-weight:600;line-height:38px;border-bottom:2px solid #2c6bd8}.heads .end{margin-left:auto;display:flex;gap:16px}
.left{width:52.6%}.view{position:relative;flex:1;overflow:hidden}.in{position:absolute;left:28px;right:28px}.in h1{font-size:24px}.meta{color:#7a818d;margin:4px 0 12px;font-size:14px}.meta span{background:#fff0d9;color:#a5650b;border-radius:10px;padding:2px 10px;font-weight:600}h2{font-size:16px;margin:16px 0 6px}.more,.more h2{color:#8d95a3}p{margin:0 0 10px}pre{background:#f4f6f9;border:1px solid #e8ebf1;border-radius:8px;padding:10px 16px;font:14px/1.6 Consolas,monospace;margin-bottom:8px}code{background:#eff2f6;border-radius:4px;padding:1px 6px;font:14px Consolas,monospace}.thumb{position:absolute;right:4px;width:7px;border-radius:4px;background:#c6ccd6}
.right{flex:1;display:flex;flex-direction:column;gap:8px}.ed{flex:1;padding:12px 0;font:16.5px/1.72 Consolas,monospace;white-space:pre;color:#24292f}.ed div{padding-left:66px;position:relative}.ed div.on{background:#f1f5fb}.ed div:before{content:attr(n);position:absolute;left:8px;width:36px;text-align:right;color:#9aa2b0}i{color:#b4460f;font-style:normal}u{color:#1769b5;text-decoration:none}s{color:#7a3fc4;text-decoration:none}.car{display:inline-block;width:2px;height:20px;background:#1f2733;vertical-align:-4px}.state{height:28px;border-top:1px solid #e6eaf0;background:#f8f9fb;display:flex;align-items:center;gap:22px;padding:0 16px;font-size:12.5px;color:#737b89}.state .end{margin-left:auto}
.res{height:206px}.out{padding:14px 20px;font-size:14px;color:#68707f}.out h3{color:#1d8a50;font-size:18px;margin-bottom:8px}.ok{display:inline-flex;gap:7px;align-items:center;background:#e4f6eb;color:#1d7a48;border-radius:8px;padding:6px 14px;margin:2px 8px 10px 0}.no{display:inline-block;background:#eef1f5;border-radius:8px;padding:6px 14px;margin:0 8px 12px 0;color:#4a515e}`;
const coding = (scroll, lines, ran) => {
  const now = Math.max(1, lines);
  const code = CODE.slice(0, now)
    .map(
      (l, i) =>
        `<div n="${i + 1}"${i === now - 1 ? ' class="on"' : ''}>${lines ? paint(l) : ''}${i === now - 1 ? '<span class="car"></span>' : ''}</div>`
    )
    .join('');
  const tests = [1, 2, 3].map((n) =>
    ran
      ? `<span class="ok">${icon('check', 15)}Example ${n}</span>`
      : `<span class="no">Example ${n}</span>`
  );
  return frame(
    { icon: 'code-xml', color: '#2c6bd8', title: 'Merge overlapping meetings' },
    'practice.example.com/problems/merge-overlapping-meetings',
    `<div class="top"><span class="logo">${icon('code-xml', 16)}</span><strong>Practice</strong><span>/ &nbsp;Arrays and sorting&nbsp; /</span><strong>Merge overlapping meetings</strong><span class="end">${icon('timer', 17)}<span>24:${String(18 + lines).padStart(2, '0')}</span><span class="ghost">Reset</span><span class="run">${icon('play', 14)}Run</span></span></div>
<div class="cols"><div class="card left"><div class="heads"><b>Description</b><span>Notes</span><span>Submissions</span></div><div class="view"><div class="in" style="top:${20 - scroll}px">${problem}</div><div class="thumb" style="top:${8 + scroll * 0.42}px;height:330px"></div></div></div>
<div class="right"><div class="card" style="flex:1"><div class="heads"><b>solution.py</b><span class="end">Python 3 ${icon('chevron-down', 16)}${icon('settings', 16)}</span></div><div class="ed">${code}</div><div class="state"><span>Ln ${now}, Col ${lines ? CODE[now - 1].length + 1 : 1}</span><span>Spaces: 4</span><span class="end">Saved</span></div></div>
<div class="card res"><div class="heads"><${ran ? 'span' : 'b'}>Test cases</${ran ? 'span' : 'b'}><${ran ? 'b' : 'span'}>Result</${ran ? 'b' : 'span'}></div><div class="out">${ran ? `<h3>All examples passed</h3>${tests.join('')}<p>Finished in 31 ms</p>` : `${tests.join('')}<pre>[[1, 3], [2, 6], [8, 10], [15, 18]]</pre>`}</div></div></div></div>`,
    codeCss
  );
};

const box = (x, y, w, t, s, c = '#fff') =>
  `<g><rect x="${x}" y="${y}" width="${w}" height="78" rx="14" fill="${c}" stroke="#5c6b86" stroke-width="2"/><text x="${x + w / 2}" y="${y + 35}" class="t">${t}</text><text x="${x + w / 2}" y="${y + 58}" class="s">${s}</text></g>`;
const line = (d, t = '', x = 0, y = 0) =>
  `<path d="${d}" fill="none" stroke="#5c6b86" stroke-width="2.4" marker-end="url(#a)"/>${t ? `<text x="${x}" y="${y}" class="l">${t}</text>` : ''}`;
const tools = [
  'mouse-pointer-2',
  'pencil',
  'type',
  'shapes',
  'sticky-note',
  'image',
  'undo-2',
  'redo-2',
];
const diagram = frame(
  { icon: 'waypoints', color: '#7a4fd0', title: 'Ride dispatch, whiteboard' },
  'whiteboard.example.com/ride-dispatch',
  `<svg width="${W}" height="${H - BAR - CHROME}" style="background:#fcfcfa"><defs><marker id="a" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9z" fill="#5c6b86"/></marker><pattern id="d" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#dadde3"/></pattern></defs><style>.t{font:600 18px 'Segoe UI';text-anchor:middle;fill:#222833}.s{font:14px 'Segoe UI';text-anchor:middle;fill:#6a7484}.l{font:14px 'Segoe UI';fill:#8a5a12}</style><rect width="100%" height="100%" fill="url(#d)"/><text x="60" y="62" style="font:700 28px 'Segoe UI';fill:#222833">Ride dispatch</text>
${box(60, 180, 190, 'Rider app', 'asks for a ride', '#fff6e6')}${box(60, 470, 190, 'Driver app', 'location every 4 s', '#fff6e6')}${box(360, 320, 190, 'API gateway', 'auth, rate limits')}${box(680, 180, 220, 'Dispatch service', 'finds a driver', '#e9f4ff')}${box(680, 470, 220, 'Location service', '1 instance', '#ffeaea')}${box(1080, 180, 200, 'Trips database', 'Postgres', '#eef8ee')}${box(1080, 470, 200, 'Locations', 'same Postgres', '#ffeaea')}${box(1080, 640, 200, 'Notifications', 'push to phones')}
${line('M250 230C310 240 320 330 356 345', 'request', 268, 222)}${line('M250 500C310 490 320 400 356 378', 'GPS', 285, 512)}${line('M550 345C620 330 620 230 676 222')}${line('M550 372C620 390 620 500 676 508')}${line('M790 258V466', 'nearest drivers?', 802, 368)}${line('M900 219H1076', 'save trip', 955, 209)}${line('M900 509H1076', '10k writes / s', 935, 499)}${line('M1180 258C1340 400 1340 620 1284 676')}</svg><div class="bar">${tools.map((t, i) => `<span${i ? '' : ' class="on"'}>${icon(t, 20)}</span>`).join('')}</div><div class="who"><b style="background:#e0703a">D</b><b style="background:#3a7bd0">L</b><span>${icon('share-2', 16)}Share</span></div>`,
  `.bar{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);display:flex;gap:6px;background:#fff;border:1px solid #dfe3ea;border-radius:14px;padding:6px;box-shadow:0 6px 24px rgba(30,40,60,.16);color:#4a5263}.bar span{width:38px;height:38px;border-radius:9px;display:grid;place-items:center}.bar .on{background:#ece5fb;color:#6a3fc4}.who{position:absolute;right:20px;top:16px;display:flex;align-items:center;gap:6px;color:#fff}.who b{width:32px;height:32px;border-radius:16px;display:grid;place-items:center;font-size:14px}.who span{display:flex;gap:7px;align-items:center;background:#6a3fc4;border-radius:8px;padding:6px 14px;margin-left:8px}`
);

const r = await openRenderer();
// The picture is 1920 wide, so each page is drawn at that size.
const shot = (name, html, width = W, height = H - BAR) =>
  r.render({
    html,
    width,
    height,
    to: [1920, Math.round((height * 1920) / width)],
    output: path.join(out, `${name}.png`),
  });
await shot('call', callPage(W, H), W, H);
await shot('call-taskbar', callPage(W, H - BAR));
await shot('taskbar', taskbar(W, BAR), W, BAR);
for (const [i, s] of [0, 330, 640].entries()) await shot(`code-top${i}`, coding(s, 0, false));
for (let n = 1; n <= CODE.length; n++) await shot(`code-line${n}`, coding(640, n, false));
await shot('code-ran', coding(640, CODE.length, true));
await shot('diagram', diagram);
await r.close();
console.log(fs.readdirSync(out).length, 'pages');
