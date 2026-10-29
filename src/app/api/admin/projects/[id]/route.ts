import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  getProjectById,
  updateProject,
  publishProject,
  unpublishProject,
  deleteProject,
  isSlugTaken,
} from "@/lib/db/queries";
import { updateProjectSchema, generateSlug } from "@/lib/validations";

export const runtime = "nodejs";

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: RouteContext) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  const { id } = await params;
  const projectId = parseInt(id, 10);
  if (isNaN(projectId)) {
    return NextResponse.json({ error: "Invalid project ID" }, { status: 400 });
  }

  try {
    const project = await getProjectById(projectId);
    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }
    return NextResponse.json({ project });
  } catch (error) {
    console.error(`[GET /api/admin/projects/${id}]`, error);
    return NextResponse.json({ error: "Failed to load project." }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: RouteContext) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  const { id } = await params;
  const projectId = parseInt(id, 10);
  if (isNaN(projectId)) {
    return NextResponse.json({ error: "Invalid project ID" }, { status: 400 });
  }

  try {
    const body = await req.json();

    // Handle action-based mutations
    if (body.action === "publish") {
      const project = await publishProject(projectId);
      if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });
      return NextResponse.json({ project });
    }

    if (body.action === "unpublish") {
      const project = await unpublishProject(projectId);
      if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });
      return NextResponse.json({ project });
    }

    // Regular update
    const parsed = updateProjectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Handle slug update collision
    if (data.slug) {
      const taken = await isSlugTaken(data.slug, projectId);
      if (taken) {
        return NextResponse.json(
          { error: "This slug is already in use by another project." },
          { status: 409 }
        );
      }
    }

    // If title changed but no explicit slug, don't auto-change slug
    // (preserve existing slug unless explicitly updated)

    const project = await updateProject(projectId, {
      title: data.title,
      slug: data.slug,
      shortDescription: data.shortDescription,
      fullDescription: data.fullDescription ?? undefined,
      problemStatement: data.problemStatement ?? undefined,
      technicalApproach: data.technicalApproach ?? undefined,
      personalContribution: data.personalContribution ?? undefined,
      techStack: data.techStack,
      githubUrl: data.githubUrl ?? undefined,
      liveDemoUrl: data.liveDemoUrl ?? undefined,
      category: data.category ?? undefined,
      completedAt: data.completedAt ?? undefined,
      featured: data.featured,
      displayOrder: data.displayOrder,
    });

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    return NextResponse.json({ project });
  } catch (error) {
    console.error(`[PATCH /api/admin/projects/${id}]`, error);
    return NextResponse.json({ error: "Failed to update project." }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: RouteContext) {
  const session = await auth();
  if (!session?.user) return unauthorized();

  const { id } = await params;
  const projectId = parseInt(id, 10);
  if (isNaN(projectId)) {
    return NextResponse.json({ error: "Invalid project ID" }, { status: 400 });
  }

  try {
    const deleted = await deleteProject(projectId);
    if (!deleted) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(`[DELETE /api/admin/projects/${id}]`, error);
    return NextResponse.json({ error: "Failed to delete project." }, { status: 500 });
  }
}
