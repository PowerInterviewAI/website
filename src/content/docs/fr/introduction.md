# Introduction {#introduction}

Power Interview AI est un coach d’entretien IA pour ordinateur : des entretiens d’entraînement à voix haute avec un rapport noté, puis transcription et suggestions en direct pendant le véritable appel.

Il fonctionne sous Windows et macOS à côté de Google Meet, Zoom, Microsoft Teams et d’autres applications de visioconférence, sans extension de navigateur ni bot de réunion, et enregistre des notes structurées à la fin de l’appel.

![Power Interview AI pendant un exemple de séance en direct](/media/demos/live-call.webp)

---

## Ce qu’il fait {#what-it-does}

**Avant l’entretien**, il vous fait passer un entretien d’entraînement. Un recruteur IA pose ses questions à voix haute, écoute pendant que vous répondez dans votre micro, relance quand une réponse laisse un point ouvert, et vous remet un rapport qui note chacune de vos réponses et en propose une version plus solide.

**Pendant l’entretien**, il écoute la conversation, la transcrit en temps réel et suggère de courts points clés tirés de votre profil : votre nom, votre CV et l’offre d’emploi. Pour les épreuves techniques qui autorisent les outils d’IA, il peut aussi lire un problème de code à partir d’une capture d’écran et suggérer une solution.

Les deux étapes s’appuient sur le même profil : les questions sur lesquelles vous vous entraînez comme les suggestions que vous voyez pendant l’appel portent donc sur le poste pour lequel vous passez réellement l’entretien.

Le modèle est fourni pour vous : rien à connecter ni à configurer. Les nouveaux comptes utilisent le modèle Lite pendant leurs 15 minutes offertes, et un abonnement vous fait passer au modèle Max, avec un temps d’entretien illimité et pratiquement sans limite d’utilisation.

---

## Fonctionnalités principales {#core-features}

### Entretien d’entraînement {#mock-interview}

- Un véritable entretien d’entraînement dans l’application : le recruteur IA **pose ses questions à voix haute**, écoute vos réponses orales et les note
- Choisissez un niveau (de junior à staff), une difficulté et une durée de 3, 5, 8 ou 12 questions ; le poste est tiré du contexte déjà enregistré sur votre compte
- Questions comportementales, techniques, situationnelles et de clôture, avec jusqu’à deux relances quand une réponse laisse un point ouvert
- Se termine par un rapport noté : une note globale avec points forts et points à améliorer, puis chaque question notée séparément avec une justification et une version plus solide de votre réponse, exportable en `.docx` ou en Markdown
- Fonctionne dans les 97 langues d’entretien et pose ses questions à voix haute dans 44 d’entre elles ; quand une langue n’a pas de voix, le recruteur écrit ses questions
- Consultez le guide [Entretien d’entraînement](/docs/mock-interview) pour le parcours complet

### Transcription en temps réel {#real-time-transcription}

- **Deux canaux** : votre micro capte votre voix ; la capture du son du système (loopback) capte automatiquement le recruteur
- Affiche la transcription en direct, au fil de la parole
- Les paroles du recruteur s’affichent à l’écran sous forme de bulles de discussion, avec la réponse suggérée à côté de chaque question
- Les deux interlocuteurs sont conservés pour le rapport enregistré, où chaque ligne indique qui parle (votre nom ou « Recruteur ») et un horodatage
- L’affichage suit les nouvelles réponses jusqu’à ce que vous remontiez, et un bouton vous ramène à la plus récente
- Changez de micro **en plein entretien** sans arrêter la séance : le changement est instantané, sans trou dans la transcription et sans rien à reconnecter

### Langue de l’entretien {#interview-language}

- **97 langues**, avec un champ de recherche dans la barre de contrôle
- Un seul réglage détermine trois choses : le modèle vocal qui transcrit l’appel, la langue de vos suggestions et celle de votre rapport exporté
- Modifiable **en plein entretien** : les suggestions suivent immédiatement, la transcription se reconnecte dans la nouvelle langue
- L’arabe, l’hébreu, le persan, l’ourdou et les autres écritures de droite à gauche s’affichent de droite à gauche partout, y compris dans les réponses techniques qui mélangent les écritures

