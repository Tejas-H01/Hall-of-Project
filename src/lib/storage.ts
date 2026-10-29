/**
 * Media storage module — Cloudflare R2 via AWS S3 SDK
 *
 * R2 is fully S3-compatible. We use the AWS SDK with a custom endpoint.
 * Media upload is optional; if R2 credentials are not configured,
 * upload endpoints will return a clear error rather than silently failing.
 */
import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "crypto";
import {
  ALLOWED_IMAGE_TYPES,
  MAX_IMAGE_SIZE_BYTES,
} from "@/lib/validations";

function getR2Client(): S3Client | null {
  const accountId = process.env.R2_ACCOUNT_ID;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;

  if (!accountId || !accessKeyId || !secretAccessKey) {
    return null;
  }

  return new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId, secretAccessKey },
  });
}

function getBucketName(): string {
  return process.env.R2_BUCKET_NAME ?? "hall-of-project-media";
}

/** Generate a signed URL for direct client-side upload */
export async function generateUploadUrl(
  filename: string,
  contentType: string,
  projectId?: number
): Promise<{ uploadUrl: string; key: string; publicUrl: string } | { error: string }> {
  if (!(ALLOWED_IMAGE_TYPES as readonly string[]).includes(contentType)) {
    return {
      error: `File type not allowed. Permitted: ${ALLOWED_IMAGE_TYPES.join(", ")}`,
    };
  }

  const client = getR2Client();
  if (!client) {
    return {
      error:
        "Media storage is not configured. Add R2 credentials to your environment variables.",
    };
  }

  const ext = filename.split(".").pop() ?? "bin";
  const key = `projects/${projectId ?? "misc"}/${randomUUID()}.${ext}`;
  const bucket = getBucketName();

  const command = new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    ContentType: contentType,
    ContentLength: undefined,
    // Prevent executable uploads
    Metadata: { "x-content-type-options": "nosniff" },
  });

  const uploadUrl = await getSignedUrl(client, command, { expiresIn: 3600 });
  const publicUrl = `${process.env.R2_PUBLIC_URL ?? ""}/${key}`;

  return { uploadUrl, key, publicUrl };
}

/** Delete a stored object by key */
export async function deleteStorageObject(key: string): Promise<boolean> {
  const client = getR2Client();
  if (!client) return false;

  try {
    await client.send(
      new DeleteObjectCommand({ Bucket: getBucketName(), Key: key })
    );
    return true;
  } catch {
    return false;
  }
}

/** Check if storage is configured */
export function isStorageConfigured(): boolean {
  return !!(
    process.env.R2_ACCOUNT_ID &&
    process.env.R2_ACCESS_KEY_ID &&
    process.env.R2_SECRET_ACCESS_KEY
  );
}

export { ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE_BYTES };
