import { LIVE, account, bubble, css, home, liveAnswer, named, startLive } from './sample.mjs';

export const CALL = {
  desk: { width: 1500, height: 844 },
  window: { width: 860, height: 600, x: 40, y: 88 },
  // See-through enough to show that the call goes on behind it.
  config: { liveOpacity: 0.75 },
};
export default {
  id: '03-live-interview',
  title: 'The live interview',
  account,
  call: LIVE,
  answer: liveAnswer,
  ...CALL,
  card: {
    label: 'Tutorial 3',
    title: 'Never go blank again',
    note: 'The live assistant, from the first question to the last.',
    clip: 't03',
  },
  intro:
    'You know the feeling. The question lands, and your mind goes blank. What if the right words were already waiting, right beside the call?',
  music: { file: 'lofi_3.flac' },
  recapTitle: 'Your backup in the room',
  recap: [
    'Every question on the left, your answer on the right',
    'Hint only, or full sentences: Ctrl Shift F7',
    'Switch microphone or language without stopping',
    'Use it where the interview allows AI tools',
  ],
  outro:
    'That is your live assistant: calm, quiet, and always one step ahead. Next, we keep the whole interview as a report.',
  next: 'Next: save the interview',
  before: async (d) => {
    await home(d);
    d.scene('call', {
      clip: 'iv_man',
      self: 'h_call',
      person: 'Daniel, Hiring Manager',
      selfName: 'Emma',
      title: 'Product interview',
    });
  },
  beats: [
    {
      section: 'Start',
      say: 'Emma is in her second interview for a product job. One click starts the live assistant.',
      at: 'One click',
      do: (d) => startLive(d, { slow: true }),
    },
    {
      say: 'It works beside Zoom, Google Meet or Microsoft Teams. Nothing to connect, and nobody else joins the call.',
      hold: 500,
    },
    {
      section: 'A question comes in',
      say: 'Now listen to the interviewer, and watch the window.',
      hold: 300,
    },
    {
      do: async (d) => {
        await d.line('q1');
        await d.answered();
      },
      hold: 900,
    },
    {
      focus: bubble('/^Activation: 31%/'),
      lens: { zoom: 1.3, pad: 12 },
      say: 'Look at that. The question is on the left, and a moment later, the answer is on the right. And these are not generic tips. They are numbers from Emma’s own CV.',
    },
    {
      focus: null,
      pre: (d) => d.focus(null),
      say: 'So she simply talks, in her own words.',
      hold: 200,
    },
    {
      do: async (d) => {
        await d.line('a1');
        await d.sleep(300);
        await d.line('ok');
      },
      hold: 700,
    },
    {
      say: 'Notice that okay? Small talk is ignored. Only real questions get an answer, so nothing jumps while you read.',
    },
    {
      section: 'Make it yours',
      keys: ['Ctrl', 'Shift', 'F7'],
      label: 'Hints or full sentences',
      say: 'Prefer the whole answer, word for word? Control Shift F7 switches to full sentences.',
      at: 'Control',
      hold: 800,
    },
    {
      do: async (d) => {
        await d.line('q2');
        await d.answered();
      },
      hold: 700,
    },
    {
      say: 'Same experience, now written out, ready to say out loud.',
      focus: bubble('/^I start by writing down/'),
      lens: { zoom: 1.3, pad: 12 },
      hold: 600,
    },
    {
      pre: (d) => d.focus(null),
      say: 'Headset died? Change the microphone right here, without stopping the interview.',
      at: 'Change',
      do: async (d) => {
        await d.click(named('/Audio options|microphone/i'));
        await d.sleep(1900);
        await d.press('Escape');
      },
    },
    {
      say: 'The interviewer switches language? So can you, in the middle of the call.',
      at: 'So can you',
      do: async (d) => {
        await d.click(
          `[...document.querySelectorAll('button')].find((b) => /EN/.test(b.innerText) && __shown(b))`
        );
        await d.sleep(1900);
        await d.press('Escape');
      },
    },
    {
      say: 'And if the window covers a face, make it more see-through.',
      at: 'make it',
      do: async (d) => {
        await d.click(named('/opacity/i'));
        await d.sleep(500);
        for (let i = 0; i < 2; i++) {
          await d.click(named('/Less opaque/'));
          await d.sleep(350);
        }
        await d.sleep(800);
        for (let i = 0; i < 2; i++) await d.click(named('/More opaque/'));
        await d.press('Escape');
      },
    },
    {
      section: 'Finish',
      say: 'When the call is over, press Stop. The app offers to save everything, and takes you home.',
      at: 'press Stop',
      do: async (d) => {
        await d.click(named('/^Stop/', 0, 'button'));
        await d.waitFor(`document.querySelector('[role=dialog],[role=alertdialog]')`);
        await d.sleep(900);
      },
      hold: 900,
    },
  ],
};
