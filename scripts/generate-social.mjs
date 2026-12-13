// Renders the link preview into public/brand/ and the profile banners into brand/social/.
//   node scripts/generate-social.mjs [name...]
//
// One layout, laid out inside each platform's safe area - the part that is neither under the
// profile picture nor cropped off on a phone. Outside it there is only the photograph's wall.
// Sizes and safe areas are the platforms' published guidance as of 2026; check them before a re-run.
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

import { ROOT, dataUri, languageCount, openRenderer } from './lib/render-html.mjs';

/**
 * safe: [x, y, width, height] in output pixels.
 * photo: how tall it is drawn, where its top is and how far it runs off the right.
 * app: width of the app window, and its right and bottom edges inside the safe area.
 * compact: drops the brand row and the language chips (very short banners).
 * subtitle: room for the one-line pitch under the headline (card-shaped images only).
 */
const IMAGES = [
  // The link preview, 1200x630. WhatsApp shows nothing over 600 KB, hence a JPEG.
  {
    name: 'open-graph',
    out: 'public/brand/open-graph.jpg',
    width: 1200,
    height: 630,
    safe: [56, 44, 1104, 542],
    photo: { h: 630, top: 0, off: 150 },
    app: { w: 424, right: 156, bottom: -22 },
    subtitle: true,
  },
  // Header 1500x500. The avatar covers the bottom-left; phones crop ~60px top and bottom.
  {
    name: 'x-header',
    width: 1500,
    height: 500,
    safe: [430, 64, 1030, 372],
    photo: { h: 500, top: 0, off: 90 },
    app: { w: 270, right: 300, bottom: -10 },
  },
  // Personal profile background 1584x396. The photo covers the left third, lower half.
  {
    name: 'linkedin-profile',
    width: 1584,
    height: 396,
    safe: [480, 34, 1064, 328],
    photo: { h: 430, top: 0, off: 60 },
    app: { w: 250, right: 300, bottom: -10 },
  },
  // Company page cover 1128x191. The logo sits over the bottom-left.
  {
    name: 'linkedin-company',
    width: 1128,
    height: 191,
    safe: [220, 16, 880, 159],
    photo: { h: 230, top: 0, off: 10 },
    app: { w: 170, right: 190, bottom: 10 },
    compact: true,
  },
  // Page cover 1640x624. Phones show the middle ~1110px.
  {
    name: 'facebook-cover',
    width: 1640,
    height: 624,
    safe: [300, 70, 1060, 460],
    photo: { h: 624, top: 0, off: 0 },
    app: { w: 330, right: 200, bottom: -20 },
  },
  // Channel banner 2560x1440. Only the centre 1546x423 shows on every device.
  {
    name: 'youtube-banner',
    width: 2560,
    height: 1440,
    safe: [507, 508, 1546, 423],
    photo: { h: 1010, top: 430, off: 40 },
    app: { w: 350, right: 440, bottom: 10 },
  },
  // Repository social preview 1280x640.
  {
    name: 'github-social-preview',
    width: 1280,
    height: 640,
    safe: [60, 52, 1160, 536],
    photo: { h: 640, top: 0, off: 130 },
    app: { w: 440, right: 170, bottom: -24 },
    subtitle: true,
  },
  // Product Hunt gallery image 1270x760.
  {
    name: 'producthunt-gallery',
    width: 1270,
    height: 760,
    safe: [64, 72, 1142, 616],
    photo: { h: 760, top: 0, off: 230 },
    app: { w: 470, right: 100, bottom: -30 },
    subtitle: true,
  },
];

// One row on every banner, so short enough to fit the narrowest copy column.
const LANGUAGES = ['English', 'Español', 'Deutsch', '日本語', '中文', 'العربية'];

const LOGO = dataUri('public/brand/logo.png', 'image/png');
const PHOTO = dataUri('brand/photos/card.jpg', 'image/jpeg');
const APP = dataUri('public/media/docs/app/overview.jpg', 'image/jpeg');

