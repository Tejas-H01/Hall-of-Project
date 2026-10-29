import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { reorderProjects } from "@/lib/db/queries";
import { reorderProjectsSchema } from "@/lib/validations";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = reorderProjectsSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid reorder data", issues: parsed.error.flatten() },
        { status: 400 }
      );
    }

    await reorderProjects(parsed.data);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[POST /api/admin/projects/reorder]", error);
    return NextResponse.json({ error: "Failed to reorder projects." }, { status: 500 });
  }
}
