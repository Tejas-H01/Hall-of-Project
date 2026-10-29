import { eq, and, desc, asc, ilike, or, sql, ne } from "drizzle-orm";
import { getDb, isDbConfigured } from "./index";
import { projects, users, type Project, type NewProject } from "./schema";
import { DEMO_PROJECTS } from "../demo-data";

// In-memory mock store when database is not configured
let mockProjects: Project[] = [...DEMO_PROJECTS];

// ─── Public queries (published only) ──────────────────────────────────────────

/** Get all published projects ordered by display order */
export async function getPublishedProjects(): Promise<Project[]> {
  if (!isDbConfigured()) {
    return mockProjects
      .filter((p) => p.status === "published")
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }
  try {
    const db = getDb();
    return await db
      .select()
      .from(projects)
      .where(eq(projects.status, "published"))
      .orderBy(asc(projects.displayOrder), desc(projects.publishedAt));
  } catch (err) {
    console.warn("Database query failed, serving demo projects fallback:", err);
    return mockProjects
      .filter((p) => p.status === "published")
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }
}

/** Get a single published project by slug */
export async function getPublishedProjectBySlug(
  slug: string
): Promise<Project | null> {
  if (!isDbConfigured()) {
    return (
      mockProjects.find(
        (p) => p.slug === slug && p.status === "published"
      ) ?? null
    );
  }
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(projects)
      .where(
        and(eq(projects.status, "published"), eq(projects.slug, slug))
      )
      .limit(1);
    return rows[0] ?? null;
  } catch (err) {
    console.warn("Database query failed, checking demo projects:", err);
    return (
      mockProjects.find(
        (p) => p.slug === slug && p.status === "published"
      ) ?? null
    );
  }
}

/** Get featured published projects */
export async function getFeaturedProjects(): Promise<Project[]> {
  if (!isDbConfigured()) {
    return mockProjects
      .filter((p) => p.status === "published" && p.featured)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }
  try {
    const db = getDb();
    return await db
      .select()
      .from(projects)
      .where(
        and(eq(projects.status, "published"), eq(projects.featured, true))
      )
      .orderBy(asc(projects.displayOrder));
  } catch (err) {
    return mockProjects
      .filter((p) => p.status === "published" && p.featured)
      .sort((a, b) => a.displayOrder - b.displayOrder);
  }
}

// ─── Admin queries (all projects) ─────────────────────────────────────────────

/** Get all projects (admin use) */
export async function getAllProjects(): Promise<Project[]> {
  if (!isDbConfigured()) {
    return [...mockProjects].sort((a, b) => a.displayOrder - b.displayOrder);
  }
  try {
    const db = getDb();
    return await db
      .select()
      .from(projects)
      .orderBy(asc(projects.displayOrder), desc(projects.createdAt));
  } catch {
    return [...mockProjects].sort((a, b) => a.displayOrder - b.displayOrder);
  }
}

/** Get any project by ID (admin use) */
export async function getProjectById(id: number): Promise<Project | null> {
  if (!isDbConfigured()) {
    return mockProjects.find((p) => p.id === id) ?? null;
  }
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(projects)
      .where(eq(projects.id, id))
      .limit(1);
    return rows[0] ?? null;
  } catch {
    return mockProjects.find((p) => p.id === id) ?? null;
  }
}

/** Get any project by slug (admin use — includes drafts) */
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  if (!isDbConfigured()) {
    return mockProjects.find((p) => p.slug === slug) ?? null;
  }
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(projects)
      .where(eq(projects.slug, slug))
      .limit(1);
    return rows[0] ?? null;
  } catch {
    return mockProjects.find((p) => p.slug === slug) ?? null;
  }
}

/** Create a new project */
export async function createProject(
  data: Omit<NewProject, "id" | "createdAt" | "updatedAt">
): Promise<Project> {
  if (!isDbConfigured()) {
    const newProj: Project = {
      ...data,
      id: Math.max(...mockProjects.map((p) => p.id), 0) + 1,
      createdAt: new Date(),
      updatedAt: new Date(),
      publishedAt: data.status === "published" ? new Date() : null,
      displayOrder: data.displayOrder ?? mockProjects.length,
      featured: data.featured ?? false,
      fullDescription: data.fullDescription ?? null,
      problemStatement: data.problemStatement ?? null,
      technicalApproach: data.technicalApproach ?? null,
      personalContribution: data.personalContribution ?? null,
      techStack: data.techStack ?? [],
      githubUrl: data.githubUrl ?? null,
      liveDemoUrl: data.liveDemoUrl ?? null,
      screenshots: data.screenshots ?? [],
      category: data.category ?? null,
      completedAt: data.completedAt ?? null,
      status: data.status ?? "draft",
    };
    mockProjects.push(newProj);
    return newProj;
  }
  const db = getDb();
  const [row] = await db
    .insert(projects)
    .values({
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    })
    .returning();
  return row!;
}

/** Update an existing project */
export async function updateProject(
  id: number,
  data: Partial<Omit<NewProject, "id" | "createdAt">>
): Promise<Project | null> {
  if (!isDbConfigured()) {
    const idx = mockProjects.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    mockProjects[idx] = {
      ...mockProjects[idx],
      ...data,
      updatedAt: new Date(),
    };
    return mockProjects[idx];
  }
  const db = getDb();
  const [row] = await db
    .update(projects)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(projects.id, id))
    .returning();
  return row ?? null;
}

