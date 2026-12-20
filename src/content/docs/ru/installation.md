# Установка {#installation}

Установите Power Interview AI на Windows или macOS с помощью готового установщика, затем пройдите первоначальную настройку. Установка из командной строки и сборка из исходников описаны в конце.

---

## Скачайте установщик (рекомендуется) {#download-the-installer-recommended}

| Ваш компьютер                    | Требования                | Скачать                                                   |
| -------------------------------- | ------------------------- | --------------------------------------------------------- |
| Windows                          | Windows 10 или 11, 64-бит | [Установщик для Windows (.exe)]({{downloadWindows}})      |
| Mac с Apple Silicon (M1 и новее) | macOS 14.4 или новее      | [Установщик для Apple Silicon (.dmg)]({{downloadMacArm}}) |
| Mac с процессором Intel          | macOS 14.4 или новее      | [Установщик для Intel (.dmg)]({{downloadMacIntel}})       |

Не знаете, какой у вас Mac? Откройте меню Apple и выберите **Об этом Mac**. Если там указан **Чип**, например Apple M2, это Apple Silicon. Если указан **Процессор** Intel, берите установщик для Intel.

### В Windows {#on-windows}

1. Откройте скачанный файл `.exe`.
2. Если появится окно **Система Windows защитила ваш компьютер**, нажмите **Подробнее**, затем **Выполнить в любом случае**. Установщик пока не подписан цифровой подписью, поэтому Windows его не узнаёт.
3. Пройдите шаги установщика, затем откройте **Power Interview AI**.

![Запуск установщика в Windows](/media/docs/install/windows.png)

### В macOS {#on-macos}

1. Откройте скачанный файл `.dmg`.
2. Перетащите **Power Interview AI** в папку **Программы**.
3. Откройте приложение из папки **Программы**.

![Перетаскивание Power Interview AI в папку «Программы»](/media/docs/install/macos.png)

### Обновления {#updates}

Приложение обновляется само, так что всё это нужно проделать только один раз. Старые версии есть на [странице релизов](https://github.com/PowerInterviewAI/client-app/releases).

---

## Первоначальная настройка {#first-run-setup}

![Мастер первоначальной настройки - выбор языка приложения](/media/docs/app/first-run-setup.png)

После первого запуска приложения:

1. **Войдите** в свой аккаунт Power Interview AI.
2. **Пройдите мастер настройки.** В нём восемь шагов: язык приложения, ваш профиль (имя и резюме), контекст вакансии, язык собеседования, микрофон, вид подсказок, живые подсказки в пробных собеседованиях и размер интерфейса.
3. **Всё можно изменить позже**: профиль и контекст вакансии находятся в разделе **Учётная запись**, остальное - в **Настройках**, где можно и заново запустить мастер.

После настройки главный экран предлагает **Начать пробное собеседование** и **Запустить живого ассистента**.

![Главный экран в macOS](/media/docs/macos/home.jpg)

### Разрешения в macOS {#permissions-on-macos}

Для живой сессии в macOS нужны три разрешения. Приложение проверяет их, когда вы нажимаете **Запустить живого ассистента**, и показывает, чего не хватает:

- **Микрофон** - чтобы слышать вас.
- **Запись экрана** - для подсказок по коду со скриншота и для звука звонка. macOS применяет это разрешение после перезапуска приложения.
- **Системный звук** - чтобы слышать интервьюера. Нажмите **Разрешить доступ**: приложение проиграет короткий тихий сигнал и проверит, слышен ли он. Если macOS спросит, разрешите доступ.

![Три разрешения macOS, системный звук ещё не разрешён](/media/docs/macos/permissions.jpg)

Когда у всех трёх будет написано **Доступ разрешён**, нажмите **Начать**. Если хотя бы у одного этого нет, см. раздел [Разрешения macOS](/docs/troubleshooting#macos-permissions).

---

## Установка из командной строки {#install-from-the-command-line}

Эти команды скачивают тот же установщик и открывают его. Затем выполните шаги для [Windows](#on-windows) или [macOS](#on-macos), описанные выше.

### Windows (PowerShell) {#windows-powershell}

```powershell
$release = Invoke-RestMethod -Uri "https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest"
$asset = $release.assets | Where-Object { $_.name -like "*Setup*.exe" } | Select-Object -First 1
Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $asset.name
Start-Process ".\$($asset.name)"
```

### Windows (командная строка) {#windows-command-prompt}

`curl.exe` встроен в Windows 10/11, но в cmd.exe нет встроенного разбора JSON, поэтому сведения о релизе команда получает через PowerShell:

```bat
powershell -Command "$release = Invoke-RestMethod -Uri 'https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest'; $asset = $release.assets | Where-Object { $_.name -like '*Setup*.exe' } | Select-Object -First 1; Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $asset.name; Start-Process -FilePath ('.\' + $asset.name)"
```

### macOS (Терминал) {#macos-terminal}

Работает и на Apple Silicon (arm64), и на Intel (x86_64) - команда выбирает подходящую сборку по `uname -m`:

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

Начиная с v1.6.3 обе сборки содержат в имени файла метку архитектуры (`-arm64` или `-x64`), поэтому ветка для Intel отсеивает `-arm64`, а не ищет `x86_64`.

Если нужна конкретная версия, а не самая новая, задайте `VERSION`, и ссылку на скачивание можно собрать напрямую (ниже подставлен текущий релиз):

```bash
VERSION={{version}}
SUF="-x64"; [ "$(uname -m)" = "arm64" ] && SUF="-arm64"
DMG="Power.Interview.AI-$VERSION$SUF.dmg"
curl -L -o "$DMG" "https://github.com/PowerInterviewAI/client-app/releases/download/v$VERSION/$DMG"
open "$DMG"
```

Релизы начиная с v1.9.5 подписаны и нотаризованы Apple, поэтому открываются как обычно. Если macOS сообщает, что более старый релиз повреждён или заблокирован, выполните `xattr -cr "/Applications/Power Interview AI.app"`.

---

## Запуск из исходников {#run-from-source}

Для разработчиков. Сборка для разработки обращается к серверу на `http://localhost` (порт 80), а не к нашему сервису, поэтому, если вам нужно просто приложение, используйте установщик.

### Системные требования {#system-requirements}

| Требование           | Минимальная версия                                     |
| -------------------- | ------------------------------------------------------ |
| Операционная система | Windows 10/11 или macOS 14.4+                          |
| Node.js              | 22.15+                                                 |
| pnpm                 | 11+ (задаётся через `packageManager` в `package.json`) |

### Установка {#setup}

```bash
git clone https://github.com/PowerInterviewAI/client-app
cd client-app
pnpm install
pnpm electron:dev
```

`pnpm start` выполняет ту же команду.
