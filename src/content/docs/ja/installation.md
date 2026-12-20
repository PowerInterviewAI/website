# インストール {#installation}

Windows または macOS に、用意されたインストーラーで Power Interview AI をインストールし、初回のセットアップを済ませます。コマンドラインでのインストールとソースからのビルドは最後に説明します。

---

## インストーラーをダウンロードする（おすすめ） {#download-the-installer-recommended}

| お使いのパソコン                  | 必要な環境                      | ダウンロード                                                 |
| --------------------------------- | ------------------------------- | ------------------------------------------------------------ |
| Windows                           | Windows 10 または 11、64 ビット | [Windows インストーラー（.exe）]({{downloadWindows}})        |
| Apple シリコン搭載 Mac（M1 以降） | macOS 14.4 以降                 | [Apple シリコン用インストーラー（.dmg）]({{downloadMacArm}}) |
| Intel プロセッサ搭載 Mac          | macOS 14.4 以降                 | [Intel 用インストーラー（.dmg）]({{downloadMacIntel}})       |

お使いの Mac がどちらかわからない場合は、Apple メニューを開いて「**この Mac について**」を選びます。「**チップ**」の欄に Apple M2 などと表示されていれば Apple シリコンです。「**プロセッサ**」の欄に Intel と表示されていれば、Intel 用インストーラーを選んでください。

### Windows の場合 {#on-windows}

1. ダウンロードした `.exe` ファイルを開きます。
2. 「**Windows によって PC が保護されました**」と表示されたら、「**詳細情報**」をクリックし、「**実行**」をクリックします。インストーラーにまだコード署名がなく、Windows が発行元を認識できないため、この画面が表示されます。
3. インストーラーの指示に従い、**Power Interview AI** を開きます。

![Windows インストーラーを実行しているところ](/media/docs/install/windows.png)

### macOS の場合 {#on-macos}

1. ダウンロードした `.dmg` ファイルを開きます。
2. **Power Interview AI** を「**アプリケーション**」にドラッグします。
3. 「**アプリケーション**」から開きます。

![Power Interview AI をアプリケーションフォルダーにドラッグしているところ](/media/docs/install/macos.png)

### アップデート {#updates}

アプリは自動でアップデートされるので、この作業は一度だけです。以前のバージョンは[リリースページ](https://github.com/PowerInterviewAI/client-app/releases)にあります。

---

## 初回のセットアップ {#first-run-setup}

![初回のセットアップガイド：アプリの言語を選ぶ](/media/docs/app/first-run-setup.png)

アプリを初めて起動したら、次の手順を進めます。

1. Power Interview AI のアカウントで**ログイン**します。
2. **セットアップガイドに従います。** 8 つの手順は、アプリの言語、プロフィール（名前と履歴書）、求人情報、面接の言語、マイク、提案のスタイル、模擬面接でのライブ提案、画面の大きさです。
3. **あとからいつでも変更できます**。プロフィールと求人情報は「**アカウント**」に、それ以外は「**設定**」にあり、「設定」からセットアップをもう一度実行することもできます。

セットアップが終わると、ホーム画面に「**模擬面接を開始**」と「**ライブアシスタントを開始**」が表示されます。

![macOS のホーム画面](/media/docs/macos/home.jpg)

### macOS の権限 {#permissions-on-macos}

macOS でライブセッションを行うには、3 つの権限が必要です。「**ライブアシスタントを開始**」をクリックするとアプリが確認し、足りないものを表示します。

- 「**マイク**」：あなたの声を聞き取るために使います。
- 「**画面収録**」：スクリーンショットからのコード提案と、通話の音声のために使います。macOS では、アプリを再起動したあとに反映されます。
- 「**システム音声**」：面接官の声を聞き取るために使います。「**アクセスを許可**」をクリックすると、アプリが短く小さな音を再生し、それを聞き取れるか確かめます。macOS から確認を求められたら、アクセスを許可してください。

![macOS の 3 つの権限。システム音声はまだ許可されていない状態](/media/docs/macos/permissions.jpg)

3 つすべてに「**許可されています**」と表示されたら、「**開始**」をクリックします。表示されないものがある場合は、[macOS の権限](/docs/troubleshooting#macos-permissions)をご覧ください。

---

## コマンドラインからインストールする {#install-from-the-command-line}

次のコマンドは、同じインストーラーをダウンロードして開きます。そのあとは、上の [Windows](#on-windows) または [macOS](#on-macos) の手順に従ってください。

### Windows（PowerShell） {#windows-powershell}

```powershell
$release = Invoke-RestMethod -Uri "https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest"
$asset = $release.assets | Where-Object { $_.name -like "*Setup*.exe" } | Select-Object -First 1
Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $asset.name
Start-Process ".\$($asset.name)"
```

### Windows（コマンドプロンプト） {#windows-command-prompt}

`curl.exe` は Windows 10/11 に標準で入っていますが、cmd.exe には JSON を解析する機能がないため、このコマンドではリリース情報の読み取りに PowerShell を呼び出します。

```bat
powershell -Command "$release = Invoke-RestMethod -Uri 'https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest'; $asset = $release.assets | Where-Object { $_.name -like '*Setup*.exe' } | Select-Object -First 1; Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $asset.name; Start-Process -FilePath ('.\' + $asset.name)"
```

### macOS（ターミナル） {#macos-terminal}

Apple シリコン（arm64）と Intel（x86_64）の両方で動作します。コマンドが `uname -m` から対応するビルドを選びます。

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

v1.6.3 以降、どちらのビルドもファイル名にアーキテクチャのタグ（`-arm64` または `-x64`）が付いています。そのため Intel 用の分岐では、`x86_64` で照合するのではなく `-arm64` を除外しています。

最新版ではなく特定のバージョンが必要な場合は、`VERSION` を設定すればダウンロード URL を直接組み立てられます（下の例には現在のリリースが入っています）。

```bash
VERSION={{version}}
SUF="-x64"; [ "$(uname -m)" = "arm64" ] && SUF="-arm64"
DMG="Power.Interview.AI-$VERSION$SUF.dmg"
curl -L -o "$DMG" "https://github.com/PowerInterviewAI/client-app/releases/download/v$VERSION/$DMG"
open "$DMG"
```

v1.9.5 以降のリリースは Apple による署名と公証を受けているので、通常どおり開けます。古いリリースが壊れている、またはブロックされていると macOS に表示された場合は、`xattr -cr "/Applications/Power Interview AI.app"` を実行してください。

---

## ソースから実行する {#run-from-source}

開発者向けです。開発ビルドは、提供中のサービスではなく `http://localhost`（ポート 80）のバックエンドに接続します。アプリを使いたいだけなら、インストーラーを使ってください。

### システム要件 {#system-requirements}

| 要件    | 最低バージョン                                       |
| ------- | ---------------------------------------------------- |
| OS      | Windows 10/11 または macOS 14.4 以降                 |
| Node.js | 22.15 以上                                           |
| pnpm    | 11 以上（`package.json` の `packageManager` で管理） |

### セットアップ {#setup}

```bash
git clone https://github.com/PowerInterviewAI/client-app
cd client-app
pnpm install
pnpm electron:dev
```

`pnpm start` でも同じコマンドが実行されます。
