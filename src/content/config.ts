import { defineCollection, z } from 'astro:content';

const places = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(), // for search results, when the title on the page is too long
    locale: z.string(),
    translationSlug: z.string().optional(),
    category: z.string(),
    summary: z.string(),
    imageKey: z.string().optional(),
    address: z.string().optional(),
    lat: z.number().optional(),
    lon: z.number().optional(),
    updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    sourceEntity: z.string(),
    reviewBy: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    officialUrl: z.string().url().optional(),
    order: z.number().default(10),
  }),
});

const guides = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(), // for search results, when the title on the page is too long
    locale: z.string(),
    translationSlug: z.string().optional(),
    category: z.string(),
    summary: z.string(),
    posterKey: z.string().optional(),
    attachments: z
      .array(
        z.object({
          labelIt: z.string(),
          labelEn: z.string(),
          label: z.string().optional(), // label in the file's own language, for locales other than IT/EN
          url: z.string(),
          format: z.string(),
          size: z.string().optional(),
        }),
      )
      .optional(),
    address: z.string().optional(),
    lat: z.number().optional(),
    lon: z.number().optional(),
    updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    sourceEntity: z.string(),
    reviewBy: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    officialUrl: z.string().url().optional(),
    order: z.number().default(10),
  }),
});

export const collections = { places, guides };
