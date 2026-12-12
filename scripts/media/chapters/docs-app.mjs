// Pictures for the docs and the home page: the app on its own, at 1560x1020.
import mock, { report, talk, until } from './07-mock-interview.mjs';
import { LIVE, account, css, home, liveAnswer, named, startLive } from './sample.mjs';

const last = `[...document.querySelectorAll('[role=dialog] button,[role=alertdialog] button')].filter((b) => __shown(b) && b.clientWidth > 60).at(-1)`;
const running = ['generating', 'speaking', 'listening'];
export default {
  id: 'docs-app',
  title: 'Docs pictures',
  silent: true,
  account,
  call: LIVE,
  zoom: 1,
  window: { width: 975, height: 638, x: 0, y: 0 },
  mock: { ...mock.mock, report, scoringMs: 300 },
  answer: (a) => liveAnswer(a) ?? mock.answer(a),
  before: home,
  beats: [
    {
      do: async (d) => {
        await d.click(named('/^Account$/'));
        await d.waitFor(`document.querySelector('#account-context')`);
        await d.shoot('account');
        await d.click(named('/^Home$/'));
        await home(d);
        await startLive(d);
        await d.line('q1');
        await d.answered();
        await d.line('a1');
        await d.line('q2');
        await d.answered();
        await d.shoot('overview');
        await d.click(named('/Audio options|microphone/i'));
        await d.sleep(600);
        await d.shoot('audio-options');
        await d.press('Escape');
        await d.sleep(400);
        await d.click(
          `[...document.querySelectorAll('button')].find((b) => /EN/.test(b.innerText) && __shown(b))`
        );
        await d.sleep(600);
        await d.shoot('language-menu');
        await d.press('Escape');
        await d.sleep(400);
        await d.click(named('/^Stop/', 0, 'button'));
        await d.waitFor(`document.querySelector('[role=dialog],[role=alertdialog]')`);
        await d.shoot('save-dialog');
        await d.click(named('/Discard/'));
        await home(d);
        await d.click(named('/^Start mock interview/'));
        await d.waitFor(`document.querySelector('[role=dialog]')`);
        await d.shoot('setup');
        for (let i = 0; i < 4 && !running.includes(d.state().mockInterview?.state); i++) {
          await d.click(last).catch(() => {});
          await d.sleep(1200);
        }
        await until(d, 'listening');
        await d.sleep(3200);
        await talk(d, 0);
        await d.shoot('session');
        await d.click(named('/Done answering/'));
        await until(d, 'speaking');
        await until(d, 'listening');
        await talk(d, 1);
        await d.click(named('/^End/', 0, 'button'));
        await d.sleep(900);
        await d.click(last);
        await until(d, 'finished');
        await d.sleep(1200);
        await d.shoot('report');
        await d.click(css('[data-slot=accordion-trigger]'));
        await d.sleep(500);
        await d.reveal('[data-slot=accordion-content]');
        await d.shoot('report-detail');
      },
    },
  ],
};
