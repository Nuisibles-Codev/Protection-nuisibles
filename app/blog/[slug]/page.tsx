import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { remoteArticle } from '@/lib/codev-os'

type Props = { params: Promise<{ slug: string }> }
const baseUrl = 'https://www.protection-nuisibles.fr'

// Articles de l'Agent Blog (CODE-V OS) rendus à la demande puis gardés 15 minutes.
export const revalidate = 900

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await remoteArticle(slug)
  if (!post) return { robots: { index: false } }
  const canonical = `${baseUrl}/blog/${post.slug}`
  const image = post.imageUrl.startsWith('http') ? post.imageUrl : `${baseUrl}${post.imageUrl}`
  return {
    title: `${post.title} | Protection Nuisibles`,
    description: post.metaDescription,
    alternates: { canonical },
    openGraph: {
      title: post.title, description: post.metaDescription, url: canonical, siteName: 'Protection Nuisibles', locale: 'fr_FR',
      type: 'article', images: [image], ...(post.publishedAt ? { publishedTime: post.publishedAt } : {}),
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await remoteArticle(slug)
  if (!post) notFound()
  const canonical = `${baseUrl}/blog/${post.slug}`
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    image: post.imageUrl.startsWith('http') ? post.imageUrl : `${baseUrl}${post.imageUrl}`,
    ...(post.publishedAt ? { datePublished: post.publishedAt, dateModified: post.updatedAt ?? post.publishedAt } : {}),
    mainEntityOfPage: canonical,
    author: { '@type': 'Organization', name: 'Protection Nuisibles', url: baseUrl },
    publisher: { '@type': 'Organization', name: 'Protection Nuisibles', url: baseUrl },
    inLanguage: 'fr-FR',
  }

  return (
    <main className="w-full bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <article className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="relative h-64 w-full bg-slate-200 sm:h-96">
          {/* eslint-disable-next-line @next/next/no-img-element -- photo hébergée par CODE-V OS */}
          <img src={post.imageUrl} alt={post.title} className="h-full w-full object-cover" />
        </div>
        <div className="p-6 sm:p-10">
          <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{post.title}</h1>
          <p className="mb-8 border-b border-slate-100 pb-6 text-sm text-slate-500">⏱️ {post.readingMinutes ?? 3} min de lecture</p>
          <div className="space-y-6">
            {post.sections.map((section, index) => {
              if (section.type === 'paragraph') return <p key={index} className="text-lg leading-relaxed text-slate-700">{section.text}</p>
              if (section.type === 'heading')
                return section.level === 3 ? (
                  <h3 key={index} className="mb-3 mt-6 text-xl font-bold tracking-tight text-slate-800">{section.text}</h3>
                ) : (
                  <h2 key={index} className="mb-4 mt-8 text-2xl font-bold tracking-tight text-slate-900">{section.text}</h2>
                )
              return (
                <ul key={index} className="my-4 space-y-3 pl-1">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex items-start text-base text-slate-700 sm:text-lg">
                      <span className="mr-3 select-none text-amber-500">✔</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )
            })}
          </div>
          <div className="mt-10 rounded-2xl bg-slate-900 p-6 text-white">
            <p className="text-lg font-bold">Un problème de nuisibles ?</p>
            <p className="mt-2 text-slate-300">Décrivez-nous la situation : nous vous répondons pour un diagnostic et un devis.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/contact#devis" className="rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-slate-900 hover:bg-amber-400">Demander un devis</Link>
              <a href="tel:+33757516414" className="rounded-xl border border-slate-600 px-5 py-3 text-sm font-bold hover:bg-slate-800">07 57 51 64 14</a>
            </div>
          </div>
          <Link href="/blog" className="mt-8 inline-block text-sm font-semibold text-amber-600 hover:text-amber-700">← Tous nos conseils</Link>
        </div>
      </article>
    </main>
  )
}
