import { NextResponse } from "next/server";
import { getPublishedProjectBySlug } from "@/lib/db/queries";

export const runtime = "nodejs";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  try {
    const project = await getPublishedProjectBySlug(slug);
    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }
    return NextResponse.json({ project });
  } catch (error) {
    console.error(`[GET /api/projects/${slug}]`, error);
    return NextResponse.json(
      { error: "Failed to load project." },
      { status: 500 }
    );
  }
}
