import React from 'react'
import type { Metadata } from 'next'
import ServiceLocalLinks from '@/components/ServiceLocalLinks'
import Form from '@/components/Form'
import DeratisationMenu from '@/components/DeratisationMenu'

export const metadata: Metadata = {
  title: 'Dératisation à Perpignan : rats et souris | Protection Nuisibles',
  description: "Dératisation à Perpignan et dans le 66 : recherche des passages de rats et souris, traitement ciblé et prévention des intrusions. Devis gratuit.",
  alternates: {
    canonical: 'https://www.protection-nuisibles.fr/deratisation',
  },
  openGraph: {
    title: 'Dératisation à Perpignan : rats et souris | Protection Nuisibles',
    description: "Dératisation à Perpignan et dans le 66 : recherche des passages de rats et souris, traitement ciblé et prévention des intrusions. Devis gratuit.",
    url: 'https://www.protection-nuisibles.fr/deratisation',
    siteName: 'Protection Nuisibles',
    locale: 'fr_FR',
    type: 'website',
  },
}

export default function DeratisationPage() {
  return (
    <main className="w-full">       
      <DeratisationMenu />
      <section aria-label="Demande de devis" className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6">
        <h2 className="mb-2 text-center text-2xl font-black text-slate-900 sm:text-3xl">Un problème de rats ou de souris ? Devis gratuit</h2>
        <Form service="deratisation" placement="service_deratisation" />
      </section>
      <ServiceLocalLinks service="deratisation" />
    </main>    
  )
}