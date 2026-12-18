import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const reflexiones = defineCollection({
	loader: glob({
		base: "./src/content/reflexiones",
		pattern: "**/*.md",
	}),

	schema: z.object({
		title: z.string(),
		description: z.string(),
		date: z.coerce.date(),
		author: z.string(),
		draft: z.boolean().default(false),
		tags: z.array(z.string()).default([]),
		featured: z.boolean().default(false),
		lang: z.enum(['es', 'en']),
	}),
});

export const collections = { reflexiones };
