/** Coordonnées publiques de l'entreprise (identiques aux mentions légales et à la fiche Google). */
export const BUSINESS = {
  name: 'Protection Nuisibles',
  url: 'https://www.protection-nuisibles.fr',
  phone: '+33757516414',
  phoneDisplay: '07 57 51 64 14',
  email: 'contact@protection-nuisibles.fr',
  streetAddress: '88 chemin des Charettes',
  locality: 'Pia',
  postalCode: '66380',
  addressDisplay: '88 chemin des Charettes, 66380 Pia',
  region: 'Occitanie',
  siret: '834 799 751 00013',
} as const

/** Données structurées LocalBusiness (type PestControl) pour la page d'accueil. */
export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'PestControl',
    '@id': `${BUSINESS.url}/#entreprise`,
    name: BUSINESS.name,
    url: BUSINESS.url,
    logo: `${BUSINESS.url}/logo.png`,
    image: `${BUSINESS.url}/logo.png`,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    priceRange: '€€',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.streetAddress,
      addressLocality: BUSINESS.locality,
      postalCode: BUSINESS.postalCode,
      addressRegion: BUSINESS.region,
      addressCountry: 'FR',
    },
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Pyrénées-Orientales' },
      { '@type': 'City', name: 'Perpignan' },
    ],
    knowsAbout: ['Dératisation', 'Désinsectisation', 'Punaises de lit', 'Destruction de nids de guêpes et de frelons', 'Dépigeonnage'],
  }
}
