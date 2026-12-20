import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/lessons' }),
  schema: z.object({
    title: z.string(),
    topic: z.string(),
    order: z.number(),
    level: z.enum(['Foundations', 'AMC 10', 'AMC 12', 'AIME']),
    summary: z.string(),
  }),
});

export const collections = { lessons };
