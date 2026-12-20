# Installation {#installation}

Installez Power Interview AI sous Windows ou macOS avec l’installateur prêt à l’emploi, puis terminez la configuration initiale. La ligne de commande et la compilation depuis les sources viennent en dernier.

---

## Télécharger l’installateur (recommandé) {#download-the-installer-recommended}

| Votre ordinateur                            | Configuration requise          | Téléchargement                                             |
| ------------------------------------------- | ------------------------------ | ---------------------------------------------------------- |
| Windows                                     | Windows 10 ou 11, 64 bits      | [Installateur Windows (.exe)]({{downloadWindows}})         |
| Mac Apple Silicon (M1 et ultérieurs)        | macOS 14.4 ou version ultérieure | [Installateur Apple Silicon (.dmg)]({{downloadMacArm}})  |
| Mac avec processeur Intel                   | macOS 14.4 ou version ultérieure | [Installateur Intel (.dmg)]({{downloadMacIntel}})        |

Vous ne savez pas quel Mac vous avez ? Ouvrez le menu Apple et choisissez **À propos de ce Mac**. Si une **Puce** est indiquée, par exemple Apple M2, c’est un Mac Apple Silicon. Si c’est un **Processeur** Intel qui est indiqué, prenez l’installateur Intel.

### Sous Windows {#on-windows}

1. Ouvrez le fichier `.exe` téléchargé.
2. Si le message **Windows a protégé votre ordinateur** s’affiche, cliquez sur **Informations complémentaires**, puis sur **Exécuter quand même**. L’installateur n’est pas encore signé, Windows ne le reconnaît donc pas.
3. Suivez l’installateur, puis ouvrez **Power Interview AI**.

![Exécution de l’installateur Windows](/media/docs/install/windows.png)

### Sous macOS {#on-macos}

1. Ouvrez le fichier `.dmg` téléchargé.
2. Faites glisser **Power Interview AI** dans **Applications**.
3. Ouvrez-le depuis **Applications**.

![Glisser Power Interview AI dans le dossier Applications](/media/docs/install/macos.png)

### Mises à jour {#updates}

L’application se met à jour toute seule : vous ne faites cela qu’une fois. Les versions plus anciennes se trouvent sur la [page des versions](https://github.com/PowerInterviewAI/client-app/releases).

---

## Configuration initiale {#first-run-setup}

![Assistant de configuration initiale : choix de la langue de l’application](/media/docs/app/first-run-setup.png)

Au premier lancement de l’application :

1. **Connectez-vous** avec votre compte Power Interview AI.
2. **Suivez l’assistant de configuration.** Ses huit étapes sont la langue de l’application, votre profil (nom et CV), le contexte du poste, la langue de l’entretien, votre micro, le style des suggestions, les suggestions en direct pendant les entretiens d’entraînement, et la taille de l’interface.
3. **Modifiez tout cela plus tard** : votre profil et le contexte du poste se trouvent dans **Compte**, le reste dans **Réglages**, d’où vous pouvez aussi relancer la configuration.

Une fois la configuration terminée, l’écran d’accueil propose **Démarrer un entretien d’entraînement** et **Démarrer l’assistant en direct**.

![L’écran d’accueil sur macOS](/media/docs/macos/home.jpg)

### Autorisations sur macOS {#permissions-on-macos}

Une séance en direct sur macOS nécessite trois autorisations. L’application les vérifie quand vous cliquez sur **Démarrer l’assistant en direct** et indique celles qui manquent :

- **Micro**, pour vous entendre.
- **Enregistrement de l’écran**, pour les suggestions de code à partir d’une capture d’écran et pour le son de l’appel. macOS l’applique après le redémarrage de l’application.
- **Audio du système**, pour entendre le recruteur. Cliquez sur **Autoriser l’accès** : l’application joue un son bref et discret et l’écoute. Si macOS le demande, autorisez l’accès.

![Les trois autorisations macOS, avec l’audio du système encore à accorder](/media/docs/macos/permissions.jpg)

Quand les trois indiquent **Accès autorisé**, cliquez sur **Commencer**. Si l’une d’elles ne l’indique pas, consultez [Autorisations macOS](/docs/troubleshooting#macos-permissions).

---

## Installer depuis la ligne de commande {#install-from-the-command-line}

Ces commandes téléchargent le même installateur et l’ouvrent. Suivez ensuite les étapes [Windows](#on-windows) ou [macOS](#on-macos) ci-dessus.

### Windows (PowerShell) {#windows-powershell}

```powershell
$release = Invoke-RestMethod -Uri "https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest"
$asset = $release.assets | Where-Object { $_.name -like "*Setup*.exe" } | Select-Object -First 1
Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $asset.name
Start-Process ".\$($asset.name)"
```

### Windows (invite de commandes) {#windows-command-prompt}

`curl.exe` est intégré à Windows 10/11, mais cmd.exe n’a pas d’analyseur JSON intégré ; cette commande passe donc par PowerShell pour lire les informations de version :

```bat
powershell -Command "$release = Invoke-RestMethod -Uri 'https://api.github.com/repos/PowerInterviewAI/client-app/releases/latest'; $asset = $release.assets | Where-Object { $_.name -like '*Setup*.exe' } | Select-Object -First 1; Invoke-WebRequest -Uri $asset.browser_download_url -OutFile $asset.name; Start-Process -FilePath ('.\' + $asset.name)"
```

### macOS (Terminal) {#macos-terminal}

Fonctionne sur Apple Silicon (arm64) comme sur Intel (x86_64) : la commande choisit la version correspondante d’après `uname -m` :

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

Depuis la v1.6.3, les deux versions portent une indication d’architecture (`-arm64` ou `-x64`) dans leur nom de fichier : c’est pourquoi la branche Intel exclut `-arm64` au lieu de rechercher `x86_64`.

Si vous voulez une version précise plutôt que la plus récente, définissez `VERSION` : l’URL de téléchargement peut alors être construite directement (elle est préremplie ci-dessous avec la version actuelle) :

```bash
VERSION={{version}}
SUF="-x64"; [ "$(uname -m)" = "arm64" ] && SUF="-arm64"
DMG="Power.Interview.AI-$VERSION$SUF.dmg"
curl -L -o "$DMG" "https://github.com/PowerInterviewAI/client-app/releases/download/v$VERSION/$DMG"
open "$DMG"
```

Les versions à partir de la v1.9.5 sont signées et notariées par Apple : elles s’ouvrent normalement. Si macOS indique qu’une version plus ancienne est endommagée ou bloquée, exécutez `xattr -cr "/Applications/Power Interview AI.app"`.

---

## Lancer depuis les sources {#run-from-source}

Pour les développeurs. Une version de développement communique avec un backend sur `http://localhost` (port 80), et non avec le service hébergé : utilisez l’installateur si vous voulez simplement l’application.

### Configuration requise {#system-requirements}

| Élément                 | Version minimale                                     |
| ----------------------- | ---------------------------------------------------- |
| Système d’exploitation  | Windows 10/11 ou macOS 14.4+                         |
| Node.js                 | 22.15+                                               |
| pnpm                    | 11+ (géré via `packageManager` dans `package.json`)  |

### Mise en place {#setup}

```bash
git clone https://github.com/PowerInterviewAI/client-app
cd client-app
pnpm install
pnpm electron:dev
```

`pnpm start` exécute la même commande.
