import type { Faq } from '../en/faq';

export const faq: Faq = {
  eyebrow: 'FAQ',
  seeAll: 'Voir toutes les questions',
  title: 'Questions fréquentes',
  description: 'Tout ce qu’il faut savoir avant d’installer.',
  categories: {
    gettingStarted: 'Premiers pas',
    product: 'Produit',
    privacy: 'Confidentialité et données',
    billing: 'Formules et facturation',
  },
  stillQuestions: 'D’autres questions ?',
  contact: 'Nous contacter',
  items: [
    {
      question: 'Est-il légal d’utiliser Power Interview AI ?',
      category: 'gettingStarted',
      answer:
        'Power Interview AI est conçu pour un usage légitime de formation et de préparation aux entretiens. Il vous appartient toutefois de vérifier que votre utilisation respecte les lois applicables et les conditions d’utilisation des plateformes que vous utilisez. Utilisez-le toujours de manière éthique et légale.',
    },
    {
      question: 'Puis-je passer des entretiens d’entraînement ?',
      category: 'product',
      answer:
        'Oui, et il se déroule dans l’application, sans vous renvoyer vers un autre outil. Choisissez un niveau, une difficulté et une durée de 3, 5, 8 ou 12 questions : un recruteur IA pose ses questions à voix haute dans votre langue d’entretien, relance jusqu’à deux fois quand une réponse laisse un point ouvert, et écoute pendant que vous répondez dans votre micro. Les questions comme la notation s’appuient sur le CV et l’offre d’emploi déjà enregistrés sur votre compte. À la fin, vous recevez une note globale avec points forts et lacunes, puis chaque question notée séparément avec une justification et une version plus solide de votre réponse, exportable en DOCX ou Markdown.',
    },
    {
      question: 'Comment ma vie privée est-elle protégée ?',
      category: 'privacy',
      answer:
        'La configuration de votre entretien (nom complet, profil/CV et contexte) est enregistrée sur votre compte pour vous suivre d’un appareil à l’autre. Pendant une séance, le son est transmis à nos services pour être transcrit, et la transcription et votre profil servent à rédiger chaque suggestion. Les captures d’écran sont envoyées au moment où vous les prenez et supprimées dans les six heures. Le son et les transcriptions ne sont jamais conservés sur nos serveurs. Votre jeton de session et les réglages de l’appareil restent sur votre machine. Nous ne vendons jamais vos informations personnelles.',
    },
    {
      question: 'Quel modèle d’IA génère les suggestions ?',
      category: 'product',
      answer:
        'Le modèle est fourni pour vous : rien à connecter ni à configurer. Les nouveaux comptes utilisent notre modèle Lite pendant leurs 15 minutes offertes, et un abonnement vous fait passer à notre modèle Max, pratiquement sans limite d’utilisation.',
    },
    {
      question: 'Quelles plateformes sont prises en charge ?',
      category: 'gettingStarted',
      answer:
        'Power Interview AI fonctionne sous Windows 10/11 et macOS 14.4 ou version ultérieure, sur les Mac Apple Silicon comme Intel.',
    },
    {
      question: 'Dans quelles langues puis-je passer un entretien ?',
      category: 'product',
      answer:
        'Quatre-vingt-dix-sept, de l’anglais, de l’espagnol, du chinois et de l’hindi jusqu’au cantonais, au swahili, au persan et au tamoul. La liste complète figure dans la section Langues de la page d’accueil, et le sélecteur de langue de l’application propose un champ de recherche. Le recruteur IA pose ses questions à voix haute dans 44 d’entre elles et écrit ses questions dans les autres. Un seul réglage détermine le modèle vocal qui transcrit l’appel, la langue de vos suggestions et celle de votre rapport exporté. Vous pouvez le changer en plein entretien : la transcription se reconnecte dans la nouvelle langue tandis que les suggestions suivent immédiatement. L’arabe, l’hébreu, le persan, l’ourdou et les autres écritures de droite à gauche s’affichent de droite à gauche partout.',
    },
    {
      question: 'Faut-il un matériel particulier pour utiliser Power Interview AI ?',
      category: 'gettingStarted',
      answer:
        'Non. Power Interview AI fonctionne sur la plupart des ordinateurs Windows et Mac récents. Il vous faut un micro en état de marche et une connexion internet stable.',
    },
    {
      question: 'Quelle est la précision de la transcription IA ?',
      category: 'product',
      answer:
        'Cela dépend surtout de la qualité audio : un micro clair et une connexion stable donnent les meilleurs résultats. Votre micro et le son de l’appel sont transcrits sur deux canaux séparés : chaque ligne est donc attribuée au bon interlocuteur.',
    },
    {
      question: 'Puis-je l’utiliser pour des entretiens de code ?',
      category: 'product',
      answer:
        'Oui. Prenez jusqu’à six captures d’écran d’un problème de code pour obtenir une approche suggérée et du code avec coloration syntaxique. Utilisez-le pour vous entraîner à expliquer vos solutions, et lors d’entretiens autorisant les outils d’IA.',
    },
    {
      question: 'Puis-je l’utiliser pendant un véritable entretien ?',
      category: 'privacy',
      answer:
        'L’aide en direct peut fonctionner à côté de Zoom, Google Meet ou Teams, mais certains employeurs et plateformes d’évaluation n’autorisent pas l’assistance par IA. Vérifiez les règles de chaque entretien et utilisez-la uniquement lorsqu’elle est permise. La fenêtre de l’application est exclue par défaut des captures d’écran afin de protéger les données personnelles affichées.',
    },
    {
      question: 'Combien coûte un entretien d’entraînement ?',
      category: 'billing',
      answer:
        'Rien en plus de votre formule. Avec un abonnement, les entretiens d’entraînement sont illimités. Pendant l’essai gratuit, un entraînement décompte votre temps gratuit à la minute, comme l’assistant en direct : une séance de 5 questions dure en général environ 13 minutes et une de 8 environ 20 ; les 15 minutes offertes suffisent donc pour une séance complète de 5 questions. Si votre temps gratuit s’épuise en plein entretien, il s’arrête là et vous recevez quand même votre rapport.',
    },
    {
      question: 'Comment fonctionne l’abonnement ?',
      category: 'billing',
      answer:
        'Chaque compte commence avec 15 minutes offertes avec le modèle Lite. Ensuite, un abonnement vous donne des entretiens en direct et d’entraînement illimités avec le modèle Max : 25 $ pour un mois, 60 $ pour un trimestre (20 $ par mois) ou 180 $ pour un an (15 $ par mois). C’est un pass prépayé, pas un prélèvement récurrent : rien ne se renouvelle tout seul, et si vous achetez un autre pass alors que le précédent est encore actif, sa durée s’ajoute après la date de fin actuelle.',
    },
    {
      question: 'Quels moyens de paiement acceptez-vous ?',
      category: 'billing',
      answer:
        'Uniquement les cryptomonnaies. Il n’y a pas de paiement par carte, PayPal ou banque, nous ne demandons donc jamais de coordonnées bancaires. Vous payez une seule fois un pass mensuel, trimestriel ou annuel dans votre compte sur notre site, que l’application ouvre pour vous.',
    },
    {
      question: 'Existe-t-il un essai gratuit ?',
      category: 'billing',
      answer:
        'Oui ! Les nouveaux utilisateurs disposent de 15 minutes offertes avec notre modèle Lite, pratiquement sans limite d’utilisation. Elles incluent toutes les fonctionnalités : suggestions en direct, suggestions à la demande et entretiens d’entraînement. Un abonnement vous fait passer au modèle Max avec un temps d’entretien illimité.',
    },
    {
      question: 'Puis-je utiliser mon compte sur plusieurs ordinateurs ?',
      category: 'billing',
      answer:
        'Oui. Votre profil vous suit sur tous les ordinateurs où vous vous connectez. Un compte ne peut toutefois mener qu’un entretien à la fois : en lancer un sur un second ordinateur met fin à celui en cours sur le premier.',
    },
    {
      question: 'Puis-je être remboursé ?',
      category: 'billing',
      answer:
        'Les remboursements sont gérés par notre équipe d’assistance. Écrivez à {email} dans les 14 jours suivant l’achat, en indiquant votre numéro de commande. Si le remboursement est accepté, nous mettons fin à la période d’abonnement correspondante et vous remboursons.',
    },
  ],
};
