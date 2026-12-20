# Dépannage {#troubleshooting}

Solutions aux problèmes courants de Power Interview AI : erreurs au lancement et à la connexion, transcription absente ou en retard, suggestions vides, captures d’écran vides et raccourcis.

---

## Installation et démarrage {#installation-startup}

### Windows ou macOS bloque l’installateur {#windows-or-macos-blocks-the-installer}

- **« Windows a protégé votre ordinateur »** : l’installateur Windows n’est pas encore signé. Cliquez sur **Informations complémentaires**, puis sur **Exécuter quand même**.
- **« L’application est endommagée » sur macOS** : cela concerne les versions antérieures à la v1.9.5. Téléchargez plutôt le [dernier installateur](/docs/installation).

### L’application ne se lance pas après l’installation {#the-app-does-not-launch-after-installation}

**Causes possibles et solutions :**

- **Environnement d’exécution manquant** : vérifiez que vous utilisez une version du système prise en charge (Windows 10/11 ou macOS 14.4+).
- **Blocage par l’antivirus** : certains antivirus mettent en quarantaine les binaires des applications de bureau. Ajoutez le dossier d’installation de Power Interview AI à la liste d’exclusions de votre antivirus et relancez l’application.
- **Installation corrompue** : désinstallez l’application, supprimez les fichiers restants dans `%AppData%\power-interview-ai`, puis réinstallez-la.

### L’application s’ouvre sur un écran blanc {#the-app-opens-but-shows-a-blank-white-screen}

Cela signifie en général que le processus de rendu n’a pas pu se charger.

- Redémarrez l’application.
- Réinstallez-la avec le [dernier installateur](/docs/installation).
- Uniquement si vous lancez depuis les sources : vérifiez que le serveur de développement Vite a démarré sur le port 15173 avant qu’Electron tente de s’y connecter, et que vous avez Node.js 22.15 ou version ultérieure.

---

## Autorisations macOS {#macos-permissions}

### L’audio du système indique que le son n’a pas été entendu {#system-audio-says-the-tone-was-not-heard}

Quand vous cliquez sur **Autoriser l’accès** à côté de l’audio du système, l’application joue un son bref et discret et l’écoute. Si elle n’entend rien, c’est que macOS ne la laisse pas entendre le son de cet ordinateur :

1. Ouvrez **Réglages Système → Confidentialité et sécurité → Enregistrement de l’écran et de l’audio système** et activez **Power Interview AI**.
2. Revenez dans l’application et cliquez sur **Vérifier à nouveau**.
3. Si le son n’est toujours pas entendu, quittez l’application, rouvrez-la et relancez la séance.

Vous pouvez commencer sans cette autorisation, mais le recruteur risque de ne pas être entendu.

### L’enregistrement de l’écran ne fonctionne plus après une mise à jour de l’application sur macOS {#screen-recording-stops-working-after-updating-the-app-on-macos}

Cela concerne les mises à jour depuis une version antérieure à la v1.9.5. Ces versions étaient chacune signées séparément : macOS considère donc l’application mise à jour comme une autre application pour les autorisations. L’autorisation **Enregistrement de l’écran** de l’ancienne version ne s’applique plus à la nouvelle, et l’application affiche une fenêtre **Autorisations requises** avec l’enregistrement de l’écran marqué comme refusé.

![Fenêtre Autorisations requises indiquant que l’accès à l’enregistrement de l’écran est refusé](/media/docs/macos/permission-issue.png)

Rouvrir les **Réglages Système** et réactiver l’entrée existante ne suffit pas : macOS associe toujours cette entrée à l’ancienne version. Vous devez supprimer l’ancienne entrée et ajouter de nouveau l’application mise à jour :

1. Ouvrez **Réglages Système → Confidentialité et sécurité → Enregistrement de l’écran et de l’audio système**.
2. Sélectionnez l’entrée **Power Interview AI** existante et cliquez sur le bouton **-** pour la supprimer.

   ![Suppression de l’ancienne entrée Power Interview AI dans Enregistrement de l’écran et de l’audio système](/media/docs/macos/remove-old-app.png)

3. Cliquez sur le bouton **+** pour ajouter de nouveau l’application.

   ![Clic sur le bouton + pour ajouter de nouveau l’application](/media/docs/macos/add-new-app-1.png)

4. Dans le sélecteur de fichiers, allez dans **Applications**, sélectionnez **Power Interview AI** et cliquez sur **Ouvrir**.

   ![Sélection de Power Interview AI dans le dossier Applications](/media/docs/macos/add-new-app-2.png)

5. Redémarrez Power Interview AI. L’autorisation d’enregistrement de l’écran devrait maintenant apparaître comme accordée.

---

## Authentification {#authentication}

