// Projects: one folder per project in src/content/projects/<name>/, holding
// index.md (fields at the top, your text underneath) and its images.
// See src/content/projects/README.md for how to fill one in.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*/index.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Drafts show in `npm run dev` but are left off the live site.
      draft: z.boolean().default(true),
      // Lower numbers come first on the homepage.
      order: z.number().default(99),
      // Tape label on the homepage card (e.g. the kind of project).
      kind: z.string().default(''),
      years: z.string().default(''),
      // Short line under the title, on the card and at the top of the page.
      summary: z.string().default(''),
      cover: z
        .object({
          src: image(),
          alt: z.string().default(''),
          credit: z.string().default(''),
          fit: z.enum(['cover', 'contain', 'top']).default('cover'),
        })
        .optional(),
      // Label/value pairs shown as tape labels under the title.
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
      details: z
        .object({
          heading: z.string().default(''),
          items: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
        })
        .default({ heading: '', items: [] }),
      gallery: z
        .object({
          heading: z.string().default(''),
          images: z
            .array(z.object({ src: image(), alt: z.string().default(''), caption: z.string().default('') }))
            .default([]),
        })
        .default({ heading: '', images: [] }),
      video: z
        .object({
          heading: z.string().default(''),
          // A Vimeo or YouTube link, or a file you put in public/videos/
          url: z.string().default(''),
          file: z.string().default(''),
          title: z.string().default(''),
          caption: z.string().default(''),
          // e.g. 16/9 for landscape, 9/16 for a phone screen recording
          aspect: z.string().default('16/9'),
        })
        .optional(),
    }),
});

// Optional notes.md beside a project's index.md (e.g. Engineering notes), shown in
// the column beside the cover. Its id is the project's folder name.
const notes = defineCollection({
  loader: glob({
    base: './src/content/projects',
    pattern: '*/notes.md',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
});

export const collections = { projects, notes };
