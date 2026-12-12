# Introduction

Power Interview AI is a privacy-first AI interview coach that works in two stages: you rehearse against a spoken mock interview it runs itself, then it sits the real interview with you. It is a desktop application on your machine, combining an AI interviewer with a scored report, real-time transcription, intelligent AI suggestions, and smart meeting export for Google Meet, Zoom, Microsoft Teams, and more - all designed to keep your data under your control.

![Power Interview AI during a sample live session](/media/docs/app/overview.jpg)

---

## What It Does

**Before the interview**, it runs a mock one. An AI interviewer speaks its questions out loud, listens while you answer into your microphone, presses with a follow-up when an answer leaves something open, and hands back a scored report on every answer you gave - including a stronger version of each one.

**During the interview**, it listens to the conversation, transcribes it in real time, and surfaces contextual suggestions so you can respond with clarity. For technical roles, it can analyze coding problems on your screen and generate a solution. For behavioral rounds, it draws on your profile - your name, CV, and the job description - to generate personalized, natural-sounding responses.

Both stages read the same profile, so the questions you rehearse against and the answers you are prompted with are about the role you are actually interviewing for.

The model is provided for you - there is nothing to connect or configure. New accounts start on the Lite model for their free 15 minutes, and a subscription moves you to the Max model with unlimited interview time and no practical rate limit.

---

## Core Features

### Mock Interview

- A full practice interview inside the app: the AI interviewer **speaks its questions**, listens to your spoken answers, and scores them
- Choose a seniority (junior to staff), a difficulty and a length of 3, 5, 8 or 12 questions; the role comes from the job context already on your account
- Behavioural, technical, situational and closing questions, with up to two follow-ups on an answer that leaves something open
- Ends in a scored report: an overall score with strengths and gaps, then every question scored on its own with a justification and a stronger version of your answer, exportable to `.docx` or Markdown
- Runs in all 97 interview languages, and speaks its questions in 44 of them; where a language has no voice the interviewer writes its questions instead
- See the [Mock Interview](/docs/mock-interview) guide for the full walkthrough

### Real-Time Transcription

- **Dual-Channel**: Your microphone captures your voice; system audio loopback captures the interviewer automatically
- Streams transcription live via WebSocket with low latency
- The interviewer's words appear on screen as chat bubbles, with the suggested answer beside each question
- Both sides are kept for the saved report, where each line carries the speaker (your name or "Interviewer") and a timestamp
- The view follows new answers until you scroll up, and a button takes you back to the newest
- Change your microphone **mid-interview** without stopping the session - the swap is instant, with no gap in the transcript and nothing to reconnect

### Interview Language

- **97 languages**, searchable from the control bar
- One setting drives all three: the speech model that transcribes the call, the language your suggestions come back in, and the language of your exported report
- Changeable **mid-interview** - suggestions follow immediately, transcription reconnects on the new language
- Arabic, Hebrew, Persian, Urdu and the other right-to-left scripts render right-to-left throughout, including mixed-script technical answers

### AI Reply Suggestions

- Generates interview answers personalized to your CV and job description
- Streams suggestions in real time as the conversation progresses
- Considers the full conversation context, not just the last question
- Produces human-like responses based on your profile
- **Hint-only** by default: a headline plus keyword bullets for a quick glance mid-interview, switchable to full sentences at any time

### AI Code Suggestions

- Captures one or multiple screenshots of your screen (up to 6 per request) to read the problem; earlier screenshots from the session go along too, up to 12 images in all
- Sends the screenshots to an AI model that generates a suggested solution
- Displays the result with syntax highlighting inside the app
- All triggered without ever switching focus away from your interview window

### Stealth Mode

- By default, the app window is excluded from screen capture to protect the personal details it shows. You can allow capture in Configuration, and the setting applies in stealth mode too. On macOS some newer recorders and meeting apps can still capture the window
- Some employers and assessment platforms do not allow AI assistance. Check the rules for each interview and use live help only where it is permitted
- Available while a live interview runs, stealth mode makes the window a click-through overlay with no taskbar button, so your keyboard and mouse stay locked on your coding challenge or video call
- The control bar gives way to a slim status line with the running state, your plan or free time left, the suggestion style and the hotkeys
- A hotkey cycles the window through four opacity levels (95, 75, 55 and 35%), so you can glance at suggestions without switching focus
- Entire workflow controllable by keyboard shortcuts - no mouse required, no lost focus

