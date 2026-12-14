# Troubleshooting

Fixes for common Power Interview AI problems: launch and sign-in errors, missing or delayed transcription, empty suggestions, blank screenshots and hotkeys.

---

## Installation & Startup

### Windows or macOS blocks the installer

- **"Windows protected your PC"**: The Windows installer is not code-signed yet. Click **More info**, then **Run anyway**.
- **"App is damaged" on macOS**: This affects releases older than v1.9.5. Download the [latest installer](/docs/installation) instead.

### The app does not launch after installation

**Possible causes and fixes:**

- **Missing runtime**: Ensure you are on a supported OS version (Windows 10/11 or macOS 14.4+).
- **Antivirus blocking**: Some antivirus programs quarantine desktop app binaries. Add the Power Interview AI installation folder to your antivirus exclusion list and try launching again.
- **Corrupted install**: Uninstall the app, delete any leftover files from `%AppData%\power-interview-ai`, and reinstall.

### The app opens but shows a blank white screen

This typically means the renderer process failed to load.

- Restart the app.
- Reinstall with the [latest installer](/docs/installation).
- Only if you run from source: check that the Vite dev server started on port 15173 before Electron tried to connect to it, and that you have Node.js 22.15 or later.

---

## macOS Permissions

### System Audio says the tone was not heard

When you click **Grant Access** beside System Audio, the app plays a short, quiet tone and listens for it. If it hears nothing, macOS is not letting the app hear the sound of this computer:

1. Open **System Settings → Privacy & Security → Screen & System Audio Recording** and turn on **Power Interview AI**.
2. Go back to the app and click **Check Again**.
3. If it is still not heard, quit the app, open it again and start the session once more.

You can start without it, but the interviewer may not be heard.

### Screen Recording stops working after updating the app on macOS

This affects updates from a release older than v1.9.5. Those builds were each signed independently, so macOS treats the updated app as a different app for permission purposes: the **Screen Recording** grant from the old version no longer applies to the new one, and the app will show a **Permissions Required** dialog with Screen Recording marked as denied.

![Permissions Required dialog showing Screen Recording access denied](/media/docs/macos/permission-issue.png)

Re-opening **System Settings** and toggling the existing entry back on is not enough: macOS still associates that entry with the old build. You need to remove the old entry and add the updated app fresh:

1. Open **System Settings → Privacy & Security → Screen & System Audio Recording**.
2. Select the existing **Power Interview AI** entry and click the **-** button to remove it.

   ![Removing the old Power Interview AI entry from Screen & System Audio Recording](/media/docs/macos/remove-old-app.png)

3. Click the **+** button to add the app again.

   ![Clicking the + button to add the app again](/media/docs/macos/add-new-app-1.png)

4. In the file picker, navigate to **Applications**, select **Power Interview AI**, and click **Open**.

   ![Selecting Power Interview AI from the Applications folder](/media/docs/macos/add-new-app-2.png)

5. Restart Power Interview AI. The Screen Recording permission should now show as granted.

---

## Authentication

### Cannot log in - "Incorrect email or password" error

