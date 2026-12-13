export const howItWorks = {
  eyebrow: 'How it works',
  title: 'Rehearse first, then take the real call with backup',
  description:
    'Four steps, in the order you actually take them: install, add your context, rehearse against the AI interviewer, then keep the same app open for the interview itself. Whatever the job, and with no browser extension and no meeting bot joining the call on your behalf.',
  steps: [
    {
      title: 'Install and start your trial',
      body: 'Download the desktop app for Windows or macOS and sign in. New accounts get 15 minutes on the Lite model, with every feature.',
    },
    {
      title: 'Add your CV and the job description',
      body: 'Paste your profile and the role you are interviewing for - any role, from a nursing post to a finance one to a staff engineering one. One profile drives both halves of the app: it writes the questions your mock interview asks and scores the answers, and it grounds the suggestions on the live call in your own experience. Your configuration follows you across devices.',
    },
    {
      title: 'Rehearse it as a mock interview',
      body: 'An AI interviewer asks its questions out loud, presses on a thin answer the way a real one would, and hands back a scored report on every answer you gave. Do it in the days before the call, while there is still time to improve.',
    },
    {
      title: 'Then take the real interview',
      body: 'When the interview is real, the same app can transcribe the call and suggest talking points beside Zoom, Google Meet or Teams. Use live help only where the employer allows AI tools.',
    },
  ],
  /** The home page's shorter copy; `brief` is in the order of `steps`. */
  homeDescription:
    'One app from the first rehearsal to the real call. No browser extension, and no bot joins the meeting.',
  brief: [
    'Create a free account and install the app on Windows or macOS. You get 15 minutes with every feature.',
    'Paste both once. They shape the questions, the scoring and the live suggestions.',
    'Answer out loud, take the follow-ups, and get a score with a stronger version of each answer.',
    'Keep talking points beside Zoom, Google Meet or Teams, where the employer allows AI tools.',
  ],
  cta: 'Download and try it',
};

export type HowItWorks = typeof howItWorks;