### Smart Meeting Notes & Export

- When you stop a session, save a complete AI-generated report as a Word document (`.docx`) or Markdown
- Report includes a summary, key strengths and weaknesses, areas for improvement, recommended post-interview actions, the timestamped transcript with speaker labels, and the reply suggestions
- Works across Google Meet, Zoom, Microsoft Teams, and other meeting platforms, so you can capture notes for both individuals and enterprise workflows

### Plans & Payments

- 15 free minutes for every new account, on the Lite model with every feature, spent by the minute across live and mock sessions
- A subscription - $25 a month, $60 a quarter or $180 a year - makes every session unlimited on the Max model
- Passes are prepaid in cryptocurrency and never renew on their own
- Your plan and its end date, or your free time left, are shown live inside the app
- Subscribe from the app's **Subscription** page, which opens checkout in your [account](/account/billing) on the website, where your payment history and payment status are kept

### Global Hotkeys

The controls you need during an interview work from any window via keyboard shortcuts:

| Action                                      | Windows                         | macOS         |
| ------------------------------------------- | ------------------------------- | ------------- |
| Stop the session & exit stealth             | `Ctrl+Shift+Q`                  | `⌃⌥Q`         |
| Toggle stealth mode                         | `Ctrl+Shift+M`                  | `⌃⌥M`         |
| Cycle stealth opacity                       | `Ctrl+Shift+N`                  | `⌃⌥N`         |
| Switch hint-only / full-sentence            | `Ctrl+Shift+F7`                 | `⌃⌥F7`        |
| Place window (numpad layout)                | `Ctrl+Shift+1` – `Ctrl+Shift+9` | `⌃⌥1` – `⌃⌥9` |
| Move window                                 | `Ctrl+Alt+Shift+Arrow`          | `⌃⌥⇧Arrow`    |
| Resize window                               | `Ctrl+Win+Shift+Arrow`          | `⌃⌥⌘Arrow`    |
| Zoom in/out or reset zoom                   | `Ctrl+Shift+[=, -, 0]`          | `⌃⌥[=, -, 0]` |
| Scroll live suggestions panel (down/up/end) | `Ctrl+Shift+[J, K, L]`          | `⌃⌥[J, K, L]` |
| Scroll triggered suggestions panel          | `Ctrl+Shift+[U, I, O]`          | `⌃⌥[U, I, O]` |
| Capture screen                              | `Ctrl+Shift+F9`                 | `⌃⌥F9`        |
| Clear captures                              | `Ctrl+Shift+F10`                | `⌃⌥F10`       |
| Ask for a suggestion                        | `Ctrl+Shift+F11`                | `⌃⌥F11`       |
| Capture if none is waiting, then ask        | `Ctrl+Shift+F12`                | `⌃⌥F12`       |

On macOS the base modifier is **Control+Option** (`⌃⌥`) rather than `Ctrl+Shift`, because `Ctrl+Shift` combinations collide with system shortcuts there. `⇧` is Shift and `⌘` is Command.

---

## How It Is Built

Power Interview AI consists of three layers, two on your machine and one in the cloud:

| Layer            | Technology                    | Purpose                                         |
| ---------------- | ----------------------------- | ----------------------------------------------- |
| Desktop UI       | Electron + React + TypeScript | User interface and configuration                |
| Desktop Runtime  | Electron                      | UI, local audio capture, and system integration |
| Backend Services | Cloud (separate)              | AI/LLM inference and ASR processing             |

The desktop client communicates with the cloud services over secure channels. While a session runs, audio is streamed to the backend for transcription, the transcript goes with each suggestion request, and screenshots are sent only when you trigger a code suggestion. Audio and transcripts are not stored on our servers; screenshots are held temporarily and deleted automatically within six hours. Your interview configuration (full name, profile/CV, context) is stored with your account so it is available on every device you sign in to.

---

## Privacy at a Glance

- Your interview configuration (full name, profile/CV, and context) is saved to your account, so signing in on another device restores it
- Session tokens and device settings (audio device, window layout, scroll preferences) are stored on your machine by Electron Store, in your user profile folder
- Audio and transcripts are not stored on our servers, and screenshots are deleted from them within six hours

---

## What You Need

Before getting started, ensure you have the following:

- A Power Interview AI account (sign up in the application or on the website)
- A Windows 10/11 PC or a Mac on macOS 14.4 or later (Apple Silicon or Intel)
- A working microphone, and headphones so it does not pick up the interviewer
