import React from 'react'
import type { Metadata } from 'next'
import ServiceLocalLinks from '@/components/ServiceLocalLinks'
import Form from '@/components/Form'
import FrelonsMenu from '@/components/FrelonsMenu'

export const metadata: Metadata = {
  title: 'Nids de frelons et guêpes à Perpignan | Protection Nuisibles',
  description: "Destruction de nids de frelons asiatiques, frelons européens et guêpes à Perpignan (66) : diagnostic, sécurisation et intervention adaptée.",
  alternates: {
    canonical: 'https://www.protection-nuisibles.fr/frelons',
  },
  openGraph: {
    title: 'Nids de frelons et guêpes à Perpignan | Protection Nuisibles',
    description: "Destruction de nids de frelons asiatiques, frelons européens et guêpes à Perpignan (66) : diagnostic, sécurisation et intervention adaptée.",
    url: 'https://www.protection-nuisibles.fr/frelons',
    siteName: 'Protection Nuisibles',
    locale: 'fr_FR',
    type: 'website',
  },
}

export default function FrelonsPage() {
  return (
    <main className="w-full">
      <FrelonsMenu /> 
      <section aria-label="Demande de devis" className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6">
        <h2 className="mb-2 text-center text-2xl font-black text-slate-900 sm:text-3xl">Un nid de guêpes ou de frelons ? Devis gratuit</h2>
        <Form service="frelons" placement="service_frelons" />
      </section>
      <ServiceLocalLinks service="frelons" />
    </main>
  )
}