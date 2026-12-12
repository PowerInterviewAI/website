import fs from 'node:fs';

import { CALL } from './03-live-interview.mjs';
import { LIVE, account, home, liveAnswer, named, startLive } from './sample.mjs';

const summary = `# **Emma Sato - Senior Product Manager Interview**

## **Interview Summary**

Second-round interview for **Senior Product Manager, Growth** at Northwind Travel. Emma explained how she raised activation at Brightpath, and how she decides with incomplete data.

## **Key Strengths**

- Opened with a result: activation from **31% to 52%**
- Named the team and her own part in the work
- Gave a clear rule for deciding: smallest test, fixed date

## **Key Weaknesses**

- The trade-off behind the rebuild was not explained

## **Areas for Improvement**

- Prepare one story about an experiment that did not work

## **Recommended Post-Interview Actions**

- Send a thank-you note that mentions the activation result
`;
export default {
  id: '04-saving-an-interview',
  title: 'Saving an interview',
  account,
  call: LIVE,
  answer: liveAnswer,
  summary,
  ...CALL,
  card: {
    label: 'Tutorial 4',
    title: 'Keep every answer',
    note: 'Turn the interview into a report you can learn from.',
    clip: 't04',
  },
  intro:
    'The call ends, and ten minutes later you have already forgotten half of it. Not this time. Let us turn the whole interview into a report.',
  music: { file: 'sunny_3.flac' },
  recapTitle: 'Nothing gets lost',
  recap: [
    'Stop offers Word or Markdown',
    'The report adds a summary, strengths, gaps and next steps',
    'The app always asks before an interview is lost',
  ],
  outro:
    'Every interview now makes the next one easier. Next up, coding rounds, solved from a screenshot.',
  next: 'Next: a coding practice round',
  before: async (d) => {
    await home(d);
    d.scene('call', {
      clip: 'iv_man',
      self: 'h_call',
      person: 'Daniel, Hiring Manager',
      selfName: 'Emma',
      title: 'Product interview',
    });
    await startLive(d);
  },
  beats: [
    {
      section: 'The interview',
      say: 'Here is a short interview: a good question, and a good answer.',
    },
    {
      do: async (d) => {
        await d.line('q1');
        await d.answered();
        await d.line('a1');
      },
      hold: 700,
    },
    {
      section: 'Save it',
      say: 'Time to finish. Press Stop, and the app asks one simple question: would you like to keep this?',
      at: 'Press Stop',
      do: async (d) => {
        await d.click(named('/^Stop/', 0, 'button'));
        await d.waitFor(`document.querySelector('[role=dialog],[role=alertdialog]')`);
      },
      hold: 600,
    },
    {
      say: 'Save as Word gives you a document you can open anywhere. Markdown is great for your notes.',
      at: 'Word',
      do: async (d) => {
        await d.click(named('/Word/'));
      },
      hold: 3200,
    },
    {
      section: 'The report',
      pre: async (d) => {
        const f = fs.readdirSync(d.out).find((n) => n.endsWith('.docx'));
        if (!f) throw new Error('nothing was saved');
        fs.copyFileSync(`${d.out}/${f}`, `${process.env.MEDIA_WORK}/stage/report.docx`);
        d.scene('paper', { file: `${process.env.MEDIA_WORK}/stage/report.png` });
      },
      say: 'And this is what you get. A clear summary on top, then your strengths, your gaps, and what to do next.',
      hold: 500,
    },
    {
      say: 'Below that, the full conversation: every question, and every suggestion. Perfect to read before round three.',
      hold: 900,
    },
    {
      section: 'Safe by default',
      pre: (d) =>
        d.scene('call', {
          clip: 'iv_man',
          self: 'h_call',
          person: 'Daniel, Hiring Manager',
          selfName: 'Emma',
          title: 'Product interview',
        }),
      say: 'Your interviews stay yours. Nothing is written to your computer until you choose to save. And if you close the app or sign out too early, it asks first.',
      hold: 700,
    },
  ],
};
