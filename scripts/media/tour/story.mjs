// The 90 second tour: one evening, one morning, one interview. Times are seconds in the film and
// are cut to the music, whose drop is at 26.8 and whose pause before the ending is at 73.7.
const BEAT = 0.5106;
export const music = { file: 'tour_9.flac', level: 0.1, duck: 8, fade: 1.2 };
export const DROP = 26.8,
  PAUSE = 73.65,
  END = 75.6,
  LENGTH = 89;
const b = (n) => DROP + n * BEAT;

/** Narration. `say` is spoken, `show` is the caption when it should read differently; *stars* mark the key words. */
export const lines = [
  {
    t: 0.9,
    say: 'Eleven at night. Her interview is tomorrow.',
    show: 'Eleven at night. Her interview is *tomorrow*.',
  },
  {
    t: 5.1,
    say: 'She knows her story. But the moment she says it out loud, it all falls apart.',
    show: 'She knows her story. But out loud, it *falls apart*.',
  },
  {
    t: 10.7,
    say: 'So tonight, she practises for real.',
    show: 'So tonight, she practises *for real*.',
  },
  {
    t: 13.9,
    say: 'Power Interview AI asks the tough questions, and listens.',
    show: 'It asks the tough questions, and *listens*.',
  },
  {
    t: 19.9,
    say: 'Then it scores her, and shows her a stronger answer. Her story, only better.',
    show: 'Her story, *only better*.',
  },
  { t: b(1.2), say: 'The next morning? She is ready.', show: 'The next morning? She is *ready*.' },
  {
    t: b(16),
    who: 'interviewer',
    say: 'Tell me about a product decision that changed the numbers.',
  },
  {
    t: b(24),
    say: 'When AI tools are welcome, she is never alone. The question lands, and the right words are already there.',
    show: 'The question lands. The *right words* are already there.',
  },
  {
    t: b(41),
    say: 'Leo has a coding round to practise. One key takes a screenshot.',
    show: 'Leo has a coding round to practise. *One key*.',
  },
  {
    t: b(49),
    say: 'And there it is: the idea, the code, and what to say out loud.',
    show: 'The idea. The code. *What to say*.',
  },
  {
    t: b(59.5),
    say: 'Any role. It knows your CV, and the job you want.',
    show: 'Any role. It knows *your CV*, and the job you want.',
  },
  { t: b(70.5), say: 'In ninety-seven languages.', show: '*97* interview languages' },
  {
    t: b(78),
    say: 'Because the best feeling is not getting through it. It is knowing you are ready.',
    show: 'The best feeling? *Knowing you are ready*.',
  },
  {
    t: 77.2,
    say: 'Power Interview AI. Try it free, with fifteen minutes on us. Then go and get that job!',
    show: null,
  },
];
/** Pictures. `clip` fills the frame; `app` floats a recorded window over it,
 *  and `call` or `desk` put a call or a page on screen behind that window. */
export const shots = [
  { t: 0, clip: 'h_night', night: true, zoom: [1.08, 1.0], clock: '23:04' },
  { t: 5.0, clip: 'h_mirror', night: true, zoom: [1.0, 1.1] },
  { t: 10.6, clip: 'h_practice', zoom: [1.1, 1.03] },
  {
    t: 13.9,
    clip: 'h_practice',
    from: 2.4,
    back: true,
    app: { rec: '07-mock-interview', at: 'mockAsk', side: 'right' },
  },
  {
    t: 19.2,
    clip: 'h_report',
    from: 5.5, // runs backwards from here, so her smile grows with the score
    back: true,
    app: { rec: '07-mock-interview', at: 'mockScore', side: 'right' },
    score: [62, 84],
  },
  { t: 24.2, clip: 'h_report', zoom: [1.04, 1.16] },
  { t: DROP, clip: 'h_walk', zoom: [1.12, 1.0], big: 'Next\nmorning', at: [0.82, 0.3] },
  { t: b(8), clip: 'h_call', zoom: [1.0, 1.06], fx: 0.5 },
  {
    t: b(15.5),
    call: true,
    app: {
      rec: '03-live-interview',
      at: 'liveAsk',
      side: 'left',
      x: 51,
      y: 112,
      width: 1100,
      opacity: 0.75,
    },
  },
  { t: b(40), clip: 'm_code', zoom: [1.06, 1.0] },
  {
    t: b(48.5),
    desk: 'code-top2',
    app: {
      rec: '05-coding-round-stealth',
      at: 'code',
      side: 'left',
      x: 14,
      y: 225,
      width: 1008,
      opacity: 0.75,
    },
  },
  { t: b(58.5), clip: 'r_developer', tag: 'Developer' },
  { t: b(60.5), clip: 'r_nurse', tag: 'Nurse' },
  { t: b(62.5), clip: 'r_teacher', tag: 'Teacher' },
  { t: b(64.5), clip: 'r_sales', tag: 'Sales' },
  { t: b(66.5), clip: 'r_finance', tag: 'Finance' },
  { t: b(69.5), words: true },
  { t: b(77), clip: 'h_win', zoom: [1.0, 1.08] },
  { t: b(85), clip: 'm_win', zoom: [1.05, 1.0] },
  { t: PAUSE, black: true, big: 'Walk in ready.' },
  { t: END, end: true, clip: 'h_hello' },
];
export const hellos = [
  'Hello',
  'こんにちは',
  'Hola',
  'Bonjour',
  'Hallo',
  '안녕하세요',
  'Olá',
  '你好',
  'Привет',
  'नमस्ते',
  'Ciao',
  'مرحبا',
  'Merhaba',
  'Hej',
  'Xin chào',
  'Dzień dobry',
  'Γεια σας',
  'שלום',
  'Selamat pagi',
  'Ahoj',
  'สวัสดี',
  'Salut',
  'Hei',
  'Kamusta',
];
export const effects = [
  { t: DROP - 0.6, kind: 'whoosh' },
  { t: 13.8, kind: 'whoosh' },
  { t: 19.1, kind: 'whoosh' },
  { t: b(15.4), kind: 'whoosh' },
  { t: b(48.2), kind: 'shutter' },
  { t: 22.4, kind: 'section' },
  { t: END, kind: 'done' },
];
