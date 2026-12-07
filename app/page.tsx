import React from 'react'
import type { Metadata } from 'next'
import Banner from '@/components/Banner'
import GoogleReviews, { GoogleRatingBadge } from '@/components/GoogleReviews'
import { getGooglePlaceReviews } from '@/lib/google-reviews'
import Equipment from '@/components/Equipment'
import Description from '@/components/Description'
import { localBusinessJsonLd } from '@/lib/business'

export const metadata: Metadata = {
  title: 'Dératisation et désinsectisation à Perpignan (66) | Protection Nuisibles',
  description: "Dératisation à Perpignan, désinsectisation, punaises de lit, nids de frelons et dépigeonnage dans le 66. Diagnostic adapté et devis gratuit.",
  alternates: {
    canonical: 'https://www.protection-nuisibles.fr',
  },
  openGraph: {
    title: 'Dératisation et désinsectisation à Perpignan (66) | Protection Nuisibles',
    description: "Dératisation à Perpignan, désinsectisation, punaises de lit, nids de frelons et dépigeonnage dans le 66. Diagnostic adapté et devis gratuit.",
    url: 'https://www.protection-nuisibles.fr',
    siteName: 'Protection Nuisibles',
    locale: 'fr_FR',
    type: 'website',
  },
}

export default async function Home() {
  const reviews = await getGooglePlaceReviews()
  return (
    <main className="flex flex-col w-full min-h-screen bg-white overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()).replace(/</g, '\\u003c') }} />
      <Banner ratingBadge={reviews ? <GoogleRatingBadge data={reviews} /> : null} />
      <GoogleReviews data={reviews} />
      <Equipment />
      <Description />    
    </main>
  )
}