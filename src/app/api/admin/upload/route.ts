import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { generateUploadUrl, isStorageConfigured } from "@/lib/storage";
import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE_BYTES } from "@/lib/validations";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isStorageConfigured()) {
    return NextResponse.json(
      {
        error:
          "Media storage (Cloudflare R2) is not configured. Add R2 credentials to your environment to enable uploads.",
        storageConfigured: false,
      },
      { status: 503 }
    );
  }

  try {
    const body = await req.json();
    const { filename, contentType, contentLength, projectId } = body;

    if (!filename || !contentType) {
      return NextResponse.json(
        { error: "filename and contentType are required" },
        { status: 400 }
      );
    }

    if (!(ALLOWED_IMAGE_TYPES as readonly string[]).includes(contentType)) {
      return NextResponse.json(
        {
          error: `File type not allowed. Permitted: ${ALLOWED_IMAGE_TYPES.join(", ")}`,
        },
        { status: 415 }
      );
    }

    if (contentLength && contentLength > MAX_IMAGE_SIZE_BYTES) {
      return NextResponse.json(
        { error: `File too large. Maximum size is ${MAX_IMAGE_SIZE_BYTES / (1024 * 1024)} MB.` },
        { status: 413 }
      );
    }

    const result = await generateUploadUrl(
      filename,
      contentType,
      projectId ? parseInt(projectId, 10) : undefined
    );

    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("[POST /api/admin/upload]", error);
    return NextResponse.json({ error: "Upload URL generation failed." }, { status: 500 });
  }
}
