import React from 'react'
import type { Metadata } from 'next'
import ServiceLocalLinks from '@/components/ServiceLocalLinks'
import Form from '@/components/Form'
import DesinsectisationMenu from '@/components/DesinsectisationMenu'

export const metadata: Metadata = {
  title: 'Désinsectisation à Perpignan : cafards, fourmis, puces | Protection Nuisibles',
  description: "Désinsectisation à Perpignan : cafards, blattes, fourmis et puces. Identification, traitement adapté et conseils de prévention dans les Pyrénées-Orientales.",
  alternates: {
    canonical: 'https://www.protection-nuisibles.fr/desinsectisation',
  },
  openGraph: {
    title: 'Désinsectisation à Perpignan : cafards, fourmis, puces | Protection Nuisibles',
    description: "Désinsectisation à Perpignan : cafards, blattes, fourmis et puces. Identification, traitement adapté et conseils de prévention dans les Pyrénées-Orientales.",
    url: 'https://www.protection-nuisibles.fr/desinsectisation',
    siteName: 'Protection Nuisibles',
    locale: 'fr_FR',
    type: 'website',
  },
}

export default function DesinsectisationPage() {
  return (
    <main className="w-full">
      <DesinsectisationMenu />   
      <section aria-label="Demande de devis" className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6">
        <h2 className="mb-2 text-center text-2xl font-black text-slate-900 sm:text-3xl">Cafards, fourmis ou puces ? Devis gratuit</h2>
        <Form service="desinsectisation" placement="service_desinsectisation" />
      </section>
      <ServiceLocalLinks service="desinsectisation" />
    </main>
  )
}
