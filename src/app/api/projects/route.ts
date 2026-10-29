import { NextResponse } from "next/server";
import { getPublishedProjects } from "@/lib/db/queries";

export const runtime = "nodejs";
export const revalidate = 60; // revalidate every 60 seconds

export async function GET() {
  try {
    const projects = await getPublishedProjects();
    return NextResponse.json({ projects });
  } catch (error) {
    console.error("[GET /api/projects]", error);
    return NextResponse.json(
      { error: "Failed to load projects. Please try again later." },
      { status: 500 }
    );
  }
}
