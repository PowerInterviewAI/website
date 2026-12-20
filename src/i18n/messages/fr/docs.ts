import type { Docs } from '../en/docs';

export const docs: Docs = {
  breadcrumb: {
    label: 'Fil d’Ariane',
    home: 'Accueil',
    documentation: 'Documentation',
    notFound: 'Introuvable',
  },
  sidebar: {
    documentation: 'Documentation',
    all: 'Toute la documentation',
    menu: 'Menu de l’aide',
    menuDialog: 'Menu de la documentation',
    close: 'Fermer le menu de la documentation',
    groups: {
      start: 'Premiers pas',
      use: 'Utiliser l’application',
      reference: 'Référence et aide',
    },
  },
  /** Short names for the sidebar and the pager, by slug (src/lib/docs.ts GROUPS). */
  pages: {
    introduction: 'Introduction',
    'video-tutorials': 'Tutoriels vidéo',
    installation: 'Installation',
    'mock-interview': 'Entretien d’entraînement',
    'live-interview': 'Entretien en direct',
    'best-practices': 'Bonnes pratiques',
    'how-it-works': 'Fonctionnement',
    troubleshooting: 'Dépannage',
  },
  search: {
    open: 'Rechercher dans la doc',
    placeholder: 'Cherchez un guide, un raccourci ou une erreur',
    close: 'Fermer la recherche',
    all: 'Tous les guides',
    results: 'Résultats de la recherche',
    empty: 'Aucun résultat pour « {query} »',
    emptyHint: 'Essayez un mot plus court, ou posez-nous directement la question.',
    failed: 'La recherche n’a pas pu se charger. Vérifiez votre connexion et réessayez.',
  },
  toc: 'Sur cette page',
  code: { copy: 'Copier le code', copied: 'Copié' },
  help: {
    updated: 'Dernière mise à jour : {date}',
    title: 'Toujours bloqué ?',
    body: 'Dites-nous ce qui s’est passé et quelle version vous utilisez : nous vous aiderons à régler le problème.',
    email: 'Écrire à l’assistance',
    discord: 'Demander sur Discord',
  },
  pager: {
    label: 'Pagination de la documentation',
    previous: 'Précédent',
    next: 'Suivant',
    backToAll: 'Retour à toute la documentation',
  },
  index: {
    title: 'Documentation',
    description:
      'Installez l’application, passez un entretien d’entraînement, utilisez l’aide en direct et réglez tout ce qui vous bloque.',
    popular: 'Problèmes courants',
  },
  notFound: {
    heading: 'Cette page ne fait pas partie de la documentation',
    body: 'Le guide que vous cherchez n’existe pas ou a été renommé. Repartez de l’index de la documentation, ou choisissez l’un des guides ci-dessous.',
    all: 'Toute la documentation',
    home: 'Retour à l’accueil',
  },
  linkToSection: 'Lien vers cette section',
  image: {
    enlarge: 'Agrandir l’image',
    enlargeNamed: 'Agrandir l’image : {alt}',
    preview: 'Aperçu de l’image',
    previewNamed: 'Aperçu de l’image : {alt}',
    close: 'Fermer l’aperçu',
  },
};
