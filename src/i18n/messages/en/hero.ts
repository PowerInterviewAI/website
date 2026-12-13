/** The hero block, its tutorials dialog, trust strip and the install panel below it. */
export const hero = {
  title: 'Practice the interview. Get backup in the real one.',
  subtitle:
    'Rehearse out loud with an AI interviewer that scores every answer, then keep live transcription and talking points beside your Zoom, Meet or Teams call. Any job, in your language.',
  free: '15 free minutes',
  noCard: 'No credit card',

  trust: {
    platformsLabel: 'Platforms',
    platforms: 'Windows and macOS',
    languagesLabel: 'Interview languages',
    voices: '{voices} languages spoken aloud',
    rolesLabel: 'Roles',
    roles: 'Any role, not just tech',
    privacyLabel: 'Privacy',
    privacy: 'Transcripts never stored',
  },

  // The hero's primary action (account first) and the quiet download link beneath it.
  account: {
    create: 'Create free account',
    open: 'Open your account',
    thenDownload: 'Then get the desktop app for Windows or macOS',
  },

  download: {
    forWindows: 'Download for Windows',
    forMac: 'Download for macOS',
    generic: 'Download',
    allReleases: 'All releases',
    latest: 'latest',
    windows: 'Windows',
    mac: 'macOS',
    macArm: 'Apple Silicon Mac',
    macIntel: 'Intel Mac',
    free: 'Download free',
    stickyNote: '15 min free',
    mobileNote: 'Power Interview AI runs on your Windows PC or Mac.',
    shareLink: 'Send link to my PC',
    copyLink: 'Copy link for my PC',
    linkCopied: 'Link copied',
    shareText: 'Download Power Interview AI on my PC',
  },

  surface: {
    preview: 'Interview preview',
    before: 'Before',
    during: 'During',
    mock: 'Mock interview',
    live: 'Live help',
    question: 'Question {n} of {total}',
    interviewer: 'Interviewer',
    you: 'You',
    score: 'Score',
    strength: 'Strength',
    gap: 'To improve',
    suggestion: 'Suggestion',
    language: 'Interview language',
    yours: 'Your browser language',
    pauseLanguages: 'Pause language preview',
    playLanguages: 'Play language preview',
    allLanguages: 'All {count} languages',
  },

  // The narrated tutorials, in the order of /docs/video-tutorials and `TUTORIALS` in
  // `sections/hero/constants.ts`. The narration is English in every locale.
  demo: {
    watch: 'Watch tutorials',
    title: 'Video tutorials',
    close: 'Close tutorials',
    counter: 'Tutorial {n} of {total}',
    all: 'All video tutorials',
    play: 'Play tutorial',
    narration: 'Narrated in English, with subtitles.',
    narrationIn: {
      es: 'Narrated in Spanish, with subtitles.',
      ja: 'Narrated in Japanese, with subtitles.',
    },
    tutorials: [
      'Your account',
      'Setup and the home screen',
      'The live interview',
      'Saving an interview',
      'A coding practice round',
      'Describing a diagram',
      'Mock interview and report',
      'Languages and settings',
      'Window shortcuts and hotkeys',
      'Plans, website and notices',
      'The live interview, in Spanish',
      'The live interview, in Japanese',
    ],
  },

  install: {
    eyebrow: 'Install',
    title: 'Start your free 15 minutes',
    description: 'Download the app, add your CV, and run your first mock interview tonight.',
    more: 'More ways to install',
    tabCli: 'Command line',
    tabInstaller: 'Installer',
    tabSource: 'From source',
    windows: 'Windows',
    macos: 'macOS',
    copy: 'Copy install command',
    copied: 'Copied',
    versionAgnostic:
      'Showing the version-agnostic command - the release lookup runs at install time.',
    windowsInstaller: 'Windows installer',
    latestRelease: 'latest release',
    macArm: 'macOS - Apple Silicon',
    macIntel: 'macOS - Intel',
    viewReleases: 'View all releases on GitHub',
    sourceText: 'Clone the repository and run from source. Requires Node.js 22.15+.',
    viewBuild: 'View build instructions',
  },
};

export type Hero = typeof hero;
