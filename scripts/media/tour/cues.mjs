// Which moments of which recordings the tour shows: [seconds into the shot, seconds into the recording].
const first = (events, test) => events.find(test)?.t ?? 0;
const said = (events, words) =>
  first(events, (e) => (e.type === 'say' || e.type === 'voice') && e.text.includes(words));
export const cues = {
  '07-mock-interview': (e) => {
    const ask = said(e, 'changed your mind because'),
      score = said(e, 'Eighty-four'),
      better = said(e, 'the best part');
    return {
      mockAsk: {
        map: [
          [0, ask],
          [5.3, ask + 5.3],
        ],
      },
      mockScore: {
        map: [
          [0, score - 0.2],
          [2.2, score + 0.6],
          [2.3, better + 3.6],
          [5, better + 6.3],
        ],
      },
    };
  },
  '03-live-interview': (e) => {
    const ask = said(e, 'Thanks for joining');
    return {
      liveAsk: {
        map: [
          [0, ask],
          [13, ask + 13],
        ],
      },
    };
  },
  '05-coding-round-stealth': (e) => {
    const t = first(e, (x) => x.type === 'keys' && x.keys.at(-1) === 'F11');
    return {
      code: {
        map: [
          [0, t - 0.2],
          [5.5, t + 7],
        ],
      },
    };
  },
};
