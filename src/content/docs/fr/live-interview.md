# Entretien en direct {#live-interview}

Comment utiliser Power Interview AI pendant un entretien en direct : transcription, suggestions IA, aide au code, mode furtif, contrôle de la fenêtre et enregistrement de vos notes.

Si l’entretien n’a pas encore eu lieu, commencez plutôt par le guide [Entretien d’entraînement](/docs/mock-interview) : répéter à voix haute est l’étape qui précède celle-ci.

---

## Lancer une séance {#starting-a-session}

1. Lancez Power Interview AI.
2. Passez en revue la configuration et les réglages pour vérifier que votre profil est complet et que vos périphériques sont bien configurés.
3. Cliquez sur **Démarrer l’assistant en direct** sur l’écran d’accueil pour activer la transcription et l’assistance IA. L’application vous demande d’abord si le contexte du poste est à jour. Si d’autres applications peuvent capturer la fenêtre, elle vous le signale aussi.

Une fois la séance lancée, l’application commence à capter le son de votre micro configuré (votre voix) et le son du système en loopback (la voix du recruteur). Les deux canaux sont transcrits en temps réel. Les paroles du recruteur s’affichent sous forme de bulles de discussion, avec la réponse suggérée à côté de chaque question.

Pour arrêter la séance à tout moment, cliquez sur **Arrêter** dans la barre de contrôle ou appuyez sur `Ctrl+Shift+Q` depuis n’importe quelle fenêtre (cela quitte aussi le mode furtif s’il est actif). Dans les deux cas, la séance se termine, l’application propose d’enregistrer l’entretien et revient à l’écran d’accueil.

![Power Interview AI pendant un exemple de séance en direct](/media/docs/app/overview.jpg)

Sur macOS, cela fonctionne de la même façon. Ici, l’application tourne à côté d’une page de notes d’entretien :

![Un exemple de séance en direct sur macOS, à côté de notes d’entretien](/media/docs/macos/interview.jpg)

---

## Transcription {#transcription}

### Comment ça marche {#how-it-works}

- Votre voix est captée par le micro que vous choisissez.
- La voix du recruteur est captée automatiquement grâce au son du système en loopback (tout ce que cet ordinateur diffuse, dans un casque ou par les haut-parleurs). Aucune configuration de périphérique supplémentaire n’est nécessaire.
- Les deux flux sont envoyés au service de transcription et reviennent sous forme de transcription en direct.
- Ce que dit le recruteur s’affiche à l’écran mot à mot, regroupé en tours de parole comme une messagerie regroupe les messages. Une question et sa réponse suggérée restent ensemble.
- Vos propres paroles ne s’affichent pas pendant l’appel. Elles figurent dans le rapport enregistré, où chaque ligne indique le nom de l’interlocuteur et un horodatage.

---

## Langue de l’entretien {#interview-language}

Cliquez sur le **bouton de langue** de la barre de contrôle pour choisir la langue de votre entretien. Le bouton affiche le code actuel (`EN`, `ES`, `JA`) : vous lisez le réglage sans ouvrir le menu.

![Menu de la langue de l’entretien ouvert dans la barre de contrôle](/media/docs/app/language-menu.png)

Un seul réglage décide de trois choses :

- Le modèle vocal qui transcrit l’appel
- La langue dans laquelle arrivent vos suggestions de réponse
- La langue de votre rapport exporté, y compris les titres que le résumé rédige lui-même

### Langues disponibles {#available-languages}

Quatre-vingt-dix-sept langues : toutes celles que le modèle vocal transcrit, dont le cantonais et le chinois traditionnel comme entrées distinctes. Consultez la [liste complète des langues](/languages).

Le menu des langues s’ouvre avec un champ de recherche. Tapez une partie du nom anglais, le nom de la langue dans cette langue, ou son code : « kurd », « 粵語 » et « ja » fonctionnent tous. Chaque entrée affiche son propre nom à côté du nom anglais.

### Changer de langue en plein entretien {#changing-language-mid-interview}

Le sélecteur reste actif pendant une séance, car un entretien qui change de langue est justement le cas auquel on ne peut pas se préparer en redémarrant.

Les deux moitiés n’avancent pas à la même vitesse :

- **Les suggestions** suivent immédiatement : la suivante est générée dans la nouvelle langue.
- **La transcription** porte sa langue comme un paramètre de connexion : les deux canaux audio se reconnectent donc. Comptez une seconde ou deux d’interruption, et ce qui se disait à ce moment-là peut être perdu.

