# 설치 {#installation}

미리 만들어진 설치 프로그램으로 Windows나 macOS에 Power Interview AI를 설치한 뒤 초기 설정을 마치세요. 명령줄 설치와 소스 빌드는 마지막에 안내합니다.

---

## 설치 프로그램 다운로드(권장) {#download-the-installer-recommended}

| 내 컴퓨터                 | 요구 사항                  | 다운로드                                               |
| ------------------------- | -------------------------- | ------------------------------------------------------ |
| Windows                   | Windows 10 또는 11, 64비트 | [Windows 설치 프로그램(.exe)]({{downloadWindows}})     |
| Apple 실리콘 Mac(M1 이후) | macOS 14.4 이상            | [Apple 실리콘 설치 프로그램(.dmg)]({{downloadMacArm}}) |
| Intel 프로세서 Mac        | macOS 14.4 이상            | [Intel 설치 프로그램(.dmg)]({{downloadMacIntel}})      |

어떤 Mac인지 잘 모르겠나요? Apple 메뉴를 열고 **이 Mac에 관하여**를 선택하세요. Apple M2처럼 **칩**이 표시되면 Apple 실리콘입니다. Intel **프로세서**가 표시되면 Intel 설치 프로그램을 받으세요.

### Windows에서 {#on-windows}

1. 다운로드한 `.exe` 파일을 엽니다.
2. **Windows의 PC 보호**가 나타나면 **추가 정보**를 누른 다음 **실행**을 누릅니다. 설치 프로그램에 아직 코드 서명이 없어 Windows가 알아보지 못하기 때문입니다.
3. 설치 프로그램의 안내를 따른 뒤 **Power Interview AI**를 엽니다.

![Windows 설치 프로그램 실행](/media/docs/install/windows.png)

### macOS에서 {#on-macos}

1. 다운로드한 `.dmg` 파일을 엽니다.
2. **Power Interview AI**를 **응용 프로그램**으로 끌어다 놓습니다.
3. **응용 프로그램**에서 앱을 엽니다.

![Power Interview AI를 응용 프로그램 폴더로 끌어다 놓기](/media/docs/install/macos.png)

### 업데이트 {#updates}

