import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'artigos'>;

/** Published articles, newest first. */
export async function getArticles(): Promise<Article[]> {
  const all = await getCollection('artigos', ({ data }: Article) => !data.draft);
  return all.sort((a: Article, b: Article) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('pt-BR', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  });
}

/** Rough reading time at ~200 words/min. */
export function readingMinutes(body = ''): number {
  return Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));
}
