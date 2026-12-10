import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { BUILT_WITH, DIFFICULTIES, NOTE_CATEGORIES, PROJECT_STATUSES, TOPIC_IDS } from './lib/taxonomy';

// Files whose names start with an underscore (such as _template.md) are ignored.
const pattern = '**/[^_]*.{md,mdx}';

// One entry per solved box. Drives the Progress page (counts, tiers, "Tested in")
// and the box repos on the Projects page, whether or not a write-up exists yet.
const boxes = defineCollection({
	loader: glob({ base: './src/content/boxes', pattern }),
	schema: z.object({
		title: z.string(),
		number: z.number().int().positive(),
		solved: z.coerce.date(),
		theme: z.string().max(80),
		story: z.string().max(400),
		topics: z.array(z.enum(TOPIC_IDS)).min(1),
		difficulty: z.enum(DIFFICULTIES),
		flags: z.number().int().positive(),
		repo: z.string().url().optional(),
		// Code review track: input traced to the vulnerable code, and the Semgrep rule written for it.
		review: z
			.object({
				traced: z.boolean().default(false),
				rule: z.string().url().optional(),
			})
			.optional(),
		draft: z.boolean().default(false),
	}),
});

// A write-up points at its box; topics, difficulty and the repo come from the box entry.
const writeups = defineCollection({
	loader: glob({ base: './src/content/writeups', pattern }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		box: reference('boxes'),
		summary: z.string().max(220),
		draft: z.boolean().default(false),
	}),
});

const notes = defineCollection({
	loader: glob({ base: './src/content/notes', pattern }),
	schema: z.object({
		title: z.string(),
		summary: z.string().max(220),
		category: z.enum(NOTE_CATEGORIES),
		topics: z.array(z.enum(TOPIC_IDS)).default([]),
		updated: z.coerce.date(),
		draft: z.boolean().default(false),
	}),
});

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern }),
	schema: z.object({
		name: z.string(),
		summary: z.string().max(260),
		status: z.enum(PROJECT_STATUSES),
		// Required, so every new tool says whether it was built by me or with AI assistance.
		builtWith: z.enum(BUILT_WITH),
		repo: z.string().url().optional(),
		private: z.boolean().default(false),
		stack: z.array(z.string()).default([]),
		order: z.number().default(100),
	}),
});

export const collections = { boxes, writeups, notes, projects };
