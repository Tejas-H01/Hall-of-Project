/**
 * Admin Projects API
 * All routes require authenticated admin session (enforced by middleware).
 * Server-side authorization is double-checked here as defense in depth.
 */
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  getAllProjects,
  createProject,
  getNextDisplayOrder,
  isSlugTaken,
  getProjectStats,
} from "@/lib/db/queries";
import {
  createProjectSchema,
  generateSlug,
} from "@/lib/validations";

export const runtime = "nodejs";

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  try {
    const url = new URL(req.url);
    if (url.searchParams.get("stats") === "1") {
      const stats = await getProjectStats();
      return NextResponse.json({ stats });
    }

    const projects = await getAllProjects();
    return NextResponse.json({ projects });
  } catch (error) {
    console.error("[GET /api/admin/projects]", error);
    return NextResponse.json({ error: "Failed to load projects." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  try {
    const body = await req.json();
    const parsed = createProjectSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Auto-generate slug if not provided
    let slug = data.slug ?? generateSlug(data.title);
    if (!slug) slug = generateSlug(data.title);

    // Handle slug collisions
    if (await isSlugTaken(slug)) {
      const suffix = Date.now().toString(36);
      slug = `${slug}-${suffix}`;
    }

    // Auto-assign display order
    const displayOrder =
      data.displayOrder ?? (await getNextDisplayOrder());

    const project = await createProject({
      title: data.title,
      slug,
      shortDescription: data.shortDescription,
      fullDescription: data.fullDescription ?? null,
      problemStatement: data.problemStatement ?? null,
      technicalApproach: data.technicalApproach ?? null,
      personalContribution: data.personalContribution ?? null,
      techStack: data.techStack ?? [],
      githubUrl: data.githubUrl ?? null,
      liveDemoUrl: data.liveDemoUrl ?? null,
      category: data.category ?? null,
      completedAt: data.completedAt ?? null,
      featured: data.featured ?? false,
      displayOrder,
      status: "draft",
      screenshots: [],
    });

    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/admin/projects]", error);
    return NextResponse.json({ error: "Failed to create project." }, { status: 500 });
  }
}
