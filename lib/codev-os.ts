/**
 * Liaison avec CODE-V OS (l'outil de l'agence) : les articles publiés par l'Agent Blog
 * forment le blog du site (/blog).
 *
 * Tout est facultatif : si CODE-V OS ne répond pas, le blog est simplement vide (aucune autre page touchée).
 */

export type Section =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: number; text: string }
  | { type: "list"; items: string[] };

export interface Article {
  title: string;
  slug: string;
  metaDescription: string;
  imageUrl: string;
  sections: Section[];
  readingMinutes?: number;
  publishedAt?: string;
  updatedAt?: string;
}

const CLIENT_ID = "94d94845-3c55-4f28-8e28-1252ec444aeb";
export const CODEV_BLOG_URL = process.env.CODEV_BLOG_URL ?? `https://os.code-v.fr/api/public/blog/${CLIENT_ID}`;
const TIMEOUT_MS = 5000;
/** Image utilisée quand l'article de l'Agent Blog n'a pas de photo. */
const FALLBACK_IMAGE = "/deratisation-inspection-pro.avif";
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

type RemoteArticle = {
  slug: string;
  title: string;
  description?: string | null;
  excerpt?: string | null;
  image?: { url: string; alt?: string } | null;
  readingMinutes?: number;
  publishedAt?: string;
  updatedAt?: string;
  markdown?: string;
};

const clean = (text: string) => text.replace(/\*\*|__/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").trim();

/** Markdown de l'Agent Blog → sections du rendu du site. Images, citations HTML et titre principal sont écartés. */
export function markdownToSections(markdown: string): Section[] {
  const sections: Section[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  const flush = () => {
    if (paragraph.length) sections.push({ type: "paragraph", text: clean(paragraph.join(" ")) });
    if (list.length) sections.push({ type: "list", items: list });
    paragraph = [];
    list = [];
  };
  for (const raw of markdown.replace(/\r\n/g, "\n").split("\n")) {
    const line = raw.trim();
    if (!line || /^!\[/.test(line) || /^</.test(line) || /^(-{3,}|\*{3,})$/.test(line)) {
      flush();
      continue;
    }
    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      flush();
      if (heading[1].length > 1) sections.push({ type: "heading", level: heading[1].length === 2 ? 2 : 3, text: clean(heading[2]) });
      continue;
    }
    const item = line.match(/^(?:[-*+]|\d+[.)])\s+(.+)$/);
    if (item) {
      if (paragraph.length) {
        sections.push({ type: "paragraph", text: clean(paragraph.join(" ")) });
        paragraph = [];
      }
      list.push(clean(item[1]));
      continue;
    }
    if (list.length) flush();
    paragraph.push(line.replace(/^>\s?/, ""));
  }
  flush();
  return sections;
}

function toArticle(remote: RemoteArticle): Article | null {
  if (!remote?.slug || !SLUG.test(remote.slug) || !remote.title) return null;
  return {
    title: remote.title,
    slug: remote.slug,
    metaDescription: remote.description || remote.excerpt || "",
    imageUrl: remote.image?.url || FALLBACK_IMAGE,
    sections: remote.markdown ? markdownToSections(remote.markdown) : [],
    readingMinutes: remote.readingMinutes,
    publishedAt: remote.publishedAt,
    updatedAt: remote.updatedAt,
  };
}

async function getJson(url: string): Promise<unknown> {
  try {
    const response = await fetch(url, { next: { revalidate: 900 }, signal: AbortSignal.timeout(TIMEOUT_MS) });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

/** Articles publiés par l'Agent Blog (liste, sans contenu). Liste vide si CODE-V OS ne répond pas. */
export async function remoteArticles(): Promise<Article[]> {
  const data = (await getJson(`${CODEV_BLOG_URL}?limit=50`)) as { articles?: RemoteArticle[] } | null;
  return (data?.articles ?? []).map(toArticle).filter((a): a is Article => a !== null);
}

/** Un article publié par l'Agent Blog, avec son contenu ; null s'il n'existe pas. */
export async function remoteArticle(slug: string): Promise<Article | null> {
  if (!SLUG.test(slug) || slug.length > 90) return null;
  const data = (await getJson(`${CODEV_BLOG_URL}/${slug}`)) as { article?: RemoteArticle } | null;
  const article = data?.article ? toArticle(data.article) : null;
  return article && article.sections.length ? article : null;
}
