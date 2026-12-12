// A silent loop for the website: two questions on a call, answered beside it.
import { CALL } from './03-live-interview.mjs';
import { LIVE, account, home, liveAnswer, startLive } from './sample.mjs';

export default {
  id: 'demo-live',
  title: 'Live interview',
  silent: true,
  account,
  call: LIVE,
  answer: liveAnswer,
  ...CALL,
  zoom: 1.1,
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
      do: async (d) => {
        await d.line('q1');
        await d.answered();
      },
      hold: 2600,
    },
    {
      do: async (d) => {
        await d.line('q2');
        await d.answered();
      },
      hold: 3200,
    },
  ],
};
