import React from 'react'
import type { Metadata } from 'next'
import ServiceLocalLinks from '@/components/ServiceLocalLinks'
import Form from '@/components/Form'
import PunaiseDeLitMenu from '@/components/PunaisesMenu'

export const metadata: Metadata = {
  title: 'Punaises de lit à Perpignan : traitement et diagnostic | Protection Nuisibles',
  description: "Punaises de lit à Perpignan : reconnaître les signes, préparer le logement et connaître les étapes du traitement professionnel dans les Pyrénées-Orientales (66).",
  alternates: {
    canonical: 'https://www.protection-nuisibles.fr/punaises',
  },
  openGraph: {
    title: 'Punaises de lit à Perpignan : traitement et diagnostic | Protection Nuisibles',
    description: "Punaises de lit à Perpignan : reconnaître les signes, préparer le logement et connaître les étapes du traitement professionnel dans les Pyrénées-Orientales (66).",
    url: 'https://www.protection-nuisibles.fr/punaises',
    siteName: 'Protection Nuisibles',
    locale: 'fr_FR',
    type: 'website',
  },
}

export default function PunaiseDeLitPage() {
  return (
    <main className="w-full">       
      <PunaiseDeLitMenu />
      <section aria-label="Demande de devis" className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6">
        <h2 className="mb-2 text-center text-2xl font-black text-slate-900 sm:text-3xl">Punaises de lit ? Devis gratuit</h2>
        <Form service="punaises" placement="service_punaises" />
      </section>
      <ServiceLocalLinks service="punaises" />
    </main>    
  )
}