export const SECTIONS = {
  noticias: 'Notícias',
  pesquisa: 'Pesquisa',
  industria: 'Indústria',
  explicadores: 'Explicadores',
  opiniao: 'Opinião',
} as const;

export type SectionSlug = keyof typeof SECTIONS;
export const SECTION_SLUGS = Object.keys(SECTIONS) as [SectionSlug, ...SectionSlug[]];
