# 故障排除 {#troubleshooting}

Power Interview AI 常见问题的解决方法：启动和登录错误、转录缺失或延迟、没有建议、截图空白以及快捷键问题。

---

## 安装与启动 {#installation-startup}

### Windows 或 macOS 阻止了安装程序 {#windows-or-macos-blocks-the-installer}

- **“Windows 已保护你的电脑”**：Windows 安装程序目前还没有代码签名。点击**更多信息**，然后点击**仍要运行**。
- **macOS 提示“应用已损坏”**：这只影响 v1.9.5 之前的版本。请改为下载[最新安装程序](/docs/installation)。

### 安装后应用无法启动 {#the-app-does-not-launch-after-installation}

**可能的原因和解决方法：**

- **缺少运行环境**：确认你使用的是受支持的系统版本（Windows 10/11 或 macOS 14.4+）。
- **杀毒软件拦截**：部分杀毒软件会隔离桌面应用的可执行文件。将 Power Interview AI 的安装文件夹加入杀毒软件的排除列表，然后再次尝试启动。
- **安装文件损坏**：卸载应用，删除 `%AppData%\power-interview-ai` 中残留的文件，然后重新安装。

### 应用打开后显示空白的白屏 {#the-app-opens-but-shows-a-blank-white-screen}

这通常意味着渲染进程加载失败。

- 重启应用。
- 使用[最新安装程序](/docs/installation)重新安装。
- 仅当你从源码运行时：检查 Vite 开发服务器是否在 Electron 尝试连接之前就已在端口 15173 上启动，以及你的 Node.js 是否为 22.15 或更高版本。

---

## macOS 权限 {#macos-permissions}

### 系统音频提示没有检测到提示音 {#system-audio-says-the-tone-was-not-heard}

当你点击系统音频旁边的**授予权限**时，应用会播放一声短促轻微的提示音并检测是否能听到。如果什么都没听到，说明 macOS 没有允许应用听到这台电脑的声音：

1. 打开**系统设置 → 隐私与安全性 → 录屏与系统录音**，开启 **Power Interview AI**。
2. 回到应用，点击**重新检查**。
3. 如果仍然检测不到，退出应用，重新打开后再次开始会话。

没有这项权限也可以开始，但可能听不到面试官的声音。

### 在 macOS 上更新应用后屏幕录制失效 {#screen-recording-stops-working-after-updating-the-app-on-macos}

这只影响从 v1.9.5 之前的版本进行的更新。那些版本是各自独立签名的，所以在权限方面，macOS 会把更新后的应用当作另一个应用：旧版本获得的**屏幕录制**授权不再适用于新版本，应用会显示**需要权限**对话框，并将屏幕录制标记为已拒绝。

![“需要权限”对话框，显示屏幕录制访问被拒绝](/media/docs/macos/permission-issue.png)

重新打开**系统设置**并把已有条目重新打开是不够的：macOS 仍会把那个条目与旧版本关联。你需要删除旧条目，再重新添加更新后的应用：

1. 打开**系统设置 → 隐私与安全性 → 录屏与系统录音**。
2. 选中已有的 **Power Interview AI** 条目，点击 **-** 按钮将其删除。

   ![从“录屏与系统录音”中删除旧的 Power Interview AI 条目](/media/docs/macos/remove-old-app.png)

3. 点击 **+** 按钮重新添加应用。

   ![点击 + 按钮重新添加应用](/media/docs/macos/add-new-app-1.png)

4. 在文件选择器中前往**应用程序**，选择 **Power Interview AI**，然后点击**打开**。

   ![从“应用程序”文件夹中选择 Power Interview AI](/media/docs/macos/add-new-app-2.png)

5. 重启 Power Interview AI。屏幕录制权限此时应显示为已授权。

---

## 身份验证 {#authentication}

### 无法登录：提示“邮箱或密码错误” {#cannot-log-in---incorrect-email-or-password-error}

