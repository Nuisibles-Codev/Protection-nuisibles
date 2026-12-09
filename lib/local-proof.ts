/**
 * Preuves locales par commune : interventions réellement effectuées, photos de chantier et avis
 * clients qui citent la commune. Le bloc « Nos interventions à … » ne s'affiche que si la commune
 * a au moins une entrée.
 *
 * Règle : uniquement des informations fournies par Protection Nuisibles (aucune intervention,
 * photo ou avis inventé). Photos à déposer dans /public/interventions/ (format .webp ou .avif
 * conseillé, largeur ~1200 px).
 *
 * Communes prioritaires : perpignan, cabestany, toulouges, le-soler, canet-en-roussillon,
 * saint-esteve, bompas, pia.
 */

export type LocalIntervention = {
  /** Mois de l'intervention, ex. « octobre 2026 ». */
  month: string
  /** Nuisible traité, ex. « Rats », « Nid de frelons asiatiques ». */
  pest: string
  /** Type de lieu, ex. « maison avec jardin », « restaurant », « immeuble ». */
  place: string
  /** Quartier ou rue (facultatif, sans adresse précise du client). */
  area?: string
  /** Ce qui a été constaté et fait, 2 à 3 phrases. */
  text: string
  /** Photo dans /public, ex. « /interventions/cabestany-frelons-2026-10.webp ». */
  photo?: string
  /** Texte alternatif de la photo. */
  photoAlt?: string
}

export type LocalReview = {
  /** Forme « Prénom I. ». */
  author: string
  month: string
  text: string
}

export type LocalProof = {
  interventions: LocalIntervention[]
  reviews: LocalReview[]
}

export const localProof: Record<string, LocalProof> = {
  // Exemple de format (à remplacer par du contenu réel) :
  // cabestany: {
  //   interventions: [
  //     { month: 'octobre 2026', pest: 'Nid de frelons asiatiques', place: 'maison avec jardin', area: 'quartier ...',
  //       text: 'Nid repéré dans ... ; neutralisation à la perche puis retrait du nid.', photo: '/interventions/cabestany-frelons.webp',
  //       photoAlt: 'Nid de frelons asiatiques retiré à Cabestany' },
  //   ],
  //   reviews: [{ author: 'Prénom I.', month: 'octobre 2026', text: '...' }],
  // },
}

export function getLocalProof(slug: string): LocalProof | null {
  const proof = localProof[slug]
  if (!proof || (proof.interventions.length === 0 && proof.reviews.length === 0)) return null
  return proof
}
