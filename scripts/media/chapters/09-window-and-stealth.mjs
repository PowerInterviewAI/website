import { LIVE, account, home, liveAnswer, startLive } from './sample.mjs';

export default {
  id: '09-window-and-stealth',
  title: 'Window shortcuts and hotkeys',
  account,
  call: LIVE,
  answer: liveAnswer,
  desk: { width: 1600, height: 900 },
  taskbar: true,
  zoom: 1.1,
  config: { liveOpacity: 0.75 },
  stealthOpacity: 0.75,
  window: { width: 1100, height: 680, x: 250, y: 80 },
  card: {
    label: 'Tutorial 9',
    title: 'Hands on the keyboard',
    note: 'Move, resize and read, without reaching for the mouse.',
    clip: 't09',
  },
  intro:
    'Eyes on the camera, hands on the keyboard. These shortcuts let you control everything, without ever looking for a button.',
  music: { file: 'lofi_3.flac' },
  recapTitle: 'Shortcuts to keep',
  recap: [
    'Ctrl Shift 1 to 9: place the window',
    'Ctrl Shift M: overlay on and off',
    'Ctrl Shift J, K, L: scroll the suggestions',
    'Ctrl Shift Q: stop everything',
  ],
  outro:
    'Try them once or twice, and your fingers will remember. Last one: your plan, and your account.',
  next: 'Next: plans and your account',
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
      section: 'Jump anywhere',
      say: 'On any screen, Control K opens search. Type what you want, press Enter, and you are there.',
      at: 'Control K',
      do: async (d) => {
        await d.chord(['Ctrl', 'K'], 'Search everything', { local: true });
        await d.sleep(700);
        await d.type(null, 'config', { pace: 110 });
        await d.sleep(900);
        await d.press('Enter');
        await d.sleep(1300);
        await d.click(
          `[...document.querySelectorAll('a,button')].find((b) => __shown(b) && /^Home$/.test((b.getAttribute('aria-label') ?? b.innerText).trim()))`
        );
      },
      hold: 500,
    },
    {
      section: 'Place the window',
      pre: (d) => d.cut(() => startLive(d)),
      say: 'Now, in a live interview. Picture your number pad. Control Shift nine puts the window at the top right.',
      at: 'Control Shift nine',
      keys: ['Ctrl', 'Shift', '9'],
      label: 'Top right',
      hold: 900,
    },
    { keys: ['Ctrl', 'Shift', '1'], label: 'Bottom left', say: 'One is bottom left.', hold: 600 },
    {
      keys: ['Ctrl', 'Shift', '4'],
      label: 'Middle left',
      say: 'And four is the left side, so you can still see a face.',
      hold: 600,
    },
    {
      keys: ['Ctrl', 'Alt', 'Shift', '→'],
      label: 'Move it a little',
      chord: { times: 3, gap: 280 },
      say: 'Control Alt Shift and an arrow moves it just a little.',
      hold: 500,
    },
    {
      keys: ['Ctrl', 'Win', 'Shift', '←'],
      label: 'Make it narrower',
      chord: { times: 3, gap: 280 },
      say: 'Control, Windows, Shift and an arrow changes its size.',
      hold: 500,
    },
    {
      keys: ['Ctrl', 'Shift', '+'],
      label: 'Bigger text',
      chord: { times: 2, gap: 450 },
      say: 'Text too small? Control Shift plus. And zero brings it back.',
      at: 'Control',
      do: async (d) => {
        await d.sleep(900);
        await d.chord(['Ctrl', 'Shift', '0'], 'Normal size');
      },
      hold: 700,
    },
    {
      section: 'Overlay mode',
      keys: ['Ctrl', 'Shift', 'M'],
      label: 'Stealth mode',
      say: 'Control Shift M turns the window into a quiet overlay. It stays on top, clicks pass through it, and the buttons step out of the way.',
      hold: 700,
    },
    {
      keys: ['Ctrl', 'Shift', 'N'],
      label: 'More see-through',
      say: 'Control Shift N makes it more see-through, one step at a time.',
      hold: 800,
    },
    {
      do: async (d) => {
        await d.line('q1');
        await d.answered();
      },
      hold: 300,
    },
    {
      keys: ['Ctrl', 'Shift', 'J'],
      label: 'Scroll the answer',
      say: 'Suggestions keep coming. J scrolls down, K scrolls up, and L jumps to the newest.',
      at: 'J',
      hold: 900,
    },
    {
      keys: ['Ctrl', 'Shift', 'F7'],
      label: 'Hints or full sentences',
      say: 'Even the answer style has its own key, F7.',
      hold: 700,
    },
    {
      keys: ['Ctrl', 'Shift', 'M'],
      label: 'Back to normal',
      say: 'Press Control Shift M again, and the normal window is back.',
      at: 'Control',
      hold: 900,
    },
    {
      section: 'The one to remember',
      keys: ['Ctrl', 'Shift', 'Q'],
      label: 'Stop everything',
      say: 'And if you remember only one, make it this: Control Shift Q stops everything, from anywhere.',
      at: 'Control',
      hold: 2000,
    },
  ],
};
