import { defineCollection, reference, z } from "astro:content";

const copyability = z.enum(["copy-directly", "copy-with-adjustment", "reference-only"]);
const difficulty = z.enum(["beginner", "intermediate", "advanced"]);
const status = z.enum(["active", "planned", "draft"]);

const pathStepSchema = z.object({
  title: z.string(),
  purpose: z.string(),
  instructions: z.array(z.string()),
  resourceSlugs: z.array(reference("resources")).default([]),
  task: z.string(),
  deliverable: z.string(),
  checkpoints: z.array(z.string()),
  estimatedTime: z.string(),
  commonMistakes: z.array(z.string()).default([]),
  nextStepHint: z.string().optional(),
});

const domains = defineCollection({
  type: "content",
  schema: z.object({
    name: z.string(),
    summary: z.string(),
    status,
    featuredPathSlugs: z.array(reference("learning-paths")).default([]),
    featuredResourceSlugs: z.array(reference("resources")).default([]),
    tags: z.array(z.string()).default([]),
    curators: z.array(reference("contributors")).default([]),
    updatedAt: z.coerce.date(),
  }),
});

const contributors = defineCollection({
  type: "content",
  schema: z.object({
    name: z.string(),
    role: z.string(),
    bio: z.string(),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    domains: z.array(reference("domains")).default([]),
    contributionType: z.array(z.string()).default([]),
    featuredPathSlugs: z.array(reference("learning-paths")).default([]),
  }),
});

const resources = defineCollection({
  type: "content",
  schema: z.object({
    domainSlug: reference("domains"),
    title: z.string(),
    url: z.string().url(),
    format: z.enum(["docs", "course", "tool", "article", "video", "community", "book", "paper"]),
    language: z.enum(["zh", "en", "mixed"]),
    cost: z.enum(["free", "paid", "freemium"]),
    stage: z.enum(["starter", "practice", "advanced", "reference"]),
    screenshot: z.string().optional(),
    screenshotAlt: z.string().optional(),
    summary: z.string(),
    trustReason: z.string(),
    bestUsedFor: z.string(),
    notGoodFor: z.string().optional(),
    relatedPathSlugs: z.array(reference("learning-paths")).default([]),
    curatorNote: z.string(),
    addedAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
  }),
});

const learningPaths = defineCollection({
  type: "content",
  schema: z.object({
    domainSlug: reference("domains"),
    title: z.string(),
    subtitle: z.string(),
    authorSlug: reference("contributors"),
    authorRole: z.string(),
    authorCredibility: z.string(),
    targetLearner: z.string(),
    startingPoint: z.string(),
    goal: z.string(),
    estimatedTime: z.string(),
    difficulty,
    copyability,
    prerequisites: z.array(z.string()).default([]),
    outcomes: z.array(z.string()),
    steps: z.array(pathStepSchema),
    resources: z.array(reference("resources")).default([]),
    reflection: z.string().optional(),
    adaptationAdvice: z.string(),
    featured: z.boolean().default(false),
    createdAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
  }),
});

export const collections = {
  contributors,
  domains,
  "learning-paths": learningPaths,
  resources,
};
