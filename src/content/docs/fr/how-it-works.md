# Fonctionnement {#how-it-works}

Comment Power Interview AI fonctionne en coulisses : ce qui tourne sur votre ordinateur, ce qui tourne dans le cloud, et comment le son devient transcriptions, suggestions et rapports.

---

## Vue d’ensemble {#overview}

Power Interview AI comporte trois couches :

1. **Application de bureau** : interface, commandes de séance, réglages et état local
2. **Environnement local** : capture audio et intégrations au système d’exploitation
3. **Services cloud** : transcription, inférence du LLM et API de compte et de paiement

Ensemble, ces couches assurent une transcription à faible latence, la diffusion des suggestions au fil de l’eau et l’export. Les réglages de l’appareil restent sur votre ordinateur ; la configuration de votre entretien est enregistrée sur votre compte, pour vous suivre d’un appareil à l’autre.

---

## Schéma des composants {#component-diagram}

![Vue d’ensemble de l’architecture : composants et connexions](/media/docs/diagrams/architecture.svg)

---

## Application de bureau {#desktop-app}

L’application de bureau est construite avec Electron + React et comprend :

- L’authentification et la gestion du compte
- Le stockage de la configuration (profil, CV, contexte, préférences)
- L’état de la séance en direct (état de fonctionnement, transcription, suggestions, captures)
- Les panneaux d’interface pour les suggestions en direct (avec les questions du recruteur) et les suggestions à la demande
- Le mode furtif et les commandes au clavier

---

## Circuit de l’audio et de la transcription {#audio-and-transcription-flow}

Pendant une séance, l’application capte :

- L’entrée de votre micro
- Le son du système en loopback (le son du recruteur)

Les deux flux sont envoyés pour une transcription en temps réel. Les paroles du recruteur s’affichent à l’écran au fur et à mesure ; les vôtres sont conservées pour les suggestions et le rapport enregistré.

La langue de l’entretien est une propriété de ces deux connexions, et non du périphérique audio : c’est pourquoi les deux réglages se comportent différemment pendant une séance. Changer de **micro** remplace la source audio qui alimente une connexion existante : rien ne se reconnecte et la transcription n’est pas interrompue. Changer de **langue** oblige à rouvrir les deux canaux vers le modèle vocal de cette langue, ce qui prend une seconde ou deux.

Votre micro n’alimente jamais que votre propre canal. Le canal du recruteur est le son de l’appel capté en loopback, et il n’a aucun périphérique à changer.

---

## Circuit des suggestions {#suggestion-flow}

### Suggestions de réponse {#reply-suggestions}

Quand un nouveau contexte de transcription est disponible, l’application envoie le contexte pertinent (transcription + profil + contexte du poste + langue de l’entretien) au service LLM et renvoie les suggestions à l’interface au fil de l’eau.

Toutes les prises de parole du recruteur n’appellent pas une réponse. Avant toute demande, l’application classe la prise de parole localement : un simple acquiescement (« mm-hm », « d’accord, oui ») est écarté sans demande et sans qu’aucune carte n’apparaisse, une question complète reçoit une réponse immédiatement, et tout ce qui est ambigu attend un bref instant au cas où la reconnaissance vocale aurait coupé une question en deux lignes. C’est pourquoi une courte interjection du recruteur ne produit pas une carte de suggestion qui apparaît puis disparaît.

### Suggestions de code {#code-suggestions}

Quand vous prenez des captures d’écran, l’application les envoie au service de suggestions de code, puis affiche la réponse au fil de l’eau, mise en forme, dans le panneau Suggestions à la demande.

---

## Circuit de l’entretien d’entraînement {#mock-interview-flow}

Un [entretien d’entraînement](/docs/mock-interview) réutilise les couches de transcription et de LLM décrites ci-dessus, mais dans une autre boucle et avec un autre circuit audio.

- **Un canal, pas deux.** Il n’y a pas d’appel à capter : l’application n’ouvre donc jamais le canal loopback. Seul votre micro est transcrit.
- **La question du recruteur est générée, puis prononcée.** La question suivante est rédigée à partir de votre profil, du contexte du poste, de la configuration choisie et des questions déjà posées, puis synthétisée en voix et renvoyée par morceaux. Votre micro est coupé pendant toute la lecture, plus un court instant pour laisser retomber la réverbération de la pièce, pour que la question ne puisse pas être transcrite comme faisant partie de votre réponse.
- **Votre réponse est transcrite et notée.** Quand vous envoyez une réponse (ou qu’une pause assez longue l’envoie pour vous), elle est évaluée, et le recruteur relance sur la même question ou passe à la suivante.
- **Le rapport est une dernière passe sur toute la séance.** Toutes les questions et réponses sont notées ensemble à la fin : c’est pourquoi cela prend un moment, et pourquoi partir avant la fin ne note que les réponses déjà données.

Quand la langue de l’entretien n’a pas de voix disponible, la synthèse vocale est entièrement sautée : la question est écrite au lieu d’être prononcée et la séance passe directement à l’écoute.

---

## Stockage des données {#data-storage}

Les données locales persistantes comprennent :

- Les jetons de connexion et de session
- Les préférences de l’utilisateur (thème, langue de l’application, périphériques sélectionnés, comportement de l’interface)
- Votre mot de passe, uniquement si vous cochez **Se souvenir de moi**, chiffré avec le trousseau de clés de votre système d’exploitation

Les informations de votre profil (nom, CV, contexte) ne sont pas conservées localement : elles sont enregistrées sur votre compte et récupérées quand vous vous connectez.

Le contenu de la transcription et des suggestions d’une séance est gardé en mémoire tant que l’application est ouverte, et n’est exporté que sur demande. Les captures d’écran ne sont conservées sur nos serveurs que temporairement et sont supprimées dans les six heures.

---

## Cycle de vie d’une séance {#session-lifecycle}

1. L’utilisateur clique sur **Démarrer l’assistant en direct** sur l’écran d’accueil
2. L’application vérifie la configuration requise
3. La capture audio et la transcription commencent
4. Les questions du recruteur et les suggestions s’affichent en direct dans l’interface
5. L’utilisateur clique sur **Arrêter** ou appuie sur le raccourci d’arrêt
6. La séance s’arrête, l’application propose d’enregistrer l’entretien et revient à l’écran d’accueil

---

## Formules {#plans}

Chaque compte commence avec 15 minutes offertes sur le modèle Lite, avec toutes les fonctionnalités. Un abonnement (25 $ pour un mois, 60 $ pour un trimestre, soit 20 $ par mois, ou 180 $ pour un an, soit 15 $ par mois) vous donne des entretiens en direct et d’entraînement illimités sur le modèle Max. Les pass sont prépayés en cryptomonnaie et ne se renouvellent jamais tout seuls ; en acheter un autre pendant qu’un pass est en cours ajoute sa durée après la date de fin actuelle.

Pendant l’essai gratuit, les séances en direct et d’entraînement décomptent ce temps à la minute, du premier mot jusqu’à la fin de la séance. Toute séance nécessite au moins une minute de temps gratuit pour démarrer, l’application prévient quand il reste cinq minutes puis une minute, et une séance s’arrête quand le temps gratuit est épuisé ; un entretien d’entraînement produit quand même son rapport. Le temps des abonnés n’est jamais décompté.
