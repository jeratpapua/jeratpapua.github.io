import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  // Files that start with an underscore are ignored
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    author: z.string().default('JERAT Papua'),
    /** A draft is visible with `pnpm dev`, but not published */
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
