import path from 'node:path';

import { LIVE, account, home, liveAnswer, named, startLive, text } from './sample.mjs';

const page = (n) => path.join(process.env.MEDIA_WORK, 'stage', `${n}.png`);
const DAY = 864e5;
export default {
  id: '10-plans-website-notices',
  title: 'Plans, website and notices',
  account,
  call: LIVE,
  answer: liveAnswer,
  ping: {
    subscribed: false,
    free_credits: 40,
    provided_llm_model: 'lite',
    subscription_plan: null,
    subscription_expires_at: null,
  },
  card: {
    label: 'Tutorial 10',
    title: 'Simple, honest plans',
    note: 'Start free. Pay once. No surprise renewals.',
    clip: 'h_explain',
  },
  intro:
    'One good interview can change your salary for years. So let us keep the price simple: start free, pay once when you are ready, and never get a surprise bill.',
  music: { file: 'sunny_3.flac' },
  recapTitle: 'Plans in one minute',
  recap: [
    '15 free minutes, no card needed',
    'Passes from $15 a month, billed yearly',
    'Unlimited interviews on the Max model',
    'Prepaid: it never renews by itself',
  ],
  outro: 'That is the whole app. Your next interview is coming. This time, walk in ready.',
  next: 'Start free at powerinterviewai.com',
  before: home,
  beats: [
    {
      section: 'Your free minutes',
      focus: text('/Free plan|free/i'),
      lens: { zoom: 1.4, pad: 18 },
      say: 'Every account starts with fifteen free minutes, and home always shows what is left. Use them to practise, or in a real call.',
      hold: 500,
    },
    {
      section: 'Pick a pass',
      pre: (d) => d.focus(null),
      say: 'Ready for more? Open Subscription. There are three passes, and each one gives you unlimited interviews on our best model.',
      at: 'Open Subscription',
      do: async (d) => {
        await d.click(named('/^Subscription$/'));
        await d.waitFor(`/Quarterly/.test(document.body.innerText)`);
      },
      hold: 900,
    },
    {
      say: 'Twenty-five dollars for a month. Sixty for three months. Or one hundred and eighty for a whole year, which is just fifteen a month.',
      hold: 600,
    },
    {
      say: 'They are prepaid, so when a pass ends, it simply ends. Nothing renews behind your back.',
      hold: 500,
    },
    {
      section: 'Checkout',
      say: 'Choose one, and the checkout opens in your browser. You pay once, in crypto.',
      at: 'Choose one',
      do: async (d) => {
        await d.click(named('/^Choose/', 1, 'button'));
        await d.sleep(900);
        d.scene('paper', { file: page('web-confirm'), wide: true });
      },
      hold: 900,
    },
    {
      say: 'The website shows your account, and asks if it is you. One click, and you are at the checkout.',
      at: 'One click',
      do: (d) => d.scene('paper', { file: page('web-billing'), wide: true }),
      hold: 1600,
    },
    {
      say: 'Your pass, your payments and your password all live here.',
      do: (d) => d.scene('paper', { file: page('web-active'), wide: true }),
      hold: 1200,
    },
    {
      pre: (d) => {
        Object.assign(d.backend.ping, {
          subscribed: true,
          free_credits: 40,
          provided_llm_model: 'max',
          subscription_plan: 'quarterly',
          subscription_expires_at: Date.now() + 91 * DAY,
        });
        d.scene('studio');
      },
      say: 'Back in the app, your pass is already active. Unlimited interviews, until the date you see here.',
      hold: 1600,
    },
    {
      section: 'Good to know',
      pre: (d) =>
        d.cut(async () => {
          await d.click(named('/^Home$/'));
          await home(d);
          await startLive(d);
          await d.line('q1', { wait: false });
          await d.sleep(7200);
        }),
      say: 'One account runs one interview at a time. If you start on another computer, this one stops, and tells you why.',
      at: 'If you start',
      do: async (d) => d.backend.closeSockets(4409),
      hold: 2400,
    },
  ],
};