Le bouton affiche un indicateur de chargement pendant la reconnexion. Si la transcription ne parvient pas à se reconnecter, le bouton devient rouge et son info-bulle indique **« Suggestions seulement : la transcription se reconnecte encore »** : vos réponses sont dans la nouvelle langue, mais la transcription n’a pas encore suivi. L’application continue d’essayer ; si elle ne revient pas, arrêter puis relancer l’assistant règle le problème, puisque la séance suivante ouvre les deux canaux dans la langue enregistrée.

### Langues de droite à gauche {#right-to-left-languages}

L’arabe, l’hébreu, le persan, l’ourdou et les autres écritures de droite à gauche s’affichent de droite à gauche dans les questions, les suggestions et le rapport exporté. La ponctuation se place à la bonne extrémité de la phrase, et les réponses qui mélangent les écritures (une explication en hébreu autour d’un nom de produit en caractères latins, par exemple) gardent leur ordre. Les blocs de code restent de gauche à droite, puisque le code s’écrit de gauche à droite dans toutes les langues.

### L’interface de l’application {#the-apps-own-interface}

Les boutons, menus et fenêtres suivent un réglage distinct, **Langue de l’application** : anglais, allemand, espagnol, français, portugais, russe, japonais, coréen ou chinois simplifié. C’est la première étape de la configuration initiale et la première ligne des **Réglages**, et elle n’est jamais déduite de la langue de l’entretien : une personne russophone qui passe un entretien en anglais veut une transcription en anglais et une application en russe.

---

## Suggestions de réponse IA {#ai-reply-suggestions}

Les suggestions de réponse sont générées à partir de la transcription en cours, de votre profil (nom, CV) et du contexte du poste que vous avez configuré.

### Obtenir une suggestion {#getting-a-suggestion}

Les suggestions se déclenchent automatiquement quand le recruteur dit quelque chose qui appelle une réponse ; une simple interjection comme « mm-hm » ne produit aucune carte. La suggestion s’affiche mot à mot dans le panneau **Suggestions en direct**, à côté de la question à laquelle elle répond. Une question posée pendant que vous parlez encore attend que vous marquiez une pause.

![Tutoriel vidéo : une séance d’entretien en direct et toutes les commandes de la barre](/media/tutorials/03-live-interview.mp4)

### Faire défiler les suggestions {#scrolling-suggestions}

Vous pouvez faire défiler le contenu des suggestions de réponse au clavier sans quitter la fenêtre de votre appel vidéo (J et K descendent et montent, L va à la fin) :

| Action                | Windows        | macOS |
| --------------------- | -------------- | ----- |
| Monter                | `Ctrl+Shift+K` | `⌃⌥K` |
| Descendre             | `Ctrl+Shift+J` | `⌃⌥J` |
| Aller à la fin        | `Ctrl+Shift+L` | `⌃⌥L` |

---

## Suggestions de code IA {#ai-code-suggestions}

Pour vous entraîner au code et lors d’entretiens techniques qui autorisent les outils d’IA, Power Interview AI peut analyser votre écran et suggérer des solutions. De nombreuses évaluations de code interdisent toute aide extérieure : vérifiez les règles avant de l’utiliser lors d’un véritable entretien.

### Marche à suivre {#workflow}

1. Quand un problème de code s’affiche à l’écran (dans votre navigateur, votre IDE ou un écran partagé), appuyez sur `Ctrl+Shift+F9` pour prendre une capture d’écran. Pour un problème qui tient en une seule, `Ctrl+Shift+F12` la prend et demande en une seule étape.
2. Vous pouvez prendre jusqu’à **6 captures d’écran** pour donner plus de contexte (par exemple des parties du problème plus bas dans la page ou dans d’autres onglets). Les captures de vos envois précédents dans la même séance sont envoyées aussi, jusqu’à 12 images au total : une question de suivi reçoit ainsi une réponse avec le problème d’origine toujours en vue.
3. Appuyez sur `Ctrl+Shift+F11` pour envoyer les captures à l’analyse (inutile si vous avez utilisé F12). Sans capture en attente, la même touche interroge plutôt sur la conversation.
4. L’IA traite les images et affiche au fil de l’eau une solution suggérée, avec du code coloré, dans le panneau **Suggestions à la demande**, votre question la plus récente en haut.
5. Pour effacer les captures prises (par exemple après une erreur, ou pour passer à un nouveau problème), appuyez sur `Ctrl+Shift+F10`. Cela efface aussi les captures précédentes qui seraient sinon envoyées avec.

