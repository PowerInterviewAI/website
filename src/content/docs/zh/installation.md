# 安装 {#installation}

使用现成的安装程序在 Windows 或 macOS 上安装 Power Interview AI，然后完成首次启动设置。命令行安装和从源码构建放在最后。

---

## 下载安装程序（推荐） {#download-the-installer-recommended}

| 你的电脑                            | 要求                     | 下载                                                 |
| ----------------------------------- | ------------------------ | ---------------------------------------------------- |
| Windows                             | Windows 10 或 11，64 位  | [Windows 安装程序（.exe）]({{downloadWindows}})      |
| Apple 芯片 Mac（M1 及更新机型）     | macOS 14.4 或更高版本    | [Apple 芯片安装程序（.dmg）]({{downloadMacArm}})     |
| Intel 处理器的 Mac                  | macOS 14.4 或更高版本    | [Intel 安装程序（.dmg）]({{downloadMacIntel}})       |

不确定你的 Mac 是哪种？打开苹果菜单，选择**关于本机**。如果显示的是**芯片**（例如 Apple M2），就是 Apple 芯片。如果显示的是 Intel **处理器**，请选择 Intel 安装程序。

### 在 Windows 上 {#on-windows}

1. 打开下载的 `.exe` 文件。
2. 如果看到 **Windows 已保护你的电脑**，点击**更多信息**，然后点击**仍要运行**。安装程序目前还没有代码签名，所以 Windows 无法识别它。
3. 按照安装程序的提示完成安装，然后打开 **Power Interview AI**。

![运行 Windows 安装程序](/media/docs/install/windows.png)

### 在 macOS 上 {#on-macos}

1. 打开下载的 `.dmg` 文件。
2. 将 **Power Interview AI** 拖到**应用程序**中。
3. 从**应用程序**中打开它。

![将 Power Interview AI 拖入“应用程序”文件夹](/media/docs/install/macos.png)

### 更新 {#updates}

应用会自动更新，所以这些步骤只需做一次。旧版本可在[发布页面](https://github.com/PowerInterviewAI/client-app/releases)找到。

---

## 首次启动设置 {#first-run-setup}

![首次启动设置向导：选择应用语言](/media/docs/app/first-run-setup.png)

第一次启动应用后：

1. 使用你的 Power Interview AI 账户**登录**。
2. **按照设置向导操作。** 共八个步骤：应用语言、你的个人资料（名字和简历）、职位背景、面试语言、麦克风、建议样式、模拟面试中的实时建议，以及界面大小。
3. **之后随时可以修改**：个人资料和职位背景在**账户**中，其余设置在**设置**中，在那里也可以重新运行设置向导。

完成设置后，主屏幕会提供**开始模拟面试**和**启动实时助手**。

![macOS 上的主屏幕](/media/docs/macos/home.jpg)

### macOS 上的权限 {#permissions-on-macos}

在 macOS 上进行实时会话需要三项权限。点击**启动实时助手**时，应用会检查这些权限并显示缺少哪一项：

- **麦克风**，用于听到你的声音。
- **屏幕录制**，用于根据截图生成代码建议，以及获取通话的声音。macOS 会在你重启应用后使其生效。
- **系统音频**，用于听到面试官的声音。点击**授予权限**：应用会播放一声短促轻微的提示音并检测是否能听到。如果 macOS 询问，请允许访问。

![三项 macOS 权限，其中系统音频尚未授予](/media/docs/macos/permissions.jpg)

当三项都显示**已授权**后，点击**开始**。如果有一项没有显示，请参阅 [macOS 权限](/docs/troubleshooting#macos-permissions)。

---

## 通过命令行安装 {#install-from-the-command-line}

这些命令会下载同一个安装程序并打开它。然后按照上面的 [Windows](#on-windows) 或 [macOS](#on-macos) 步骤操作。

### Windows（PowerShell） {#windows-powershell}

```powershell
$release = Invoke-RestMethod -Uri "https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest"
$asset = $release.assets | Where-Object { $_.name -like "*Setup*.exe" } | Select-Object -First 1
Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $asset.name
Start-Process ".\$($asset.name)"
```

### Windows（命令提示符） {#windows-command-prompt}

Windows 10/11 内置了 `curl.exe`，但 cmd.exe 没有内置的 JSON 解析器，所以这里调用 PowerShell 来读取版本信息：

```bat
powershell -Command "$release = Invoke-RestMethod -Uri 'https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest'; $asset = $release.assets | Where-Object { $_.name -like '*Setup*.exe' } | Select-Object -First 1; Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $asset.name; Start-Process -FilePath ('.\' + $asset.name)"
```

### macOS（终端） {#macos-terminal}

适用于 Apple 芯片（arm64）和 Intel（x86_64）：命令会根据 `uname -m` 选择对应的版本：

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

从 v1.6.3 起，两个版本的文件名中都带有架构标记（`-arm64` 或 `-x64`），所以 Intel 分支是排除 `-arm64`，而不是匹配 `x86_64`。

如果你想要某个特定版本而不是最新版本，设置 `VERSION` 即可直接拼出下载地址（下面预填的是当前版本）：

```bash
VERSION={{version}}
SUF="-x64"; [ "$(uname -m)" = "arm64" ] && SUF="-arm64"
DMG="Power.Interview.AI-$VERSION$SUF.dmg"
curl -L -o "$DMG" "https://github.com/PowerInterviewAI/client-app/releases/download/v$VERSION/$DMG"
open "$DMG"
```

从 v1.9.5 起的版本均经过 Apple 签名和公证，可以正常打开。如果 macOS 提示旧版本已损坏或被阻止，请运行 `xattr -cr "/Applications/Power Interview AI.app"`。

---

## 从源码运行 {#run-from-source}

面向开发者。开发版连接的是 `http://localhost`（端口 80）上的后端，而不是托管服务，所以如果你只想使用应用，请用安装程序。

### 系统要求 {#system-requirements}

| 要求     | 最低版本                                             |
| -------- | ---------------------------------------------------- |
| 操作系统 | Windows 10/11 或 macOS 14.4+                         |
| Node.js  | 22.15+                                               |
| pnpm     | 11+（通过 `package.json` 中的 `packageManager` 管理） |

### 设置 {#setup}

```bash
git clone https://github.com/PowerInterviewAI/client-app
cd client-app
pnpm install
pnpm electron:dev
```

`pnpm start` 运行的是同一个命令。
