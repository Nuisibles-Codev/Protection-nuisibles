/**
 * Prestations proposées dans le formulaire de devis.
 * La valeur sert d'identifiant (formulaire, e-mail, événements de mesure).
 */
export const SERVICES = [
  { value: 'deratisation', label: 'Rats / souris (dératisation)' },
  { value: 'desinsectisation', label: 'Cafards, fourmis, puces (désinsectisation)' },
  { value: 'punaises', label: 'Punaises de lit' },
  { value: 'frelons', label: 'Nid de guêpes / frelons' },
  { value: 'depigeonnage', label: 'Pigeons (dépigeonnage)' },
  { value: 'autre', label: 'Autre / je ne sais pas' },
] as const

export type ServiceValue = (typeof SERVICES)[number]['value']

export function serviceLabel(value: string): string {
  return SERVICES.find((s) => s.value === value)?.label ?? 'Non précisé'
}

/** Événement navigateur écouté par la balise Google pour envoyer la conversion « demande de devis ». */
export const LEAD_EVENT = 'pn:lead'

export type LeadEventDetail = { service: string; placement: string }
