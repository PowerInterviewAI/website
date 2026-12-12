# Mock Interview

A mock interview is a full practice session inside the app: an AI interviewer speaks its questions, listens to your spoken answers, and scores them.

It uses the same profile and job context your live sessions do, so the questions are about the role you are actually interviewing for and the scoring is about the experience you actually have.

This is the half of the app to reach for first: you can run a session tonight, whereas the [live assistant](/docs/live-interview) only earns its keep once a real interview is booked.

![Video tutorial: a mock interview from setup to the scored report](/media/tutorials/07-mock-interview.mp4)

---

## Before You Start

| Requirement  | Where it lives                    | Why                                                                |
| ------------ | --------------------------------- | ------------------------------------------------------------------ |
| Full name    | **Account**                       | The interviewer addresses you by name.                             |
| Profile / CV | **Account**                       | Questions and scoring are both grounded in it.                     |
| Job context  | **Account**                       | Stands in for the role, which the setup dialog no longer asks for. |
| Microphone   | **Configuration**                 | Your answers are transcribed from it.                              |
| Plan         | The free trial, or a subscription | See [What a Session Costs](#what-a-session-costs).                 |

If your name or profile is missing, the app says so and sends you to **Account** rather than starting a session you would have to abandon.

**Wear headphones.** A mock interview never captures system audio, so the risk on speakers is not the echo a live session has to deal with - it is the tail of the spoken question arriving at the start of the answer your microphone is transcribing. The app shows a headphone notice before every session for exactly this, after asking whether your job context is up to date.

---

## Starting a Session

Choose **Start mock interview** on the home screen. The setup dialog asks for three things:

| Setting        | Options                           | Notes                                                                                  |
| -------------- | --------------------------------- | -------------------------------------------------------------------------------------- |
| **Seniority**  | Junior, Mid-level, Senior, Staff+ | Sets how deep the questions go and how much the answers are expected to carry.         |
| **Difficulty** | Warm-up, Standard, Hard           | Independent of seniority - a hard junior interview is a real thing.                    |
| **Questions**  | 3, 5, 8 or 12                     | Each length shows roughly how long it runs; the dialog says how far your balance goes. |

The interview language is the same setting the live assistant uses, edited in the same place - change it here and the live assistant follows, and the other way round.

The role is deliberately not asked for. Your account's job context already names it, and a second copy collected here would be one more thing to keep in sync.

---

![Mock interview setup dialog](/media/docs/mock/setup.png)

## How a Session Runs

![A sample mock interview waiting for the candidate to finish answering](/media/docs/mock/session.png)

Every question follows the same loop:

1. **The interviewer thinks.** The next question is written from your profile, the job context, the difficulty you chose and everything asked so far, so no two runs are the same.
2. **It speaks.** The question is read aloud and appears on screen at the same moment. Your microphone is muted while it plays, plus a short tail for room reverb.
3. **You answer out loud.** The level ring tracks your voice and your words appear as you speak. Press **Done answering** when you have finished, or simply stop talking - a pause of about eight seconds submits the answer for you, and the status line counts down before it does.
4. **It scores the turn and decides.** Either the next question, or a follow-up on this one.

Questions come in four kinds - **behavioural**, **technical**, **situational** and a **closing** question that ends the interview - and a question whose answer left something open can draw up to **two follow-ups**. That is the part worth practising: a follow-up is the interviewer telling you the first answer was not finished.

### Controls during a session

| Control                        | What it does                                                                                                                                                                                                                                                                                                                                |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Done answering**             | Submits the answer and moves the interview on. Available while it is listening.                                                                                                                                                                                                                                                             |
| **Live suggestions** (bulb)    | Shows what the live assistant would have answered, in a panel beside the question. It appears shortly after the question has been asked in full, and only for the question on screen. **On by default**, and also set in Configuration and the first-run setup. Turn it off for a run where composing your own answer unaided is the point. |
| **Hint-only / Full sentences** | Switches how those suggestions read. The live assistant uses the same setting.                                                                                                                                                                                                                                                              |
| **End interview**              | Asks you to confirm, then ends the session. Whatever was answered is still scored; the rest is dropped.                                                                                                                                                                                                                                     |
| **I'm ready**                  | Appears only for a question the interviewer wrote instead of speaking (see [Languages](#languages)). Your answer is recorded from when you press it, so you can read the question first.                                                                                                                                                    |

A question met with a full minute of silence is recorded as skipped and scored as one, the way it would be in a real interview. There is no skip button and no repeat button, for the same reason.

These shortcuts work during a mock interview, along with the window position, move and resize ones from the [live interview guide](/docs/live-interview):

| Action                              | Windows                | macOS         |
| ----------------------------------- | ---------------------- | ------------- |
| End the interview (asks first)      | `Ctrl+Shift+Q`         | `⌃⌥Q`         |
| Switch hint-only / full-sentence    | `Ctrl+Shift+F7`        | `⌃⌥F7`        |
| Scroll the suggestion (down/up/end) | `Ctrl+Shift+[J, K, L]` | `⌃⌥[J, K, L]` |
| Zoom in/out or reset zoom           | `Ctrl+Shift+[=, -, 0]` | `⌃⌥[=, -, 0]` |

Stealth mode and screenshots are not available during a mock interview - they exist for a live call, and there is no call here. Navigation is locked while the session runs: use **End interview** to leave.

---

## The Report

![Sample report with an overall score, strengths, gaps, and per-question feedback](/media/docs/mock/report.png)

When the closing question is answered, the session is scored as a whole and the report replaces the interview screen.

- **Overall score**, with a plain verdict against it: excellent, strong, developing, or needs work.
- **Strengths** and **gaps**, drawn from the session rather than from your CV.
- **Every question, scored on its own** - your answer as transcribed, the score, why it landed where it did, and a stronger version of the answer you gave.

Choose **Save as Word** (.docx) or **Save as Markdown** (.md) to keep it: the report is only in memory until you do, and the app asks before discarding one you have not saved. The report is written in the language you interviewed in, headings included, so it sits alongside the exports from your real calls.

From the report, **Practise again** starts another round with the same setup, and **Done** returns to the home screen.

---

## What a Session Costs

With a subscription ($25 a month, $60 a quarter, or $180 a year), mock interviews are **unlimited** - run as many and as long as you like.

On the free trial, a mock interview spends it by the minute like a live one, from the first question to the report:

| Length       | Usually runs |
| ------------ | ------------ |
| 3 questions  | 8 minutes    |
| 5 questions  | 13 minutes   |
| 8 questions  | 20 minutes   |
| 12 questions | 30 minutes   |

These are estimates: long answers and follow-ups make a session longer. The setup dialog shows the estimate and how many minutes your free time covers. The free 15 minutes cover one full 5-question session.

On the free trial you need at least a minute left to start. The app warns you when about five minutes and one minute are left, and if it runs out mid-interview the session ends there, keeps the answer you were giving, and still produces your report.

---

## Languages

A mock interview runs in any of the 97 interview languages, chosen with the same setting as a live session. The interviewer speaks its questions in 44 of them.

A language marked **text only** in the setup dialog has no voice available. The interviewer writes its questions instead of speaking them, the **I'm ready** control stands in for the end of the audio, and everything else - transcription, follow-ups, scoring, the report - is unchanged.

---

## Getting the Most Out of It

- **Answer out loud, in full.** A mock session is scored on what you said, not what you meant. Rehearsing in your head trains nothing the interview will ask for.
- **Treat a follow-up as the signal it is.** It means the answer left something open. Notice what you keep being asked twice.
- **Run the same setup twice.** The questions are generated fresh each time, so a second run at the same seniority and difficulty is new material, not a re-read.
- **Read the stronger answer, then say it back.** The gap between yours and it is the practice.
- **Turn live suggestions off for a run.** They are on by default; switch them off from the session bar when the exercise is producing your own answer rather than comparing it with the assistant's.

---

## Practising Without a Session

If you would rather rehearse without spending your free time, a general-purpose voice assistant will hold a passable interview. It has no access to your CV, no scoring and no report, but it is free and it makes you talk.

1. **Enter ChatGPT voice mode**

2. **Submit the following prompt**:

```
You are a senior technical interviewer hiring for a Senior FastAPI Backend Developer role.

Evaluate the candidate thoroughly on:
- Advanced FastAPI development
- Asynchronous programming (async/await, concurrency patterns)
- Agentic AI and AI agent architectures
- LLM integration and best practices

Be professional, conversational, and ask insightful follow-up questions.

Begin the interview by asking your first question.
```

3. It begins the interview simulation in voice mode.

Customise the prompt for the role or the skills you want to drill.