![Tutoriel vidéo : un exercice de code en mode furtif avec des suggestions à la demande](/media/tutorials/05-coding-round-stealth.mp4)

![Tutoriel vidéo : une suggestion à la demande qui décrit un schéma d’architecture](/media/tutorials/06-diagram-triggered-suggestion.mp4)

### Faire défiler les suggestions de code {#scrolling-code-suggestions}

Le panneau Suggestions à la demande a ses propres touches : U et I descendent et montent, O va à la fin.

| Action                | Windows        | macOS |
| --------------------- | -------------- | ----- |
| Monter                | `Ctrl+Shift+I` | `⌃⌥I` |
| Descendre             | `Ctrl+Shift+U` | `⌃⌥U` |
| Aller à la fin        | `Ctrl+Shift+O` | `⌃⌥O` |

---

## Mode furtif {#stealth-mode}

Par défaut, la fenêtre de l’application est exclue des captures d’écran afin de protéger les données personnelles qu’elle affiche. Vous pouvez autoriser la capture en désactivant **Masquer la fenêtre lors des captures d’écran** dans les **Réglages**, et ce choix s’applique aussi en mode furtif. Sur macOS, la protection est limitée : les enregistreurs récents et certaines applications de visioconférence peuvent malgré tout capturer la fenêtre. Ce réglage ne change rien aux règles d’un employeur : n’utilisez l’aide en direct que là où l’assistance par IA est permise.

Le mode furtif est une affaire de **contrôle du focus**. Il est disponible une fois qu’un entretien en direct est lancé. Quand il est actif, la fenêtre devient un calque traversable par les clics qui ne prend pas le focus à votre exercice de code, à votre IDE ou à votre appel vidéo, et son bouton dans la barre des tâches (l’icône du Dock sur macOS) est masqué. Vous gardez à tout moment le plein contrôle de votre clavier et de votre souris.

### Activer le mode furtif {#activating-stealth-mode}

Cliquez sur le bouton du mode furtif dans la barre de contrôle ou appuyez sur `Ctrl+Shift+M` pour passer en mode furtif. Le même raccourci fait revenir la fenêtre, puisque la barre de contrôle est masquée tant que le mode furtif est actif. Le mode furtif se termine aussi avec la séance.

Tant qu’il est actif, les suggestions restent à l’écran et la barre de contrôle laisse place à une fine ligne d’état : l’état de la séance, votre formule ou le temps gratuit restant, le style des suggestions, la connexion, si la fenêtre peut être capturée, et **Raccourcis**.

![Le mode furtif sur macOS : les suggestions flottent au-dessus d’une fenêtre de navigateur qui garde le focus](/media/docs/macos/stealth.jpg)

### Opacité {#opacity}

Appuyez sur `Ctrl+Shift+N` pour faire passer l’opacité de la fenêtre en mode furtif par 80, 60, 40 et 20 % : vous jetez un œil aux suggestions à travers une fenêtre semi-transparente sans quitter votre fenêtre active. Hors mode furtif, l’opacité pendant un entretien en direct se règle depuis la barre de contrôle ou dans les **Réglages**, de 20 % à complètement opaque par paliers de 20 % (80 % par défaut).

### Suggestions en indices ou en phrases complètes {#hint-only-and-full-sentence-suggestions}

Les suggestions arrivent par défaut en **indices seulement** : un titre et des mots-clés à lire d’un coup d’œil. Appuyez sur `Ctrl+Shift+F7` (ou cliquez sur le bouton dans la barre de contrôle) pour passer aux **phrases complètes**, la réponse rédigée telle que vous la diriez. Cela fonctionne aussi en mode furtif. Les suggestions déjà affichées gardent le style dans lequel elles ont été générées.

---

## Gestion de la fenêtre {#window-management}

En mode furtif, la fenêtre ignore la souris : le déplacement, le redimensionnement et le zoom passent donc tous par des raccourcis clavier. Ils fonctionnent aussi hors mode furtif.

### Placer la fenêtre {#positioning-the-window}

Utilisez une disposition calquée sur le pavé numérique pour placer la fenêtre à n’importe quel endroit de l’écran :

![Grille de placement de la fenêtre : disposition du pavé numérique pour les zones de l’écran](/media/docs/diagrams/window-positioning.svg)

