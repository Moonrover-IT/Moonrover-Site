import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Where a service can be performed. */
export const availability = z.enum(['onsite', 'remote', 'shop']);

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(160),
    icon: z.enum(['wrench', 'network', 'database', 'server']),
    where: z.array(availability).default([]),
    /** Shown instead of the availability badges when set, e.g. "Per Self-Hosting Addendum". */
    whereNote: z.string().optional(),
    priceNote: z.string().optional(),
    order: z.number().int(),
    draft: z.boolean().default(false),
  }),
});

const cta = z.object({ label: z.string(), href: z.string() });

const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(160),
    /** "page" = centered card, "prose" = long-form text (legal pages). */
    layout: z.enum(['page', 'prose']).default('page'),
    hero: z
      .object({
        title: z.string(),
        subtitle: z.string(),
        tagline: z.string(),
        cta: cta.optional(),
        secondaryCta: cta.optional(),
      })
      .optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { services, pages };
