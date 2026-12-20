# 문제 해결 {#troubleshooting}

Power Interview AI에서 자주 발생하는 문제의 해결 방법: 실행과 로그인 오류, 음성 인식 결과가 안 나오거나 늦는 문제, 비어 있는 제안, 빈 스크린샷, 단축키.

---

## 설치와 시작 {#installation-startup}

### Windows나 macOS가 설치 프로그램을 차단합니다 {#windows-or-macos-blocks-the-installer}

- **"Windows의 PC 보호"**: Windows 설치 프로그램에 아직 코드 서명이 없습니다. **추가 정보**를 누른 다음 **실행**을 누르세요.
- **macOS에서 "앱이 손상되었습니다"**: v1.9.5보다 오래된 릴리스에서 발생합니다. 대신 [최신 설치 프로그램](/docs/installation)을 다운로드하세요.

### 설치 후 앱이 실행되지 않습니다 {#the-app-does-not-launch-after-installation}

**가능한 원인과 해결 방법:**

- **런타임 누락**: 지원되는 운영 체제 버전(Windows 10/11 또는 macOS 14.4+)인지 확인하세요.
- **백신 프로그램 차단**: 일부 백신 프로그램은 데스크톱 앱 실행 파일을 격리합니다. Power Interview AI 설치 폴더를 백신 예외 목록에 추가하고 다시 실행해 보세요.
- **설치 손상**: 앱을 제거하고 `%AppData%\power-interview-ai`에 남은 파일을 지운 뒤 다시 설치하세요.

### 앱은 열리지만 하얀 빈 화면만 보입니다 {#the-app-opens-but-shows-a-blank-white-screen}

보통 렌더러 프로세스를 불러오지 못했다는 뜻입니다.

- 앱을 다시 시작하세요.
- [최신 설치 프로그램](/docs/installation)으로 다시 설치하세요.
- 소스에서 실행하는 경우에만: Electron이 연결을 시도하기 전에 Vite 개발 서버가 포트 15173에서 시작되었는지, 그리고 Node.js 22.15 이상인지 확인하세요.

---

## macOS 권한 {#macos-permissions}

### 시스템 오디오에서 소리가 들리지 않았다고 합니다 {#system-audio-says-the-tone-was-not-heard}

시스템 오디오 옆의 **접근 허용**을 누르면 앱이 짧고 작은 소리를 재생하고 그 소리가 들리는지 확인합니다. 아무것도 들리지 않았다면 macOS가 앱이 이 컴퓨터의 소리를 듣지 못하게 막고 있는 것입니다:

1. **시스템 설정 → 개인정보 보호 및 보안 → 화면 및 시스템 오디오 녹음**을 열고 **Power Interview AI**를 켭니다.
2. 앱으로 돌아가 **다시 확인**을 누릅니다.
3. 그래도 들리지 않으면 앱을 종료했다가 다시 열고 세션을 한 번 더 시작합니다.

이 권한 없이도 시작할 수는 있지만, 면접관의 목소리가 들리지 않을 수 있습니다.

### macOS에서 앱을 업데이트한 뒤 화면 기록이 작동하지 않습니다 {#screen-recording-stops-working-after-updating-the-app-on-macos}

v1.9.5보다 오래된 릴리스에서 업데이트한 경우에 발생합니다. 그 빌드들은 각각 따로 서명되었기 때문에 macOS가 권한 관리상 업데이트된 앱을 다른 앱으로 취급합니다. 이전 버전에 준 **화면 기록** 권한이 새 버전에는 적용되지 않으며, 앱에 화면 기록이 거부됨으로 표시된 **권한이 필요합니다** 대화 상자가 나타납니다.

![화면 기록 접근이 거부되었다고 표시된 권한이 필요합니다 대화 상자](/media/docs/macos/permission-issue.png)

**시스템 설정**을 다시 열어 기존 항목을 다시 켜는 것만으로는 부족합니다. macOS는 그 항목을 여전히 이전 빌드와 연결해 두기 때문입니다. 이전 항목을 지우고 업데이트된 앱을 새로 추가해야 합니다:

