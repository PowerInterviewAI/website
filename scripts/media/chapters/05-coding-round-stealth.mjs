import path from 'node:path';

import { account, css, home, named, startLive } from './sample.mjs';

const page = (n) => path.join(process.env.MEDIA_WORK, 'stage', `${n}.png`);
const ANSWER = `**Sort by start, then sweep once**

Sort the meetings by start time. Keep a list of merged blocks, and for each meeting either **extend the last block** or start a new one. Touching counts as overlapping, so compare with \`<=\`.

\`\`\`python
def merge_meetings(meetings):
    meetings.sort()
    merged = []
    for start, end in meetings:
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged
\`\`\`

**Complexity**

- Time: \`O(n log n)\`, the sort decides it
- Space: \`O(n)\` for the result

**Say this out loud**

- "After sorting, only the last block can overlap."
- **Edge cases:** one meeting, meetings that touch, one inside another
- **Follow-up:** for new meetings one at a time, keep the blocks sorted and find the spot with binary search
`;
const show = (d, name, fade = 0.3) => {
  d.backend.behind = page(name);
  d.scene('still', { file: page(name), fade });
};
export default {
  id: '05-coding-round-stealth',
  title: 'A coding practice round',
  account: {
    ...account,
    interview_config: {
      ...account.interview_config,
      full_name: 'Leo Hartmann',
      profile_data: 'Backend developer, 6 years. Python, Go, Postgres.',
      context: 'Coding round practice. Language: Python.',
    },
  },
  desk: { width: 1600, height: 900 },
  taskbar: true,
  zoom: 1.2,
  window: { width: 1000, height: 660, x: 40, y: 110 },
  behind: page('code-top0'),
  config: { hintOnlyMode: true },
  answer: ({ kind }) => (kind === 'action' ? ANSWER : null),
  card: {
    label: 'Tutorial 5',
    title: 'Screenshot it. Solve it.',
    note: 'A coding practice round, without leaving the keyboard.',
    clip: 'm_hello',
  },
  intro:
    'Coding rounds are not about memory. They are about staying calm, and thinking out loud. Here is how to practise one, with a patient partner right beside your editor.',
  music: { file: 'lofi_3.flac' },
  recapTitle: 'The four keys to remember',
  recap: [
    'Ctrl Shift F9: take a screenshot, up to six',
    'Ctrl Shift F11: ask about them',
    'Ctrl Shift U and I: scroll the answer',
    'Ctrl Shift M: overlay on and off',
  ],
  outro:
    'Practise like this a few evenings, and the real thing feels familiar. Next, the same trick with a diagram.',
  next: 'Next: describing a diagram',
  before: async (d) => {
    await home(d);
    show(d, 'code-top0');
    await startLive(d);
  },
  beats: [
    {
      section: 'The setup',
      say: 'Leo is practising in his browser, with the live assistant running. Use this to practise, and in a real interview, only when AI tools are allowed.',
    },
    {
      section: 'Turn it into an overlay',
      keys: ['Ctrl', 'Shift', 'M'],
      label: 'Stealth mode on',
      say: 'Control Shift M turns the app into an overlay. It stays on top, and every click goes straight through to the editor.',
      at: 'Control',
      hold: 700,
    },
    {
      keys: ['Ctrl', 'Shift', '1'],
      label: 'Move to the bottom left',
      say: 'Control Shift and a number moves it. One is bottom left, like on a number pad.',
      at: 'Control',
      hold: 500,
    },
    {
      keys: ['Ctrl', 'Win', 'Shift', '←'],
      label: 'Make it narrower',
      chord: { times: 8, gap: 60 },
      say: 'Control, Windows, Shift and an arrow makes it narrower, so the code stays in view.',
      at: 'Control',
      hold: 400,
    },
    {
      keys: ['Ctrl', 'Shift', 'N'],
      label: 'More see-through',
      say: 'And Control Shift N makes it see-through, so you can read what is underneath.',
      at: 'And Control',
      hold: 700,
    },
    {
      section: 'Capture the problem',
      keys: ['Ctrl', 'Shift', 'F9'],
      label: 'Take a screenshot',
      say: 'Now the problem itself. Control Shift F9 takes a screenshot. The app never appears in its own picture.',
      at: 'Control',
      hold: 900,
    },
    {
      say: 'Too long for one screen? Scroll down, and take another. You can collect up to six.',
      at: 'Scroll down',
      do: async (d) => {
        show(d, 'code-top1', 0.4);
        await d.sleep(800);
        await d.chord(['Ctrl', 'Shift', 'F9'], 'Screenshot 2');
        await d.sleep(700);
        show(d, 'code-top2', 0.4);
        await d.sleep(800);
        await d.chord(['Ctrl', 'Shift', 'F9'], 'Screenshot 3');
      },
      hold: 1300,
    },
    {
      section: 'Ask',
      keys: ['Ctrl', 'Shift', 'F11'],
      label: 'Solve it',
      say: 'Control Shift F11 sends them all at once. First the idea in plain words, then the code, then the complexity.',
      hold: 0,
    },
    { do: (d) => d.answered(40000), hold: 700 },
    {
      keys: ['Ctrl', 'Shift', 'U'],
      label: 'Scroll down',
      chord: { times: 3, gap: 650 },
      say: 'Control Shift U scrolls down. There is even a line to say out loud, and an answer to the follow up question.',
      hold: 900,
    },
    {
      section: 'Make it yours',
      keys: ['Ctrl', 'Shift', 'I'],
      label: 'Scroll back up',
      chord: { times: 3, gap: 450 },
      say: 'Now scroll back up, and type it yourself, line by line. That is how it sticks.',
      do: async (d) => {
        for (let n = 1; n <= 9; n++) {
          show(d, `code-line${n}`, 0.12);
          await d.sleep(430);
        }
      },
      hold: 500,
    },
    {
      say: 'Run it, and everything passes. That feels good!',
      at: 'and everything',
      do: (d) => show(d, 'code-ran', 0.2),
      hold: 1300,
    },
    {
      section: 'Wrap up',
      keys: ['Ctrl', 'Shift', 'M'],
      label: 'Back to a normal window',
      say: 'Control Shift M brings the normal window back, whenever you want it.',
      at: 'Control',
      hold: 1300,
    },
  ],
};
