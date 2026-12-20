# Bonnes pratiques {#best-practices}

Une transcription précise, des suggestions pertinentes et un entretien plus serein : comment rédiger votre profil, régler l’audio, placer la fenêtre et vous exercer aux raccourcis.

> **Lancez l’assistant avant de rejoindre l’appel**, pour que la transcription et les suggestions soient prêtes dès la première question.

> Les raccourcis ci-dessous sont écrits sous leur forme Windows. Sur macOS, la touche de modification de base est **Contrôle+Option** (`⌃⌥`) au lieu de `Ctrl+Shift` : `Ctrl+Shift+M` devient donc `⌃⌥M`. Consultez la [référence complète des raccourcis](/docs/live-interview) pour voir les deux colonnes côte à côte.

---

## Profil et contexte {#profile-context-setup}

### Rédigez un CV / profil détaillé {#write-a-detailed-cv-profile}

La qualité des suggestions de réponse IA dépend directement du niveau de détail de votre profil. Un résumé d’une ligne produit des réponses génériques. Un profil complet produit des réponses pertinentes et personnalisées.

**À faire :**

- Indiquez vos intitulés de poste, vos années d’expérience et vos principales responsabilités
- Listez les technologies, frameworks et langages précis que vous maîtrisez
- Mentionnez les projets marquants avec des résultats mesurables
- Ajoutez vos savoir-être et vos préférences de travail quand c’est pertinent

**À éviter :**

- Coller un texte extrait d’un PDF à la mise en forme déformée
- Laisser le champ du profil vide ou rempli d’un texte provisoire

### Adaptez le contexte à chaque entretien {#tailor-the-context-to-each-interview}

Le champ **Contexte** (offre d’emploi / exigences du poste) façonne directement le ton et le contenu des suggestions de réponse. Avant chaque entretien :

1. Ouvrez **Compte** depuis la barre de navigation.
2. Remplacez l’offre d’emploi précédente par celle du poste actuel.
3. Gardez les compétences et exigences clés ; supprimez les paragraphes convenus sur l’entreprise et ses avantages.

![Page Compte : champs du nom, du CV et du contexte du poste](/media/docs/app/account.png)

Plus votre contexte correspond à l’entretien réel, plus les suggestions seront ciblées et utiles.

---

## Réglage de l’audio {#audio-setup}

### Utilisez un micro dédié {#use-a-dedicated-microphone}

Le micro intégré d’un ordinateur portable capte souvent le bruit du clavier, du ventilateur et l’écho de la pièce, ce qui réduit la précision de la transcription. Un casque USB ou un micro de bureau avec réduction de bruit donne des résultats nettement meilleurs.

### Comment le son du recruteur est capté {#how-interviewer-audio-is-captured}

Power Interview AI capte la voix du recruteur grâce au son du système en loopback : il lit tout ce que cet ordinateur diffuse, dans un casque ou par les haut-parleurs. Aucun logiciel de routage audio supplémentaire n’est nécessaire pour que la transcription fonctionne sur les deux canaux.

### Testez l’audio avant l’entretien {#test-audio-before-the-interview}

Lancez une courte séance de test quelques minutes avant le début de l’entretien :

- Prononcez quelques phrases et vérifiez que l’indicateur à côté de **À l’écoute** dans la barre de contrôle bouge. Vos propres paroles ne s’affichent pas pendant une séance ; elles figurent dans le rapport enregistré.
- Faites jouer sur cet ordinateur un court extrait où quelqu’un parle, et vérifiez que les mots apparaissent dans une bulle du recruteur.
- Si l’indicateur ne bouge pas, vérifiez que le micro dans lequel vous parlez est bien sélectionné dans **Options audio**. Le bouton **Tester** à côté du micro dans les **Réglages** affiche un indicateur de niveau avant toute séance.

![Options audio : vérifiez que le bon micro est sélectionné](/media/docs/app/audio-options.png)

### Un casque en panne n’est pas une fatalité {#a-dead-headset-is-recoverable}

Si votre micro lâche en plein entretien, inutile d’arrêter la séance pour régler le problème. Ouvrez **Options audio** et choisissez un autre périphérique : le changement est instantané, la transcription n’est pas interrompue et l’historique de vos suggestions reste en place. Si le nouveau micro ne peut pas être ouvert, la séance reste sur le périphérique qu’elle utilisait déjà au lieu de tomber dans le silence.

### Réglez la langue de l’entretien avant de commencer {#set-the-interview-language-before-you-start}

Choisissez la langue de l’entretien dans les **Réglages** lors de votre préparation, et non une fois l’entretien commencé. Elle peut être changée en cours de séance depuis le **bouton de langue** de la barre de contrôle, mais la transcription doit alors se reconnecter dans la nouvelle langue, ce qui coûte une seconde ou deux et peut faire perdre ce qui se disait à ce moment-là. La régler à l’avance vous évite d’en payer le prix pendant une question.

---

## Suggestions de code {#code-suggestion-workflow}

### Capturez le problème sous plusieurs angles {#capture-multiple-angles-of-the-problem}

Une seule capture d’un long énoncé laisse souvent de côté des détails importants. Utilisez jusqu’à six captures pour couvrir :

- La description complète du problème
- Les exemples d’entrées et les sorties attendues
- Les contraintes ou exemples pertinents situés plus bas dans la page

