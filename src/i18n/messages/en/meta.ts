/**
 * Titles and descriptions for <head>, plus the structured-data copy.
 *
 * Keep each description to roughly 120-160 characters: Google truncates the
 * snippet around there. Only pages translated into every locale appear here;
 * the legal pages are English-only for now and use their English
 * metadata under every locale (see `translated` in src/lib/metadata.ts).
 */
export const meta = {
  site: {
    title: 'Power Interview AI - AI Mock Interview & Live Interview Help',
    description:
      'Privacy-first AI interview coach for Zoom, Google Meet and Teams: mock interviews, real-time transcription and reply suggestions. 15 minutes free.',
    ogTitle: 'Power Interview AI - AI Mock Interview & Live Interview Help',
    ogAlt: 'Power Interview AI - AI mock interviews and live interview help',
    twitterTitle: 'Power Interview AI - AI Mock Interview & Live Interview Help',
    twitterDescription:
      'New users get a 15-minute free trial on our Lite model - every feature, no practical rate limit. Privacy-first AI interview coach for Zoom, Google Meet, Teams. Real-time transcription, AI suggestions, mock interviews, and smart exports.',
    keywords: [
      'AI interview assistant',
      'interview coach',
      'meeting note taker',
      'AI note taker',
      'mock interview',
      'free trial',
      '15-minute free trial',
      'Lite model',
      'no practical rate limit',
      'technical interview help',
      'coding interview assistant',
      'live coding challenge',
      'real-time transcription',
      'AI reply suggestions',
      'behavioral interview practice',
      'Zoom meeting notes',
      'Google Meet transcript',
      'Microsoft Teams transcription',
      'smart export',
      'interview transcription',
      'privacy-first',
      'cryptocurrency payment',
      'interview practice software',
      'desktop application',
      'Windows',
      'macOS',
      'interview companion',
      'interview preparation',
      'FAANG interview prep',
      'coding interview prep',
      'system design interview',
      'interview confidence',
      'get hired faster',
      'ace interviews',
    ],
  },
  home: {
    title: 'Power Interview AI - AI Mock Interview & Live Interview Help',
    description:
      'Two features, any job: a spoken AI mock interview that scores every answer, then live suggestions on the real Zoom, Meet or Teams call. 15 min free.',
  },
  howItWorks: {
    title: 'How It Works: Rehearse, Then Live Help',
    description:
      'Install the desktop app, add your CV and the job description, rehearse against the AI interviewer, then join the real Zoom, Meet or Teams call.',
  },
  mockInterview: {
    title: 'AI Mock Interview With a Scored Report',
    description:
      'Practice out loud against an AI interviewer that speaks its questions, presses on thin answers and returns a scored report you can export.',
  },
  languages: {
    title: 'Interview in {count} Languages',
    /** `{count}` and `{voices}` are derived from src/config/languages.ts. */
    description:
      'Practice and take interviews in {count} languages, with {voices} spoken aloud by the AI mock interviewer. Check yours and start with 15 free minutes.',
  },
  pricing: {
    title: 'Plans & Pricing: 15 Minutes Free',
    description:
      'Power Interview AI pricing: 15 free minutes, then unlimited interviews for $25 a month, $60 a quarter or $180 a year. Prepaid in crypto, never auto-renewed.',
  },
  faq: {
    title: 'FAQ: Mock Interviews, Live Help, Plans',
    description:
      'Answers on how Power Interview AI works: platform support, languages, privacy and your data, mock interviews, live help, billing and subscriptions.',
  },
  docs: {
    title: 'Docs: Install, Practice, Live Help',
    description:
      'Guides and reference for Power Interview AI: installation, mock interviews, live interview sessions, hotkeys, best practices and troubleshooting.',
  },
  team: {
    title: 'Meet the Team',
    description:
      'Meet the team behind Power Interview AI - the developers building a privacy-first AI interview coach for Zoom, Google Meet and Teams.',
  },
  structured: {
    organizationDescription:
      'Privacy-first AI interview coach and meeting note taker for mock interviews, live interviews, and business calls. Supports Zoom, Google Meet, Microsoft Teams, and more.',
    softwareDescription:
      'Privacy-first AI interview coach and meeting note taker with two features: spoken mock interviews with a scored report, then real-time transcription and live AI suggestions on Zoom, Google Meet and Microsoft Teams. Built from your own CV and job description, so it works for any role, with optional coding challenge assistance for technical rounds.',
    /** `{languages}` and `{voices}` are derived from src/config/languages.ts. */
    featureList: [
      'Mock interview: an AI interviewer that speaks its questions and follows up',
      'Mock interview: every answer scored, with a stronger version of it, exportable as DOCX or Markdown',
      'Live interview: dual-channel transcription with speaker labels',
      'Live interview: AI reply suggestions grounded in your CV and the job description',
      'Live interview: optional screenshot-based coding assistance for technical rounds',
      'Works for any role, not just software engineering - questions and scoring come from the job description you paste in',
      'AI meeting note taker for Zoom, Google Meet and Microsoft Teams, with AI summaries and action items',
      '{languages} interview languages across both the mock session and the live call, {voices} of them spoken aloud by the mock interviewer',
      '15-minute free trial on our Lite model with every feature and no practical rate limit',
      'Privacy-first: transcripts never retained after the session',
    ],
  },
};

export type Meta = typeof meta;
