# Installation {#installation}

Installiere Power Interview AI unter Windows oder macOS mit dem fertigen Installationsprogramm und schließ dann die Ersteinrichtung ab. Kommandozeile und Builds aus dem Quellcode kommen zum Schluss.

---

## Installationsprogramm herunterladen (empfohlen) {#download-the-installer-recommended}

| Dein Computer                        | Voraussetzung              | Download                                                             |
| ------------------------------------ | -------------------------- | -------------------------------------------------------------------- |
| Windows                              | Windows 10 oder 11, 64 Bit | [Windows-Installationsprogramm (.exe)]({{downloadWindows}})          |
| Mac mit Apple Silicon (M1 und neuer) | macOS 14.4 oder neuer      | [Installationsprogramm für Apple Silicon (.dmg)]({{downloadMacArm}}) |
| Mac mit Intel-Prozessor              | macOS 14.4 oder neuer      | [Installationsprogramm für Intel (.dmg)]({{downloadMacIntel}})       |

Du weißt nicht, welchen Mac du hast? Öffne das Apple-Menü und wähle **Über diesen Mac**. Steht dort ein **Chip**, etwa Apple M2, ist es Apple Silicon. Steht dort ein Intel-**Prozessor**, nimm das Installationsprogramm für Intel.

### Unter Windows {#on-windows}

1. Öffne die heruntergeladene `.exe`-Datei.
2. Wenn **Der Computer wurde durch Windows geschützt** erscheint, klicke auf **Weitere Informationen** und dann auf **Trotzdem ausführen**. Das Installationsprogramm ist noch nicht codesigniert, deshalb erkennt Windows es nicht.
3. Folge dem Installationsprogramm und öffne dann **Power Interview AI**.

![Das Windows-Installationsprogramm wird ausgeführt](/media/docs/install/windows.png)

### Unter macOS {#on-macos}

1. Öffne die heruntergeladene `.dmg`-Datei.
2. Zieh **Power Interview AI** in **Programme**.
3. Öffne die App aus **Programme**.

![Power Interview AI wird in den Ordner Programme gezogen](/media/docs/install/macos.png)

### Updates {#updates}

Die App aktualisiert sich selbst, das musst du also nur einmal machen. Ältere Versionen findest du auf der [Release-Seite](https://github.com/PowerInterviewAI/client-app/releases).

---

## Ersteinrichtung {#first-run-setup}

![Einrichtungsassistent beim ersten Start - App-Sprache wählen](/media/docs/app/first-run-setup.png)

Nach dem ersten Start der App:

1. **Melde dich an** mit deinem Konto bei Power Interview AI.
2. **Folge dem Einrichtungsassistenten.** Seine acht Schritte sind die App-Sprache, dein Profil (Name und Lebenslauf), der Stellenkontext, die Interviewsprache, dein Mikrofon, der Stil der Vorschläge, Live-Vorschläge im Probeinterview und die Größe der Oberfläche.
3. **Ändere später, was du willst**: Profil und Stellenkontext findest du unter **Konto**, alles andere unter **Einstellungen**, wo du die Einrichtung auch erneut starten kannst.

Nach der Einrichtung bietet die Startseite **Probeinterview starten** und **Live-Assistent starten** an.

![Die Startseite unter macOS](/media/docs/macos/home.jpg)

### Berechtigungen unter macOS {#permissions-on-macos}

Eine Live-Sitzung unter macOS braucht drei Berechtigungen. Die App prüft sie, wenn du auf **Live-Assistent starten** klickst, und zeigt, was fehlt:

- **Mikrofon**, um dich zu hören.
- **Bildschirmaufnahme**, für Codevorschläge von einem Screenshot und für den Ton des Gesprächs. macOS übernimmt sie erst nach einem Neustart der App.
- **Systemaudio**, um den Interviewer zu hören. Klicke auf **Zugriff erlauben**: Die App spielt einen kurzen, leisen Ton ab und hört darauf. Wenn macOS fragt, erlaube den Zugriff.

![Die drei macOS-Berechtigungen, Systemaudio muss noch erlaubt werden](/media/docs/macos/permissions.jpg)

Wenn bei allen drei **Zugriff erlaubt** steht, klicke auf **Starten**. Wenn nicht, sieh unter [macOS-Berechtigungen](/docs/troubleshooting#macos-permissions) nach.

---

## Installation über die Kommandozeile {#install-from-the-command-line}

Diese Befehle laden dasselbe Installationsprogramm herunter und öffnen es. Folge danach den Schritten für [Windows](#on-windows) oder [macOS](#on-macos) oben.

### Windows (PowerShell) {#windows-powershell}

```powershell
$release = Invoke-RestMethod -Uri "https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest"
$asset = $release.assets | Where-Object { $_.name -like "*Setup*.exe" } | Select-Object -First 1
Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $asset.name
Start-Process ".\$($asset.name)"
```

### Windows (Eingabeaufforderung) {#windows-command-prompt}

`curl.exe` ist in Windows 10/11 eingebaut, aber cmd.exe hat keinen eingebauten JSON-Parser. Deshalb ruft dieser Befehl PowerShell auf, um die Release-Informationen zu lesen:

```bat
powershell -Command "$release = Invoke-RestMethod -Uri 'https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest'; $asset = $release.assets | Where-Object { $_.name -like '*Setup*.exe' } | Select-Object -First 1; Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $asset.name; Start-Process -FilePath ('.\' + $asset.name)"
```

### macOS (Terminal) {#macos-terminal}

Funktioniert auf Apple Silicon (arm64) und Intel (x86_64) - der Befehl wählt den passenden Build anhand von `uname -m`:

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

Seit v1.6.3 tragen beide Builds eine Architekturkennung (`-arm64` oder `-x64`) im Dateinamen. Deshalb filtert der Intel-Zweig `-arm64` heraus, statt nach `x86_64` zu suchen.

Wenn du statt der neuesten eine bestimmte Version willst, setze `VERSION`, dann lässt sich die
Download-URL direkt bilden (unten ist sie mit der aktuellen Version vorbelegt):

```bash
VERSION={{version}}
SUF="-x64"; [ "$(uname -m)" = "arm64" ] && SUF="-arm64"
DMG="Power.Interview.AI-$VERSION$SUF.dmg"
curl -L -o "$DMG" "https://github.com/PowerInterviewAI/client-app/releases/download/v$VERSION/$DMG"
open "$DMG"
```

Versionen ab v1.9.5 sind von Apple signiert und notarisiert und öffnen sich daher normal. Meldet macOS eine ältere Version als beschädigt oder blockiert, führe `xattr -cr "/Applications/Power Interview AI.app"` aus.

---

## Aus dem Quellcode starten {#run-from-source}

Nur für die Entwicklung. Ein Entwicklungs-Build spricht mit einem Backend auf `http://localhost` (Port 80), nicht mit dem gehosteten Dienst. Wenn du nur die App willst, nimm also das Installationsprogramm.

### Systemvoraussetzungen {#system-requirements}

| Voraussetzung  | Mindestversion                                          |
| -------------- | ------------------------------------------------------- |
| Betriebssystem | Windows 10/11 oder macOS 14.4+                          |
| Node.js        | 22.15+                                                  |
| pnpm           | 11+ (verwaltet über `packageManager` in `package.json`) |

### Einrichtung {#setup}

```bash
git clone https://github.com/PowerInterviewAI/client-app
cd client-app
pnpm install
pnpm electron:dev
```

`pnpm start` führt denselben Befehl aus.
