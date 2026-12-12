// One practice question per role: the app's window after each few words of the answer, then the
// report. role.py puts them beside the person. The questions are the ones the page shows.
import { until } from './07-mock-interview.mjs';
import { home, named } from './sample.mjs';

const ROLES = {
  developer: [
    'Adrian Novak',
    86,
    'Walk me through how you would design a rate limiter for a public API.',
    'I would use a token bucket in Redis, keyed by client. Each request takes one token, and calls over the limit get a 429 with a clear retry time.',
  ],
  sales: [
    'Lukas Berg',
    82,
    'How would you recover a deal that has gone quiet before quarter end?',
    'I would call my champion today, find out what changed, and agree a dated plan. If budget is the blocker, I would offer a smaller first phase.',
  ],
  nurse: [
    'Yui Tanaka',
    88,
    'Describe how you prioritize care when two patients need you at once.',
    'I check who is at greatest risk first. I stay with that patient, ask a colleague to see the other, and tell both of them what happens next.',
  ],
  teacher: [
    'Haruka Mori',
    84,
    'How do you support a student who has fallen behind the class?',
    'I find the exact gap with a short check, then plan small group practice twice a week, and I share every step forward with the student and the family.',
  ],
  finance: [
    'Mio Kato',
    85,
    'Tell me about a forecast that was wrong and what you changed.',
    'Our revenue forecast missed by eight percent because renewals slipped. I added a monthly review, and the next three quarters landed within two.',
  ],
};

export function role(key) {
  const [name, score, question, answer] = ROLES[key];
  const questions = [0, 4, -3].map((x) => ({
    question,
    answer,
    score: score + x,
    justification: 'Specific, calm and easy to follow.',
    stronger_answer: answer,
  }));
  return {
    id: `role-${key}`,
    title: key,
    silent: true,
    zoom: 1.3,
    window: { width: 900, height: 640, x: 0, y: 0 },
    account: {
      interview_config: { full_name: name, profile_data: `${name}, ${key}`, context: '' },
    },
    config: { mockLiveHintsEnabled: false },
    mock: {
      questions: [question],
      scoringMs: 300,
      report: {
        overall_score: score,
        strengths: ['A clear plan, in the right order', 'Says who does what'],
        gaps: ['Finish with the result'],
        questions,
      },
    },
    before: home,
    beats: [
      {
        do: async (d) => {
          const last = `[...document.querySelectorAll('[role=dialog] button,[role=alertdialog] button')].filter((b) => __shown(b) && b.clientWidth > 60).at(-1)`;
          await d.click(named('/^Start mock interview/'));
          await d.sleep(1200);
          for (
            let i = 0;
            i < 4 &&
            !['generating', 'speaking', 'listening'].includes(d.state().mockInterview?.state);
            i++
          ) {
            await d.click(last).catch(() => {});
            await d.sleep(1200);
          }
          await until(d, 'listening');
          await d.sleep(800);
          const words = answer.split(' ');
          await d.shoot('a00', 300);
          for (let i = 1; i <= words.length; i++) {
            d.backend.speech(
              'candidate',
              i === words.length ? 'final' : 'partial',
              words.slice(0, i).join(' ')
            );
            await d.shoot(`a${String(i).padStart(2, '0')}`, 220);
          }
          await d.click(named('/^End/', 0, 'button'));
          await d.sleep(900);
          await d.click(last);
          await until(d, 'finished');
          await d.sleep(1500);
          await d.shoot('score');
        },
      },
    ],
  };
}
