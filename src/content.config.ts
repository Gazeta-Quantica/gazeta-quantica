import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SECTION_SLUGS } from './lib/sections';

const artigos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artigos' }),
  schema: z.object({
    title: z.string(),
    /** Linha fina: one-sentence summary shown under the headline. */
    dek: z.string(),
    section: z.enum(SECTION_SLUGS),
    author: z.string().default('Redação'),
    date: z.coerce.date(),
    /** Pin as the front-page lead story (newest featured wins). */
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { artigos };