- 在 [powerinterviewai.com](https://www.powerinterviewai.com/) 上确认你的邮箱和密码是否正确。
- 如果你最近修改或重置过密码，请使用新密码。如果忘记了密码，请在登录界面使用**忘记密码？**。
- 检查网络连接是否正常。

### 登录后会话立即过期 {#session-expires-immediately-after-login}

- 无论在应用中还是在网站上修改或重置密码，都会让你在所有设备上退出登录。请用新密码重新登录。
- 如果这种情况反复出现，请通过本页末尾的方式联系支持团队。

---

## 后端与服务连接 {#backend-service-connectivity}

### 无法连接到后端服务 {#cannot-connect-to-the-backend-services}

应用会在启动时以及会话期间定期检查与后端服务的连接。如果某项服务无法访问，相应的功能（转录、AI 建议）将无法使用。

**诊断步骤：**

1. 检查网络连接。
2. 在浏览器中访问 [powerinterviewai.com](https://www.powerinterviewai.com/)，确认服务没有在维护。
3. 检查防火墙或 VPN 是否拦截了出站的 WebSocket 连接（应用通过 HTTPS 连接，端口 443）。
4. 暂时关闭 VPN 后重试。

---

## 转录 {#transcription}

### 完全没有转录内容 {#no-transcription-appearing-at-all}

1. 确认会话正在**运行**：控制栏显示**停止**和绿色的**正在聆听**指示。
2. 从控制栏打开**音频选项**（麦克风图标），确认选中的是你说话所用的麦克风。

   ![音频选项：确认选中了正确的麦克风](/media/docs/app/audio-options.png)

3. 说话并观察**正在聆听**旁边的音量表：它应随你的声音跳动。会话期间不会显示你自己说的话，只在保存的报告中出现；屏幕上显示的是面试官说的话。
4. 确认后端可以访问：转录是在后端处理的。可以访问 [powerinterviewai.com](https://www.powerinterviewai.com/) 来排除服务中断的可能。
5. 重新开始会话。

### 只转录了你的声音（没有面试官的） {#only-your-voice-is-being-transcribed-not-the-interviewers}

出现这种情况时，等待界面会提示你：“能听到你的声音，但还听不到面试官。”面试官的声音通过系统音频回环采集：这台电脑正在播放的任何声音都会被自动采集。如果面试官的通道没有声音：

1. 确认通话是在这台电脑上、通过其默认播放设备播放的，而不是在手机或其他设备上。
2. 检查系统的音量合成器：视频通话应用的音量不应被静音或调为零。
3. 在 macOS 上，检查 **Power Interview AI** 是否已在**系统设置 → 隐私与安全性 → 录屏与系统录音**中开启。
4. 能听到通话声音后，重新开始会话。

### 转录不准确或乱码 {#transcription-is-inaccurate-or-garbled}

- 换到更安静的环境，或使用更好的麦克风。
- 不要说得太快；自然的语速能显著提高语音识别的准确度。
- 检查麦克风是否收进了背景噪音（风扇、空调、键盘）。使用指向性或降噪麦克风。

### 转录有明显延迟 {#transcription-has-significant-delay}

- 短暂延迟（1 到 3 秒）对流式语音识别来说是正常的。更长的延迟说明网络有问题。
- 检查你的上传带宽。转录流会持续向后端发送音频数据。
- 如果在使用 VPN，尝试关闭它，或切换到延迟更低的 VPN 服务器。

### 语言按钮变红并显示“仅建议已切换” {#the-language-button-is-red-and-says-suggestions-only}

你在会话中途更改了面试语言，但只生效了一半：建议已经用新语言生成，但转录还没有以新语言重新连接。应用会持续重试。

设置本身已经保存，所以：

1. 稍等片刻，并检查网络连接。
2. 如果一直没有恢复，按**停止**，如需保留面试就先保存，然后重新启动实时助手。下一场会话会用已保存的语言打开两个音频通道，警告随之消失。

失败时刻意保留设置而不是回滚。如果回滚，你就再也没有办法切换到你选择的语言了。

### 我的转录是一种语言，回答却是另一种语言 {#my-transcript-is-in-one-language-and-my-answers-are-in-another}

原因同上，请参阅上一条。这正是红色语言按钮在提示你的情况，停止并重新启动助手即可解决。

### 我在面试中途换了麦克风，但什么都没变 {#i-switched-microphone-mid-interview-and-nothing-changed}

如果你选择的设备无法打开（被拔出、被其他应用占用或因权限被拦截），会话会刻意继续使用原来的麦克风，而不是变成完全没有声音。控制栏会标出出错的设备，音频选项对话框也会写明是哪个设备。

1. 检查设备是否已连接，且没有被其他通话应用占用。
2. 在 macOS 上，确认应用仍有麦克风权限（参见上文的 **macOS 权限**）。
3. 设备空闲后，再次选择它。

---

## AI 建议 {#ai-suggestions}

### 没有生成回答建议 {#no-reply-suggestions-are-generated}

- 在 Windows 10 或 Mac 上，检查面试官的声音是否通过扬声器播放。你的麦克风也能听到他们，应用可能会把他们的问题当作你说的话而不作回答。请调低音量，或改用耳机收听。在 Windows 11 上，应用会从你的麦克风中去除对方的声音。
- 如果面试官在你说话时提问，会在你停顿后再回答。如果你接着自己回答了这个问题，这条建议会被丢弃。
- 随时可以按 `Ctrl+Shift+F11` 主动请求建议。
- 确认后端可以访问（参见[无法连接到后端服务](#cannot-connect-to-the-backend-services)）。
- 确认会话处于活动状态且转录正在运行。建议需要对话数据。

### 建议太泛，与面试无关 {#suggestions-are-generic-and-not-relevant-to-the-interview}

- 你的**个人资料**字段可能过于简略。补充更多关于你的经历、任职履历和技能的细节。
- 你的**背景信息**字段可能与当前面试不符。在面试开始前，用实际的职位描述更新它。
- 如果你应聘的是技术岗位，请在背景信息字段中写明具体的技术栈。

### 建议在句子中途被截断 {#suggestions-are-cut-off-mid-sentence}

- 在流式输出期间停止会话时可能会出现这种情况。重新开始会话；面试官的下一个问题会得到新的建议。
- 连接中断时，已收到的文字会保留，并在下方显示错误。检查网络连接后，按 `Ctrl+Shift+F11` 重新请求。

---

## 代码建议 {#code-suggestions}

### 截图是空白或全黑的 {#screenshot-capture-produces-a-blank-or-black-image}

- 部分应用使用的硬件加速会阻止软件层面的屏幕捕获。
  - 在 Chrome/Edge 中：在浏览器的“系统”设置中关闭图形（硬件）加速，然后重启浏览器。
  - 对于其他应用：先用操作系统自带的截图工具截一张，以确认问题是否只出在该应用上。
- 按 `Ctrl+Shift+F9` 时，确保目标窗口没有被最小化。

### 代码建议不正确或没有解决问题 {#code-suggestion-is-incorrect-or-does-not-address-the-problem}

- 补充截取包含边界情况、约束条件或示例输入输出的截图（每张按一次 `Ctrl+Shift+F9`）。
- 为新题截图之前，先清除上一组截图（`Ctrl+Shift+F10`）。
- 截图前放大题目的相关部分，让模型拿到分辨率更高的文字。

---

## 快捷键 {#hotkeys}

本页的快捷键以 Windows 形式书写。在 macOS 上，基础修饰键是 **Control+Option**（`⌃⌥`）而不是 `Ctrl+Shift`，所以 `Ctrl+Shift+Q` 对应 `⌃⌥Q`，依此类推。两列并排对照请参阅[完整快捷键参考](/docs/live-interview)。

### 快捷键不起作用 {#hotkeys-are-not-working}

- Power Interview AI 通过 Electron 注册全局快捷键。其他应用可能已经占用了相同的组合键。
  - 检查是否有冲突的应用：录屏软件、游戏悬浮层、其他效率工具。
  - 退出可能冲突的应用，测试快捷键是否能注册成功。
- 重启 Power Interview AI 以重新注册快捷键。

### 按 `Ctrl+Shift+Q` 关闭的是浏览器标签页而不是助手 {#pressing-ctrlshiftq-closes-the-browser-tab-instead-of-the-assistant}

- 只有在 Power Interview AI 成功注册了全局快捷键时，这个快捷键才会正确生效。如果没有注册成功（由于冲突），操作系统或前台应用可能会自行处理这个组合键。
- 可以改用界面上的“停止”按钮。

---

## 窗口管理 {#window-management}

### 应用窗口移出了屏幕，找不到了 {#the-app-window-went-off-screen-and-cannot-be-found}

使用窗口放置快捷键把它找回来：

- `Ctrl+Shift+5`：屏幕中央
- `Ctrl+Shift+1`：左下角

如果窗口仍然看不到，或者它在隐身模式下被最小化了（隐身模式下没有任务栏按钮），请再次启动 Power Interview AI：它不会启动第二个实例，而是把已有的窗口调出来。

---

## 数据与隐私 {#data-privacy}

### 我想清除会话数据（转录和建议） {#i-want-to-clear-session-data-transcripts-and-suggestions}

转录和建议只保存在内存中，除非你保存，否则不会写入磁盘。按**停止**，并在保存提示中选择**放弃并返回首页**，它们就会被清除。你的个人资料、登录凭据和配置不受影响。

### 我想退出登录并删除账户数据 {#i-want-to-sign-out-and-remove-my-account-data}

打开账户菜单（导航栏底部你的首字母，或标题栏中的 ☰），选择**退出登录**。会话令牌和设备设置等本地数据由 Electron Store 管理，保存在你的用户配置文件夹中（Windows 上为 `%AppData%\power-interview-ai`，macOS 上为 `~/Library/Application Support/power-interview-ai`）。退出登录后，你可以手动删除这个文件夹，以移除所有本地存储的数据。你的面试配置（全名、个人资料/简历、背景信息）与账户一起保存，而不在那个文件夹中，所以下次登录时会恢复。

### 应用自动让我退出登录 {#the-app-is-logging-me-out-automatically}

会话在七天未使用后过期，修改或重置密码也会让所有设备退出登录。请重新登录。

---

## 获取更多帮助 {#getting-further-help}

如果以上方法都没能解决你的问题：

- **邮箱**：[support@powerinterviewai.com](mailto:support@powerinterviewai.com)
- **Discord**：[discord.gg/TJJp5azK7Z](https://discord.gg/TJJp5azK7Z)
- **Telegram**：[t.me/power_interview_ai](https://t.me/power_interview_ai)
- **GitHub Issues**：在 [github.com/PowerInterviewAI/client-app](https://github.com/PowerInterviewAI/client-app) 提交 issue

报告问题时，请提供：

- 你的操作系统及版本
- Power Interview AI 版本（显示在应用内**帮助文档**页面的顶部）
- 你预期的结果与实际发生的情况
- 重现问题的步骤
