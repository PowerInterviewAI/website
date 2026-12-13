/**
 * The documentation's own chrome. The guides themselves are markdown in
 * src/content/docs and are still English only.
 */
export const docs = {
  breadcrumb: {
    label: 'Breadcrumb',
    home: 'Home',
    documentation: 'Documentation',
    notFound: 'Not found',
  },
  sidebar: {
    documentation: 'Documentation',
    all: 'All documentation',
    menu: 'Docs menu',
    menuDialog: 'Documentation menu',
    close: 'Close documentation menu',
    groups: { start: 'Get started', use: 'Use the app', reference: 'Reference and help' },
  },
  search: {
    open: 'Search docs',
    placeholder: 'Search guides, hotkeys or an error',
    close: 'Close search',
    all: 'All guides',
    results: 'Search results',
    empty: 'No results for "{query}"',
    emptyHint: 'Try a shorter word in English, or ask us directly.',
    failed: 'Search could not load. Check your connection and try again.',
  },
  toc: 'On this page',
  code: { copy: 'Copy code', copied: 'Copied' },
  help: {
    updated: 'Last updated {date}',
    title: 'Still stuck?',
    body: 'Tell us what happened and which version you run. We will help you fix it.',
    email: 'Email support',
    discord: 'Ask on Discord',
  },
  pager: {
    label: 'Documentation pagination',
    previous: 'Previous',
    next: 'Next',
    backToAll: 'Back to all documentation',
  },
  index: {
    title: 'Documentation',
    description:
      'Install the app, run a mock interview, use live help, and fix anything that gets in the way.',
    popular: 'Common problems',
  },
  notFound: {
    heading: "This page isn't in the docs",
    body: "The guide you're looking for doesn't exist or has been renamed. Start from the documentation index, or pick up one of these.",
    all: 'All documentation',
    home: 'Back to home',
  },
  linkToSection: 'Link to section',
  image: {
    enlarge: 'Enlarge image',
    enlargeNamed: 'Enlarge image: {alt}',
    preview: 'Image preview',
    previewNamed: 'Image preview: {alt}',
    close: 'Close preview',
  },
};

export type Docs = typeof docs;
