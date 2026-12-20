# Entretien d’entraînement {#mock-interview}

Un entretien d’entraînement est une véritable séance de préparation dans l’application : un recruteur IA pose ses questions à voix haute, écoute vos réponses orales et les note.

Il s’appuie sur le même profil et le même contexte du poste que vos séances en direct : les questions portent donc sur le poste pour lequel vous passez réellement l’entretien, et la notation sur l’expérience que vous avez réellement.

Commencez ici si votre entretien est encore à venir : vous pouvez faire une séance dès ce soir, et l’[assistant en direct](/docs/live-interview) prend le relais le jour du véritable appel.

![Tutoriel vidéo : un entretien d’entraînement, de la configuration au rapport noté](/media/tutorials/07-mock-interview.mp4)

---

## Avant de commencer {#before-you-start}

| Prérequis      | Où le trouver                       | Pourquoi                                                                       |
| -------------- | ----------------------------------- | ------------------------------------------------------------------------------ |
| Nom complet    | **Compte**                          | Le recruteur s’adresse à vous par votre nom.                                   |
| Profil / CV    | **Compte**                          | Les questions comme la notation s’appuient dessus.                             |
| Contexte du poste | **Compte**                       | Remplace le poste, que la fenêtre de configuration ne demande plus.            |
| Micro          | **Réglages**                        | Vos réponses sont transcrites à partir de celui-ci.                            |
| Formule        | L’essai gratuit ou un abonnement    | Consultez [Ce que coûte une séance](#what-a-session-costs).                    |

S’il manque votre nom ou votre profil, l’application vous le signale et vous envoie vers **Compte**, plutôt que de lancer une séance que vous devriez abandonner.

Avant chaque séance, l’application vous demande si le contexte du poste est à jour.

---

## Lancer une séance {#starting-a-session}

Choisissez **Démarrer un entretien d’entraînement** sur l’écran d’accueil. La fenêtre de configuration vous demande trois choses :

![Fenêtre de configuration de l’entretien d’entraînement](/media/docs/mock/setup.png)

| Réglage                 | Options                              | Remarques                                                                                              |
| ----------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| **Niveau**              | Junior, Confirmé, Senior, Staff+     | Détermine la profondeur des questions et ce que les réponses doivent apporter.                          |
| **Difficulté**          | Échauffement, Standard, Difficile    | Indépendante du niveau : un entretien junior difficile, cela existe vraiment.                           |
| **Nombre de questions** | 3, 5, 8 ou 12                        | Chaque durée indique à peu près combien de temps elle prend, et quelle part en couvre votre temps gratuit. |

La langue de l’entretien est le même réglage que celui de l’assistant en direct, modifié au même endroit : changez-la ici et l’assistant en direct suit, et inversement.

Le poste n’est volontairement pas demandé. Le contexte du poste de votre compte l’indique déjà, et une seconde copie saisie ici serait une chose de plus à tenir à jour.

---

## Déroulement d’une séance {#how-a-session-runs}

![Un exemple d’entretien d’entraînement qui attend que le candidat finisse de répondre](/media/docs/mock/session.png)

Chaque question suit la même boucle :

1. **Le recruteur réfléchit.** La question suivante est rédigée à partir de votre profil, du contexte du poste, de la difficulté choisie et de tout ce qui a déjà été demandé : deux séances ne se ressemblent jamais.
2. **Il parle.** La question est lue à voix haute et s’affiche à l’écran au même moment. Votre micro est coupé pendant la lecture, plus un court instant pour laisser retomber la réverbération de la pièce.
3. **Vous répondez à voix haute.** L’anneau de niveau suit votre voix et vos mots s’affichent au fil de la parole. Appuyez sur **J’ai terminé** quand vous avez fini, ou arrêtez simplement de parler : une pause d’environ huit secondes envoie la réponse pour vous, et la ligne d’état affiche un compte à rebours avant.
4. **Il note la réponse et décide.** Soit la question suivante, soit une relance sur celle-ci.

Les questions sont de quatre types (**comportementales**, **techniques**, **situationnelles** et une question de **clôture** qui termine l’entretien), et une question dont la réponse a laissé un point ouvert peut entraîner jusqu’à **deux relances**. C’est la partie qui vaut la peine d’être travaillée : une relance, c’est le recruteur qui vous dit que la première réponse n’était pas terminée.

### Commandes pendant une séance {#controls-during-a-session}

| Commande                                  | Ce qu’elle fait                                                                                                                                                                                                                                                                                                                                     |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **J’ai terminé**                          | Envoie la réponse et fait avancer l’entretien. Disponible pendant l’écoute.                                                                                                                                                                                                                                                                         |
| **Suggestions en direct** (ampoule)       | Montre ce que l’assistant en direct aurait répondu, dans un panneau à côté de la question. Elles apparaissent peu après que la question a été entièrement posée, et uniquement pour la question affichée. **Activées par défaut**, et réglables aussi dans les Réglages et dans la configuration initiale. Désactivez-les pour une séance où l’objectif est de construire votre réponse sans aide. |
| **Indices seulement / Phrases complètes** | Change la présentation de ces suggestions. L’assistant en direct utilise le même réglage.                                                                                                                                                                                                                                                           |
| **Terminer l’entretien**                  | Vous demande confirmation, puis met fin à la séance. Ce qui a été répondu est quand même noté ; le reste est abandonné.                                                                                                                                                                                                                              |
| **Je commence**                           | N’apparaît que pour une question que le recruteur a écrite au lieu de la prononcer (voir [Langues](#languages)). Votre réponse est enregistrée à partir du moment où vous appuyez dessus : vous pouvez donc lire la question d’abord.                                                                                                                 |

Une question accueillie par une minute entière de silence est enregistrée comme passée et notée comme telle, comme elle le serait lors d’un véritable entretien. Il n’y a ni bouton pour passer ni bouton pour répéter, pour la même raison.

Ces raccourcis fonctionnent pendant un entretien d’entraînement, ainsi que ceux de placement, de déplacement et de redimensionnement de la fenêtre décrits dans le [guide de l’entretien en direct](/docs/live-interview) :

| Action                                                | Windows                | macOS         |
| ----------------------------------------------------- | ---------------------- | ------------- |
| Terminer l’entretien (avec confirmation)              | `Ctrl+Shift+Q`         | `⌃⌥Q`         |
| Basculer entre indices seulement et phrases complètes | `Ctrl+Shift+F7`        | `⌃⌥F7`        |
| Faire défiler la suggestion (bas/haut/fin)            | `Ctrl+Shift+[J, K, L]` | `⌃⌥[J, K, L]` |
| Zoom avant/arrière ou réinitialiser le zoom           | `Ctrl+Shift+[=, -, 0]` | `⌃⌥[=, -, 0]` |

Le mode furtif et les captures d’écran ne sont pas disponibles pendant un entretien d’entraînement : ils existent pour un appel en direct, et il n’y a pas d’appel ici. La navigation est verrouillée pendant la séance : utilisez **Terminer l’entretien** pour en sortir.

---

## Le rapport {#the-report}

![Exemple de rapport avec une note globale, des points forts, des points à améliorer et un retour sur chaque question](/media/docs/mock/report.png)

Une fois que vous avez répondu à la question de clôture, la séance est notée dans son ensemble et le rapport remplace l’écran de l’entretien.

- **Note globale**, accompagnée d’un verdict clair : Excellent, Solide, En progrès ou À travailler.
- **Points forts** et **points à améliorer**, tirés de la séance plutôt que de votre CV.
- **Chaque question, notée séparément** : votre réponse telle que transcrite, la note, ce qui la justifie, et une version plus solide de la réponse que vous avez donnée.

Choisissez **Enregistrer en Word** (.docx) ou **Enregistrer en Markdown** (.md) pour le conserver : le rapport n’existe qu’en mémoire jusque-là, et l’application vous demande confirmation avant d’abandonner un rapport non enregistré. Le rapport est rédigé dans la langue de votre entretien, titres compris, pour se ranger à côté des exports de vos véritables appels.

Depuis le rapport, **Recommencer** lance une nouvelle séance avec la même configuration, et **Terminé** vous ramène à l’écran d’accueil.

---

## Ce que coûte une séance {#what-a-session-costs}

Avec un abonnement (25 $ par mois, 60 $ par trimestre ou 180 $ par an), les entretiens d’entraînement sont **illimités** : faites-en autant que vous voulez.

Pendant l’essai gratuit, un entretien d’entraînement décompte le temps gratuit à la minute, comme une séance en direct, de la première question jusqu’au rapport :

| Durée         | Dure en général |
| ------------- | --------------- |
| 3 questions   | 8 minutes       |
| 5 questions   | 13 minutes      |
| 8 questions   | 20 minutes      |
| 12 questions  | 30 minutes      |

Ce sont des estimations : les réponses longues et les relances allongent une séance. La fenêtre de configuration affiche l’estimation et le nombre de minutes que couvre votre temps gratuit. Les 15 minutes offertes couvrent une séance complète de 5 questions.

Pendant l’essai gratuit, il vous faut au moins une minute restante pour commencer. L’application vous prévient quand il reste environ cinq minutes, puis une minute, et si le temps s’épuise en plein entretien, la séance s’arrête là, garde la réponse que vous étiez en train de donner et produit quand même votre rapport.

---

## Langues {#languages}

Un entretien d’entraînement se déroule dans n’importe laquelle des 97 langues d’entretien, choisie avec le même réglage qu’une séance en direct. Le recruteur pose ses questions à voix haute dans 44 d’entre elles.

Une langue marquée **texte seul** dans la fenêtre de configuration n’a pas de voix disponible. Le recruteur écrit ses questions au lieu de les prononcer, le bouton **Je commence** remplace la fin de l’audio, et tout le reste (transcription, relances, notation, rapport) est inchangé.

---

## En tirer le meilleur parti {#getting-the-most-out-of-it}

- **Répondez à voix haute, en entier.** Une séance d’entraînement est notée sur ce que vous avez dit, pas sur ce que vous vouliez dire. Répéter dans votre tête ne vous prépare pas à ce que l’entretien exigera.
- **Voyez chaque relance comme un signal.** Elle signifie que la réponse a laissé un point ouvert. Repérez ce qu’on vous redemande sans cesse.
- **Refaites la même configuration.** Les questions sont générées de zéro à chaque fois : une deuxième séance au même niveau et à la même difficulté, c’est du contenu nouveau, pas une redite.
- **Lisez la réponse plus solide, puis redites-la.** L’écart entre la vôtre et celle-ci, c’est l’entraînement.
- **Désactivez les suggestions en direct pour une séance.** Elles sont activées par défaut ; désactivez-les depuis la barre de la séance quand l’exercice consiste à produire votre propre réponse plutôt qu’à la comparer avec celle de l’assistant.

---

## S’entraîner sans séance {#practicing-without-a-session}

Si vous préférez répéter sans dépenser votre temps gratuit, un assistant vocal généraliste peut mener un entretien convenable. Il n’a pas accès à votre CV, ne note pas et ne produit pas de rapport, mais il est gratuit et il vous fait parler.

1. Ouvrez un assistant vocal, par exemple ChatGPT en mode vocal.

2. Envoyez le prompt suivant :

```
You are a senior technical interviewer hiring for a Senior FastAPI Backend Developer role.

Evaluate the candidate thoroughly on:
- Advanced FastAPI development
- Asynchronous programming (async/await, concurrency patterns)
- Agentic AI and AI agent architectures
- LLM integration and best practices

Be professional, conversational, and ask insightful follow-up questions.

Begin the interview by asking your first question.
```

3. Répondez à voix haute quand il pose sa première question.

Adaptez le prompt au poste ou aux compétences que vous voulez travailler.
