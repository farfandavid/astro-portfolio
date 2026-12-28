import { defineCollection, z } from "astro:content";

const appsCollection = defineCollection({
  type: "content",
  schema: z.object({
    lang: z.enum(["es", "en"]),
    appSlug: z.string(),
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),
    category: z.string(),
    packageName: z.string().optional(),
    status: z.enum(["published", "beta", "development"]),
    statusLabel: z.string(),
    platform: z.string().default("Android"),
    banner: z.string(),
    accent: z.enum(["amber", "emerald", "coral"]).default("amber"),
    featured: z.boolean().default(true),
    order: z.number().default(0),
    playStoreUrl: z.string().url().optional(),
    githubUrl: z.string().url().optional(),
    contactEmail: z.string().email().default("farfetchdev@hotmail.com"),
    techStack: z.array(z.string()),
    highlights: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
      })
    ),
    privacySnapshot: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    ),
  }),
});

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

const projectsCollection = defineCollection({
  type: "content",
  schema: z.object({
    lang: z.enum(["es", "en"]),
    projectSlug: z.string(),
    title: z.string(),
    role: z.string(),
    year: z.string(),
    summary: z.string(),
    tags: z.array(z.string()),
    image: z.string(),
    github: z.string().url().optional(),
    web: z.string().url().optional(),
    privacyUrl: z.string().optional(),
    termsUrl: z.string().optional(),
    order: z.number().default(0),
  }),
});

export const collections = {
  apps: appsCollection,
  legal: legalCollection,
  projects: projectsCollection,
};
