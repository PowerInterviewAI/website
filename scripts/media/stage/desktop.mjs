// The browser window and the taskbar the app stands in front of.
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const icons = path.join(path.dirname(require.resolve('lucide-react')), '../esm/icons');
const nodes = {};
for (const n of [
  'arrow-left arrow-right rotate-cw star circle-user-round ellipsis-vertical x plus minus square',
  'sliders-horizontal puzzle video code-xml waypoints mic captions hand monitor-up phone info',
  'users message-square play timer folder globe mail calendar-days square-terminal layout-grid',
  'chevron-up wifi volume-2 battery-medium search settings check chevron-down mouse-pointer-2 pencil',
  'type image shapes undo-2 redo-2 share-2 zoom-in zoom-out sticky-note copy',
].flatMap((l) => l.split(' ')))
  nodes[n] = (await import(pathToFileURL(path.join(icons, `${n}.js`)).href)).__iconNode;

export const icon = (name, size = 18, extra = '') =>
  `<svg class="i" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${nodes[
    name
  ]
    .map(
      ([tag, { key, ...a }]) =>
        `<${tag} ${Object.entries(a)
          .map(([k, v]) => `${k}="${v}"`)
          .join(' ')}/>`
    )
    .join('')}</svg>`;

const THEMES = {
  dark: { strip: '#1c1d21', tool: '#34363c', pill: '#232529', ink: '#dfe1e6', mute: '#a6a9b2' },
  light: { strip: '#d9e0ec', tool: '#ffffff', pill: '#eef1f6', ink: '#2b2f38', mute: '#5d6472' },
};
export const CHROME = 88;
/** A maximised browser, `CHROME` tall at the top, with `body` as the page. */
export const browser = ({
  width,
  height,
  theme = 'light',
  tab,
  tabs = [],
  url,
  body,
  css = '',
}) => {
  const c = THEMES[theme];
  const other = (t) =>
    `<div class="tab off">${icon(t.icon, 15, `style="color:${t.color}"`)}<span>${t.title}</span></div>`;
  return `<!doctype html><meta charset="utf8"><style>*{box-sizing:border-box;margin:0}body{width:${width}px;height:${height}px;overflow:hidden;font:14px/1.5 'Segoe UI',sans-serif;background:${c.tool}}.i{flex:none;display:block}
.strip{height:42px;background:${c.strip};display:flex;align-items:flex-end;padding-left:10px;color:${c.mute}}.tab{height:35px;width:236px;display:flex;align-items:center;gap:9px;padding:0 12px;border-radius:11px 11px 0 0;background:${c.tool};color:${c.ink};font-size:12.5px}.tab span{flex:1;white-space:nowrap;overflow:hidden}.tab.off{background:none;color:${c.mute}}.new{padding:0 0 9px 12px}.win{margin-left:auto;display:flex;align-self:stretch;align-items:center;gap:30px;padding:0 18px}
.tool{height:46px;background:${c.tool};display:flex;align-items:center;gap:17px;padding:0 16px;color:${c.mute}}.url{flex:1;height:32px;border-radius:16px;background:${c.pill};color:${c.ink};display:flex;align-items:center;gap:11px;padding:0 13px;font-size:13.5px}.url b{flex:1;font-weight:400}.body{height:${height - CHROME}px;position:relative;overflow:hidden}${css}</style>
<div class="strip"><div class="tab">${icon(tab.icon, 16, `style="color:${tab.color}"`)}<span>${tab.title ?? ''}</span>${icon('x', 14)}</div>${tabs.map(other).join('')}<div class="new">${icon('plus', 17)}</div><div class="win">${icon('minus', 16)}${icon('square', 13)}${icon('x', 17)}</div></div>
<div class="tool">${icon('arrow-left')}${icon('arrow-right', 18, 'opacity=".45"')}${icon('rotate-cw', 16)}<div class="url">${icon('sliders-horizontal', 15)}<b>${url}</b>${icon('star', 16)}</div>${icon('puzzle', 18)}${icon('circle-user-round', 21)}${icon('ellipsis-vertical', 18)}</div><div class="body">${body}</div>`;
};

/** A video call with room for the video; the compositor adds the people, the title and the time. */
export const callPage = (width, height) => {
  const round = (name) => `<span>${icon(name, 22)}</span>`;
  return browser({
    width,
    height,
    theme: 'dark',
    tab: { icon: 'video', color: '#41c58a' },
    tabs: [
      { icon: 'calendar-days', color: '#6aa5f5', title: 'Calendar' },
      { icon: 'mail', color: '#e8a05c', title: 'Inbox' },
    ],
    url: 'meet.example.com/k7f-mwqd-rza',
    css: `.body{background:#18191d;color:#e8eaee}.ctl{position:absolute;left:0;right:0;bottom:15px;display:flex;justify-content:center;gap:12px}.ctl span{width:52px;height:52px;border-radius:26px;background:#383b42;display:grid;place-items:center}.ctl .end{width:74px;background:#e0382c}.side{position:absolute;right:30px;bottom:30px;display:flex;gap:30px}`,
    body: `<div class="ctl">${['mic', 'video', 'captions', 'hand', 'monitor-up', 'ellipsis-vertical'].map(round).join('')}<span class="end">${icon('phone', 23, 'style="transform:rotate(135deg)"')}</span></div><div class="side">${icon('info', 22)}${icon('users', 22)}${icon('message-square', 22)}</div>`,
  });
};

/** The taskbar without the app's own button or the time, which change while a chapter plays. */
export const taskbar = (width, height) => {
  const tile = (name, a, b) =>
    `<span style="background:linear-gradient(150deg,${a},${b})">${icon(name, 17)}</span>`;
  return `<!doctype html><meta charset="utf8"><style>*{box-sizing:border-box;margin:0}body{width:${width}px;height:${height}px;background:#1d2027;border-top:1px solid #30343d;color:#e6e8ec;font:12px 'Segoe UI',sans-serif;position:relative;overflow:hidden}.i{display:block}.mid{position:absolute;right:${width / 2 - 92}px;top:7px;display:flex;gap:14px}.mid span{width:28px;height:28px;border-radius:7px;display:grid;place-items:center;color:#fff}.mid .open{position:relative}.mid .open:after{content:'';position:absolute;bottom:-6px;left:6px;width:16px;height:3px;border-radius:2px;background:#8ab8ff}.find{display:flex;align-items:center;gap:8px;height:29px;width:170px;border-radius:15px;background:#2d3139;border:1px solid #3b404a;padding:0 12px;color:#b4b8c1}.tray{position:absolute;right:104px;top:13px;display:flex;gap:13px;align-items:center}</style>
<div class="mid">${tile('layout-grid', '#4aa3f7', '#1f6fd6')}<div class="find">${icon('search', 14)}Search</div>${tile('folder', '#f7cf62', '#e0a020')}<span class="open" style="background:linear-gradient(150deg,#58c3b0,#2b7fb8)">${icon('globe', 17)}</span>${tile('mail', '#6f9cf0', '#3a5fc8')}${tile('square-terminal', '#4b505b', '#262a32')}</div>
<div class="tray">${icon('chevron-up', 15)}<span>ENG</span>${icon('wifi', 16)}${icon('volume-2', 16)}${icon('battery-medium', 18)}</div>`;
};
