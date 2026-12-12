import { account, css, home, named, text } from './sample.mjs';

export const Q = [
  'Tell me about a time you changed your mind because of what a customer said.',
  'How would you explain a delay to a team that has already promised a date?',
];
export const A = [
  'At Lumen I was sure people wanted more pickup stores. Then a customer told me she only wanted a text when her order was ready. We built that first, and waiting time fell by half.',
  'I would tell them early, say what changed and what did not, and bring two options with a date for each one.',
];
export const report = {
  overall_score: 84,
  strengths: [
    'Opens with a real customer, not a theory',
    'Results come with a number',
    'Offers options instead of excuses',
  ],
  gaps: ['Say what it cost to change direction', 'Finish with what you learned'],
  questions: [
    {
      question: Q[0],
      answer: A[0],
      score: 88,
      justification:
        'A vivid customer moment with a clear result. Say what changing the plan cost you.',
      stronger_answer:
        'At Lumen I planned ten more pickup stores. Then one customer told me she only wanted a text when her order was ready. I paused the plan, tested the message in three stores, and waiting time fell by half. It cost us two weeks on the roadmap, and it taught me to ask what people are waiting for before I add more.',
    },
    {
      question: Q[1],
      answer: A[1],
      score: 80,
      justification: 'Calm and honest, with a plan. Name who decides, and by when.',
      stronger_answer:
        'I would call them the same day. I would say what changed, what still holds, and bring two options with a date and a cost for each. Then I would ask them to choose by tomorrow, so the customer hears it from us first.',
    },
  ],
};
export const talk = async (d, i) => {
  const { clip } = await import('../studio/clips.mjs');
  const v = await clip(A[i], 'candidate');
  const t0 = performance.now();
  d.log('voice', {
    who: 'candidate',
    text: A[i],
    file: v.file,
    seconds: v.seconds,
    words: v.words,
  });
  for (const [k, w] of v.words.entries()) {
    const due = w.end * 1000 + 150 - (performance.now() - t0);
    if (due > 0) await d.sleep(due);
    if (k % 2) d.backend.speech('candidate', 'partial', A[i].slice(0, w.at));
  }
  d.backend.speech('candidate', 'final', A[i]);
  await d.sleep(500);
};
const mock = (d) => d.state().mockInterview?.state;
export const until = async (d, s, ms = 40000) => {
  const end = Date.now() + ms;
  while (mock(d) !== s) {
    if (Date.now() > end) throw new Error(`never ${s}: ${mock(d)}`);
    await d.sleep(40);
  }
};
export default {
  id: '07-mock-interview',
  title: 'Mock interview and report',
  account,
  mock: { questions: Q, report, scoringMs: 2200 },
  call: { a0: { who: 'candidate', say: A[0] }, a1: { who: 'candidate', say: A[1] } },
  answer: ({ last }) =>
    /changed your mind/i.test(last)
      ? '**One text message beat ten new stores**\n\n- **Believed:** more pickup points at Lumen\n- **Heard:** "just text me when it is ready"\n- **Result:** waiting time *down by half*\n'
      : '**Tell them early, bring two options**\n\n- What *changed*, and what did not\n- **Two options**, each with a date\n- Ask for a decision by tomorrow\n',
  card: {
    label: 'Tutorial 7',
    title: 'Practise out loud',
    note: 'An AI interviewer that asks, listens, and scores every answer.',
    clip: 'h_practice',
  },
  intro:
    'In your head, your answer is perfect. Out loud, it falls apart. There is only one cure: saying it, before it counts. Meet your practice interviewer.',
  music: { file: 'sunny_3.flac' },
  recapTitle: 'Practise until it feels easy',
  recap: [
    'The interviewer speaks, and listens',
    'A score and feedback for every answer',
    'A stronger version, in your own story',
    'Run it as often as you like',
  ],
  outro:
    'Do this three times before your interview, and you will walk in a different person. Next, your language, and your settings.',
  next: 'Next: languages and settings',
  before: home,
  beats: [
    {
      section: 'Set it up',
      say: 'Choose Start mock interview, and pick your level, how many questions, and how tough it should be.',
      at: 'Start mock',
      do: async (d) => {
        await d.click(named('/^Start mock interview/'));
        await d.waitFor(`document.querySelector('[role=dialog]')`);
        await d.sleep(700);
        await d.js(`0`);
      },
      hold: 1500,
    },
    {
      say: 'Headphones on, and go!',
      do: async (d) => {
        const last = `[...document.querySelectorAll('[role=dialog] button')].filter((b) => __shown(b) && b.clientWidth > 60).at(-1)`;
        for (let i = 0; i < 3 && !['generating', 'speaking', 'listening'].includes(mock(d)); i++) {
          await d.click(last);
          await d.sleep(900);
          if (!(await d.js(`!!document.querySelector('[role=dialog]')`))) break;
        }
      },
      hold: 0,
    },
    {
      section: 'A real conversation',
      do: async (d) => {
        await d.cut(() => until(d, 'speaking'));
        await until(d, 'listening');
        await d.sleep(500);
      },
      hold: 0,
    },
    { say: 'It asks out loud, like a person would. Now you answer out loud too.', hold: 200 },
    {
      focus: `(${text('/^One text message beat/')}).closest('[class*=prose],[class*=space-y]') ?? ${text('/^One text message beat/')}`,
      lens: { zoom: 1.3, pad: 14 },
      say: 'Stuck? A hint appears a few seconds after the question, built from your own CV. You can turn hints off and try it alone.',
      hold: 400,
    },
    { pre: (d) => d.focus(null), do: (d) => talk(d, 0), hold: 700 },
    {
      pre: (d) => d.focus(null),
      say: 'Press Done answering, and the next question comes.',
      at: 'Done answering',
      do: async (d) => {
        await d.click(named('/Done answering/'));
        await d.cut(() => until(d, 'speaking'));
        await until(d, 'listening');
        await d.sleep(300);
      },
      hold: 0,
    },
    {
      do: async (d) => {
        await talk(d, 1);
        await d.sleep(400);
      },
      hold: 300,
    },
    {
      section: 'Your report',
      say: 'Finish whenever you like. Every answer you gave is scored.',
      at: 'Finish',
      do: async (d) => {
        await d.click(named('/^End/', 0, 'button'));
        await d.waitFor(`document.querySelector('[role=dialog],[role=alertdialog]')`);
        await d.sleep(600);
        await d.click(
          `[...document.querySelectorAll('[role=dialog] button,[role=alertdialog] button')].filter((b) => __shown(b) && b.clientWidth > 60).at(-1)`
        );
        await until(d, 'finished');
      },
      hold: 1200,
    },
    { say: 'Eighty-four! With what went well, and exactly what to fix.', hold: 900 },
    {
      say: 'And here is the best part. Open a question, and read a stronger version of your own answer. Your story, told better.',
      at: 'Open a question',
      do: async (d) => {
        await d.js(
          `document.querySelector('[data-slot=accordion-trigger]').scrollIntoView({ block: 'center', behavior: 'smooth' })`
        );
        await d.sleep(900);
        await d.click(css('[data-slot=accordion-trigger]'));
        await d.sleep(500);
        await d.js(
          `document.querySelector('[data-slot=accordion-trigger]').scrollIntoView({ block: 'start', behavior: 'smooth' })`
        );
      },
      hold: 2600,
    },
    { say: 'Save it as Word or Markdown, then practise again. Watch the number climb.', hold: 900 },
  ],
};
