// The first step of setup, for the installation page.
import setup from './02-setup-and-home.mjs';

export default {
  ...setup,
  id: 'docs-setup',
  silent: true,
  intro: undefined,
  outro: undefined,
  zoom: 1,
  window: { width: 975, height: 638, x: 0, y: 0 },
  beats: [{ do: (d) => d.shoot('first-run-setup', 2500) }],
};
