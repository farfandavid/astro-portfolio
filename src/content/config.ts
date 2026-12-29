import { defineCollection, z } from "astro:content";

const legalCollection = defineCollection({
  type: "content",
  schema: z.object({
    lang: z.enum(["es", "en"]),
    appSlug: z.string(),
    appName: z.string(),
    docType: z.enum(["privacy", "terms"]),
    title: z.string(),
    description: z.string(),
    packageName: z.string().optional(),
    developer: z.string().default("FarfetchDev"),
    contactEmail: z.string().email().default("farfetchdev@hotmail.com"),
    lastUpdated: z.string(),
    summaryPoints: z.array(z.string()).default([]),
  }),
});

export const collections = {
  legal: legalCollection,
};