### Suggestions de réponse IA {#ai-reply-suggestions}

- Génère des réponses d’entretien personnalisées à partir de votre CV et de l’offre d’emploi
- Affiche les suggestions en temps réel, au fil de la conversation
- Tient compte de toute la conversation, pas seulement de la dernière question
- Tire ses exemples de votre propre profil, pas de conseils génériques
- **Indices seulement** par défaut : un titre et des mots-clés à lire d’un coup d’œil en plein entretien, et vous pouvez passer aux phrases complètes à tout moment

### Suggestions de code IA {#ai-code-suggestions}

- Prend une ou plusieurs captures de votre écran (jusqu’à 6 par demande) pour lire le problème ; les captures précédentes de la séance sont envoyées aussi, jusqu’à 12 images au total
- Envoie les captures à un modèle d’IA qui génère une solution suggérée
- Affiche le résultat avec coloration syntaxique dans l’application
- Se pilote au clavier, sans quitter la fenêtre de votre entretien

### Mode furtif {#stealth-mode}

- Par défaut, la fenêtre de l’application est exclue des captures d’écran afin de protéger les données personnelles qu’elle affiche. Vous pouvez autoriser la capture dans les **Réglages**, et ce choix s’applique aussi en mode furtif. Sur macOS, certains enregistreurs et applications de visioconférence récents peuvent malgré tout capturer la fenêtre
- Certains employeurs et plateformes d’évaluation n’autorisent pas l’assistance par IA. Vérifiez les règles de chaque entretien et n’utilisez l’aide en direct que là où elle est permise
- Disponible pendant un entretien en direct, le mode furtif transforme la fenêtre en calque traversable par les clics, sans bouton dans la barre des tâches : votre clavier et votre souris restent sur votre exercice de code ou votre appel vidéo
- La barre de contrôle laisse place à une fine ligne d’état avec l’état de la séance, votre formule ou le temps gratuit restant, le style des suggestions et les raccourcis
- Un raccourci fait passer la fenêtre par quatre niveaux d’opacité (80, 60, 40 et 20 %), pour jeter un œil aux suggestions sans changer de fenêtre active
- Tout se pilote au clavier : pas besoin de souris, et vous ne perdez jamais le focus

### Notes de réunion intelligentes et export {#smart-meeting-notes-export}

- Quand vous arrêtez une séance, enregistrez un rapport complet généré par l’IA en document Word (`.docx`) ou en Markdown
- Le rapport comprend un résumé, les principaux points forts et faiblesses, les axes d’amélioration, les actions recommandées après l’entretien, la transcription horodatée avec le nom de chaque interlocuteur, et vos suggestions en direct (les suggestions à la demande ne sont pas incluses)
- Fonctionne avec Google Meet, Zoom, Microsoft Teams et d’autres plateformes de visioconférence, pour les entretiens d’embauche comme pour les réunions de travail

### Formules et paiements {#plans-payments}

- 15 minutes offertes à chaque nouveau compte, avec le modèle Lite et toutes les fonctionnalités, décomptées à la minute sur les séances en direct et d’entraînement
- Un abonnement (25 $ par mois, 60 $ par trimestre ou 180 $ par an) rend chaque séance illimitée avec le modèle Max
- Les pass sont prépayés en cryptomonnaie et ne se renouvellent jamais tout seuls
- Votre formule et sa date de fin, ou votre temps gratuit restant, s’affichent en temps réel dans l’application
- Abonnez-vous depuis la page **Abonnement** de l’application, qui ouvre le paiement dans votre [compte](/account/billing) sur le site, où sont conservés votre historique et l’état de vos paiements

### Raccourcis globaux {#global-hotkeys}

Les commandes dont vous avez besoin pendant un entretien fonctionnent depuis n’importe quelle fenêtre grâce aux raccourcis clavier :

