# Live Interview

How to use Power Interview AI during a live interview: transcription, AI suggestions, coding help, stealth mode, window controls and saving your notes.

If the interview has not happened yet, start with the [Mock Interview](/docs/mock-interview) guide instead: rehearsing out loud is the step before this one.

---

## Starting a Session

1. Launch Power Interview AI.
2. Review configuration and settings to ensure your profile is complete and devices are set up correctly.
3. Click **Start live assistant** on the home screen to activate transcription and AI assistance. The app first asks whether your job context is up to date. If other apps could capture the window, it tells you that as well.

Once started, the app begins capturing audio from your configured microphone (your voice) and the system audio loopback (the interviewer's voice). Both channels are transcribed in real time. The interviewer's words appear as chat bubbles, with the suggested answer beside each question.

To stop the session at any time, click **Stop** on the control bar or press `Ctrl+Shift+Q` from any window (this also exits stealth mode if active). Both end the session, offer to save the interview and return to the home screen.

![Power Interview AI during a sample live session](/media/docs/app/overview.jpg)

On macOS it works the same way. Here it runs beside a page of interview notes:

![A sample live session on macOS, beside interview notes](/media/docs/macos/interview.jpg)

---

## Transcription

### How It Works

- Your voice is captured through the microphone you select.
- The interviewer's voice is captured automatically via system audio loopback (whatever this computer is playing, through headphones or speakers). No additional device configuration is needed.
- Both streams are sent to the transcription service and returned as live transcription.
- What the interviewer says appears on screen word by word, grouped into turns the way a chat groups messages. A question and its suggested answer stay together.
- Your own words are not shown during the call. They are in the saved report, where every line carries the speaker's name and a timestamp.

---

## Interview Language

Click the **language button** on the control bar to choose the language of your interview. The button shows the current code (`EN`, `ES`, `JA`) so you can read the setting without opening the menu.

![Interview language menu open on the control bar](/media/docs/app/language-menu.png)

One setting decides three things:

- Which speech model transcribes the call
- The language your reply suggestions come back in
- The language of your exported report, including the headings the summary writes for itself

### Available Languages

Ninety-seven languages: every language the speech model transcribes, including Cantonese and Traditional Chinese as separate entries. See the [full list of languages](/languages).

The language menu opens with a search box. Type part of the English name, the language's own name, or its code - "kurd", "粵語" and "ja" all work. Each entry shows its own name alongside the English one.

### Changing Language Mid-Interview

The picker stays live while a session is running, because an interview that switches language is exactly the case you cannot prepare for by restarting.

The two halves move at different speeds:

- **Suggestions** follow immediately - the next one is generated in the new language.
- **Transcription** carries its language as a connection setting, so both audio channels reconnect. Expect a second or two of gap, and whatever was being spoken at that moment may be lost.

The button shows a spinner while the reconnect is in progress. If transcription cannot reconnect, the button turns red and its tooltip says **"Suggestions only - transcription is still reconnecting"**: your answers are in the new language, but transcription has not followed yet. The app keeps retrying; if it does not come back, stopping and starting the assistant clears it, since the next session opens both channels on the stored language.

### Right-to-Left Languages

Arabic, Hebrew, Persian, Urdu and the other right-to-left scripts render right-to-left throughout the questions, suggestions, and exported report. Punctuation lands at the correct end of the sentence, and answers that mix scripts - a Hebrew explanation around a Latin product name, for example - keep their order. Code blocks stay left-to-right, since code is left-to-right in every language.

### The App's Own Interface

Buttons, menus and dialogs follow a separate **App language** setting: English, German, Spanish, French, Portuguese, Russian, Japanese, Korean or Simplified Chinese. It is the first step of the first-run setup and the first row in **Configuration**, and it is never derived from the interview language: a Russian speaker interviewing in English wants an English transcript and a Russian app.

---

## AI Reply Suggestions

Reply suggestions are generated based on the current transcript, your profile (name, CV), and the job context you configured.

### Getting a Suggestion

Suggestions are triggered automatically when the interviewer says something that needs an answer; filler such as "mm-hm" produces no card. The suggestion streams into the **Live Suggestions** panel word by word, beside the question it answers. A question asked while you are still talking waits until you pause.

![Video tutorial: a live interview session and every control on the bar](/media/tutorials/03-live-interview.mp4)

### Scrolling Suggestions

You can use the keyboard to scroll through reply suggestion content without leaving your video call window (J and K move down and up, L jumps to the end):

| Action        | Windows        | macOS |
| ------------- | -------------- | ----- |
| Scroll up     | `Ctrl+Shift+K` | `⌃⌥K` |
| Scroll down   | `Ctrl+Shift+J` | `⌃⌥J` |
| Scroll to end | `Ctrl+Shift+L` | `⌃⌥L` |

---

## AI Code Suggestions

For coding practice and technical interviews that allow AI tools, Power Interview AI can analyze your screen and suggest solutions. Many coding assessments prohibit outside help, so check the rules before you use it in a real interview.

### Workflow

1. When a coding problem appears on screen (in your browser, IDE, or shared screen), press `Ctrl+Shift+F9` to take a screenshot. For a problem that fits in one, `Ctrl+Shift+F12` takes it and asks in one step.
2. You can capture up to **6 screenshots** to provide more context (e.g., parts of the problem below the fold or in different tabs). Screenshots from your earlier submissions in the same session are sent along too, up to 12 images in all, so a follow-up question is answered with the original problem still in view.
3. Press `Ctrl+Shift+F11` to submit the screenshots for analysis (not needed if you used F12). With no screenshot waiting, the same key asks about the conversation instead.
4. The AI processes the images and streams a suggested solution with syntax-highlighted code into the **Triggered Suggestions** panel, with your newest question at the top.
5. To clear the captured screenshots (e.g., mistakes, or moving on to a new problem), press `Ctrl+Shift+F10`. This also clears the earlier screenshots that would otherwise be sent along.

![Video tutorial: a coding practice round in stealth mode with triggered suggestions](/media/tutorials/05-coding-round-stealth.mp4)

![Video tutorial: a triggered suggestion that describes an architecture diagram](/media/tutorials/06-diagram-triggered-suggestion.mp4)

### Scrolling Code Suggestions

The Triggered Suggestions panel has its own keys: U and I move down and up, O jumps to the end.

| Action        | Windows        | macOS |
| ------------- | -------------- | ----- |
| Scroll up     | `Ctrl+Shift+I` | `⌃⌥I` |
| Scroll down   | `Ctrl+Shift+U` | `⌃⌥U` |
| Scroll to end | `Ctrl+Shift+O` | `⌃⌥O` |

---

## Stealth Mode

By default, the app window is excluded from screen capture to protect the personal details it shows. You can allow capture by turning off **Hide window from screen capture** in Configuration, and the setting applies in stealth mode too. On macOS the protection is limited: newer recorders and some meeting apps can still capture the window. This setting does not change an employer's rules: use live help only where AI assistance is permitted.

Stealth mode is about **focus control**. It is available once a live interview is running. When active, the window becomes a click-through overlay that will not steal focus from your coding challenge, IDE, or video call, and its taskbar button (the Dock icon on macOS) is hidden. You stay in full control of your keyboard and mouse at all times.

### Activating Stealth Mode

Click the stealth button on the control bar or press `Ctrl+Shift+M` to enter stealth mode. The same shortcut brings the window back, since the control bar is hidden while stealth is on. Stealth also ends with the session.

While it is active, the suggestions stay on screen and the control bar gives way to a slim status line: the running state, your plan or free time left, the suggestion style, the connection, whether the window can be captured, and **Show Hotkeys**.

![Stealth mode on macOS: the suggestions float over a browser window that keeps the focus](/media/docs/macos/stealth.jpg)

### Opacity

Press `Ctrl+Shift+N` to cycle the window's opacity in stealth mode through 80, 60, 40 and 20%, letting you glance at suggestions through a semi-transparent window without switching focus away from your active window. Outside stealth, the opacity during a live interview is set from the control bar or in **Configuration**, from 20% to fully opaque in steps of 20% (80% by default).

### Hint-only and Full-sentence Suggestions

Suggestions arrive as **hint-only** by default: a headline plus keyword bullets you can read at a glance. Press `Ctrl+Shift+F7` (or click the toggle on the control bar) to switch to **full sentences**, the answer written out as you would say it. This works in stealth mode too. Suggestions already on screen keep the style they were generated in.

---

## Window Management

In stealth mode the window ignores the mouse, so moving, resizing and zooming it all have keyboard shortcuts. They work outside stealth too.

### Positioning the Window

Use a numpad-style layout to snap the window to any screen position:

![Window positioning grid - numpad layout for screen zones](/media/docs/diagrams/window-positioning.svg)

### Fine-Tuning Position and Size

| Action        | Windows                | macOS      |
| ------------- | ---------------------- | ---------- |
| Move window   | `Ctrl+Alt+Shift+Arrow` | `⌃⌥⇧Arrow` |
| Resize window | `Ctrl+Win+Shift+Arrow` | `⌃⌥⌘Arrow` |

---

## Profile & Settings

Open **Account** from the navigation rail for your profile, and **Configuration** for app settings.

### Your Profile

| Field        | Description                                                          |
| ------------ | -------------------------------------------------------------------- |
| Full Name    | Your name (required) - used as the speaker label and in AI responses |
| Profile / CV | Your resume, bio, or portfolio content (required)                    |
| Context      | Job description or role requirements for the interview (recommended) |

![Account page - name, CV, and job context fields](/media/docs/app/account.png)

This is your interview configuration, not general account info (like your email or subscription) - it's saved under your account so signing in on another device restores the same full name, profile, and context automatically.

### Device Settings

| Setting            | Where to configure           | Description                                             |
| ------------------ | ---------------------------- | ------------------------------------------------------- |
| Microphone         | Audio Options (mic icon)     | The microphone you speak into                           |
| Interview language | Language button (`EN`, `ES`) | Transcription, suggestion, and exported report language |

Both can be changed **while a session is running**. The microphone swap is instant and leaves the transcript unbroken; the language switch reconnects transcription and costs a second or two. See [Interview Language](#interview-language) for what happens on each half.

If a microphone you pick cannot be opened - unplugged, held by another app, or refused by permissions - the session stays on the one it was already using, and the control bar flags the device that failed rather than leaving you to work it out from silence.

### Navigation

The **navigation rail** on the left of the window holds:

- **Home** - start a mock interview or the live assistant
- **Account** - your profile, plus a link to change your password and see your payments on the website
- **Configuration** - app language, microphone, interview language, suggestion style and window settings
- **Subscription** - your plan and the passes you can buy
- **Documentation** - in-app help
- **Theme** - light, dark or match system
- **Your initial** - the account menu, with the app language and **Sign out**

Press `Cmd/Ctrl+K` anywhere in the app to search for an action, page or setting. None of these are available while an interview is running.

---

## Saving the Interview

The transcript and suggestions are kept only in memory until you save them. When you press **Stop**, the app offers to save the interview; it asks the same before anything would discard it: starting a new session, signing out, closing the app, installing an update or opening your account on the website. Choose **Save as Word** (.docx) or **Save as Markdown** (.md), each containing:

- An AI-generated summary of the interview, with strengths, weaknesses, areas for improvement and recommended next actions
- Full timestamped transcript with speaker labels
- The finished live suggestions with the questions they answer (triggered suggestions are not included)

You then choose where to save the file. **Discard and go home** drops the interview instead.

![Pressing Stop asks whether to save the interview as Word or Markdown](/media/docs/app/save-dialog.png)

![Example report generated in Word](/media/docs/export/example.png)

[Export Example - generated interview report in Word](/media/docs/export/example.docx)

---

## Plans & Payments

Every account starts with 15 free minutes on the Lite model. With a subscription the assistant is unlimited, on the Max model. Your plan and its end date, or the free time you have left, are shown live in the titlebar, and in the status bar while in stealth mode.

On the free trial, a session needs at least a minute of free time to start. The app warns you when about five minutes and one minute are left, and when it runs out the session stops and offers to save the interview (in stealth mode it only stops, and the app asks when you next start a session). A [mock interview](/docs/mock-interview) spends the free time the same way.

To subscribe:

1. Open **Subscription** from the app's navigation rail.
2. Choose **Monthly** ($25), **Quarterly** ($60, $20 a month) or **Annual** ($180, $15 a month). Checkout opens in your account on the website, where you confirm your account to continue.
3. Complete payment in cryptocurrency, and the subscription is applied automatically. Passes never renew on their own; buying another while one is running adds its time after the current end date.

Your payment history, any payment still in progress and your password are in your [account](/account) on the website, which you can also open in any browser by signing in.

---

## Complete Hotkey Reference

On macOS the base modifier is **Control+Option** (`⌃⌥`) rather than `Ctrl+Shift`, because `Ctrl+Shift` combinations collide with system shortcuts there. `⇧` is Shift and `⌘` is Command. Every `Ctrl+Shift+…` shortcut mentioned elsewhere on this page follows the same mapping.

| Action                                      | Windows                         | macOS         |
| ------------------------------------------- | ------------------------------- | ------------- |
| Stop the session & exit stealth             | `Ctrl+Shift+Q`                  | `⌃⌥Q`         |
| Toggle stealth mode                         | `Ctrl+Shift+M`                  | `⌃⌥M`         |
| Cycle stealth opacity                       | `Ctrl+Shift+N`                  | `⌃⌥N`         |
| Switch hint-only / full-sentence            | `Ctrl+Shift+F7`                 | `⌃⌥F7`        |
| Position window (numpad)                    | `Ctrl+Shift+1` – `Ctrl+Shift+9` | `⌃⌥1` – `⌃⌥9` |
| Move window                                 | `Ctrl+Alt+Shift+Arrow`          | `⌃⌥⇧Arrow`    |
| Resize window                               | `Ctrl+Win+Shift+Arrow`          | `⌃⌥⌘Arrow`    |
| Zoom in/out or reset zoom                   | `Ctrl+Shift+[=, -, 0]`          | `⌃⌥[=, -, 0]` |
| Scroll live suggestions panel (down/up/end) | `Ctrl+Shift+[J, K, L]`          | `⌃⌥[J, K, L]` |
| Scroll triggered suggestions panel          | `Ctrl+Shift+[U, I, O]`          | `⌃⌥[U, I, O]` |
| Capture screen                              | `Ctrl+Shift+F9`                 | `⌃⌥F9`        |
| Clear captures                              | `Ctrl+Shift+F10`                | `⌃⌥F10`       |
| Ask for a suggestion                        | `Ctrl+Shift+F11`                | `⌃⌥F11`       |
| Capture if none is waiting, then ask        | `Ctrl+Shift+F12`                | `⌃⌥F12`       |
