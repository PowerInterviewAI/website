// A local stand-in for the service the app talks to: an account, streamed answers, spoken mock
// questions and a scored report, all from the chapter's sample data. Nothing leaves the machine.
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';

import { clip } from './clips.mjs';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DAY = 864e5;
const pieces = (t) => t.match(/\S+\s*|\n+/g) ?? [t];

export const PLANS = [
  {
    plan: 'monthly',
    price_usd: 25,
    duration_days: 30,
    months: 1,
    price_per_month_usd: 25,
    popular: false,
  },
  {
    plan: 'quarterly',
    price_usd: 60,
    duration_days: 91,
    months: 3,
    price_per_month_usd: 20,
    popular: true,
  },
  {
    plan: 'yearly',
    price_usd: 180,
    duration_days: 365,
    months: 12,
    price_per_month_usd: 15,
    popular: false,
  },
];

export async function startBackend(chapter) {
  const account = {
    _id: 'sample',
    username: 'Emma Sato',
    email: 'emma@example.com',
    role: 'user',
    status: 'active',
    credits: 9999,
    interview_config: { full_name: 'Emma Sato', profile_data: 'Product manager', context: '' },
    onboarding_completed: true,
    created_at: 1,
    updated_at: 1,
    ...chapter.account,
  };
  const s = {
    account,
    ping: {
      credits: 9999,
      free_credits: 9999,
      provided_llm_model: 'max',
      user_role: 'user',
      credits_per_minute: 10,
      subscribed: true,
      subscription_plan: 'quarterly',
      subscription_expires_at: Date.now() + 80 * DAY,
      ...chapter.ping,
    },
    sockets: [],
    requests: [],
    images: [],
    authFailure: null,
    question: 0,
    speech(who, type, content) {
      const open = s.sockets.filter((x) => x.open).slice(-2);
      // The app opens the microphone first, then the call's audio. A mock has the microphone only.
      const to = who === 'interviewer' ? open[1] : open[0];
      to?.send({ type, content });
    },
    closeSockets(code) {
      for (const x of s.sockets.filter((x) => x.open)) x.close(code);
    },
  };

  const server = http.createServer(async (req, res) => {
    const parts = [];
    for await (const c of req) parts.push(c);
    const raw = Buffer.concat(parts);
    const json = (body, status = 200) => {
      res.writeHead(status, { 'content-type': 'application/json' });
      res.end(JSON.stringify(body));
    };
    const url = req.url.split('?')[0];
    const body = () => JSON.parse(raw.toString() || '{}');
    if (url.endsWith('/ping')) return json('pong');
    if (url.startsWith('/api/auth/')) {
      await sleep(450);
      if (s.authFailure) {
        const { status, detail } = s.authFailure;
        s.authFailure = null;
        return json({ detail: { error_code: 'SAMPLE', message: detail } }, status);
      }
      if (url.endsWith('/handoff')) return json({ code: 'sample', expires_in: 300 });
      return json({ session_token: 'sample', token_type: 'bearer' });
    }
    if (!/Bearer \S/.test(req.headers.authorization ?? '') && url.startsWith('/api/users'))
      return json({ detail: 'Not authenticated' }, 401);
    if (url.endsWith('/ping-client'))
      return /Bearer \S/.test(req.headers.authorization ?? '')
        ? json(s.ping)
        : json({ detail: 'Not authenticated' }, 401);
    if (url.endsWith('/subscription-plans')) return json(PLANS);
    if (url.startsWith('/api/users/me')) {
      if (req.method === 'PATCH') {
        await sleep(350);
        if (url.endsWith('/interview-config')) Object.assign(account.interview_config, body());
        if (url.endsWith('/onboarding')) account.onboarding_completed = true;
      }
      return json(account);
    }
    if (url.includes('/api/mock-interview/')) {
      if (req.method === 'GET') return json({}, 405);
      const kind = url.split('/').pop();
      const b = body();
      if (kind === 'question') {
        await sleep(700);
        const text = chapter.mock.questions[s.question++ % chapter.mock.questions.length];
        return json({ text, kind: 'behavioral' });
      }
      if (kind === 'turn')
        return (await sleep(600), json({ action: 'next', follow_up_question: '' }));
      if (kind === 'report')
        return (await sleep(chapter.mock.scoringMs ?? 2600), json(chapter.mock.report));
      if (kind === 'speak') {
        const whole = chapter.mock.questions.find(
          (q) => q.startsWith(b.text) || b.text.startsWith(q)
        );
        if (!whole) return res.writeHead(204).end();
        const v = await clip(whole, 'mock', chapter.lang);
        s.spoken = { text: whole, voice: v };
        res.writeHead(200, { 'content-type': 'audio/wav' });
        return res.end(fs.readFileSync(v.file));
      }
    }
    if (url.endsWith('/upload-image')) {
      await sleep(350);
      return json(`shot-${s.images.length - 1}.png`);
    }
    if (url.includes('/get-thumb/')) {
      const n = Number(/shot-(\d+)/.exec(url)?.[1] ?? 0);
      res.writeHead(200, { 'content-type': 'image/png' });
      return res.end(s.images[n] ?? s.images.at(-1));
    }
    if (url.endsWith('/live-suggestion') || url.includes('action-suggestion')) {
      const b = body();
      const kind = url.endsWith('/live-suggestion') ? 'live' : 'action';
      const last = b.transcripts?.at(-1)?.text ?? '';
      s.requests.push({ kind, b, last });
      let gone = false;
      res.on('close', () => (gone = true));
      const answer =
        chapter.answer?.({ kind, last, mode: b.mode, language: b.language, body: b }) ?? null;
      res.writeHead(200, { 'content-type': 'text/plain' });
      res.flushHeaders();
      if (!answer) {
        await sleep(220);
        return res.end('NO_SUGGESTION_NEEDED');
      }
      await sleep(kind === 'live' ? 420 : 900);
      for (const p of pieces(answer)) {
        if (gone) return;
        res.write(p);
        await sleep(kind === 'live' ? 34 : 20);
      }
      return res.end();
    }
    if (url.endsWith('/summarize')) return (await sleep(900), json(chapter.summary ?? ''));
    json({ detail: 'Not found' }, 404);
  });

  server.on('upgrade', (req, socket) => {
    const accept = crypto
      .createHash('sha1')
      .update(req.headers['sec-websocket-key'] + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11')
      .digest('base64');
    socket.write(
      `HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\n\r\n`
    );
    const frame = (op, data) =>
      Buffer.concat([
        data.length < 126
          ? Buffer.from([0x80 | op, data.length])
          : Buffer.from([0x80 | op, 126, data.length >> 8, data.length & 255]),
        data,
      ]);
    const x = {
      open: true,
      send: (o) => socket.write(frame(1, Buffer.from(JSON.stringify(o)))),
      close: (code) => {
        x.open = false;
        socket.write(frame(8, Buffer.from([code >> 8, code & 255])));
      },
    };
    s.sockets.push(x);
    socket.on('data', (d) => {
      if ((d[0] & 15) === 8) {
        if (x.open) socket.end(Buffer.from([0x88, 0]));
        else socket.end();
        x.open = false;
      }
    });
    socket.on('error', () => {});
    socket.on('close', () => (x.open = false));
  });
  const port = Number(process.env.BACKEND_PORT ?? 18999);
  await new Promise((r) => server.listen(port, '127.0.0.1', r));
  return s;
}