/** Publish a project */
export async function publishProject(id: number): Promise<Project | null> {
  return updateProject(id, {
    status: "published",
    publishedAt: new Date(),
  });
}

/** Unpublish a project */
export async function unpublishProject(id: number): Promise<Project | null> {
  return updateProject(id, {
    status: "draft",
    publishedAt: undefined,
  });
}

/** Delete a project permanently */
export async function deleteProject(id: number): Promise<boolean> {
  if (!isDbConfigured()) {
    const initialLen = mockProjects.length;
    mockProjects = mockProjects.filter((p) => p.id !== id);
    return mockProjects.length < initialLen;
  }
  const db = getDb();
  const result = await db
    .delete(projects)
    .where(eq(projects.id, id))
    .returning({ id: projects.id });
  return result.length > 0;
}

/** Reorder projects by providing a map of id -> displayOrder */
export async function reorderProjects(
  orders: { id: number; displayOrder: number }[]
): Promise<void> {
  if (!isDbConfigured()) {
    for (const { id, displayOrder } of orders) {
      const proj = mockProjects.find((p) => p.id === id);
      if (proj) proj.displayOrder = displayOrder;
    }
    return;
  }
  const db = getDb();
  await Promise.all(
    orders.map(({ id, displayOrder }) =>
      db
        .update(projects)
        .set({ displayOrder, updatedAt: new Date() })
        .where(eq(projects.id, id))
    )
  );
}

/** Get next available display order value */
export async function getNextDisplayOrder(): Promise<number> {
  if (!isDbConfigured()) {
    return (
      Math.max(...mockProjects.map((p) => p.displayOrder), -1) + 1
    );
  }
  const db = getDb();
  const [row] = await db
    .select({ maxOrder: sql<number>`coalesce(max(${projects.displayOrder}), -1)` })
    .from(projects);
  return (row?.maxOrder ?? -1) + 1;
}

/** Check if a slug is already taken (for collision handling) */
export async function isSlugTaken(
  slug: string,
  excludeId?: number
): Promise<boolean> {
  if (!isDbConfigured()) {
    return mockProjects.some(
      (p) => p.slug === slug && (excludeId === undefined || p.id !== excludeId)
    );
  }
  const db = getDb();
  const conditions = excludeId
    ? and(eq(projects.slug, slug), ne(projects.id, excludeId))
    : eq(projects.slug, slug);
  const rows = await db
    .select({ id: projects.id })
    .from(projects)
    .where(conditions)
    .limit(1);
  return rows.length > 0;
}

// ─── Dashboard stats ───────────────────────────────────────────────────────────

export async function getProjectStats() {
  if (!isDbConfigured()) {
    return {
      total: mockProjects.length,
      published: mockProjects.filter((p) => p.status === "published").length,
      drafts: mockProjects.filter((p) => p.status === "draft").length,
      featured: mockProjects.filter(
        (p) => p.featured && p.status === "published"
      ).length,
    };
  }
  try {
    const db = getDb();
    const [stats] = await db
      .select({
        total: sql<number>`count(*)::int`,
        published: sql<number>`count(*) filter (where ${projects.status} = 'published')::int`,
        drafts: sql<number>`count(*) filter (where ${projects.status} = 'draft')::int`,
        featured: sql<number>`count(*) filter (where ${projects.featured} = true and ${projects.status} = 'published')::int`,
      })
      .from(projects);
    return stats ?? { total: 0, published: 0, drafts: 0, featured: 0 };
  } catch {
    return {
      total: mockProjects.length,
      published: mockProjects.filter((p) => p.status === "published").length,
      drafts: mockProjects.filter((p) => p.status === "draft").length,
      featured: mockProjects.filter(
        (p) => p.featured && p.status === "published"
      ).length,
    };
  }
}

// ─── User queries ─────────────────────────────────────────────────────────────

export async function getUserByEmail(email: string) {
  const defaultEmail = process.env.ADMIN_EMAIL || "admin@hallofproject.local";

  if (!isDbConfigured()) {
    if (email.toLowerCase() === defaultEmail.toLowerCase()) {
      return {
        id: 1,
        email: defaultEmail,
        passwordHash:
          "$2a$12$e8wVdD5eSvy6W3c448d3ee6OQ6i8M4jR2fQW7gQ24cQ3aN2lX5kQ2",
        role: "admin",
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    }
    return null;
  }

  try {
    const db = getDb();
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email.toLowerCase()))
      .limit(1);
    return user ?? null;
  } catch (err) {
    console.warn("Database user query failed, checking default admin:", err);
    if (email.toLowerCase() === defaultEmail.toLowerCase()) {
      return {
        id: 1,
        email: defaultEmail,
        passwordHash:
          "$2a$12$e8wVdD5eSvy6W3c448d3ee6OQ6i8M4jR2fQW7gQ24cQ3aN2lX5kQ2",
        role: "admin",
        createdAt: new Date(),
        updatedAt: new Date(),
      };
    }
    return null;
  }
}

export async function createUser(data: {
  email: string;
  passwordHash: string;
}) {
  const db = getDb();
  const [user] = await db
    .insert(users)
    .values({
      email: data.email.toLowerCase(),
      passwordHash: data.passwordHash,
      role: "admin",
    })
    .returning();
  return user!;
}
