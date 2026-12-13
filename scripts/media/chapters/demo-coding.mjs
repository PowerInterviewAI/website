// A silent loop for the website: screenshots of a practice problem become an approach and code.
import path from 'node:path';

import coding from './05-coding-round-stealth.mjs';

const page = (n) => path.join(process.env.MEDIA_WORK, 'stage', `${n}.png`);
const show = (d, name, fade = 0.3) => {
  d.backend.behind = page(name);
  d.scene('still', { file: page(name), fade });
};
export default {
  ...coding,
  id: 'demo-coding',
  silent: true,
  stealthOpacity: 0.75,
  intro: undefined,
  outro: undefined,
  before: async (d) => {
    await coding.before(d);
    await d.chord(['Ctrl', 'Shift', 'M']);
    await d.chord(['Ctrl', 'Shift', '1']);
    await d.chord(['Ctrl', 'Win', 'Shift', '←'], undefined, { times: 8, gap: 40 });
    await d.sleep(900);
  },
  beats: [
    { keys: ['Ctrl', 'Shift', 'F9'], label: 'Take a screenshot', hold: 1300 },
    {
      do: async (d) => {
        show(d, 'code-top1', 0.4);
        await d.sleep(600);
        await d.chord(['Ctrl', 'Shift', 'F9'], 'And another');
      },
      hold: 1300,
    },
    {
      keys: ['Ctrl', 'Shift', 'F11'],
      label: 'Get the approach',
      do: (d) => d.answered(40000),
      hold: 900,
    },
    {
      do: async (d) => {
        for (let n = 1; n <= 9; n++) {
          show(d, `code-line${n}`, 0.12);
          await d.sleep(260);
        }
        show(d, 'code-ran', 0.2);
      },
      hold: 2600,
    },
  ],
};