| Action                                                       | Windows                         | macOS         |
| ------------------------------------------------------------ | ------------------------------- | ------------- |
| Arrêter la séance et quitter le mode furtif                  | `Ctrl+Shift+Q`                  | `⌃⌥Q`         |
| Activer ou désactiver le mode furtif                         | `Ctrl+Shift+M`                  | `⌃⌥M`         |
| Faire défiler l’opacité du mode furtif                       | `Ctrl+Shift+N`                  | `⌃⌥N`         |
| Basculer entre indices seulement et phrases complètes        | `Ctrl+Shift+F7`                 | `⌃⌥F7`        |
| Placer la fenêtre (disposition du pavé numérique)            | `Ctrl+Shift+1` – `Ctrl+Shift+9` | `⌃⌥1` – `⌃⌥9` |
| Déplacer la fenêtre                                          | `Ctrl+Alt+Shift+Arrow`          | `⌃⌥⇧Arrow`    |
| Redimensionner la fenêtre                                    | `Ctrl+Win+Shift+Arrow`          | `⌃⌥⌘Arrow`    |
| Zoom avant/arrière ou réinitialiser le zoom                  | `Ctrl+Shift+[=, -, 0]`          | `⌃⌥[=, -, 0]` |
| Faire défiler le panneau des suggestions en direct (bas/haut/fin) | `Ctrl+Shift+[J, K, L]`     | `⌃⌥[J, K, L]` |
| Faire défiler le panneau des suggestions à la demande        | `Ctrl+Shift+[U, I, O]`          | `⌃⌥[U, I, O]` |
| Capturer l’écran                                             | `Ctrl+Shift+F9`                 | `⌃⌥F9`        |
| Effacer les captures                                         | `Ctrl+Shift+F10`                | `⌃⌥F10`       |
| Demander une suggestion                                      | `Ctrl+Shift+F11`                | `⌃⌥F11`       |
| Capturer s’il n’y a aucune capture en attente, puis demander | `Ctrl+Shift+F12`                | `⌃⌥F12`       |

Sur macOS, la touche de modification de base est **Contrôle+Option** (`⌃⌥`) au lieu de `Ctrl+Shift`, car les combinaisons `Ctrl+Shift` y entrent en conflit avec les raccourcis du système. `⇧` correspond à Maj et `⌘` à Commande.

---

## Comment il est construit {#how-it-is-built}

Power Interview AI se compose de trois couches, deux sur votre ordinateur et une dans le cloud :

| Couche                   | Technologie                   | Rôle                                                       |
| ------------------------ | ----------------------------- | ---------------------------------------------------------- |
| Interface de bureau      | Electron + React + TypeScript | Interface utilisateur et configuration                     |
| Environnement de bureau  | Electron                      | Interface, capture audio locale et intégration au système  |
| Services backend         | Cloud (séparé)                | Transcription et suggestions IA                            |

Le client de bureau communique avec les services cloud par des canaux sécurisés. Pendant une séance, le son est transmis au backend pour être transcrit, la transcription accompagne chaque demande de suggestion, et les captures d’écran sont envoyées au moment où vous les prenez. Le son et les transcriptions ne sont pas conservés sur nos serveurs ; les captures y sont gardées temporairement et supprimées automatiquement dans les six heures. La configuration de votre entretien (nom complet, profil/CV, contexte) est enregistrée sur votre compte, pour être disponible sur chaque appareil où vous vous connectez.

---

## La confidentialité en bref {#privacy-at-a-glance}

- La configuration de votre entretien (nom complet, profil/CV et contexte) est enregistrée sur votre compte : vous la retrouvez en vous connectant sur un autre appareil
- Les jetons de session et les réglages de l’appareil (périphérique audio, disposition de la fenêtre, préférences de défilement) sont stockés sur votre ordinateur par Electron Store, dans le dossier de votre profil utilisateur
- Le son et les transcriptions ne sont pas conservés sur nos serveurs, et les captures d’écran en sont supprimées dans les six heures

---

## Ce qu’il vous faut {#what-you-need}

Avant de commencer, vérifiez que vous disposez de :

- d’un compte Power Interview AI (inscrivez-vous dans l’application ou sur le site) ;
- d’un PC sous Windows 10/11 ou d’un Mac sous macOS 14.4 ou version ultérieure (Apple Silicon ou Intel) ;
- d’un micro en état de marche.
