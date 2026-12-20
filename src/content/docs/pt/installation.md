# Instalação {#installation}

Instale o Power Interview AI no Windows ou no macOS com o instalador pronto e, depois, conclua a configuração inicial. A linha de comando e a compilação a partir do código ficam no final.

---

## Baixar o instalador (recomendado) {#download-the-installer-recommended}

| Seu computador                           | Requisitos                | Download                                                   |
| ---------------------------------------- | ------------------------- | ---------------------------------------------------------- |
| Windows                                  | Windows 10 ou 11, 64 bits | [Instalador para Windows (.exe)]({{downloadWindows}})      |
| Mac com Apple Silicon (M1 e posteriores) | macOS 14.4 ou posterior   | [Instalador para Apple Silicon (.dmg)]({{downloadMacArm}}) |
| Mac com processador Intel                | macOS 14.4 ou posterior   | [Instalador para Intel (.dmg)]({{downloadMacIntel}})       |

Não sabe qual é o seu Mac? Abra o menu Apple e escolha **Sobre Este Mac**. Se aparecer **Chip**, como Apple M2, é Apple Silicon. Se aparecer um **Processador** Intel, use o instalador para Intel.

### No Windows {#on-windows}

1. Abra o arquivo `.exe` baixado.
2. Se aparecer **O Windows protegeu o computador**, clique em **Mais informações** e depois em **Executar assim mesmo**. O instalador ainda não tem assinatura de código, por isso o Windows não o reconhece.
3. Siga o instalador e depois abra o **Power Interview AI**.

![Executando o instalador no Windows](/media/docs/install/windows.png)

### No macOS {#on-macos}

1. Abra o arquivo `.dmg` baixado.
2. Arraste o **Power Interview AI** para **Aplicativos**.
3. Abra o app a partir de **Aplicativos**.

![Arrastando o Power Interview AI para a pasta Aplicativos](/media/docs/install/macos.png)

### Atualizações {#updates}

O app se atualiza sozinho, então você só faz isso uma vez. As versões anteriores estão na [página de versões](https://github.com/PowerInterviewAI/client-app/releases).

---

## Configuração inicial {#first-run-setup}

![Assistente de configuração inicial: escolha do idioma do app](/media/docs/app/first-run-setup.png)

Depois de abrir o app pela primeira vez:

1. **Entre** com sua conta do Power Interview AI.
2. **Siga o assistente de configuração.** As oito etapas são o idioma do app, seu perfil (nome e currículo), o contexto da vaga, o idioma da entrevista, seu microfone, o estilo das sugestões, as sugestões ao vivo nas entrevistas simuladas e o tamanho da interface.
3. **Mude o que quiser depois**: seu perfil e o contexto da vaga ficam em **Conta**, e o resto em **Configurações**, onde também dá para refazer a configuração.

Depois da configuração, a tela inicial oferece **Iniciar entrevista simulada** e **Iniciar assistente ao vivo**.

![A tela inicial no macOS](/media/docs/macos/home.jpg)

### Permissões no macOS {#permissions-on-macos}

Uma sessão ao vivo no macOS precisa de três permissões. O app as verifica quando você clica em **Iniciar assistente ao vivo** e mostra o que está faltando:

- **Microfone**, para ouvir você.
- **Gravação de tela**, para as sugestões de código a partir de uma captura de tela e para o som da chamada. O macOS aplica essa permissão depois que você reinicia o app.
- **Áudio do sistema**, para ouvir o entrevistador. Clique em **Conceder acesso**: o app toca um som curto e baixo e tenta ouvi-lo. Se o macOS perguntar, permita o acesso.

![As três permissões do macOS, com o Áudio do sistema ainda não concedido](/media/docs/macos/permissions.jpg)

Quando as três mostrarem **Acesso concedido**, clique em **Começar**. Se alguma não mostrar, veja [Permissões no macOS](/docs/troubleshooting#macos-permissions).

---

## Instalar pela linha de comando {#install-from-the-command-line}

Estes comandos baixam o mesmo instalador e o abrem. Depois, siga os passos para [Windows](#on-windows) ou [macOS](#on-macos) acima.

### Windows (PowerShell) {#windows-powershell}

```powershell
$release = Invoke-RestMethod -Uri "https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest"
$asset = $release.assets | Where-Object { $_.name -like "*Setup*.exe" } | Select-Object -First 1
Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $asset.name
Start-Process ".\$($asset.name)"
```

### Windows (Prompt de Comando) {#windows-command-prompt}

O `curl.exe` já vem no Windows 10/11, mas o cmd.exe não tem um leitor de JSON embutido, então este comando recorre ao PowerShell para ler as informações da versão:

```bat
powershell -Command "$release = Invoke-RestMethod -Uri 'https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest'; $asset = $release.assets | Where-Object { $_.name -like '*Setup*.exe' } | Select-Object -First 1; Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $asset.name; Start-Process -FilePath ('.\' + $asset.name)"
```

### macOS (Terminal) {#macos-terminal}

Funciona tanto em Apple Silicon (arm64) quanto em Intel (x86_64): o comando escolhe a versão certa a partir de `uname -m`:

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

Desde a v1.6.3, as duas versões trazem uma marca de arquitetura (`-arm64` ou `-x64`) no nome do arquivo, e é por isso que o ramo Intel exclui `-arm64` em vez de procurar `x86_64`.

Se você quiser uma versão específica em vez da mais recente, defina `VERSION` e a
URL de download pode ser montada diretamente (abaixo ela já vem preenchida com a versão atual):

```bash
VERSION={{version}}
SUF="-x64"; [ "$(uname -m)" = "arm64" ] && SUF="-arm64"
DMG="Power.Interview.AI-$VERSION$SUF.dmg"
curl -L -o "$DMG" "https://github.com/PowerInterviewAI/client-app/releases/download/v$VERSION/$DMG"
open "$DMG"
```

As versões a partir da v1.9.5 são assinadas e autenticadas (notarized) pela Apple, então abrem normalmente. Se o macOS disser que uma versão mais antiga está danificada ou bloqueada, execute `xattr -cr "/Applications/Power Interview AI.app"`.

---

## Executar a partir do código {#run-from-source}

Para desenvolvedores. Uma versão de desenvolvimento se comunica com um backend em `http://localhost` (porta 80), não com o serviço hospedado, então use o instalador se você só quer o app.

### Requisitos do sistema {#system-requirements}

| Requisito           | Versão mínima                                           |
| ------------------- | ------------------------------------------------------- |
| Sistema operacional | Windows 10/11 ou macOS 14.4+                            |
| Node.js             | 22.15+                                                  |
| pnpm                | 11+ (gerenciado via `packageManager` no `package.json`) |

### Configuração {#setup}

```bash
git clone https://github.com/PowerInterviewAI/client-app
cd client-app
pnpm install
pnpm electron:dev
```

`pnpm start` executa o mesmo comando.
