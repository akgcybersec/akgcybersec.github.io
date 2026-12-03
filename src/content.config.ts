import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    parentSeriesSlug: z.string().optional(),
    parentSeriesTitle: z.string().optional(),
    parentSeriesDescription: z.string().optional(),
    seriesSlug: z.string().optional(),
    seriesTitle: z.string().optional(),
    seriesPart: z.number().int().positive().optional(),
    seriesDescription: z.string().optional(),
    draft: z.boolean().default(false),
    cover: z.string().optional(),
  }),
});

export const collections = { blog };
