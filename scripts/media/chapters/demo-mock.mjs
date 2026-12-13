// A silent loop for the website: one mock question, the answer, and the report.
import mock, { report, talk, until } from './07-mock-interview.mjs';
import { home, named } from './sample.mjs';

const live = ['generating', 'speaking', 'listening'];
export default {
  ...mock,
  id: 'demo-mock',
  silent: true,
  intro: undefined,
  outro: undefined,
  mock: { ...mock.mock, report, scoringMs: 600 },
  window: { width: 900, height: 620, x: 36, y: 50 },
  before: async (d) => {
    await home(d);
    d.scene('clip', { clip: 'h_practice_side', zoom: 1, fx: 0.5, fy: 0.5 });
    await d.click(named('/^Start mock interview/'));
    await d.sleep(1200);
    for (let i = 0; i < 4 && !live.includes(d.state().mockInterview?.state); i++) {
      await d
        .click(
          `[...document.querySelectorAll('[role=dialog] button')].filter((b) => __shown(b) && b.clientWidth > 60).at(-1)`
        )
        .catch(() => {});
      await d.sleep(1200);
    }
    await until(d, 'speaking');
  },
  beats: [
    {
      do: async (d) => {
        await until(d, 'listening');
        await d.sleep(600);
        await talk(d, 0);
      },
      hold: 600,
    },
    {
      do: async (d) => {
        await d.click(named('/Done answering/'));
        await d.cut(async () => {
          await until(d, 'listening');
          await talk(d, 1);
          await d.click(named('/^End/', 0, 'button'));
          await d.sleep(900);
          await d.click(
            `[...document.querySelectorAll('[role=dialog] button,[role=alertdialog] button')].filter((b) => __shown(b) && b.clientWidth > 60).at(-1)`
          );
          await until(d, 'finished');
        });
      },
      hold: 4200,
    },
  ],
};
