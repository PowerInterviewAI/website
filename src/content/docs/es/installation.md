# Instalación {#installation}

Instala Power Interview AI en Windows o macOS con el instalador listo para usar y completa la configuración inicial. La línea de comandos y la compilación desde el código van al final.

---

## Descargar el instalador (recomendado) {#download-the-installer-recommended}

| Tu equipo                                | Requisitos                  | Descarga                                                  |
| ---------------------------------------- | --------------------------- | --------------------------------------------------------- |
| Windows                                  | Windows 10 u 11, de 64 bits | [Instalador para Windows (.exe)]({{downloadWindows}})     |
| Mac con Apple Silicon (M1 y posteriores) | macOS 14.4 o posterior      | [Instalador para Apple Silicon (.dmg)]({{downloadMacArm}}) |
| Mac con procesador Intel                 | macOS 14.4 o posterior      | [Instalador para Intel (.dmg)]({{downloadMacIntel}})      |

¿No sabes qué Mac tienes? Abre el menú Apple y elige **Acerca de este Mac**. Si aparece un **Chip**, como Apple M2, es Apple Silicon. Si aparece un **Procesador** Intel, descarga el instalador para Intel.

### En Windows {#on-windows}

1. Abre el archivo `.exe` descargado.
2. Si ves **Windows protegió tu PC**, haz clic en **Más información** y luego en **Ejecutar de todas formas**. El instalador todavía no está firmado digitalmente, así que Windows no lo reconoce.
3. Sigue el instalador y abre **Power Interview AI**.

![Ejecución del instalador de Windows](/media/docs/install/windows.png)

### En macOS {#on-macos}

1. Abre el archivo `.dmg` descargado.
2. Arrastra **Power Interview AI** a **Aplicaciones**.
3. Ábrelo desde **Aplicaciones**.

![Arrastrar Power Interview AI a la carpeta Aplicaciones](/media/docs/install/macos.png)

### Actualizaciones {#updates}

La app se actualiza sola, así que esto solo lo haces una vez. Las versiones anteriores están en la [página de versiones](https://github.com/PowerInterviewAI/client-app/releases).

---

## Configuración inicial {#first-run-setup}

![Asistente de configuración inicial: elegir el idioma de la aplicación](/media/docs/app/first-run-setup.png)

La primera vez que abras la app:

1. **Inicia sesión** con tu cuenta de Power Interview AI.
2. **Sigue el asistente de configuración.** Sus ocho pasos son el idioma de la aplicación, tu perfil (nombre y CV), el contexto del puesto, el idioma de la entrevista, tu micrófono, el estilo de las sugerencias, las sugerencias en directo en las entrevistas de práctica y el tamaño de la interfaz.
3. **Cambia lo que quieras más adelante**: tu perfil y el contexto del puesto están en **Cuenta**, y el resto en **Configuración**, desde donde también puedes volver a ejecutar la configuración.

Tras la configuración, la pantalla de inicio ofrece **Iniciar entrevista de práctica** e **Iniciar asistente en directo**.

![La pantalla de inicio en macOS](/media/docs/macos/home.jpg)

### Permisos en macOS {#permissions-on-macos}

Una sesión en directo en macOS necesita tres permisos. La app los comprueba al hacer clic en **Iniciar asistente en directo** y muestra los que faltan:

- **Micrófono**, para oírte.
- **Grabación de pantalla**, para las sugerencias de código a partir de una captura y para el sonido de la llamada. macOS lo aplica después de reiniciar la app.
- **Audio del sistema**, para oír al entrevistador. Haz clic en **Conceder acceso**: la app reproduce un tono breve y suave y lo escucha. Si macOS lo pide, permite el acceso.

![Los tres permisos de macOS, con el audio del sistema aún por conceder](/media/docs/macos/permissions.jpg)

Cuando los tres muestren **Acceso concedido**, haz clic en **Empezar**. Si alguno no lo muestra, consulta [Permisos de macOS](/docs/troubleshooting#macos-permissions).

---

## Instalar desde la línea de comandos {#install-from-the-command-line}

Estos comandos descargan el mismo instalador y lo abren. Después, sigue los pasos para [Windows](#on-windows) o [macOS](#on-macos) de arriba.

### Windows (PowerShell) {#windows-powershell}

```powershell
$release = Invoke-RestMethod -Uri "https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest"
$asset = $release.assets | Where-Object { $_.name -like "*Setup*.exe" } | Select-Object -First 1
Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $asset.name
Start-Process ".\$($asset.name)"
```

### Windows (Símbolo del sistema) {#windows-command-prompt}

`curl.exe` viene integrado en Windows 10/11, pero cmd.exe no tiene un analizador de JSON integrado, así que este comando recurre a PowerShell para leer la información de la versión:

```bat
powershell -Command "$release = Invoke-RestMethod -Uri 'https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest'; $asset = $release.assets | Where-Object { $_.name -like '*Setup*.exe' } | Select-Object -First 1; Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $asset.name; Start-Process -FilePath ('.\' + $asset.name)"
```

### macOS (Terminal) {#macos-terminal}

Funciona tanto en Apple Silicon (arm64) como en Intel (x86_64): el comando elige la compilación correspondiente a partir de `uname -m`:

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

Desde la v1.6.3, las dos compilaciones llevan una etiqueta de arquitectura (`-arm64` o `-x64`) en el nombre del archivo, y por eso la rama de Intel descarta `-arm64` en lugar de buscar `x86_64`.

Si quieres una versión concreta en lugar de la más reciente, define `VERSION` y la URL de descarga se puede construir directamente (abajo aparece con la versión actual):

```bash
VERSION={{version}}
SUF="-x64"; [ "$(uname -m)" = "arm64" ] && SUF="-arm64"
DMG="Power.Interview.AI-$VERSION$SUF.dmg"
curl -L -o "$DMG" "https://github.com/PowerInterviewAI/client-app/releases/download/v$VERSION/$DMG"
open "$DMG"
```

Las versiones desde la v1.9.5 están firmadas y notarizadas por Apple, así que se abren con normalidad. Si macOS indica que una versión anterior está dañada o bloqueada, ejecuta `xattr -cr "/Applications/Power Interview AI.app"`.

---

## Ejecutar desde el código {#run-from-source}

Para desarrolladores. Una compilación de desarrollo se conecta a un backend en `http://localhost` (puerto 80), no al servicio alojado, así que usa el instalador si solo quieres la app.

### Requisitos del sistema {#system-requirements}

| Requisito          | Versión mínima                                         |
| ------------------ | ------------------------------------------------------ |
| Sistema operativo  | Windows 10/11 o macOS 14.4+                            |
| Node.js            | 22.15+                                                 |
| pnpm               | 11+ (gestionado mediante `packageManager` en `package.json`) |

### Configuración {#setup}

```bash
git clone https://github.com/PowerInterviewAI/client-app
cd client-app
pnpm install
pnpm electron:dev
```

`pnpm start` ejecuta el mismo comando.
