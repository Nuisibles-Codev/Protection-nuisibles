"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { zoneBreadcrumbNames } from '@/lib/zone-breadcrumb-labels';

// Dictionnaire pour traduire les URLs en titres lisibles (et optimisés SEO)
const routeLabels: Record<string, string> = {
  punaises: 'Punaises de lit',
  'zones-intervention': 'Zones d’intervention',
  desinsectisation: 'Désinsectisation',
  deratisation: 'Dératisation',
  frelons: 'Guêpes & Frelons',
  depigeonnage: 'Dépigeonnage',
  pictures: 'Galerie Photos',
  'savoir-faire': 'Qui sommes-nous ?',
  contact: 'Contact',
  blog: 'Conseils',
  cgv: 'CGV',
  'mentions-legales': 'Mentions légales',
  'politique-confidentialite': 'Politique de confidentialité',
};

export default function Breadcrumb() {
  const pathname = usePathname();

  // Ne pas afficher le fil d'Ariane sur la page d'accueil
  if (pathname === '/') return null;

  // Découpage de l'URL (ex: "/services/deratisation" -> ["services", "deratisation"])
  const segments = pathname.split('/').filter(Boolean);

  // Construction des éléments pour le Fil d'Ariane & Données structurées
  const breadcrumbItems = segments.map((segment, index) => {
    const href = '/' + segments.slice(0, index + 1).join('/');
    const label = routeLabels[segment] || zoneBreadcrumbNames[segment] || segment.replace(/-/g, ' ');
    return { label, href };
  });

  // Schema.org JSON-LD pour Google
  const schemaItems = [
    { label: 'Accueil', href: '/' },
    ...breadcrumbItems,
  ].map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.label,
    item: `https://www.protection-nuisibles.fr${item.href}`,
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: schemaItems,
  };

  return (
    <>
      {/* Script JSON-LD injecté dynamiquement pour le SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />

      {/* Rendu Visuel */}
      <div className="w-full bg-slate-50 border-b border-slate-100 mt-20 py-3 px-4 sm:px-6">
        <nav aria-label="Fil d'Ariane" className="max-w-5xl mx-auto text-xs sm:text-sm text-slate-500">
          <ol className="flex items-center space-x-2 flex-wrap">
            <li>
              <Link href="/" className="hover:text-brand-blue font-medium transition-colors">
                Accueil
              </Link>
            </li>
            {breadcrumbItems.map((item, index) => {
              const isLast = index === breadcrumbItems.length - 1;
              return (
                <li key={item.href} className="flex items-center space-x-2">
                  <span className="text-slate-300">/</span>
                  {isLast ? (
                    <span className="font-bold text-slate-800 capitalize" aria-current="page">
                      {item.label}
                    </span>
                  ) : (
                    <Link href={item.href} className="hover:text-brand-blue font-medium transition-colors capitalize">
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </>
  );
}