### Ajuster la position et la taille {#fine-tuning-position-and-size}

| Action                      | Windows                | macOS      |
| --------------------------- | ---------------------- | ---------- |
| Déplacer la fenêtre         | `Ctrl+Alt+Shift+Arrow` | `⌃⌥⇧Arrow` |
| Redimensionner la fenêtre   | `Ctrl+Win+Shift+Arrow` | `⌃⌥⌘Arrow` |

---

## Profil et réglages {#profile-settings}

Ouvrez **Compte** depuis la barre de navigation pour votre profil, et **Réglages** pour les paramètres de l’application.

### Votre profil {#your-profile}

| Champ         | Description                                                                              |
| ------------- | ---------------------------------------------------------------------------------------- |
| Nom complet   | Votre nom (obligatoire) : utilisé pour identifier l’interlocuteur et dans les réponses de l’IA |
| Profil / CV   | Votre CV, votre biographie ou le contenu de votre portfolio (obligatoire)                |
| Contexte      | L’offre d’emploi ou les exigences du poste pour l’entretien (recommandé)                 |

![Page Compte : champs du nom, du CV et du contexte du poste](/media/docs/app/account.png)

Il s’agit de la configuration de votre entretien, pas des informations générales de votre compte (comme votre e-mail ou votre abonnement) : elle est enregistrée sur votre compte, si bien qu’en vous connectant sur un autre appareil, vous retrouvez automatiquement le même nom complet, le même profil et le même contexte.

### Réglages de l’appareil {#device-settings}

| Réglage                  | Où le configurer                          | Description                                                     |
| ------------------------ | ----------------------------------------- | --------------------------------------------------------------- |
| Micro                    | Options audio (icône du micro)            | Le micro dans lequel vous parlez                                |
| Langue de l’entretien    | Bouton de langue (`EN`, `ES`)             | Langue de la transcription, des suggestions et du rapport exporté |

