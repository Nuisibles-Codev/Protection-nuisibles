import { GOOGLE_RATING, GOOGLE_REVIEWS, GOOGLE_REVIEWS_URL } from '@/lib/google-reviews'

const ratingLabel = GOOGLE_RATING.value.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const checkedAt = new Date(`${GOOGLE_RATING.checkedAt}T12:00:00`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

function Stars({ rating, className = 'h-4 w-4' }: { rating: number; className?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - (i - 1)))
        return (
          <span key={i} className={`relative inline-block ${className}`}>
            <svg viewBox="0 0 20 20" className="absolute inset-0 h-full w-full text-slate-300" fill="currentColor">
              <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
            </svg>
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <svg viewBox="0 0 20 20" className={`${className} text-amber-400`} fill="currentColor">
                <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
              </svg>
            </span>
          </span>
        )
      })}
    </span>
  )
}

/** Résumé compact « 5,0/5 · 411 avis Google » (bandeau d'accueil). */
export function GoogleRatingBadge({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const text = tone === 'dark' ? 'text-white' : 'text-slate-800'
  return (
    <a
      href={GOOGLE_REVIEWS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 text-sm font-semibold ${text} hover:underline`}
      aria-label={`Note Google : ${ratingLabel} sur 5, ${GOOGLE_RATING.count} avis`}
    >
      <Stars rating={GOOGLE_RATING.value} />
      <span>
        <strong className="font-black">{ratingLabel}/5</strong> · {GOOGLE_RATING.count} avis Google
      </span>
    </a>
  )
}

/**
 * Bloc d'avis clients, rendu côté serveur à partir d'avis recopiés depuis la fiche Google (aucun script tiers).
 * Les critères de sélection sont affichés, comme l'exige le Code de la consommation (art. L111-7-2).
 */
export default function GoogleReviews() {
  return (
    <section id="avis" className="relative z-10 scroll-mt-24 border-y border-slate-100 bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand-blue">
            Avis Google
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
            Ce que nos clients disent de nous
          </h2>
          <div className="mt-5 flex flex-col items-center gap-2">
            <div className="flex items-center gap-3">
              <span className="text-4xl font-black text-slate-900">{ratingLabel}</span>
              <Stars rating={GOOGLE_RATING.value} className="h-6 w-6" />
            </div>
            <p className="text-sm text-slate-600">
              Sur la base de {GOOGLE_RATING.count} avis Google (relevé du {checkedAt})
            </p>
          </div>
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {GOOGLE_REVIEWS.map((review, index) => (
            <li key={`${review.author}-${index}`} className="flex flex-col rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 font-black text-brand-blue" aria-hidden="true">
                  {review.author.charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-bold text-slate-900">{review.author}</p>
                  <p className="text-xs text-slate-500">{review.month}{review.topic ? ` · ${review.topic}` : ''}</p>
                </div>
              </div>
              <div className="mb-3" role="img" aria-label={`${review.rating} étoiles sur 5`}>
                <Stars rating={review.rating} />
              </div>
              <p className="text-sm leading-relaxed text-slate-700">{review.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-brand-blue transition-colors hover:border-brand-blue"
          >
            Voir tous les avis sur Google
          </a>
          <p className="max-w-2xl text-xs text-slate-500">
            Sélection d&apos;avis publiés sur notre fiche Google et recopiés sans modification du sens : avis de 4 et 5 étoiles
            avec commentaire des trois derniers mois. L&apos;ensemble des avis, y compris négatifs, est consultable sur Google.
            Google ne vérifie pas l&apos;identité des auteurs ; nous ne contrôlons pas non plus ces avis.
          </p>
        </div>
      </div>
    </section>
  )
}