앱이 스스로 업데이트하므로 설치는 한 번만 하면 됩니다. 이전 버전은 [릴리스 페이지](https://github.com/PowerInterviewAI/client-app/releases)에 있습니다.

---

## 초기 설정 {#first-run-setup}

![초기 설정 마법사 - 앱 언어 선택](/media/docs/app/first-run-setup.png)

앱을 처음 실행한 뒤:

1. Power Interview AI 계정으로 **로그인**합니다.
2. **설정 마법사를 따라 진행합니다.** 여덟 단계는 앱 언어, 프로필(이름과 이력서), 채용 정보, 면접 언어, 마이크, 제안 스타일, 모의 면접의 실시간 제안, 화면 크기입니다.
3. **나중에 언제든 바꿀 수 있습니다**: 프로필과 채용 정보는 **계정**에, 나머지는 **설정**에 있습니다. 초기 설정은 **설정**의 **설정 가이드**에서 다시 진행할 수도 있습니다.

설정이 끝나면 홈 화면에 **모의 면접 시작**과 **실시간 어시스턴트 시작**이 나타납니다.

![macOS의 홈 화면](/media/docs/macos/home.jpg)

### macOS 권한 {#permissions-on-macos}

macOS에서 실시간 세션을 하려면 세 가지 권한이 필요합니다. **실시간 어시스턴트 시작**을 누르면 앱이 권한을 확인하고 빠진 것을 보여 줍니다:

- **마이크**: 내 목소리를 듣기 위해 필요합니다.
- **화면 기록**: 스크린샷 기반 코드 제안과 통화 소리를 위해 필요합니다. macOS는 앱을 다시 시작한 뒤에 이 권한을 적용합니다.
- **시스템 오디오**: 면접관의 목소리를 듣기 위해 필요합니다. **접근 허용**을 누르면 앱이 짧고 작은 소리를 재생하고 그 소리가 들리는지 확인합니다. macOS가 묻는다면 접근을 허용하세요.

![세 가지 macOS 권한 중 시스템 오디오만 아직 허용되지 않은 모습](/media/docs/macos/permissions.jpg)

세 가지 모두 **허용됨**으로 표시되면 **시작**을 누르세요. 그렇지 않은 항목이 있다면 [macOS 권한](/docs/troubleshooting#macos-permissions)을 참고하세요.

---

## 명령줄로 설치 {#install-from-the-command-line}

아래 명령은 같은 설치 프로그램을 다운로드해서 엽니다. 그다음 위의 [Windows](#on-windows) 또는 [macOS](#on-macos) 단계를 따르세요.

### Windows (PowerShell) {#windows-powershell}

```powershell
$release = Invoke-RestMethod -Uri "https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest"
$asset = $release.assets | Where-Object { $_.name -like "*Setup*.exe" } | Select-Object -First 1
Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $asset.name
Start-Process ".\$($asset.name)"
```

### Windows (명령 프롬프트) {#windows-command-prompt}

`curl.exe`는 Windows 10/11에 기본으로 들어 있지만 cmd.exe에는 JSON 파서가 없으므로, 릴리스 정보를 읽을 때는 PowerShell을 호출합니다:

```bat
powershell -Command "$release = Invoke-RestMethod -Uri 'https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest'; $asset = $release.assets | Where-Object { $_.name -like '*Setup*.exe' } | Select-Object -First 1; Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $asset.name; Start-Process -FilePath ('.\' + $asset.name)"
```

### macOS (터미널) {#macos-terminal}

Apple 실리콘(arm64)과 Intel(x86_64) 모두에서 작동합니다. 명령이 `uname -m`을 보고 맞는 빌드를 고릅니다:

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

v1.6.3부터 두 빌드 모두 파일 이름에 아키텍처 태그(`-arm64` 또는 `-x64`)가 붙습니다. 그래서 Intel용 조건문은 `x86_64`와 일치하는 파일을 찾지 않고 `-arm64`를 걸러 냅니다.

최신 버전 대신 특정 버전을 원한다면 `VERSION`을 지정해 다운로드 URL을 직접 만들 수 있습니다(아래에는 현재 릴리스가 미리 들어 있습니다):

```bash
VERSION={{version}}
SUF="-x64"; [ "$(uname -m)" = "arm64" ] && SUF="-arm64"
DMG="Power.Interview.AI-$VERSION$SUF.dmg"
curl -L -o "$DMG" "https://github.com/PowerInterviewAI/client-app/releases/download/v$VERSION/$DMG"
open "$DMG"
```

v1.9.5 이후 릴리스는 Apple의 서명과 공증을 받았으므로 정상적으로 열립니다. 이전 릴리스를 macOS가 손상되었다거나 차단되었다고 하면 `xattr -cr "/Applications/Power Interview AI.app"`을 실행하세요.

---

## 소스에서 실행 {#run-from-source}

개발자용입니다. 개발 빌드는 호스팅 서비스가 아니라 `http://localhost`(포트 80)의 백엔드와 통신하므로, 앱만 쓰려면 설치 프로그램을 사용하세요.

### 시스템 요구 사항 {#system-requirements}

| 요구 사항 | 최소 버전                                      |
| --------- | ---------------------------------------------- |
| 운영 체제 | Windows 10/11 또는 macOS 14.4+                 |
| Node.js   | 22.15+                                         |
| pnpm      | 11+ (`package.json`의 `packageManager`로 관리) |

### 설정 {#setup}

```bash
git clone https://github.com/PowerInterviewAI/client-app
cd client-app
pnpm install
pnpm electron:dev
```

`pnpm start`도 같은 명령을 실행합니다.