- Verify your email and password are correct at [powerinterviewai.com](https://www.powerinterviewai.com/).
- If you recently changed or reset your password, use the new one. If you have forgotten it, use **Forgot your password?** on the sign-in screen.
- Check that your internet connection is active.

### Session expires immediately after login

- Changing or resetting your password, in the app or on the website, signs you out on every device. Sign in again with the new password.
- If it keeps happening, contact support using the links at the end of this page.

---

## Backend & Service Connectivity

### Cannot connect to the backend services

The app checks connectivity to backend services on startup and periodically during a session. If a service is unreachable, the relevant feature (transcription, AI suggestions) will not work.

**Steps to diagnose:**

1. Check your internet connection.
2. Visit [powerinterviewai.com](https://www.powerinterviewai.com/) in a browser to confirm the service is not under maintenance.
3. Check if a firewall or VPN is blocking outbound WebSocket connections (the app connects over HTTPS, port 443).
4. Disable your VPN temporarily and retry.

---

## Transcription

### No transcription appearing at all

1. Confirm the session is **running**: the control bar shows **Stop** and a green **Listening** indicator.
2. Open **Audio Options** from the control bar (microphone icon) and verify that the microphone you speak into is selected.

   ![Audio Options - verify the correct microphone is selected](/media/docs/app/audio-options.png)

3. Speak and watch the meter beside **Listening**: it should move with your voice. Your own words are not shown during a session, only in the saved report; what appears on screen is what the interviewer says.
4. Ensure the backend is reachable - transcription is processed on the backend. Try visiting [powerinterviewai.com](https://www.powerinterviewai.com/) to rule out a service outage.
5. Restart the session.

### Only your voice is being transcribed (not the interviewer's)

The waiting screen tells you when this happens: "We can hear you, but not the interviewer yet." The interviewer's voice is captured via system audio loopback - whatever this computer is playing is picked up automatically. If the interviewer's channel is silent:

1. Make sure the call is playing on this computer and through its default playback device, not on a phone or a secondary device.
2. Check your system volume mixer: the video call app's audio level should not be muted or at zero.
3. On macOS, check that **Power Interview AI** is turned on in **System Settings → Privacy & Security → Screen & System Audio Recording**.
4. Restart the session once you can hear the call.

### Transcription is inaccurate or garbled

- Move to a quieter environment or use a better microphone.
- Avoid speaking too quickly; natural pacing improves ASR accuracy significantly.
- Check whether background noise sources (fans, AC, keyboard) are being picked up by your microphone. Use a directional or noise-cancelling microphone.

### Transcription has significant delay

- A brief delay (1 to 3 seconds) is normal for streaming ASR. Longer delays indicate a network issue.
- Check your upload bandwidth. The transcription stream sends audio data continuously to the backend.
- If using a VPN, try disabling it or switching to a VPN server with lower latency.

### The language button is red and says "Suggestions only"

You changed the interview language mid-session, and only half of it applied: suggestions are being generated in the new language, but transcription has not reconnected on the new one yet. The app keeps retrying.

The setting itself is saved, so:

1. Give it a moment and check your connection.
2. If it does not come back, press **Stop**, save the interview if you want to keep it, and start the live assistant again. The next session opens both audio channels on the stored language, and the warning clears.

The setting is deliberately kept rather than rolled back on failure. Reverting it would leave you with no route to the language you picked.

### My transcript is in one language and my answers are in another

Same cause as above - see the previous entry. This is what the red language button is telling you, and stopping and restarting the assistant resolves it.

### I switched microphone mid-interview and nothing changed

If the device you picked could not be opened - unplugged, held by another application, or blocked by permissions - the session deliberately stays on the microphone it was already using rather than dropping to no audio at all. The control bar flags the device that failed, and the Audio Options dialog names it.

1. Check that the device is connected and not in use by another call app.
2. On macOS, confirm the app still has Microphone permission (see **macOS Permissions** above).
3. Pick the device again once it is free.

---

## AI Suggestions

### No reply suggestions are generated

- On Windows 10 or a Mac, check whether the interviewer is playing on speakers. Your microphone can hear them too, and the app can take their question for your own words and not answer it. Turn the volume down, or listen through headphones. On Windows 11 the app removes their voice from your microphone.
- A question asked while you are talking is answered once you pause. If you go on to answer it yourself, the suggestion is dropped.
- Press `Ctrl+Shift+F11` to ask for a suggestion yourself at any point.
- Confirm the backend is reachable (see [Cannot connect to the backend services](#cannot-connect-to-the-backend-services)).
- Ensure the session is active and transcription is running. Suggestions require conversation data.

### Suggestions are generic and not relevant to the interview

- Your **Profile** field may be too sparse. Add more detail about your experience, role history, and skills.
- Your **Context** field may not match the current interview. Update it with the actual job description before the interview starts.
- If you are interviewing for a technical role, include the specific tech stack in the context field.

### Suggestions are cut off mid-sentence

- This can happen when the session is stopped during streaming. Restart the session; the next interviewer question gets a new suggestion.
- A dropped connection keeps the text that arrived and shows the error under it. Check your connection, then press `Ctrl+Shift+F11` to ask again.

---

## Code Suggestions

### Screenshot capture produces a blank or black image

- Some applications use hardware acceleration that prevents software-level screen capture.
  - In Chrome/Edge: turn off graphics (hardware) acceleration in the browser's System settings and restart the browser.
  - For other apps: try taking a screenshot using your OS screenshot tool first to confirm the issue is application-specific.
- Ensure the target window is not minimized when you press `Ctrl+Shift+F9`.

### Code suggestion is incorrect or does not address the problem

- Capture additional screenshots that include edge cases, constraints, or sample I/O (`Ctrl+Shift+F9` for each).
- Clear the previous set of screenshots (`Ctrl+Shift+F10`) before capturing images for a new problem.
- Zoom into the relevant portion of the problem before capturing so the model receives higher-resolution text.

---

## Hotkeys

Shortcuts on this page are written in their Windows form. On macOS the base modifier is **Control+Option** (`⌃⌥`) instead of `Ctrl+Shift`, so `Ctrl+Shift+Q` is `⌃⌥Q`, and so on. See the [complete hotkey reference](/docs/live-interview) for both columns side by side.

### Hotkeys are not working

- Power Interview AI registers global hotkeys through Electron. Another application may already be using the same key combination.
  - Check for conflicting applications: screen recorders, game overlays, other productivity tools.
  - Quit potential conflicting apps and test whether the hotkeys register.
- Restart Power Interview AI to re-register the hotkeys.

### Pressing `Ctrl+Shift+Q` closes the browser tab instead of the assistant

- This shortcut only fires correctly when Power Interview AI has successfully registered its global hotkey. If it is not registered (due to a conflict), the OS or foreground app may interpret the key combination instead.
- Use the Stop button in the UI as a fallback.

---

## Window Management

### The app window went off-screen and cannot be found

Use the window positioning shortcuts to bring it back:

- `Ctrl+Shift+5` - Center of the screen
- `Ctrl+Shift+1` - Bottom-left corner

If the window is still not visible, or it was minimized in stealth mode (which has no taskbar button), launch Power Interview AI again: it does not start a second copy, it brings the existing window back.

---

## Data & Privacy

### I want to clear session data (transcripts and suggestions)

Transcripts and suggestions are kept only in memory, never written to disk unless you save them. Press **Stop** and choose **Discard and go home** in the save prompt, and they are cleared. Your profile, credentials, and configuration are not affected.

### I want to sign out and remove my account data

Open the account menu (your initial at the bottom of the navigation rail, or ☰ in the titlebar) and select **Sign out**. Local data such as session tokens and device settings are managed by Electron Store in your user profile folder (`%AppData%\power-interview-ai` on Windows, `~/Library/Application Support/power-interview-ai` on macOS). You can delete this folder manually after signing out to remove all locally stored data. Your interview configuration (full name, profile/CV, context) is stored with your account rather than in that folder, so it will be restored the next time you sign in.

### The app is logging me out automatically

A session expires after seven days without use, and changing or resetting your password signs out every device. Sign in again.

---

## Getting Further Help

If none of the above resolves your issue:

- **Email**: [support@powerinterviewai.com](mailto:support@powerinterviewai.com)
- **Discord**: [discord.gg/TJJp5azK7Z](https://discord.gg/TJJp5azK7Z)
- **Telegram**: [t.me/power_interview_ai](https://t.me/power_interview_ai)
- **GitHub Issues**: Open an issue at [github.com/PowerInterviewAI/client-app](https://github.com/PowerInterviewAI/client-app)

When reporting a bug, include:

- Your operating system and version
- Power Interview AI version (shown at the top of the in-app **Documentation** page)
- A description of what you expected vs. what happened
- Steps to reproduce the issue