1. **시스템 설정 → 개인정보 보호 및 보안 → 화면 및 시스템 오디오 녹음**을 엽니다.
2. 기존 **Power Interview AI** 항목을 선택하고 **-** 버튼을 눌러 지웁니다.

   ![화면 및 시스템 오디오 녹음에서 이전 Power Interview AI 항목 지우기](/media/docs/macos/remove-old-app.png)

3. **+** 버튼을 눌러 앱을 다시 추가합니다.

   ![+ 버튼을 눌러 앱을 다시 추가하기](/media/docs/macos/add-new-app-1.png)

4. 파일 선택 창에서 **응용 프로그램**으로 이동해 **Power Interview AI**를 선택하고 **열기**를 누릅니다.

   ![응용 프로그램 폴더에서 Power Interview AI 선택하기](/media/docs/macos/add-new-app-2.png)

5. Power Interview AI를 다시 시작합니다. 이제 화면 기록 권한이 허용됨으로 표시되어야 합니다.

---

## 인증 {#authentication}

### 로그인할 수 없습니다 - "이메일 또는 비밀번호가 올바르지 않습니다" 오류 {#cannot-log-in---incorrect-email-or-password-error}

- [powerinterviewai.com](https://www.powerinterviewai.com/)에서 이메일과 비밀번호가 맞는지 확인하세요.
- 최근에 비밀번호를 바꾸거나 재설정했다면 새 비밀번호를 쓰세요. 잊어버렸다면 로그인 화면의 **비밀번호를 잊으셨나요?** 링크를 사용하세요.
- 인터넷 연결이 되어 있는지 확인하세요.

### 로그인하자마자 세션이 만료됩니다 {#session-expires-immediately-after-login}

- 앱이나 웹사이트에서 비밀번호를 바꾸거나 재설정하면 모든 기기에서 로그아웃됩니다. 새 비밀번호로 다시 로그인하세요.
- 계속 반복된다면 이 페이지 끝의 링크로 지원팀에 문의하세요.

---

## 백엔드와 서비스 연결 {#backend-service-connectivity}

### 백엔드 서비스에 연결할 수 없습니다 {#cannot-connect-to-the-backend-services}

앱은 시작할 때와 세션 중에 주기적으로 백엔드 서비스 연결을 확인합니다. 서비스에 연결할 수 없으면 해당 기능(음성 인식, AI 제안)이 작동하지 않습니다.

**진단 순서:**

1. 인터넷 연결을 확인합니다.
2. 브라우저에서 [powerinterviewai.com](https://www.powerinterviewai.com/)에 접속해 서비스가 점검 중이 아닌지 확인합니다.
3. 방화벽이나 VPN이 외부로 나가는 WebSocket 연결을 막고 있지 않은지 확인합니다(앱은 HTTPS, 포트 443으로 연결합니다).
4. VPN을 잠시 끄고 다시 시도합니다.

---

## 음성 인식 {#transcription}

### 음성 인식 결과가 전혀 나타나지 않습니다 {#no-transcription-appearing-at-all}

1. 세션이 **실행 중**인지 확인하세요. 컨트롤 바에 **중지**와 초록색 **듣는 중** 표시가 보여야 합니다.
2. 컨트롤 바에서 **오디오 옵션**(마이크 아이콘)을 열고 말할 때 쓰는 마이크가 선택되어 있는지 확인하세요.

   ![오디오 옵션 - 올바른 마이크가 선택되어 있는지 확인](/media/docs/app/audio-options.png)

3. 말하면서 **듣는 중** 옆의 레벨 표시를 보세요. 목소리에 맞춰 움직여야 합니다. 내가 한 말은 세션 중에 표시되지 않고 저장한 리포트에만 들어가며, 화면에 나오는 것은 면접관의 말입니다.
4. 백엔드에 연결되는지 확인하세요. 음성 인식은 백엔드에서 처리됩니다. [powerinterviewai.com](https://www.powerinterviewai.com/)에 접속해 서비스 장애가 아닌지 확인해 보세요.
5. 세션을 다시 시작하세요.

### 내 목소리만 인식되고 면접관의 목소리는 인식되지 않습니다 {#only-your-voice-is-being-transcribed-not-the-interviewers}

이런 경우 대기 화면에 "회원님의 목소리는 들리지만 면접관의 목소리는 아직 들리지 않습니다."라고 표시됩니다. 면접관의 목소리는 시스템 오디오 루프백으로 받습니다. 이 컴퓨터에서 재생되는 소리는 자동으로 들어옵니다. 면접관 채널에 소리가 없다면:

1. 통화가 휴대폰이나 다른 장치가 아니라 이 컴퓨터에서, 기본 재생 장치로 재생되고 있는지 확인합니다.
2. 시스템 볼륨 믹서를 확인합니다. 화상 통화 앱의 음량이 음소거되어 있거나 0이면 안 됩니다.
3. macOS에서는 **시스템 설정 → 개인정보 보호 및 보안 → 화면 및 시스템 오디오 녹음**에서 **Power Interview AI**가 켜져 있는지 확인합니다.
4. 통화 소리가 들리면 세션을 다시 시작합니다.

### 음성 인식 결과가 부정확하거나 알아볼 수 없습니다 {#transcription-is-inaccurate-or-garbled}

- 더 조용한 곳으로 옮기거나 더 좋은 마이크를 쓰세요.
- 너무 빨리 말하지 마세요. 자연스러운 속도로 말하면 음성 인식 정확도가 크게 좋아집니다.
- 배경 소음(팬, 에어컨, 키보드)이 마이크에 들어가고 있지 않은지 확인하세요. 지향성 마이크나 소음 제거 마이크를 쓰세요.

### 음성 인식 결과가 많이 늦게 나옵니다 {#transcription-has-significant-delay}

- 스트리밍 음성 인식에서는 짧은 지연(1~3초)이 정상입니다. 그보다 길다면 네트워크 문제입니다.
- 업로드 대역폭을 확인하세요. 음성 인식 스트림은 오디오 데이터를 백엔드로 계속 보냅니다.
- VPN을 쓰고 있다면 끄거나 지연이 더 적은 VPN 서버로 바꿔 보세요.

### 언어 버튼이 빨갛고 "제안만 전환됨"이라고 표시됩니다 {#the-language-button-is-red-and-says-suggestions-only}

세션 중에 면접 언어를 바꿨는데 절반만 적용된 상태입니다. 제안은 새 언어로 만들어지고 있지만, 음성 인식은 아직 새 언어로 다시 연결되지 않았습니다. 앱은 계속 다시 시도합니다.

설정 자체는 저장되어 있으므로:

1. 잠시 기다리면서 연결을 확인하세요.
2. 그래도 연결되지 않으면 **중지**를 누르고, 남기고 싶다면 면접을 저장한 뒤 실시간 어시스턴트를 다시 시작하세요. 다음 세션은 저장된 언어로 두 오디오 채널을 열고, 경고가 사라집니다.

이 설정은 실패해도 일부러 되돌리지 않고 유지합니다. 되돌리면 내가 고른 언어로 돌아갈 방법이 없어지기 때문입니다.

### 대화 기록은 한 언어로, 답변은 다른 언어로 나옵니다 {#my-transcript-is-in-one-language-and-my-answers-are-in-another}

원인은 위와 같습니다. 바로 앞 항목을 참고하세요. 빨간 언어 버튼이 알려 주는 것이 바로 이 상태이며, 어시스턴트를 중지했다가 다시 시작하면 해결됩니다.

### 면접 중에 마이크를 바꿨는데 아무것도 달라지지 않았습니다 {#i-switched-microphone-mid-interview-and-nothing-changed}

고른 장치를 열 수 없으면(연결이 빠졌거나, 다른 애플리케이션이 쓰고 있거나, 권한으로 막힌 경우) 세션은 소리를 완전히 잃는 대신 일부러 쓰던 마이크를 계속 사용합니다. 컨트롤 바가 실패한 장치를 표시하고, 오디오 옵션 대화 상자에 그 장치 이름이 나옵니다.

1. 장치가 연결되어 있고 다른 통화 앱이 쓰고 있지 않은지 확인합니다.
2. macOS에서는 앱에 여전히 마이크 권한이 있는지 확인합니다(위의 **macOS 권한** 참고).
3. 장치가 비면 다시 선택합니다.

---

## AI 제안 {#ai-suggestions}

### 답변 제안이 만들어지지 않습니다 {#no-reply-suggestions-are-generated}

- Windows 10이나 Mac에서는 면접관의 목소리가 스피커로 나오고 있지 않은지 확인하세요. 마이크에도 그 소리가 들어가서, 앱이 면접관의 질문을 내가 한 말로 여기고 답하지 않을 수 있습니다. 음량을 줄이거나 헤드폰으로 들으세요. Windows 11에서는 앱이 마이크에서 면접관의 목소리를 제거합니다.
- 내가 말하는 중에 나온 질문에는 말을 멈춘 뒤에 답합니다. 내가 이어서 직접 답하면 그 제안은 버려집니다.
- 언제든 `Ctrl+Shift+F11`을 눌러 직접 제안을 요청할 수 있습니다.
- 백엔드에 연결되는지 확인하세요([백엔드 서비스에 연결할 수 없습니다](#cannot-connect-to-the-backend-services) 참고).
- 세션이 활성 상태이고 음성 인식이 진행 중인지 확인하세요. 제안에는 대화 데이터가 필요합니다.

### 제안이 일반적이고 면접과 관련이 없습니다 {#suggestions-are-generic-and-not-relevant-to-the-interview}

- **프로필** 칸이 너무 빈약할 수 있습니다. 경력, 직무 이력, 기술을 더 자세히 적으세요.
- **배경 정보** 칸이 지금 면접과 맞지 않을 수 있습니다. 면접 시작 전에 실제 채용 공고로 업데이트하세요.
- 기술 직무 면접이라면 배경 정보 칸에 구체적인 기술 스택을 넣으세요.

### 제안이 문장 중간에 끊깁니다 {#suggestions-are-cut-off-mid-sentence}

- 스트리밍 중에 세션을 멈추면 그럴 수 있습니다. 세션을 다시 시작하세요. 면접관의 다음 질문에는 새 제안이 나옵니다.
- 연결이 끊기면 도착한 텍스트는 남고 그 아래에 오류가 표시됩니다. 연결을 확인한 뒤 `Ctrl+Shift+F11`을 눌러 다시 요청하세요.

---

## 코드 제안 {#code-suggestions}

### 스크린샷이 비어 있거나 검은 이미지로 찍힙니다 {#screenshot-capture-produces-a-blank-or-black-image}

- 일부 애플리케이션은 소프트웨어 수준의 화면 캡처를 막는 하드웨어 가속을 사용합니다.
  - Chrome/Edge: 브라우저의 시스템 설정에서 그래픽(하드웨어) 가속을 끄고 브라우저를 다시 시작하세요.
  - 다른 앱: 먼저 운영 체제의 스크린샷 도구로 찍어 보고, 그 애플리케이션만의 문제인지 확인하세요.
- `Ctrl+Shift+F9`를 누를 때 대상 창이 최소화되어 있지 않은지 확인하세요.

### 코드 제안이 틀렸거나 문제를 다루지 않습니다 {#code-suggestion-is-incorrect-or-does-not-address-the-problem}

- 예외 상황, 제약 조건, 예시 입출력이 담긴 스크린샷을 더 찍으세요(한 장마다 `Ctrl+Shift+F9`).
- 새 문제를 캡처하기 전에 이전 스크린샷을 지우세요(`Ctrl+Shift+F10`).
- 캡처하기 전에 문제의 관련 부분을 확대해 모델이 더 높은 해상도의 텍스트를 받게 하세요.

---

## 단축키 {#hotkeys}

이 페이지의 단축키는 Windows 기준으로 적었습니다. macOS에서는 기본 보조 키가 `Ctrl+Shift` 대신 **Control+Option**(`⌃⌥`)이므로 `Ctrl+Shift+Q`는 `⌃⌥Q`가 되는 식입니다. 두 열을 나란히 보려면 [전체 단축키 목록](/docs/live-interview)을 참고하세요.

### 단축키가 작동하지 않습니다 {#hotkeys-are-not-working}

- Power Interview AI는 Electron을 통해 전역 단축키를 등록합니다. 다른 애플리케이션이 이미 같은 키 조합을 쓰고 있을 수 있습니다.
  - 충돌하는 애플리케이션을 확인하세요: 화면 녹화 프로그램, 게임 오버레이, 다른 생산성 도구.
  - 충돌할 만한 앱을 종료하고 단축키가 등록되는지 테스트하세요.
- Power Interview AI를 다시 시작해 단축키를 다시 등록하세요.

### `Ctrl+Shift+Q`를 누르면 어시스턴트가 아니라 브라우저 탭이 닫힙니다 {#pressing-ctrlshiftq-closes-the-browser-tab-instead-of-the-assistant}

- 이 단축키는 Power Interview AI가 전역 단축키를 제대로 등록했을 때만 올바르게 작동합니다. (충돌 때문에) 등록되지 않았다면 운영 체제나 앞에 있는 앱이 그 키 조합을 대신 처리할 수 있습니다.
- 대신 UI의 중지 버튼을 사용하세요.

---

## 창 관리 {#window-management}

### 앱 창이 화면 밖으로 나가 찾을 수 없습니다 {#the-app-window-went-off-screen-and-cannot-be-found}

창 배치 단축키로 되돌리세요:

- `Ctrl+Shift+5` - 화면 가운데
- `Ctrl+Shift+1` - 왼쪽 아래 구석

그래도 창이 보이지 않거나, 스텔스 모드(작업 표시줄 버튼이 없음)에서 최소화되었다면 Power Interview AI를 다시 실행하세요. 두 번째 앱이 실행되지 않고 기존 창이 다시 나타납니다.

---

## 데이터와 개인정보 {#data-privacy}

### 세션 데이터(대화 기록과 제안)를 지우고 싶습니다 {#i-want-to-clear-session-data-transcripts-and-suggestions}

대화 기록과 제안은 메모리에만 있으며, 저장하지 않는 한 디스크에 기록되지 않습니다. **중지**를 누르고 저장 창에서 **버리고 홈으로**를 선택하면 지워집니다. 프로필, 로그인 정보, 설정에는 영향이 없습니다.

### 로그아웃하고 내 계정 데이터를 지우고 싶습니다 {#i-want-to-sign-out-and-remove-my-account-data}

계정 메뉴(탐색 막대 아래쪽의 내 이름 머리글자, 또는 제목 표시줄의 ☰)를 열고 **로그아웃**을 선택하세요. 세션 토큰과 기기 설정 같은 로컬 데이터는 Electron Store가 사용자 프로필 폴더(Windows는 `%AppData%\power-interview-ai`, macOS는 `~/Library/Application Support/power-interview-ai`)에서 관리합니다. 로그아웃한 뒤 이 폴더를 직접 지우면 로컬에 저장된 데이터가 모두 지워집니다. 면접 설정(이름, 프로필/이력서, 배경 정보)은 그 폴더가 아니라 계정에 저장되므로 다음에 로그인하면 복원됩니다.

### 앱이 자동으로 로그아웃됩니다 {#the-app-is-logging-me-out-automatically}

7일 동안 사용하지 않으면 세션이 만료되며, 비밀번호를 바꾸거나 재설정하면 모든 기기에서 로그아웃됩니다. 다시 로그인하세요.

---

## 추가 도움 받기 {#getting-further-help}

위 방법으로 해결되지 않는다면:

- **이메일**: [support@powerinterviewai.com](mailto:support@powerinterviewai.com)
- **Discord**: [discord.gg/TJJp5azK7Z](https://discord.gg/TJJp5azK7Z)
- **Telegram**: [t.me/power_interview_ai](https://t.me/power_interview_ai)
- **GitHub Issues**: [github.com/PowerInterviewAI/client-app](https://github.com/PowerInterviewAI/client-app)에 이슈를 등록하세요

버그를 신고할 때는 다음을 포함해 주세요:

- 운영 체제와 버전
- Power Interview AI 버전(앱 내 **도움말** 페이지 맨 위에 표시됩니다)
- 기대한 동작과 실제로 일어난 일
- 문제를 재현하는 단계
