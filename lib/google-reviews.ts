/**
 * Avis Google de la fiche Protection Nuisibles, recopiés à la main depuis Google Maps.
 *
 * Relevé du 7 décembre 2026. Critère de sélection (affiché sur le site) : tous les avis avec
 * commentaire publiés au cours des 3 derniers mois, positifs comme négatifs, sans retouche du sens.
 * Nom affiché sous la forme « Prénom I. ».
 *
 * Pour mettre à jour : ajouter les nouveaux avis en tête de liste, retirer ceux de plus de 3 mois,
 * et ajuster `GOOGLE_RATING` (note, nombre d'avis, date du relevé).
 */

export type GoogleReview = {
  author: string
  rating: 1 | 2 | 3 | 4 | 5
  text: string
  /** Mois de publication approximatif (Google n'affiche qu'une date relative). */
  month: string
  /** Prestation concernée quand le client la mentionne. */
  topic?: string
}

export const GOOGLE_RATING = {
  value: 5,
  count: 411,
  checkedAt: '2026-12-07',
} as const

/** Fiche Google Maps (lien stable par CID). */
export const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps?cid=7216583092869082569'

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    author: 'A. S. M.',
    rating: 5,
    month: 'novembre 2026',
    text: 'Monsieur a su nous informer et nous rassurer rapidement, intervention pro et rapide, je recommande.',
  },
  {
    author: 'Valérie S.',
    rating: 4,
    month: 'novembre 2026',
    topic: 'Cafards',
    text: 'Le professionnel s’est montré rassurant et nous a donné de précieux conseils concernant notre problème de cafards. Le logement est sain et le nombre d’individus constatés reste faible. Un traitement des canalisations ainsi qu’une application de gel ont été effectués. Il ne reste désormais plus qu’à patienter, tout en restant vigilants quant à l’évolution de la situation.',
  },
  {
    author: 'Nelson C.',
    rating: 1,
    month: 'novembre 2026',
    text: 'La communication n’a pas été aussi claire que je l’espérais. Il a été difficile d’obtenir des informations en temps opportun ou des réponses à mes questions.',
  },
  {
    author: 'Chalie N.',
    rating: 1,
    month: 'novembre 2026',
    text: 'Le traitement n’a pas permis de résoudre complètement le problème de nuisibles. Je m’attendais à des résultats plus probants.',
  },
  {
    author: 'Damien C.',
    rating: 5,
    month: 'octobre 2026',
    text: 'Rien à dire sur Monsieur Robles, travail de qualité et superbe personne humaine, à l’écoute.',
  },
  {
    author: 'Sarah D.',
    rating: 5,
    month: 'septembre 2026',
    topic: 'Intervention en urgence',
    text: 'Super efficace, besoin urgent et intervention le jour même, merci 🙏',
  },
]
