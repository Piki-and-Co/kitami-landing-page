import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog (« Le journal Ki-tämi »). One Markdown file per article in src/content/blog/.
 * Front matter carries what GEO needs to be quotable: a direct answer (`summary`), a dated,
 * attributed article, its sources, and its FAQ (rendered on the page AND as FAQPage JSON-LD).
 */
const blog = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
	schema: z.object({
		title: z.string(),
		description: z.string().max(170),
		/** 2-3 sentences that answer the title on their own: the passage answer engines quote. */
		summary: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		/** Person who signs the article. Unknown → organisation byline + TODO on the page. */
		author: z.object({ name: z.string(), role: z.string() }).optional(),
		tags: z.array(z.string()).default([]),
		faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
		sources: z.array(z.object({ label: z.string(), href: z.url() })).default([]),
		/** Where the text comes from (provenance, not shown to readers). */
		origin: z.string(),
		draft: z.boolean().default(false),
	}),
});

export const collections = { blog };
