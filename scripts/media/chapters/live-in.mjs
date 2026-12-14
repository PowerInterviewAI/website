// The live interview, told in another language: the app, the call, the voice and the subtitles.
import { CALL } from './03-live-interview.mjs';
import { bubble, named, startLive } from './sample.mjs';

const line = (key) => async (d) => {
  await d.line(key);
  await d.answered();
};
export const liveIn = (L) => ({
  id: L.id,
  title: L.title,
  lang: L.lang,
  ...CALL,
  config: { ...CALL.config, uiLanguage: L.lang, language: L.lang },
  account: { interview_config: L.profile },
  call: L.call,
  card: L.card,
  intro: L.intro,
  outro: L.outro,
  recapTitle: L.recapTitle,
  recap: L.recap,
  next: L.next,
  music: L.music,
  clock: L.clock,
  answer: ({ last, mode }) => {
    const a = L.answers.find((a) => a.when.test(last));
    return a ? (mode === 'professional' ? a.hint : a.full) : null;
  },
  before: async (d) => {
    await d.waitFor(`document.body.innerText.includes(${JSON.stringify(L.ui.start)})`);
    await d.sleep(800);
    d.scene('call', L.scene);
  },
  beats: [
    {
      ...L.say.start,
      do: (d) => startLive(d, { slow: true, start: L.ui.start, listening: L.ui.waiting }),
    },
    { ...L.say.beside, hold: 400 },
    { ...L.say.listen, hold: 300 },
    { do: line('q1'), hold: 900 },
    { focus: bubble(L.focus1), lens: { zoom: 1.3, pad: 12 }, ...L.say.card, hold: 300 },
    { pre: (d) => d.focus(null), ...L.say.answer, hold: 200 },
    {
      do: async (d) => {
        await d.line('a1');
        await d.sleep(300);
        await d.line('ok');
      },
      hold: 700,
    },
    { ...L.say.small, hold: 300 },
    { keys: ['Ctrl', 'Shift', 'F7'], label: L.ui.mode, ...L.say.mode, hold: 700 },
    { do: line('q2'), hold: 700 },
    { focus: bubble(L.focus2), lens: { zoom: 1.3, pad: 12 }, ...L.say.full, hold: 500 },
    {
      pre: (d) => d.focus(null),
      ...L.say.mic,
      do: async (d) => {
        await d.click(named(L.ui.audio));
        await d.sleep(1900);
        await d.press('Escape');
      },
    },
    {
      ...L.say.stop,
      do: async (d) => {
        await d.click(named(L.ui.stop, 0, 'button'));
        await d.waitFor(`document.querySelector('[role=dialog],[role=alertdialog]')`);
        await d.sleep(900);
      },
      hold: 900,
    },
  ],
});
