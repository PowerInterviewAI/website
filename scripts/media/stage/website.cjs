// Screenshots the website's own account pages, with sample data behind them.
// Needs the site running with NEXT_PUBLIC_API_BASE_URL=http://localhost:18998/ on SITE_URL.
// usage: OUT=<dir> SITE_URL=http://localhost:3210 electron stage/website.cjs
const { app, BrowserWindow } = require('electron');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const DAY = 864e5;
const site = process.env.SITE_URL;
let subscribed = false;
const API = {
  '/api/users/me': () => ({
    id: 'sample',
    username: 'Emma Sato',
    email: 'emma@example.com',
    role: 'user',
    created_at: Date.now() - 40 * DAY,
  }),
  '/api/auth/handoff/preview': () => ({ email: 'emma@example.com' }),
  '/api/auth/handoff/exchange': () => ({}),
  '/api/payment/credits': () => ({
    credits: 40,
    free_credits: 40,
    subscribed,
    subscription_expires_at: subscribed ? Date.now() + 91 * DAY : null,
    subscription_plan: subscribed ? 'quarterly' : null,
  }),
  '/api/payment/subscription-plans': () => [],
  '/api/payment/currencies': () =>
    [
      ['btc', 'Bitcoin'],
      ['eth', 'Ethereum'],
      ['usdttrc20', 'Tether USD (Tron)'],
      ['usdc', 'USD Coin'],
      ['ltc', 'Litecoin'],
    ].map(([code, name], i) => ({ code, name, logo_url: '', priority: i })),
  '/api/payment/history': () =>
    subscribed
      ? [
          {
            id: 'a',
            plan: 'quarterly',
            payment_id: 'a',
            order_id: 'PI-20481',
            status: 'finished',
            pay_address: null,
            pay_amount: null,
            pay_currency: null,
            price_amount: 60,
            credits_applied: true,
            created_at: Date.now() - 6e5,
          },
        ]
      : [],
};
app.commandLine.appendSwitch('force-device-scale-factor', '2');
app.setPath('userData', path.join(process.env.OUT, '..', 'site-profile'));
app.whenReady().then(async () => {
  const server = http
    .createServer((req, res) => {
      const origin = {
        'access-control-allow-origin': req.headers.origin ?? '*',
        'access-control-allow-credentials': 'true',
        'access-control-allow-headers': 'content-type',
        'access-control-allow-methods': 'GET,POST,PATCH,OPTIONS',
      };
      if (req.method === 'OPTIONS') return res.writeHead(204, origin).end();
      let who = API[req.url.split('?')[0]];
      if (req.url === '/api/users/me' && !server.in) {
        res.writeHead(401, { ...origin, 'content-type': 'application/json' });
        return res.end('{"detail":{"error_code":"X","message":"no"}}');
      }
      res.writeHead(who ? 200 : 404, { ...origin, 'content-type': 'application/json' });
      res.end(JSON.stringify(who ? who() : {}));
    })
    .listen(18998);
  const w = new BrowserWindow({
    x: -9000,
    y: 0,
    focusable: false,
    skipTaskbar: true,
    width: 1180,
    height: 740,
    webPreferences: { backgroundThrottling: false },
  });
  await w.loadURL('about:blank');
  w.webContents.debugger.attach('1.3');
  await w.webContents.debugger.sendCommand('Emulation.setDeviceMetricsOverride', {
    width: 1180,
    height: 740,
    deviceScaleFactor: 2,
    mobile: false,
  });
  const shot = async (name, url, ready, height = 740) => {
    await w.loadURL(site + url);
    for (
      let i = 0;
      i < 160 && !(await w.webContents.executeJavaScript(`${ready}.test(document.body.innerText)`));
      i++
    )
      await new Promise((r) => setTimeout(r, 250));
    await w.webContents.executeJavaScript(`localStorage.setItem('theme', 'light')`);
    await w.webContents.insertCSS(
      'nextjs-portal{display:none!important} ::-webkit-scrollbar{display:none}'
    );
    await new Promise((r) => setTimeout(r, 2500));
    const page = await w.webContents.debugger.sendCommand('Page.captureScreenshot', {
      captureBeyondViewport: true,
      clip: { x: 0, y: 0, width: 1180, height, scale: 1 },
    });
    fs.writeFileSync(path.join(process.env.OUT, `${name}.png`), Buffer.from(page.data, 'base64'));
    console.log(name, w.webContents.getURL());
  };
  const signIn = `document.cookie = 'pia_signed_in=1; Path=/'`;
  await shot('web-confirm', '/app-sign-in?next=/account/billing#code=sample', '/emma@example/');
  server.in = true;
  await w.webContents.executeJavaScript(signIn);
  await shot('web-billing', '/account/billing', '/Quarterly/', 1462);
  subscribed = true;
  await shot('web-active', '/account/billing', '/active until/');
  app.exit(0);
});
