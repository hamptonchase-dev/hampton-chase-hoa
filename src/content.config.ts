import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD");

// One Markdown file per notice. Body text is the notice itself.
const announcements = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/announcements" }),
  schema: z.object({
    title: z.string(),
    date: isoDate,
    expires: isoDate.optional(), // omit for notices that never expire
    category: z.enum(["Parking", "Trash & Services", "Meetings", "Inspections", "Events", "General"]),
    pinned: z.boolean().default(false),
    sample: z.boolean().default(false), // true = placeholder notice for the board to replace
  }),
});

// One JSON file per document. Files live in public/docs/.
const documents = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/documents" }),
  schema: z.object({
    title: z.string(),
    category: z.enum([
      "CC&Rs & Declaration",
      "Bylaws",
      "Rules & Architectural Guidelines",
      "ARC Forms",
      "Meeting Notes",
    ]),
    description: z.string().optional(),
    year: z.number().optional(),
    url: z.string().optional(), // e.g. /docs/governing/ccrs-declaration.txt or a Drive link
    access: z.enum(["public", "restricted"]).default("public"),
    placeholder: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

// Meetings and deadlines (placeholder dates until the board confirms).
const events = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/events" }),
  schema: z.object({
    title: z.string(),
    date: isoDate,
    time: z.string().optional(),
    type: z.enum(["Board Meeting", "Annual Meeting", "ARC Deadline", "Election", "Community Event"]),
    location: z.string().optional(),
    note: z.string().optional(),
    placeholder: z.boolean().default(false),
  }),
});

// Resident-recommended contractors (reviewed by the board, updated quarterly).
const contractors = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/contractors" }),
  schema: z.object({
    name: z.string(),
    trade: z.string(),
    note: z.string(),
    contact: z.string().optional(),
    website: z.string().url().optional(),
    address: z.string().optional(),
    hours: z.string().optional(),
    added: isoDate.optional(),
    placeholder: z.boolean().default(false),
  }),
});

// Approved community photos. Image files live in public/images/gallery/.
const gallery = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/gallery" }),
  schema: z.object({
    title: z.string(),
    image: z.string(),
    alt: z.string(),
    caption: z.string().optional(),
    credit: z.string().optional(),
    date: isoDate.optional(),
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { announcements, documents, events, contractors, gallery };
