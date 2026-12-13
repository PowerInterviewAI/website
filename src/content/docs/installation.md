# Installation

Install Power Interview AI on Windows or macOS with the ready-made installer, then complete the first-run setup. The command line and source builds come last.

---

## Download the Installer (Recommended)

| Your computer                         | Needs                    | Download                                             |
| ------------------------------------- | ------------------------ | ---------------------------------------------------- |
| Windows                               | Windows 10 or 11, 64-bit | [Windows installer (.exe)]({{downloadWindows}})      |
| Mac with Apple Silicon (M1 and later) | macOS 14.4 or later      | [Apple Silicon installer (.dmg)]({{downloadMacArm}}) |
| Mac with an Intel processor           | macOS 14.4 or later      | [Intel installer (.dmg)]({{downloadMacIntel}})       |

Not sure which Mac you have? Open the Apple menu and choose **About This Mac**. If it lists a **Chip**, such as Apple M2, it is Apple Silicon. If it lists an Intel **Processor**, take the Intel installer.

### On Windows

1. Open the downloaded `.exe` file.
2. If you see **Windows protected your PC**, click **More info**, then **Run anyway**. The installer is not code-signed yet, so Windows does not recognize it.
3. Follow the installer, then open **Power Interview AI**.

![Running the Windows installer](/media/docs/install/windows.png)

### On macOS

1. Open the downloaded `.dmg` file.
2. Drag **Power Interview AI** into **Applications**.
3. Open it from **Applications**.

![Dragging Power Interview AI into the Applications folder](/media/docs/install/macos.png)

### Updates

The app updates itself, so you only do this once. Older versions are on the [releases page](https://github.com/PowerInterviewAI/client-app/releases).

---

## First-Run Setup

![First-run setup wizard - choose the app language](/media/docs/app/first-run-setup.png)

After launching the app for the first time:

1. **Sign in** with your Power Interview AI account.
2. **Follow the setup wizard.** Its eight steps are the app language, your profile (name and CV), the job context, the interview language, your microphone, the suggestion style, live suggestions in mock interviews, and the interface size.
3. **Change anything later**: your profile and job context are in **Account**, the rest is in **Configuration**, which can also run the setup again.

On macOS, the app needs microphone and screen recording permission to hear the call, and checks both when you start a live session.

After setup, the home screen offers **Start mock interview** and **Start live assistant**.

---

## Install from the Command Line

These commands download the same installer and open it. Then follow the [Windows](#on-windows) or [macOS](#on-macos) steps above.

### Windows (PowerShell)

```powershell
$release = Invoke-RestMethod -Uri "https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest"
$asset = $release.assets | Where-Object { $_.name -like "*Setup*.exe" } | Select-Object -First 1
Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $asset.name
Start-Process ".\$($asset.name)"
```

### Windows (Command Prompt)

`curl.exe` ships built into Windows 10/11, but cmd.exe has no built-in JSON parser, so this shells out to PowerShell to read the release info:

```bat
powershell -Command "$release = Invoke-RestMethod -Uri 'https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest'; $asset = $release.assets | Where-Object { $_.name -like '*Setup*.exe' } | Select-Object -First 1; Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $asset.name; Start-Process -FilePath ('.\' + $asset.name)"
```

### macOS (Terminal)

Works on both Apple Silicon (arm64) and Intel (x86_64) - the command picks the matching build from `uname -m`:

```bash
DMGS=$(curl -fsSL https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest | grep -Eo 'https://[^"]+\.dmg')
if [ "$(uname -m)" = "arm64" ]; then
  DMG_URL=$(printf '%s\n' "$DMGS" | grep -- '-arm64\.dmg' | head -n 1)
else
  DMG_URL=$(printf '%s\n' "$DMGS" | grep -v -- '-arm64\.dmg' | head -n 1)
fi
curl -L "$DMG_URL" -o Power.Interview.AI.dmg
open "Power.Interview.AI.dmg"
```

As of v1.6.3, both builds carry an arch tag (`-arm64` or `-x64`) in their filename, which is why the Intel branch filters `-arm64` out instead of matching on `x86_64`.

If you want a specific version rather than the newest one, set `VERSION` and the
download URL can be built directly (it is seeded below with the current release):

```bash
VERSION={{version}}
SUF="-x64"; [ "$(uname -m)" = "arm64" ] && SUF="-arm64"
DMG="Power.Interview.AI-$VERSION$SUF.dmg"
curl -L -o "$DMG" "https://github.com/PowerInterviewAI/client-app/releases/download/v$VERSION/$DMG"
open "$DMG"
```

Releases from v1.9.5 are signed and notarized by Apple, so they open normally. If macOS reports an older release as damaged or blocked, run `xattr -cr "/Applications/Power Interview AI.app"`.

---

## Run from Source

For developers. A development build talks to a backend on `http://localhost:8080`, not to the hosted service, so use the installer if you only want the app.

### System Requirements

| Requirement      | Minimum Version                                      |
| ---------------- | ---------------------------------------------------- |
| Operating System | Windows 10/11 or macOS 14.4+                         |
| Node.js          | 22.15+                                               |
| pnpm             | 11+ (managed via `packageManager` in `package.json`) |

### Setup

```bash
git clone https://github.com/PowerInterviewAI/client-app
cd client-app
pnpm install
pnpm electron:dev
```

`pnpm start` runs the same command.
