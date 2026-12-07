import ElfsightReviews from '@/components/ElfsightReviews'
import type { GooglePlaceReviews } from '@/lib/google-reviews'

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

/** Résumé compact « 4,9 ★ · 57 avis Google » (bandeau d'accueil, pages prestations). */
export function GoogleRatingBadge({ data, tone = 'dark' }: { data: GooglePlaceReviews; tone?: 'dark' | 'light' }) {
  const rating = data.rating.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
  const text = tone === 'dark' ? 'text-white' : 'text-slate-800'
  return (
    <a
      href={data.mapsUrl ?? '#avis'}
      {...(data.mapsUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex items-center gap-2 text-sm font-semibold ${text} hover:underline`}
      aria-label={`Note Google : ${rating} sur 5, ${data.count} avis`}
    >
      <Stars rating={data.rating} />
      <span>
        <strong className="font-black">{rating}/5</strong> · {data.count} avis Google
      </span>
    </a>
  )
}

/**
 * Bloc d'avis clients. Rendu côté serveur à partir de l'API Google Places (aucun script tiers).
 * Tant que la clé n'est pas configurée (ou si Google ne répond pas), le widget Elfsight reste affiché.
 */
export default function GoogleReviews({ data }: { data: GooglePlaceReviews | null }) {
  if (!data) return <ElfsightReviews />

  const rating = data.rating.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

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
              <span className="text-4xl font-black text-slate-900">{rating}</span>
              <Stars rating={data.rating} className="h-6 w-6" />
            </div>
            <p className="text-sm text-slate-600">
              Sur la base de {data.count} avis Google
            </p>
          </div>
        </div>

        {data.reviews.length > 0 && (
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {data.reviews.map((review, index) => (
              <li key={`${review.author}-${index}`} className="flex flex-col rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
                <div className="mb-3 flex items-center gap-3">
                  {review.authorPhoto ? (
                    // Photo de profil hébergée par Google : affichée telle quelle, comme l'exigent les conditions de l'API.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={review.authorPhoto}
                      alt=""
                      width={40}
                      height={40}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-blue/10 font-black text-brand-blue">
                      {review.author.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <div className="min-w-0">
                    {review.authorUrl ? (
                      <a href={review.authorUrl} target="_blank" rel="noopener noreferrer" className="block truncate font-bold text-slate-900 hover:underline">
                        {review.author}
                      </a>
                    ) : (
                      <p className="truncate font-bold text-slate-900">{review.author}</p>
                    )}
                    <p className="text-xs text-slate-500">{review.relativeTime}</p>
                  </div>
                </div>
                <div className="mb-3" aria-label={`${review.rating} étoiles sur 5`}>
                  <Stars rating={review.rating} />
                </div>
                <p className="line-clamp-6 text-sm leading-relaxed text-slate-700">{review.text}</p>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-8 flex flex-col items-center gap-3 text-center">
          {data.mapsUrl && (
            <a
              href={data.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-brand-blue transition-colors hover:border-brand-blue"
            >
              Voir tous les avis sur Google
            </a>
          )}
          <p className="text-xs text-slate-400">Avis issus de Google, sélectionnés par Google.</p>
        </div>
      </div>
    </section>
  )
}
