import { z } from "zod";

// ─── URL validation helper ─────────────────────────────────────────────────────
const optionalUrl = z
  .string()
  .url("Must be a valid URL (include https://)")
  .optional()
  .or(z.literal(""))
  .transform((v) => v || undefined);

// ─── Slug generation ───────────────────────────────────────────────────────────
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .substring(0, 80);
}

// ─── Project schemas ───────────────────────────────────────────────────────────

export const createProjectSchema = z.object({
  title: z
    .string()
    .min(2, "Title must be at least 2 characters")
    .max(255, "Title must be 255 characters or less"),
  slug: z
    .string()
    .min(2, "Slug must be at least 2 characters")
    .max(255)
    .regex(
      /^[a-z0-9-]+$/,
      "Slug may only contain lowercase letters, numbers, and hyphens"
    )
    .optional(),
  shortDescription: z
    .string()
    .min(10, "Short description must be at least 10 characters")
    .max(500, "Short description must be 500 characters or less"),
  fullDescription: z.string().max(20000).optional().or(z.literal("")),
  problemStatement: z.string().max(5000).optional().or(z.literal("")),
  technicalApproach: z.string().max(10000).optional().or(z.literal("")),
  personalContribution: z.string().max(5000).optional().or(z.literal("")),
  techStack: z
    .array(z.string().max(100))
    .max(30, "Maximum 30 technologies")
    .default([]),
  githubUrl: optionalUrl,
  liveDemoUrl: optionalUrl,
  category: z.string().max(100).optional().or(z.literal("")),
  completedAt: z
    .string()
    .regex(/^\d{4}(-\d{2})?$/, "Use format YYYY or YYYY-MM")
    .optional()
    .or(z.literal("")),
  featured: z.boolean().default(false),
  displayOrder: z.number().int().min(0).optional(),
});

export const updateProjectSchema = createProjectSchema.partial();

export const publishProjectSchema = z.object({
  id: z.number().int().positive(),
});

export const reorderProjectsSchema = z.array(
  z.object({
    id: z.number().int().positive(),
    displayOrder: z.number().int().min(0),
  })
);

// ─── Auth schemas ──────────────────────────────────────────────────────────────

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// ─── Media schema ──────────────────────────────────────────────────────────────

export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
] as const;

export const MAX_IMAGE_SIZE_BYTES = 8 * 1024 * 1024; // 8 MB

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
