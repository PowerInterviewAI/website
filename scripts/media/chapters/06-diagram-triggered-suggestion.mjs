import path from 'node:path';

import { account, home, startLive, text } from './sample.mjs';

const page = path.join(process.env.MEDIA_WORK, 'stage', 'diagram.png');
const ANSWER = `**Start with the request, then the weak spot**

1. **Happy path:** the rider app asks through the *API gateway*, dispatch finds a driver, and the trip is saved in Postgres.
2. **In parallel:** every driver sends a location every 4 seconds to the *location service*.

**What breaks first at 10x**

- The location service is **one instance**, so it fails before anything else
- **10,000 writes a second** land in the *same Postgres* as the trips

**What I would change**

- Keep live locations in **Redis with a geo index**, and only store trips in Postgres
- Run several location services, split by *city*
- Put a **queue** before notifications, so a slow push never blocks a ride

**Close with:** "I would measure dispatch time first, and change locations before anything else."
`;
export default {
  id: '06-diagram-triggered-suggestion',
  title: 'Describing a diagram',
  account: {
    ...account,
    interview_config: {
      ...account.interview_config,
      full_name: 'Leo Hartmann',
      profile_data: 'Backend developer, 6 years.',
      context: 'System design round.',
    },
  },
  desk: { width: 1600, height: 900 },
  taskbar: true,
  zoom: 1.05,
  window: { width: 900, height: 660, x: 680, y: 110 },
  behind: page,
  config: { hintOnlyMode: true, liveOpacity: 0.75 },
  answer: ({ kind }) =>
    kind === 'action'
      ? ANSWER
      : '**Looking at the diagram**\n\n- Press **Ctrl+Shift+F12** to include it\n',
  call: {
    q: {
      who: 'interviewer',
      say: 'So, walk me through this diagram, and tell me what breaks first at ten times the load?',
    },
    a: {
      who: 'candidate',
      voice: 'man',
      say: 'Sure. I will follow one ride from the app to the database, and then go straight to the weak spot.',
    },
  },
  card: {
    label: 'Tutorial 6',
    title: 'It reads diagrams too',
    note: 'One key turns a picture on screen into a clear answer.',
    clip: 't06',
  },
  intro:
    'Walk me through this diagram. Six words that make any engineer sweat. Here is how one key turns a wall of boxes and arrows into a clear story.',
  music: { file: 'bright_3.flac' },
  recapTitle: 'One key, clear answer',
  recap: [
    'Ctrl Shift F12 takes the picture and asks, in one step',
    'It answers the question that was just asked',
    'Works for charts, slides and case studies too',
  ],
  outro:
    'Boxes, arrows, charts, case studies: if it is on the screen, you can ask about it. Next, the best practice there is: a mock interview.',
  next: 'Next: the mock interview',
  before: async (d) => {
    await home(d);
    d.scene('still', { file: page, solo: true });
    await startLive(d);
  },
  beats: [
    {
      section: 'The question',
      say: 'The interviewer shares a system design, and then comes the question.',
      hold: 900,
    },
    {
      do: async (d) => {
        d.scene('still', { file: page });
        await d.line('q');
        await d.answered();
      },
      hold: 400,
    },
    {
      section: 'One key',
      keys: ['Ctrl', 'Shift', 'F12'],
      label: 'Capture and ask',
      say: 'Press Control Shift F12. It takes the picture and asks about it, in one step.',
      at: 'Control',
      hold: 0,
    },
    { do: (d) => d.answered(40000), hold: 300 },
    {
      focus: text('/^Start with the request/'),
      lens: { zoom: 1.35, pad: 30, ring: false },
      say: 'Look how it is built. First the path of a single request, in plain words.',
      hold: 500,
    },
    {
      pre: (d) => d.focus(null),
      keys: ['Ctrl', 'Shift', 'U'],
      label: 'Scroll down',
      say: 'Then what breaks first, and why. It even read the small print on the arrows.',
      at: 'Then what',
      hold: 900,
    },
    {
      keys: ['Ctrl', 'Shift', 'U'],
      label: 'Scroll down',
      say: 'And finally, what to change, with a strong last line.',
      hold: 900,
    },
    { section: 'Your turn', say: 'Now it is easy to sound calm.', hold: 100 },
    { do: (d) => d.line('a'), hold: 900 },
  ],
};