### Impossible de se connecter : erreur « E-mail ou mot de passe incorrect » {#cannot-log-in---incorrect-email-or-password-error}

- Vérifiez que votre e-mail et votre mot de passe sont corrects sur [powerinterviewai.com](https://www.powerinterviewai.com/).
- Si vous avez récemment changé ou réinitialisé votre mot de passe, utilisez le nouveau. Si vous l’avez oublié, utilisez **Mot de passe oublié ?** sur l’écran de connexion.
- Vérifiez que votre connexion internet est active.

### La session expire juste après la connexion {#session-expires-immediately-after-login}

- Changer ou réinitialiser votre mot de passe, dans l’application ou sur le site, vous déconnecte sur tous vos appareils. Reconnectez-vous avec le nouveau mot de passe.
- Si cela continue, contactez l’assistance grâce aux liens en bas de cette page.

---

## Connexion au backend et aux services {#backend-service-connectivity}

### Impossible de se connecter aux services backend {#cannot-connect-to-the-backend-services}

L’application vérifie la connexion aux services backend au démarrage, puis régulièrement pendant une séance. Si un service est injoignable, la fonctionnalité concernée (transcription, suggestions IA) ne fonctionnera pas.

**Étapes de diagnostic :**

1. Vérifiez votre connexion internet.
2. Ouvrez [powerinterviewai.com](https://www.powerinterviewai.com/) dans un navigateur pour vérifier que le service n’est pas en maintenance.
3. Vérifiez si un pare-feu ou un VPN bloque les connexions WebSocket sortantes (l’application se connecte en HTTPS, port 443).
4. Désactivez temporairement votre VPN et réessayez.

---

## Transcription {#transcription}

### Aucune transcription n’apparaît {#no-transcription-appearing-at-all}

1. Vérifiez que la séance est **en cours** : la barre de contrôle affiche **Arrêter** et un indicateur vert **À l’écoute**.
2. Ouvrez **Options audio** depuis la barre de contrôle (icône du micro) et vérifiez que le micro dans lequel vous parlez est sélectionné.

   ![Options audio : vérifiez que le bon micro est sélectionné](/media/docs/app/audio-options.png)

3. Parlez et regardez l’indicateur à côté de **À l’écoute** : il doit bouger avec votre voix. Vos propres paroles ne s’affichent pas pendant une séance, seulement dans le rapport enregistré ; ce qui apparaît à l’écran, c’est ce que dit le recruteur.
4. Vérifiez que le backend est joignable : la transcription est traitée sur le backend. Essayez d’ouvrir [powerinterviewai.com](https://www.powerinterviewai.com/) pour écarter une panne du service.
5. Relancez la séance.

### Seule votre voix est transcrite (pas celle du recruteur) {#only-your-voice-is-being-transcribed-not-the-interviewers}

L’écran d’attente vous le signale : « Nous vous entendons, mais pas encore le recruteur. » La voix du recruteur est captée grâce au son du système en loopback : tout ce que cet ordinateur diffuse est capté automatiquement. Si le canal du recruteur reste silencieux :

1. Vérifiez que l’appel est diffusé sur cet ordinateur et par son périphérique de lecture par défaut, et non sur un téléphone ou un autre appareil.
2. Vérifiez le mélangeur de volume du système : le son de l’application d’appel vidéo ne doit être ni coupé ni à zéro.
3. Sur macOS, vérifiez que **Power Interview AI** est activé dans **Réglages Système → Confidentialité et sécurité → Enregistrement de l’écran et de l’audio système**.
4. Relancez la séance une fois que vous entendez l’appel.

### La transcription est inexacte ou incompréhensible {#transcription-is-inaccurate-or-garbled}

- Installez-vous dans un endroit plus calme ou utilisez un meilleur micro.
- Évitez de parler trop vite ; un débit naturel améliore nettement la précision de la reconnaissance vocale.
- Vérifiez si des sources de bruit de fond (ventilateurs, climatisation, clavier) sont captées par votre micro. Utilisez un micro directionnel ou à réduction de bruit.

### La transcription a un retard important {#transcription-has-significant-delay}

- Un bref retard (1 à 3 secondes) est normal pour une reconnaissance vocale en continu. Des retards plus longs signalent un problème de réseau.
- Vérifiez votre débit montant. Le flux de transcription envoie des données audio en continu au backend.
- Si vous utilisez un VPN, essayez de le désactiver ou de passer sur un serveur VPN à plus faible latence.

### Le bouton de langue est rouge et indique « Suggestions seulement » {#the-language-button-is-red-and-says-suggestions-only}

Vous avez changé la langue de l’entretien en cours de séance, et seule une moitié du changement s’est appliquée : les suggestions sont générées dans la nouvelle langue, mais la transcription ne s’est pas encore reconnectée dans celle-ci. L’application continue d’essayer.

Le réglage lui-même est enregistré, donc :

1. Patientez un instant et vérifiez votre connexion.
2. Si elle ne revient pas, appuyez sur **Arrêter**, enregistrez l’entretien si vous voulez le garder, et relancez l’assistant en direct. La séance suivante ouvre les deux canaux audio dans la langue enregistrée, et l’avertissement disparaît.

Le réglage est volontairement conservé plutôt qu’annulé en cas d’échec. Le rétablir vous laisserait sans moyen d’accéder à la langue choisie.

### Ma transcription est dans une langue et mes réponses dans une autre {#my-transcript-is-in-one-language-and-my-answers-are-in-another}

Même cause que ci-dessus : consultez l’entrée précédente. C’est ce que vous signale le bouton de langue rouge, et arrêter puis relancer l’assistant règle le problème.

### J’ai changé de micro en plein entretien et rien n’a changé {#i-switched-microphone-mid-interview-and-nothing-changed}

Si le périphérique choisi n’a pas pu être ouvert (débranché, occupé par une autre application ou bloqué par les autorisations), la séance reste volontairement sur le micro qu’elle utilisait déjà plutôt que de se retrouver sans aucun son. La barre de contrôle signale le périphérique en échec, et la fenêtre Options audio le nomme.

1. Vérifiez que le périphérique est branché et n’est pas utilisé par une autre application d’appel.
2. Sur macOS, vérifiez que l’application a toujours l’autorisation Micro (voir **Autorisations macOS** ci-dessus).
3. Choisissez de nouveau le périphérique une fois qu’il est libre.

---

## Suggestions IA {#ai-suggestions}

### Aucune suggestion de réponse n’est générée {#no-reply-suggestions-are-generated}

- Sous Windows 10 ou sur un Mac, vérifiez si le recruteur passe par les haut-parleurs. Votre micro peut l’entendre aussi, et l’application peut prendre sa question pour vos propres paroles et ne pas y répondre. Baissez le volume ou écoutez au casque. Sous Windows 11, l’application retire sa voix de votre micro.
- Une question posée pendant que vous parlez reçoit une réponse dès que vous marquez une pause. Si vous y répondez vous-même, la suggestion est abandonnée.
- Appuyez sur `Ctrl+Shift+F11` pour demander vous-même une suggestion à tout moment.
- Vérifiez que le backend est joignable (voir [Impossible de se connecter aux services backend](#cannot-connect-to-the-backend-services)).
- Vérifiez que la séance est active et que la transcription fonctionne. Les suggestions ont besoin des données de la conversation.

### Les suggestions sont génériques et sans rapport avec l’entretien {#suggestions-are-generic-and-not-relevant-to-the-interview}

- Votre champ **Profil** est peut-être trop succinct. Ajoutez plus de détails sur votre expérience, votre parcours et vos compétences.
- Votre champ **Contexte** ne correspond peut-être pas à l’entretien actuel. Mettez-le à jour avec l’offre d’emploi réelle avant le début de l’entretien.
- Si vous passez un entretien pour un poste technique, indiquez la pile technique précise dans le champ Contexte.

### Les suggestions s’arrêtent au milieu d’une phrase {#suggestions-are-cut-off-mid-sentence}

- Cela peut arriver quand la séance est arrêtée pendant l’affichage. Relancez la séance ; la question suivante du recruteur reçoit une nouvelle suggestion.
- En cas de coupure de connexion, le texte déjà reçu est conservé et l’erreur s’affiche en dessous. Vérifiez votre connexion, puis appuyez sur `Ctrl+Shift+F11` pour redemander.

---

## Suggestions de code {#code-suggestions}

### La capture d’écran donne une image vide ou noire {#screenshot-capture-produces-a-blank-or-black-image}

- Certaines applications utilisent une accélération matérielle qui empêche la capture d’écran logicielle.
  - Dans Chrome/Edge : désactivez l’accélération graphique (matérielle) dans les paramètres Système du navigateur et redémarrez le navigateur.
  - Pour les autres applications : essayez d’abord de prendre une capture avec l’outil de capture de votre système, pour confirmer que le problème vient de l’application.
- Vérifiez que la fenêtre visée n’est pas réduite quand vous appuyez sur `Ctrl+Shift+F9`.

### La suggestion de code est fausse ou ne répond pas au problème {#code-suggestion-is-incorrect-or-does-not-address-the-problem}

- Prenez des captures supplémentaires qui montrent les cas limites, les contraintes ou les exemples d’entrées et de sorties (`Ctrl+Shift+F9` pour chacune).
- Effacez la série de captures précédente (`Ctrl+Shift+F10`) avant de capturer les images d’un nouveau problème.
- Zoomez sur la partie utile du problème avant de capturer, pour que le modèle reçoive un texte en plus haute résolution.

---

## Raccourcis {#hotkeys}

Les raccourcis de cette page sont écrits sous leur forme Windows. Sur macOS, la touche de modification de base est **Contrôle+Option** (`⌃⌥`) au lieu de `Ctrl+Shift` : `Ctrl+Shift+Q` devient donc `⌃⌥Q`, et ainsi de suite. Consultez la [référence complète des raccourcis](/docs/live-interview) pour voir les deux colonnes côte à côte.

### Les raccourcis ne fonctionnent pas {#hotkeys-are-not-working}

- Power Interview AI enregistre des raccourcis globaux via Electron. Une autre application utilise peut-être déjà la même combinaison de touches.
  - Recherchez les applications en conflit : enregistreurs d’écran, surcouches de jeu, autres outils de productivité.
  - Quittez les applications susceptibles d’entrer en conflit et vérifiez si les raccourcis s’enregistrent.
- Redémarrez Power Interview AI pour enregistrer de nouveau les raccourcis.

### Appuyer sur `Ctrl+Shift+Q` ferme l’onglet du navigateur au lieu de l’assistant {#pressing-ctrlshiftq-closes-the-browser-tab-instead-of-the-assistant}

- Ce raccourci ne fonctionne correctement que si Power Interview AI a bien enregistré son raccourci global. S’il n’est pas enregistré (à cause d’un conflit), le système ou l’application au premier plan peut interpréter la combinaison de touches à la place.
- Utilisez le bouton **Arrêter** de l’interface en solution de repli.

---

## Gestion de la fenêtre {#window-management}

### La fenêtre de l’application est sortie de l’écran et reste introuvable {#the-app-window-went-off-screen-and-cannot-be-found}

Utilisez les raccourcis de placement de la fenêtre pour la faire revenir :

- `Ctrl+Shift+5` : centre de l’écran
- `Ctrl+Shift+1` : coin inférieur gauche

Si la fenêtre reste invisible, ou si elle a été réduite en mode furtif (qui n’a pas de bouton dans la barre des tâches), relancez Power Interview AI : il ne démarre pas une seconde copie, il fait revenir la fenêtre existante.

---

## Données et confidentialité {#data-privacy}

### Je veux effacer les données de séance (transcriptions et suggestions) {#i-want-to-clear-session-data-transcripts-and-suggestions}

Les transcriptions et les suggestions ne sont conservées qu’en mémoire, jamais écrites sur le disque à moins que vous ne les enregistriez. Appuyez sur **Arrêter** et choisissez **Abandonner et revenir à l’accueil** dans la fenêtre d’enregistrement : elles sont effacées. Votre profil, vos identifiants et votre configuration ne sont pas touchés.

### Je veux me déconnecter et supprimer les données de mon compte {#i-want-to-sign-out-and-remove-my-account-data}

Ouvrez le menu du compte (votre initiale en bas de la barre de navigation, ou ☰ dans la barre de titre) et sélectionnez **Se déconnecter**. Les données locales comme les jetons de session et les réglages de l’appareil sont gérées par Electron Store dans le dossier de votre profil utilisateur (`%AppData%\power-interview-ai` sous Windows, `~/Library/Application Support/power-interview-ai` sur macOS). Vous pouvez supprimer ce dossier manuellement après vous être déconnecté pour retirer toutes les données stockées localement. La configuration de votre entretien (nom complet, profil/CV, contexte) est enregistrée sur votre compte et non dans ce dossier : elle sera donc restaurée à votre prochaine connexion.

### L’application me déconnecte automatiquement {#the-app-is-logging-me-out-automatically}

Une session expire après sept jours sans utilisation, et changer ou réinitialiser votre mot de passe déconnecte tous les appareils. Reconnectez-vous.

---

## Obtenir plus d’aide {#getting-further-help}

Si rien de ce qui précède ne résout votre problème :

- **E-mail** : [support@powerinterviewai.com](mailto:support@powerinterviewai.com)
- **Discord** : [discord.gg/TJJp5azK7Z](https://discord.gg/TJJp5azK7Z)
- **Telegram** : [t.me/power_interview_ai](https://t.me/power_interview_ai)
- **GitHub Issues** : ouvrez un ticket sur [github.com/PowerInterviewAI/client-app](https://github.com/PowerInterviewAI/client-app)

Quand vous signalez un bug, indiquez :

- Votre système d’exploitation et sa version
- La version de Power Interview AI (affichée en haut de la page **Aide** de l’application)
- Ce que vous attendiez et ce qui s’est réellement passé
- Les étapes pour reproduire le problème
