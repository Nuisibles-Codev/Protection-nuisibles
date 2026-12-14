import type { Metadata } from 'next'
import Link from 'next/link'
import { remoteArticles } from '@/lib/codev-os'

const canonical = 'https://www.protection-nuisibles.fr/blog'
const title = 'Blog & conseils nuisibles – Protection Nuisibles 66'
const description =
  'Conseils pratiques contre les rats, souris, cafards, punaises de lit et frelons à Perpignan et dans les Pyrénées-Orientales, par Protection Nuisibles.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, siteName: 'Protection Nuisibles', locale: 'fr_FR', type: 'website' },
}

// Les articles de l'Agent Blog (CODE-V OS) sont relus toutes les 15 minutes.
export const revalidate = 900

export default async function BlogPage() {
  const articles = await remoteArticles()
  return (
    <main className="w-full bg-slate-50 px-4 py-14">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-4 text-center text-3xl font-extrabold text-slate-900 sm:text-4xl">Conseils contre les nuisibles</h1>
        <p className="mx-auto mb-12 max-w-2xl text-center text-slate-600">
          Repérer une infestation, préparer une intervention, éviter le retour des nuisibles : nos conseils pour les
          particuliers de Perpignan et des Pyrénées-Orientales.
        </p>
        {articles.length === 0 ? (
          <p className="text-center text-slate-600">
            Nos premiers articles arrivent bientôt. Une question en attendant ?{' '}
            <Link href="/contact" className="font-semibold text-amber-600 hover:text-amber-700">Contactez-nous</Link>.
          </p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            {articles.map((post) => (
              <article key={post.slug} className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <div>
                  {/* eslint-disable-next-line @next/next/no-img-element -- photo hébergée par CODE-V OS */}
                  <img src={post.imageUrl} alt={post.title} loading="lazy" className="mb-4 h-48 w-full rounded-xl object-cover" />
                  <Link href={`/blog/${post.slug}`} className="group block">
                    <h2 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-amber-600">{post.title}</h2>
                  </Link>
                  <p className="mt-2 line-clamp-3 text-sm text-slate-600">{post.metaDescription}</p>
                </div>
                <Link href={`/blog/${post.slug}`} className="mt-4 block text-sm font-semibold text-amber-600 hover:text-amber-700">
                  Lire l&apos;article →
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
