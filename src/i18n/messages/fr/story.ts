import type { Story } from '../en/story';

export const story: Story = {
  answer: {
    eyebrow: 'Entretien d’entraînement',
    title: 'Écoutez à quoi ressemble une réponse plus solide',
    description:
      'Répondez à voix haute. Le rapport explique pourquoi votre réponse a obtenu sa note, puis en rédige une version plus solide à partir de votre propre expérience.',
    question: 'Parlez-moi d’une fois où vous avez dû tenir un délai difficile.',
    weakLabel: 'Votre premier essai',
    strongLabel: 'Réponse améliorée',
    weak: 'Nous avons eu un délai serré une fois, alors l’équipe a beaucoup travaillé et nous avons fini par y arriver.',
    strong:
      'Quand un client a avancé le lancement de deux semaines, j’ai réduit le périmètre aux trois fonctionnalités dont il avait besoin, réaffecté deux personnes et nous avons livré à la nouvelle date.',
    scoreLabel: 'Note de la réponse',
    replay: 'Rejouer',
    points: [
      'Note par question',
      'Relances sur les réponses trop légères',
      'Export DOCX ou Markdown',
    ],
  },
  tour: {
    title: 'Tout voir en 90 secondes',
    description:
      'Entretiens d’entraînement, aide en direct, épreuves de code et rapport intelligent après l’appel, commentés en anglais. Les personnes à l’écran sont fictives.',
    play: 'Lancer la visite de 90 secondes',
  },
  modes: {
    eyebrow: 'Une application, deux modes',
    title: 'Avant l’entretien, et pendant',
    description:
      'Entraînez-vous face à un recruteur IA qui vous note, puis gardez l’aide en direct ouverte pendant le vrai appel. L’un, l’autre ou les deux.',
    shared:
      'Les deux modes s’appuient sur le même CV et la même offre d’emploi, et tous deux sont illimités avec n’importe quel abonnement.',
    mock: {
      tag: 'Avant',
      title: 'Entretien d’entraînement',
      body: 'Un recruteur IA pose ses questions à voix haute, relance sur les réponses trop légères et note chacune d’elles.',
      points: [
        'Des questions adaptées à votre poste et à votre niveau',
        'Jusqu’à deux relances par question',
        'Un rapport noté, avec une réponse plus solide pour chaque question',
      ],
      link: 'Comment fonctionne l’entretien d’entraînement',
    },
    live: {
      tag: 'Pendant',
      title: 'Entretien en direct',
      body: 'Transcription en direct et points clés concis à côté de Zoom, Google Meet ou Teams, pendant l’appel.',
      points: [
        'Les deux côtés de l’appel transcrits',
        'Des suggestions tirées de votre CV',
        'Aide au code à partir d’une capture',
      ],
      link: 'Comment fonctionne l’aide en direct',
    },
  },
  live: {
    eyebrow: 'Entretien en direct',
    title: 'Des points clés pendant l’appel',
    description:
      'L’application écoute les deux côtés de l’appel et affiche, juste à côté, des points courts et pertinents tirés de votre CV et du poste visé. Aucun bot ne rejoint la réunion.',
    points: [
      {
        title: 'Les deux voix transcrites',
        body: 'Votre micro et le son de l’appel, identifiés par interlocuteur au fil de la conversation.',
      },
      {
        title: 'Des suggestions tirées de votre parcours',
        body: 'Chacune s’appuie sur votre CV et l’offre d’emploi, pas sur des conseils génériques.',
      },
      {
        title: 'Changez de langue en plein appel',
        body: 'Les suggestions suivent aussitôt, dans n’importe laquelle des {count} langues.',
      },
      {
        title: 'Exportez la séance',
        body: 'Enregistrez un résumé, la transcription et vos suggestions en direct au format Word ou Markdown.',
      },
    ],
    imageAlt:
      'Power Interview AI pendant une séance d’exemple : chaque question du recruteur dans une bulle de discussion, avec une réponse suggérée en dessous',
    cta: 'Essayer l’aide en direct gratuitement',
    note: 'N’utilisez l’aide en direct que lors d’entretiens autorisant les outils d’IA. Respectez toujours les règles de chaque employeur.',
  },
  roles: {
    eyebrow: 'Tous les métiers',
    title: 'Votre poste. Vos questions.',
    description:
      'Ajoutez votre CV et l’offre d’emploi. Chaque question est rédigée pour le poste que vous visez.',
    controls: {
      previous: 'Métier précédent',
      next: 'Métier suivant',
      pause: 'Mettre le diaporama en pause',
      play: 'Lancer le diaporama',
      slide: '{n} sur {total}',
    },
    items: {
      developer: {
        label: 'Développement',
        question:
          'Expliquez-moi comment vous concevriez un limiteur de débit pour une API publique.',
      },
      sales: {
        label: 'Vente',
        question: 'Comment relanceriez-vous une affaire au point mort avant la fin du trimestre ?',
      },
      nurse: {
        label: 'Soins infirmiers',
        question:
          'Comment priorisez-vous les soins quand deux patients ont besoin de vous en même temps ?',
      },
      teacher: {
        label: 'Enseignement',
        question: 'Comment accompagnez-vous un élève qui a pris du retard sur la classe ?',
      },
      finance: {
        label: 'Finance',
        question:
          'Parlez-moi d’une prévision qui s’est révélée fausse et de ce que vous avez changé.',
      },
    },
  },
  coding: {
    eyebrow: 'Pour les développeurs',
    title: 'Préparez-vous à l’épreuve de code en direct',
    description:
      'Transformez n’importe quel problème de code en solution commentée pas à pas, puis entraînez-vous à l’expliquer comme un recruteur l’attend.',
    steps: [
      {
        title: 'Capturez le problème',
        body: 'Ajoutez jusqu’à six captures d’écran de l’énoncé, des contraintes et des exemples.',
      },
      {
        title: 'Voyez l’approche',
        body: 'Recevez une solution suggérée, affichée au fil de l’eau avec coloration syntaxique.',
      },
      {
        title: 'Expliquez-la vous-même',
        body: 'Déroulez la logique, les cas limites et la complexité jusqu’à vous l’approprier.',
      },
    ],
    panel: 'Suggestion de code',
    approachLabel: 'Approche',
    approach: 'Trier par début, puis fusionner chaque intervalle qui chevauche le précédent.',
    complexityLabel: 'Complexité',
    note: 'À utiliser pour vous entraîner et lors d’entretiens autorisant les outils d’IA. Respectez toujours les règles de chaque employeur.',
    cta: 'S’entraîner aux entretiens de code',
  },
  notes: {
    eyebrow: 'Notes d’entretien',
    title: 'Vos notes s’écrivent toutes seules',
    description:
      'Rien à taper pendant que vous parlez. À la fin de l’appel, l’application transforme la transcription en notes structurées : vous vous souvenez de ce qu’on vous a demandé et savez quoi faire ensuite.',
    points: [
      {
        title: 'Un résumé de l’appel par IA',
        body: 'Les sujets abordés, vos points forts, ce qu’il faut travailler et les prochaines étapes.',
      },
      {
        title: 'La transcription complète',
        body: 'Chaque réplique de la conversation, avec l’intervenant et l’heure.',
      },
      {
        title: 'Vos suggestions en direct',
        body: 'Les points clés que vous avez vus, à côté de la question à laquelle chacun répondait.',
      },
      {
        title: 'Word ou Markdown',
        body: 'L’export est proposé à l’arrêt de la séance, et avant toute action qui l’effacerait.',
      },
    ],
    panel: 'Notes d’entretien',
    sample: {
      title: 'Entretien Customer Success Manager - Alex Rivera',
      date: 'Date et heure : 12/03/2026, 05:21',
      summaryHeading: 'Résumé',
      summary:
        'Reconquête de comptes, préparation des renouvellements et gestion des escalades. Des réponses précises, qui commencent par le résultat.',
      strengths: {
        heading: 'Points forts',
        items: ['Exemples clairs, résultat d’abord', 'Suivi rapide et personnel'],
      },
      nextSteps: {
        heading: 'Prochaines étapes',
        items: ['Envoyer l’exemple de plan d’action', 'Préparer les indicateurs de renouvellement'],
      },
      transcriptHeading: 'Transcription',
      transcript: [
        {
          speaker: 'Recruteur',
          text: 'Parlez-moi d’une fois où vous avez reconquis un client mécontent.',
        },
        {
          speaker: 'Alex Rivera',
          text: 'Notre plus gros client était agacé par une livraison en retard. Je l’ai appelé le jour même et nous avons convenu d’un plan d’action.',
        },
      ],
    },
    cta: 'Obtenez les notes de votre prochain appel',
    note: 'Les notes proviennent d’une séance en direct : à n’utiliser que lors d’entretiens autorisant les outils d’IA, en respectant les règles de chaque employeur.',
  },
  checker: {
    label: 'Ma langue est-elle prise en charge ?',
    placeholder: 'Saisissez une langue, par exemple tamoul ou தமிழ்',
    voice: 'Parlée et écrite',
    written: 'Questions écrites',
    none: 'Aucun résultat. Essayez son nom en anglais ou dans la langue elle-même.',
  },
};
