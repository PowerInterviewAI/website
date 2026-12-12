import { account, css, home, named, text } from './sample.mjs';

const card = `document.querySelector('form').closest('[data-slot=card]') ?? document.querySelector('form').parentElement`;
const near = { zoom: 1.5, ring: false, pad: 20 };
export default {
  id: '01-your-account',
  title: 'Your account',
  signedOut: true,
  account,
  ping: {
    subscribed: false,
    free_credits: 150,
    subscription_plan: null,
    subscription_expires_at: null,
    provided_llm_model: 'lite',
  },
  card: {
    label: 'Tutorial 1',
    title: 'Your first two minutes',
    note: 'Create your account, sign in, and never get locked out.',
    clip: 'h_hello',
  },
  intro:
    'Hi, and welcome! Two minutes from now, you will be signed in, with fifteen free minutes ready to use. No credit card. Let us get you started.',
  music: { file: 'sunny_3.flac' },
  recapTitle: 'You are in!',
  recap: [
    'New accounts start with 15 free minutes',
    'Remember me keeps your sign-in on this computer',
    'Forgot your password? Reset it right in the app',
  ],
  outro:
    'That is it, you are in. Next, let us make the app know you, so every answer sounds like yours.',
  next: 'Next: set up the app around you',
  before: async (d) => {
    await d.waitFor(`document.querySelector('#login-email')`);
    d.backend.account.onboarding_completed = true;
  },
  beats: [
    {
      section: 'Create an account',
      say: 'New here? Choose Create one, under the sign in form.',
      at: 'Create one',
      do: async (d) => {
        await d.click(text('/^Don.t have an account/'));
        await d.waitFor(`document.querySelector('#signup-email')`);
        await d.sleep(400);
        await d.focus(card, near);
      },
    },
    {
      say: 'Type your email address, and ask for a code.',
      do: async (d) => {
        await d.type(css('#signup-email'), 'emma@example.com');
        await d.click(named('/^Send code/'));
        await d.waitFor(`document.querySelector('#signup-code')`);
      },
    },
    {
      say: 'The code lands in your inbox in a few seconds. Paste it here, and verify.',
      do: async (d) => {
        await d.type(css('#signup-code'), '482 913'.replace(' ', ''), { pace: 90 });
        await d.click(named('/^Verify/'));
        await d.waitFor(`document.querySelector('#signup-username')`);
      },
    },
    {
      say: 'Then pick a name and a password. At least eight characters, typed twice.',
      do: async (d) => {
        await d.type(css('#signup-username'), 'Emma Sato');
        await d.type(css('#signup-password'), 'correct-horse-9');
        await d.type(css('#signup-password-confirm'), 'correct-horse-9');
      },
    },
    {
      say: 'And that is your account. It comes with fifteen free minutes, for practice or for a real call.',
      do: async (d) => {
        await d.click(named('/^Create account/'));
        await d.focus(null);
        await d.waitFor(`document.querySelector('#login-email')`);
      },
      hold: 900,
    },
    {
      section: 'Sign in',
      focus: card,
      lens: near,
      say: 'Now sign in. The eye shows what you typed, so a typo never slows you down.',
      do: async (d) => {
        await d.type(css('#login-email'), 'emma@example.com');
        await d.type(css('#login-password'), 'correct-horse-7');
        await d.click(named('/Show password/'));
        await d.sleep(900);
        await d.click(named('/Hide password/'));
      },
    },
    {
      say: 'Wrong password? The app tells you plainly, and you just try again.',
      do: async (d) => {
        d.backend.authFailure = { status: 401, detail: 'Incorrect email or password' };
        await d.click(named('/^Sign in$/', 0, 'button'));
      },
      hold: 900,
    },
    {
      focus: css('#remember-me'),
      lens: { zoom: 1.5, pad: 16 },
      say: 'Tick Remember me, and this computer keeps your sign-in, safely encrypted. Next time, it is one click.',
      at: 'Tick',
      do: (d) => d.click(css('#remember-me')),
    },
    {
      focus: null,
      say: 'And you are in! This is home, where every interview starts.',
      pre: async (d) => {
        await d.focus(null);
        await d.type(css('#login-password'), 'correct-horse-9', { replace: true });
        await d.click(named('/^Sign in$/', 0, 'button'));
        await home(d);
      },
      hold: 1200,
    },
    {
      section: 'Forgot your password?',
      pre: (d) =>
        d.cut(async () => {
          await d.js(`window.electronAPI.auth.logout()`);
          await d.waitFor(`document.querySelector('#login-email')`);
          await d.sleep(700);
        }),
      say: 'Locked out the night before an interview? Do not worry. Choose Forgot your password, and enter your email.',
      at: 'Choose',
      do: async (d) => {
        await d.click(text('/^Forgot your password/'));
        await d.waitFor(`document.querySelector('#reset-email')`);
        await d.focus(card, near);
        await d.type(css('#reset-email'), 'emma@example.com');
        await d.click(named('/^Send reset code/'));
        await d.waitFor(`document.querySelector('#reset-code')`);
      },
    },
    {
      say: 'Paste the code from the email, choose a new password, and you are back in.',
      do: async (d) => {
        await d.type(css('#reset-code'), '705318', { pace: 90 });
        await d.click(named('/^Verify/'));
        await d.waitFor(`document.querySelector('#reset-password')`);
        await d.type(css('#reset-password'), 'blue-river-42');
        await d.type(css('#reset-password-confirm'), 'blue-river-42');
        await d.click(named('/^Set new password/'));
      },
      hold: 1600,
    },
  ],
};