Appuyez sur `Ctrl+Shift+F9` pour chaque capture, puis sur `Ctrl+Shift+F11` pour envoyer (utilisez `Ctrl+Shift+F10` pour effacer les captures en cas d’erreur).

Pour une question de suivi, comme un test qui échoue ou une nouvelle contrainte, capturez uniquement la nouvelle partie et envoyez : vos captures précédentes de la séance sont envoyées avec (jusqu’à 12 images au total). Appuyez sur `Ctrl+Shift+F10` avant de passer à un autre problème, pour que l’ancien ne s’y mélange pas.

---

## Mode furtif et placement de la fenêtre {#stealth-mode-window-placement}

Par défaut, la fenêtre de l’application est exclue des captures d’écran afin de protéger les données personnelles qu’elle affiche. Sur macOS, certains enregistreurs et applications de visioconférence récents peuvent malgré tout la capturer. Avant de l’utiliser lors d’un véritable entretien, vérifiez que l’employeur ou la plateforme d’évaluation autorise l’assistance par IA.

### Placez votre fenêtre avant l’entretien {#set-up-your-window-position-before-the-interview}

Décidez où la fenêtre de Power Interview AI se placera sur votre écran avant le début de l’entretien. Utilisez `Ctrl+Shift+1` à `Ctrl+Shift+9` pour l’ancrer dans la zone de l’écran de votre choix. Les coins supérieur droit et inférieur droit sont en général les moins gênants.

Placez-la de façon qu’elle soit :

- Visible d’un coup d’œil
- Sans chevaucher le contenu que vous devez regarder (votre IDE, la vidéo du recruteur)

### Activez le mode furtif pendant les exercices de code {#enable-stealth-mode-during-coding-challenges}

Activez le mode furtif (`Ctrl+Shift+M`) pendant une séance en direct chaque fois que vous devez taper ou travailler dans votre IDE sans que la fenêtre de Power Interview AI prenne le focus par accident. Vos frappes arrivent ainsi au bon endroit.

### Utilisez deux écrans {#use-a-dual-monitor-setup}

Si vous avez deux écrans, gardez votre appel vidéo sur celui qui a la caméra et Power Interview AI sur l’autre, pour qu’il ne cache jamais le recruteur.

### Exercez-vous aux raccourcis à l’avance {#practice-the-hotkeys-beforehand}

Pendant un entretien, vous pilotez l’application surtout au clavier. Entraînez-vous jusqu’à pouvoir :

- Faire défiler les suggestions sans regarder le clavier
- Capturer et envoyer une capture d’écran de mémoire
- Activer le mode furtif et changer l’opacité sans hésiter

Chercher un raccourci en pleine question vous coûte l’attention que vous devriez au recruteur.

---

## Répétez avec un entretien d’entraînement {#rehearse-with-a-mock-interview}

L’assistant donne le meilleur de lui-même quand il confirme une réponse que vous alliez déjà donner, pas quand il en fournit une que vous n’avez jamais formulée à voix haute. Un [entretien d’entraînement](/docs/mock-interview) est le moyen d’y arriver : il s’appuie sur le même profil et le même contexte du poste que la véritable séance, si bien que les questions sont celles que le poste posera réellement.

- **Faites-en un avec le contexte que vous utiliserez en entretien.** Une séance d’entraînement sur l’offre d’emploi que vous venez de coller prépare ce poste-là, pas l’entretien en général.
- **Faites-le au niveau indiqué dans l’offre, pas à celui que vous occupez.** L’écart entre les deux, c’est précisément ce qu’il faut travailler.
- **Lisez le rapport avant la liste de vérification ci-dessous.** Sa section des points à améliorer est une liste de ce qu’il faut préparer, rédigée à partir de ce que vous avez réellement dit.
- **Désactivez les suggestions en direct la première fois.** Elles sont activées par défaut et montrent ce que l’assistant aurait répondu peu après chaque question, ce qui vaut la peine d’être comparé à votre propre réponse, mais seulement après l’avoir donnée.

---

## Liste de vérification avant l’entretien {#pre-interview-checklist}

Avant chaque entretien, passez en revue cette liste :

- [ ] Le profil (nom, CV) est à jour
- [ ] Le champ Contexte contient la bonne offre d’emploi pour ce poste
- [ ] Un entretien d’entraînement a été fait avec ce contexte, et son rapport lu
- [ ] **Power Interview AI est lancé avant de rejoindre la réunion**
- [ ] Le micro est sélectionné et testé
- [ ] La langue de l’entretien est celle dans laquelle l’entretien se déroulera réellement
- [ ] La fenêtre de Power Interview AI est placée et les raccourcis testés

---

## Usage éthique {#ethical-use}

Utilisez-le de manière responsable :

- Les suggestions de l’IA sont un point de départ : reformulez-les avec vos propres mots. Répéter une suggestion mot pour mot peut paraître peu naturel.
- Respectez les règles d’entretien de chaque employeur. Si l’assistance par IA est interdite ou si un usage non déclaré donnait une image trompeuse de votre travail, n’utilisez ni l’aide en direct ni les suggestions de code.
- Assurez-vous que votre utilisation respecte les conditions d’utilisation de la plateforme qui accueille l’entretien et les lois applicables là où vous vous trouvez.
