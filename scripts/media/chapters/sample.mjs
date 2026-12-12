// The fictional candidate every chapter uses, and small steps they share.
import { bubble, css, named, text } from '../studio/director.mjs';

export const CV = `Emma Sato
Product Manager, 7 years

Brightpath (2021 to now): own onboarding and activation for a scheduling app used by 40,000 teams. Rebuilt the first-run flow with two engineers and a designer; activation rose from 31% to 52% in two quarters.
Lumen Retail (2018 to 2021): launched click and collect in 60 stores. Cut pickup waiting time by half.

Skills: discovery interviews, roadmaps, experiments, SQL, stakeholder management.`;
export const CONTEXT = `Senior Product Manager, Growth at Northwind Travel.
Second round with the hiring manager, 45 minutes.
They want: experiments, working with engineering, and calm decisions with incomplete data.`;
export const account = {
  interview_config: { full_name: 'Emma Sato', profile_data: CV, context: CONTEXT },
};

/** From home into a running live interview, through the same notices a person sees. */
export async function startLive(
  d,
  {
    slow = false,
    start = 'Start live assistant',
    listening = 'Listening for the first question',
  } = {}
) {
  await d.click(named(`/${start}/`));
  // The notices come one after another, and a busy machine leaves a gap between them.
  for (let i = 0; i < 24 && d.state().runningState === 'idle'; i++) {
    await d.sleep(slow ? 900 : 500);
    const open = await d.js(`!!document.querySelector('[role=dialog],[role=alertdialog]')`);
    if (!open) continue;
    await d.click(
      `[...document.querySelectorAll('[role=dialog] button,[role=alertdialog] button')].filter((b) => __shown(b) && b.clientWidth > 60).at(-1)`
    );
    await d.sleep(350);
  }
  await d.waitFor(`document.body.innerText.includes(${JSON.stringify(listening)})`);
  for (let i = 0; i < 60 && d.backend.sockets.filter((x) => x.open).length < 2; i++)
    await d.sleep(100);
}
export const LIVE = {
  q1: {
    who: 'interviewer',
    say: 'Thanks for joining, Emma. To start, tell me about a product decision that changed the numbers.',
  },
  a1: {
    who: 'candidate',
    say: 'Sure. At Brightpath, only a third of new teams finished setup, so I rebuilt the first run flow with a small team. Activation went from thirty-one to fifty-two percent.',
  },
  ok: { who: 'interviewer', say: 'Mm-hm, okay.' },
  q2: { who: 'interviewer', say: 'Nice. And how do you decide when the data is incomplete?' },
  a2: {
    who: 'candidate',
    say: 'I write down what would change my mind, pick the smallest test that can tell me, and set a date to decide.',
  },
};
export function liveAnswer({ last, mode }) {
  const full = mode !== 'professional';
  if (/changed the numbers/i.test(last))
    return full
      ? 'At **Brightpath**, only **31%** of new teams finished setup. I rebuilt the first-run flow with two engineers and a designer, testing one step at a time.\n\nWithin two quarters activation reached **52%**.'
      : '**Activation: 31% to 52% in two quarters**\n\n- **Problem:** most new teams never finished setup\n- **Your call:** rebuild the *first-run flow*, one step at a time\n- **Team:** two engineers, one designer\n- **Link:** Northwind wants *experiments*, so end on how you tested it\n';
  if (/incomplete/i.test(last))
    return full
      ? 'I start by writing down **what would change my mind**. Then I run the **smallest test** that could tell me, and I set a **date to decide**, even if the answer is still not perfect.\n\nAt Lumen that meant a pilot in **three stores** before rolling click and collect out to sixty.'
      : '**Small test, clear deadline**\n\n- Say **what would change your mind**\n- **Pilot first:** three stores before sixty at Lumen\n- Set a *date to decide*, then commit\n';
  return null;
}
export const home = async (d) => {
  await d.waitFor(`document.body.innerText.includes('Start live assistant')`);
  await d.sleep(800);
};
export { bubble, css, named, text };