Les deux peuvent être modifiés **pendant une séance**. Le changement de micro est instantané et la transcription n’est pas interrompue ; le changement de langue reconnecte la transcription, ce qui prend une seconde ou deux. Consultez [Langue de l’entretien](#interview-language) pour savoir ce qui se passe de chaque côté.

Si un micro que vous choisissez ne peut pas être ouvert (débranché, occupé par une autre application ou refusé par les autorisations), la séance reste sur celui qu’elle utilisait déjà, et la barre de contrôle signale le périphérique en échec au lieu de vous laisser le deviner à partir du silence.

### Navigation {#navigation}

La **barre de navigation** à gauche de la fenêtre contient :

- **Accueil** : lancer un entretien d’entraînement ou l’assistant en direct
- **Compte** : votre profil, plus un lien pour changer votre mot de passe et consulter vos paiements sur le site
- **Réglages** : langue de l’application, micro, langue de l’entretien, style des suggestions et réglages de la fenêtre
- **Abonnement** : votre formule et les pass que vous pouvez acheter
- **Aide** : l’aide intégrée à l’application
- **Thème** : clair, sombre ou selon le système
- **Votre initiale** : le menu du compte, avec la langue de l’application et **Se déconnecter**

Appuyez sur `Cmd/Ctrl+K` n’importe où dans l’application pour rechercher une action, une page ou un réglage. Rien de tout cela n’est disponible pendant un entretien.

---

## Enregistrer l’entretien {#saving-the-interview}

La transcription et les suggestions ne sont conservées qu’en mémoire jusqu’à ce que vous les enregistriez. Quand vous appuyez sur **Arrêter**, l’application propose d’enregistrer l’entretien ; elle vous pose la même question avant toute action qui le ferait disparaître : lancer une nouvelle séance, vous déconnecter, fermer l’application, installer une mise à jour ou ouvrir votre compte sur le site. Choisissez **Enregistrer en Word** (.docx) ou **Enregistrer en Markdown** (.md), chacun contenant :

- Un résumé de l’entretien généré par l’IA, avec les points forts, les faiblesses, les axes d’amélioration et les prochaines actions recommandées
- La transcription complète et horodatée, avec le nom de chaque interlocuteur
- Les suggestions en direct terminées, avec les questions auxquelles elles répondent (les suggestions à la demande ne sont pas incluses)

Vous choisissez ensuite où enregistrer le fichier. **Abandonner et revenir à l’accueil** supprime l’entretien à la place.

![Appuyer sur Arrêter demande s’il faut enregistrer l’entretien en Word ou en Markdown](/media/docs/app/save-dialog.png)

![Exemple de rapport généré dans Word](/media/docs/export/example.png)

[Exemple d’export : rapport d’entretien généré dans Word](/media/docs/export/example.docx)

---

## Formules et paiements {#plans-payments}

Chaque compte commence avec 15 minutes offertes sur le modèle Lite. Avec un abonnement, l’assistant est illimité, sur le modèle Max. Votre formule et sa date de fin, ou le temps gratuit qu’il vous reste, s’affichent en temps réel dans la barre de titre, et dans la ligne d’état en mode furtif.

Pendant l’essai gratuit, une séance nécessite au moins une minute de temps gratuit pour démarrer. L’application vous prévient quand il reste environ cinq minutes, puis une minute, et quand le temps est épuisé, la séance s’arrête et propose d’enregistrer l’entretien (en mode furtif, elle s’arrête seulement, et l’application vous pose la question au prochain lancement d’une séance). Un [entretien d’entraînement](/docs/mock-interview) décompte le temps gratuit de la même façon.

Pour vous abonner :

1. Ouvrez **Abonnement** depuis la barre de navigation de l’application.
2. Choisissez **Mensuel** (25 $), **Trimestriel** (60 $, soit 20 $ par mois) ou **Annuel** (180 $, soit 15 $ par mois). Le paiement s’ouvre dans votre compte sur le site, où vous confirmez votre compte pour continuer.
3. Réglez en cryptomonnaie, et l’abonnement s’applique automatiquement. Les pass ne se renouvellent jamais tout seuls ; en acheter un autre pendant qu’un pass est en cours ajoute sa durée après la date de fin actuelle.

Votre historique de paiements, tout paiement encore en cours et votre mot de passe se trouvent dans votre [compte](/account) sur le site, que vous pouvez aussi ouvrir dans n’importe quel navigateur en vous connectant.

---

## Référence complète des raccourcis {#complete-hotkey-reference}

Sur macOS, la touche de modification de base est **Contrôle+Option** (`⌃⌥`) au lieu de `Ctrl+Shift`, car les combinaisons `Ctrl+Shift` y entrent en conflit avec les raccourcis du système. `⇧` correspond à Maj et `⌘` à Commande. Chaque raccourci `Ctrl+Shift+…` mentionné ailleurs sur cette page suit la même correspondance.

| Action                                                       | Windows                         | macOS         |
| ------------------------------------------------------------ | ------------------------------- | ------------- |
| Arrêter la séance et quitter le mode furtif                  | `Ctrl+Shift+Q`                  | `⌃⌥Q`         |
| Activer ou désactiver le mode furtif                         | `Ctrl+Shift+M`                  | `⌃⌥M`         |
| Faire défiler l’opacité du mode furtif                       | `Ctrl+Shift+N`                  | `⌃⌥N`         |
| Basculer entre indices seulement et phrases complètes        | `Ctrl+Shift+F7`                 | `⌃⌥F7`        |
| Placer la fenêtre (pavé numérique)                           | `Ctrl+Shift+1` – `Ctrl+Shift+9` | `⌃⌥1` – `⌃⌥9` |
| Déplacer la fenêtre                                          | `Ctrl+Alt+Shift+Arrow`          | `⌃⌥⇧Arrow`    |
| Redimensionner la fenêtre                                    | `Ctrl+Win+Shift+Arrow`          | `⌃⌥⌘Arrow`    |
| Zoom avant/arrière ou réinitialiser le zoom                  | `Ctrl+Shift+[=, -, 0]`          | `⌃⌥[=, -, 0]` |
| Faire défiler le panneau des suggestions en direct (bas/haut/fin) | `Ctrl+Shift+[J, K, L]`     | `⌃⌥[J, K, L]` |
| Faire défiler le panneau des suggestions à la demande        | `Ctrl+Shift+[U, I, O]`          | `⌃⌥[U, I, O]` |
| Capturer l’écran                                             | `Ctrl+Shift+F9`                 | `⌃⌥F9`        |
| Effacer les captures                                         | `Ctrl+Shift+F10`                | `⌃⌥F10`       |
| Demander une suggestion                                      | `Ctrl+Shift+F11`                | `⌃⌥F11`       |
| Capturer s’il n’y a aucune capture en attente, puis demander | `Ctrl+Shift+F12`                | `⌃⌥F12`       |
