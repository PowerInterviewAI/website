import { CONTEXT, CV, css, home, named } from './sample.mjs';

const next = (d) => d.click(named('/^Continue$/', 0, 'button'));
export default {
  id: '02-setup-and-home',
  title: 'Setup and the home screen',
  zoom: 1,
  account: {
    onboarding_completed: false,
    interview_config: { full_name: '', profile_data: '', context: '' },
  },
  ping: {
    subscribed: false,
    free_credits: 150,
    subscription_plan: null,
    subscription_expires_at: null,
    provided_llm_model: 'lite',
  },
  card: {
    label: 'Tutorial 2',
    title: 'Make it know you',
    note: 'Eight quick steps, and every answer is built on your own story.',
    clip: 'h_explain',
  },
  intro:
    'A generic answer never got anyone hired. So before anything else, the app gets to know you: your experience, and the job you want. It takes about two minutes.',
  music: { file: 'bright_3.flac' },
  recapTitle: 'Ready for any interview',
  recap: [
    'Your CV is what makes answers sound like you',
    'Paste a new job description before each interview',
    'Change anything later in Configuration',
  ],
  outro:
    'Done! From now on, everything the app suggests is built on your story. Next, let us see it in a real interview.',
  next: 'Next: the live interview',
  before: (d) =>
    d.waitFor(`document.body.innerText.includes('Which language should the app be in')`),
  beats: [
    {
      section: 'Set up once',
      say: 'The first time you sign in, a short guide opens. It starts with the language of the app itself. There are nine to choose from.',
      hold: 700,
    },
    {
      pre: next,
      say: 'Next, the most important step: you. Add your name, then paste your CV, or your LinkedIn profile. The more detail, the more the answers sound like you.',
      at: 'Add your name',
      do: async (d) => {
        await d.type(css('#account-full-name'), 'Emma Sato');
        await d.type(css('#account-profile'), CV, { paste: true });
      },
      hold: 700,
    },
    {
      pre: next,
      say: 'Then the job. Paste the description, and suggestions will speak to what this company is looking for.',
      do: (d) => d.type(css('#account-context'), CONTEXT, { paste: true }),
      hold: 700,
    },
    {
      pre: next,
      say: 'Pick the language of the interview. Ninety-seven are supported.',
      hold: 400,
    },
    {
      pre: next,
      say: 'Choose your microphone, and test it. And plug in headphones: on speakers, the app would hear the interviewer twice.',
      hold: 400,
    },
    {
      pre: next,
      say: 'Now choose how suggestions read. Hint only gives you a headline and key points, perfect for a quick glance. Full sentences writes the whole answer.',
      hold: 500,
    },
    {
      pre: next,
      say: 'The last two steps are practice hints, and a comfortable text size.',
      do: async (d) => {
        await d.sleep(1500);
        await next(d);
      },
      hold: 900,
    },
    {
      say: 'Finish, and you are all set. It is saved to your account, so you only do this once.',
      do: async (d) => {
        await d.click(named('/^Finish$/', 0, 'button'));
        await home(d);
      },
      hold: 800,
    },
    {
      section: 'Home',
      focus: named('/Start mock interview/'),
      lens: { zoom: 1.3 },
      say: 'This is home, and there are just two things to choose from. Start mock interview lets you practise with an AI interviewer, and get a score.',
    },
    {
      focus: named('/Start live assistant/'),
      lens: { zoom: 1.3 },
      say: 'Start live assistant is there for the real call, with talking points as each question is asked.',
    },
    {
      section: 'Before each interview',
      say: 'New interview, new job description. Open Account, and swap the context. Your CV stays where it is.',
      at: 'Open Account',
      do: async (d) => {
        await d.click(named('/^Account$/'));
        await d.waitFor(`document.querySelector('#account-context')`);
        await d.sleep(500);
        await d.reveal('#account-context');
        await d.focus(css('#account-context'), { zoom: 1.25 });
      },
      hold: 700,
    },
  ],
};
