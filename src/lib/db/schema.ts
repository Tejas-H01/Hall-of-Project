import {
  pgTable,
  text,
  integer,
  boolean,
  timestamp,
  serial,
  varchar,
  jsonb,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

// ─── Users (admin owner only) ──────────────────────────────────────────────────
export const users = pgTable(
  "users",
  {
    id: serial("id").primaryKey(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    passwordHash: text("password_hash").notNull(),
    role: varchar("role", { length: 20 }).notNull().default("admin"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [uniqueIndex("users_email_idx").on(t.email)]
);

// ─── Projects ─────────────────────────────────────────────────────────────────
export const projects = pgTable(
  "projects",
  {
    id: serial("id").primaryKey(),
    title: varchar("title", { length: 255 }).notNull(),
    slug: varchar("slug", { length: 255 }).notNull().unique(),

    // Short summary for exhibit plaques and directory listings
    shortDescription: text("short_description").notNull(),

    // Rich editorial content (stored as-entered, rendered safely)
    fullDescription: text("full_description"),
    problemStatement: text("problem_statement"),
    technicalApproach: text("technical_approach"),
    personalContribution: text("personal_contribution"),

    // Technology stack (stored as JSON array of strings)
    techStack: jsonb("tech_stack").$type<string[]>().default([]),

    // External links (validated URLs, optional)
    githubUrl: text("github_url"),
    liveDemoUrl: text("live_demo_url"),

    // Media (array of storage keys / public URLs)
    screenshots: jsonb("screenshots").$type<ProjectScreenshot[]>().default([]),

    // Taxonomy
    category: varchar("category", { length: 100 }),

    // Optional completion date (ISO string, e.g. "2024-03")
    completedAt: varchar("completed_at", { length: 20 }),

    // Lifecycle
    status: varchar("status", { length: 20 })
      .notNull()
      .default("draft")
      .$type<"draft" | "published">(),
    featured: boolean("featured").notNull().default(false),

    // Display position (lower = earlier in gallery)
    displayOrder: integer("display_order").notNull().default(0),

    // Timestamps
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    publishedAt: timestamp("published_at", { withTimezone: true }),
  },
  (t) => [
    uniqueIndex("projects_slug_idx").on(t.slug),
    index("projects_status_order_idx").on(t.status, t.displayOrder),
    index("projects_featured_idx").on(t.featured),
  ]
);

// ─── Shared types ──────────────────────────────────────────────────────────────

export type ProjectScreenshot = {
  key: string;       // storage key in R2
  url: string;       // public URL or signed URL
  alt: string;       // accessibility alt text
  width?: number;
  height?: number;
};

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type Project = typeof projects.$inferSelect;
export type NewProject = typeof projects.$inferInsert;
