import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
// Neuer Beitrag: drei Dateien in src/content/gedanken/ anlegen (name.de.md, name.en.md, name.ar.md).
export const collections = {
  gedanken: defineCollection({
    loader: glob({
      pattern: '*.md',
      base: './src/content/gedanken',
      generateId: ({ entry }) => entry.replace(/\.md$/, ''),
    }),
    schema: z.object({
      titel: z.string(),
      unter: z.string(),
      suche: z.string().max(165).optional(),
      datum: z.coerce.date(),
      minuten: z.number(),
      hinweis: z.boolean().default(false),
    }),
  }),
};
