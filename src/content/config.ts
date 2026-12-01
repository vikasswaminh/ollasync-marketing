import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum([
      'Self-Hosted',
      'Self-hosting',
      'Cryptography',
      'Comparisons',
      'Compliance',
      'Guides',
      'Security',
      'Infrastructure & Performance',
      'Enterprise Use Cases',
      'Product',
      'Teaching',
      'Translation',
      'Industry Verticals',
      'Tactical How-To',
      'Future of Work',
    ]),
    cover: z.string().optional(),
    heroImage: z.string().optional(),
    author: z.string().default('Amit Mishra'),
    authorRole: z.string().default(''),
    readTime: z.number().default(6),
    /** true = pillar page (comprehensive hub); clusters link up to a pillar slug */
    pillar: z.boolean().default(false),
    pillarSlug: z.string().optional(),
    takeaways: z.array(z.string()).default([]),
    keywords: z.array(z.string()).default([]),
    /** research sources cited by the article (content engine): rendered as a "Sources" list under the body */
    sources: z
      .array(z.object({ url: z.string().url(), publisher: z.string(), accessDate: z.string(), claim: z.string() }))
      .default([]),
    /** explicit related-post slugs (shown first in "Related reading"; older posts gain one when a new post links them) */
    related: z.array(z.string()).default([]),
    /** question/answer pairs shown as an FAQ section and emitted as FAQPage JSON-LD */
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    /** for ranked lists ("top 10 …"): the items in order, emitted as ItemList JSON-LD; url may be external or a site path */
    itemList: z.array(z.object({ name: z.string(), url: z.string().optional() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
