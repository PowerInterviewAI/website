import type { Pricing } from '../en/pricing';

export const pricing: Pricing = {
  eyebrow: 'Tarifs',
  title: '15 minutes offertes, puis illimité',
  description:
    'Commencez avec 15 minutes offertes sur le modèle Lite, toutes fonctionnalités incluses. Pour aller plus loin, abonnez-vous pour des entretiens en direct et d’entraînement illimités avec le modèle Max : {monthly} par mois, ou {yearly} par mois en paiement annuel.',
  monthNoun: { one: 'mois', other: 'mois' },
  coinsBadge: 'Crypto uniquement : ni carte, ni PayPal, ni coordonnées bancaires',

  billing: {
    title: 'Comment fonctionne la facturation',
    free: 'Les 15 minutes offertes',
    freeText:
      'Les séances en direct et d’entraînement les consomment à la minute. Une fois qu’elles sont épuisées, la séance s’arrête, et un entretien d’entraînement vous remet tout de même son rapport.',
    paid: 'Un abonnement',
    paidText:
      'Payez une fois en crypto pour un mois, un trimestre ou un an. Rien ne se renouvelle automatiquement : achetez un autre pass quand vous voulez, et sa durée s’ajoute après votre date de fin actuelle.',
  },

  plans: {
    free: 'Essayez toutes les fonctionnalités',
    monthly: 'Pour un entretien qui approche',
    quarterly: 'Pour une recherche active',
    yearly: 'Pour une recherche de longue haleine',
  },
  included: { every: 'Inclus dans toutes les formules', paid: 'Avec toute formule payante' },
  popular: 'Recommandé',
  save: 'Économisez {percent} %',
  planNames: {
    free: 'Gratuit',
    monthly: 'Pass mensuel',
    quarterly: 'Pass trimestriel',
    yearly: 'Pass annuel',
  },
  perMonth: '/ mois',
  freeLine: '15 minutes d’entretiens, une fois',
  billedAs: '{price} en un seul paiement pour {months} {monthNoun}',
  features: {
    suggestions: 'Suggestions en direct et à la demande',
    mock: 'Entretiens d’entraînement avec rapport noté',
    freeModel: 'Modèle Lite',
    sotaModel: 'Modèle Max, pratiquement sans limite d’utilisation',
    oneHour: '15 minutes de temps d’entretien',
    unlimited: 'Temps d’entretien illimité',
    noRenewal: 'Aucun renouvellement automatique',
  },
  startFree: 'Commencer gratuitement',
};
