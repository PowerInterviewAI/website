import { LIVE, account, css, home, liveAnswer, named, startLive, text } from './sample.mjs';

const ES = { who: 'interviewer', say: 'Perfecto. ¿Y por qué quieres trabajar con nosotros?' };
const go = async (d, name) => {
  await d.click(named(name));
  await d.sleep(700);
};
const see = async (d, id) => {
  await d.js(
    `document.querySelector(${JSON.stringify(id)})?.scrollIntoView({ block: 'center', behavior: 'smooth' })`
  );
  await d.sleep(700);
};
const row = (id) =>
  `document.querySelector(${JSON.stringify(id)})?.closest('div:not(:has(h2)):has(button,input)') ?? document.querySelector(${JSON.stringify(id)})`;
void row;
export default {
  id: '08-languages-and-settings',
  title: 'Languages and settings',
  account,
  call: { ...LIVE },
  answer: ({ last, mode }) => liveAnswer({ last, mode }),
  card: {
    label: 'Tutorial 8',
    title: 'In your language',
    note: '97 interview languages, and an app that adapts to you.',
    clip: 'h_laptop',
  },
  intro:
    'Dream job abroad? Interview in Spanish, Japanese, German, or any of ninety-seven languages. And make the app feel like home while you are at it.',
  music: { file: 'bright_3.flac' },
  recapTitle: 'Made to fit you',
  recap: [
    'One setting for the call, the answers and the report',
    'Change it even in the middle of an interview',
    'The app itself speaks nine languages',
  ],
  outro: 'Now everything feels like yours. Next, the keyboard shortcuts that make it effortless.',
  next: 'Next: window shortcuts',
  before: async (d) => {
    await home(d);
    await startLive(d);
  },
  beats: [
    {
      section: 'The interview language',
      say: 'During an interview, the language button shows what the app is listening for. Open it, and just start typing.',
      at: 'Open it',
      do: async (d) => {
        await d.click(
          `[...document.querySelectorAll('button')].find((b) => /^\\s*EN/.test(b.innerText) && __shown(b))`
        );
        await d.sleep(700);
        await d.type(null, 'espa', { pace: 140 });
      },
      hold: 700,
    },
    {
      say: 'Search in English, or in the language itself. Pick Spanish, and from now on it hears Spanish, and answers in Spanish.',
      at: 'Pick Spanish',
      do: async (d) => {
        await d.click(named('/Español/', 0, '[cmdk-item],[role=option]'));
      },
      hold: 1800,
    },
    {
      say: 'The saved report follows the same language too. One setting, and everything matches.',
      hold: 500,
    },
    {
      section: 'The language of the app',
      pre: (d) =>
        d.cut(async () => {
          await d.click(named('/^Stop/', 0, 'button'));
          await d.sleep(900);
          const b = `[...document.querySelectorAll('[role=dialog] button,[role=alertdialog] button')].find((b) => /Discard|without/i.test(b.innerText))`;
          if (await d.js(`!!${b}`)) await d.click(b);
          await home(d);
          await go(d, '/^Configuration$/');
        }),
      say: 'The app has its own language. Interview in English, and keep the buttons in the language you think in.',
      at: 'Interview in English',
      do: async (d) => {
        await d.click(
          `document.querySelector('#ui-language-field-label').closest('div').parentElement.querySelector('[role=combobox]')`
        );
        await d.sleep(900);
        await d.click(named('/Deutsch/', 0, '[role=option]'));
      },
      hold: 1600,
    },
    {
      say: 'German, French, Japanese, Korean, and more. And back to English.',
      do: async (d) => {
        await d.click(
          `document.querySelector('#ui-language-field-label').closest('div').parentElement.querySelector('[role=combobox]')`
        );
        await d.sleep(700);
        await d.click(named('/English/', 0, '[role=option]'));
      },
      hold: 500,
    },
    {
      section: 'Settings worth knowing',
      pre: (d) => see(d, '#microphone-field-label'),
      say: 'Test your microphone before a big day. If the bar moves, they can hear you.',
      at: 'Test',
      do: (d) => d.click(named('/^Test$/', 0, 'button')),
      hold: 1900,
    },
    {
      pre: async (d) => {
        await d.click(named('/^Stop test$/', 0, 'button')).catch(() => {});
        await see(d, '#suggestion-mode-field-label');
      },
      say: 'Choose your answer style: quick hints, or full sentences.',
      hold: 500,
    },
    {
      pre: (d) => see(d, '#zoom-field-label'),
      say: 'Make the text larger, if you read from further away.',
      at: 'larger',
      do: async (d) => {
        await d.click(named('/^Larger$/', 0, 'button'));
        await d.sleep(500);
        await d.click(named('/^Larger$/', 0, 'button'));
        await d.sleep(800);
        await d.click(named('/^Reset$/', 0, 'button'));
      },
      hold: 500,
    },
    {
      pre: (d) => see(d, '#live-opacity-field-label'),
      say: 'And decide how see-through the window is during a call, and whether screen sharing can see it.',
      hold: 900,
    },
    {
      section: 'Light or dark',
      say: 'Prefer a bright screen? Switch the theme with one click.',
      at: 'Switch',
      do: async (d) => {
        await d.click(named('/theme|light mode|dark mode/i'));
        await d.sleep(600);
        const l = named('/Light/', 0, '[role=menuitem],[role=menuitemradio],[role=option]');
        if (await d.js(`!!(${l})`)) await d.click(l);
      },
      hold: 2200,
    },
  ],
};
void ES;