const page = ({ width, height, safe, photo, app, compact, subtitle }) => {
  const [sx, sy, sw, sh] = safe;
  // 1u = 1% of the safe area's height; everything inside it scales from that.
  const u = sh / 100;
  const wide = (photo.h * 1920) / 1088;
  const start = width - wide + photo.off;
  return `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&display=block">
<style>
*{box-sizing:border-box;margin:0}
html,body{width:${width}px;height:${height}px;overflow:hidden}
body{position:relative;background:linear-gradient(100deg,#fff3e6,#f4efe9 46%,#dcdbd9);color:#17120f;font-family:Inter,'Segoe UI',sans-serif;--u:${u}px}
.photo{position:absolute;left:${start}px;top:${photo.top}px;width:${wide}px;height:${photo.h}px;
  -webkit-mask-image:linear-gradient(90deg,transparent 6%,#000 46%)}
/* The top rows of the photograph are bare wall, stretched to fill the space above it. */
.wall{height:4px;top:${photo.top - 4}px;object-fit:cover;object-position:top;filter:url(#smooth);transform-origin:bottom;transform:scaleY(${photo.top / 4 + 0.5})}
.sun{position:absolute;inset:0;background:radial-gradient(${sw * 0.5}px ${sh * 1.2}px at ${sx}px ${sy + sh}px,rgba(255,150,50,.3),transparent 72%)}
.safe{position:absolute;left:${sx}px;top:${sy}px;width:${sw}px;height:${sh}px}
.copy{width:${compact ? 50 : 47}%;height:100%;display:flex;flex-direction:column;justify-content:center;gap:calc(var(--u)*${compact ? 7 : 4.6});container-type:inline-size}
.brand{display:flex;align-items:center;gap:calc(var(--u)*2.4);font-size:calc(var(--u)*5.6);font-weight:700;letter-spacing:-.02em}
.brand img{width:calc(var(--u)*9.6);height:calc(var(--u)*9.6);border-radius:calc(var(--u)*2.4)}
h1{font-size:min(calc(var(--u)*${compact ? 21 : 14}),${subtitle ? 10.2 : 8.6}cqi);line-height:1.04;font-weight:800;letter-spacing:-.042em}
h1 span{display:block;color:#d9560b;text-wrap:balance}
p{font-size:min(calc(var(--u)*5),4.1cqi);line-height:1.4;font-weight:500;color:#4d423b;max-width:88%}
.row{display:flex;gap:calc(var(--u)*${compact ? 3.2 : 2})}
.fact{padding:calc(var(--u)*${compact ? 3.4 : 2.3}) calc(var(--u)*${compact ? 7 : 4});border-radius:999px;background:#fff;
  font-size:min(calc(var(--u)*${compact ? 8.4 : 4.6}),3.3cqi);font-weight:650;white-space:nowrap;box-shadow:0 0 0 1px rgba(60,30,10,.1),0 calc(var(--u)*1.4) calc(var(--u)*4) rgba(90,50,20,.12)}
.fact.main{background:#17120f;color:#fff}
.lang{flex-shrink:0;white-space:nowrap;padding:.36em .78em;border-radius:999px;background:rgba(255,255,255,.7);
  font-size:min(calc(var(--u)*3.9),2.3cqi);font-weight:600;line-height:1.25;box-shadow:0 0 0 1px rgba(60,30,10,.1)}
.app{position:absolute;right:${app.right}px;bottom:${app.bottom}px;width:${app.w}px;border-radius:${app.w * 0.026}px;overflow:hidden;
  box-shadow:0 0 0 ${app.w * 0.006}px #ffa550,0 0 ${app.w * 0.07}px ${app.w * 0.012}px rgba(255,135,35,.75),0 ${app.w * 0.07}px ${app.w * 0.17}px rgba(40,15,0,.5)}
.app img{display:block;width:100%;opacity:.84}
</style></head><body><img class="photo" src="${PHOTO}" alt="">${photo.top ? `<svg width="0" height="0" style="position:absolute"><filter id="smooth" x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation="14 0"/></filter></svg><img class="photo wall" src="${PHOTO}" alt="">` : ''}<div class="sun"></div>
<div class="safe">
  <main class="copy">
    ${compact ? '' : `<div class="brand"><img src="${LOGO}" alt="">Power Interview AI</div>`}
    <h1>Practice the interview. <span>Get backup in the real one.</span></h1>
    ${subtitle ? '<p>An AI interviewer that scores every answer, then live talking points beside your call.</p>' : ''}
    <div class="row"><div class="fact main">15 free minutes</div><div class="fact">${languageCount} languages</div><div class="fact">Any role</div></div>
    ${compact ? '' : `<div class="row">${LANGUAGES.map((name) => `<span class="lang">${name}</span>`).join('')}<span class="lang">+${languageCount - LANGUAGES.length}</span></div>`}
  </main>
  <div class="app"><img src="${APP}" alt=""></div>
</div>
</body></html>`;
};

mkdirSync(join(ROOT, 'brand/social'), { recursive: true });
const only = process.argv.slice(2);
const renderer = await openRenderer();
for (const image of IMAGES) {
  if (only.length && !only.includes(image.name)) continue;
  await renderer.render({
    html: page(image),
    width: image.width,
    height: image.height,
    output: join(ROOT, image.out ?? `brand/social/${image.name}.png`),
  });
}
await renderer.close();
process.exit(0);
