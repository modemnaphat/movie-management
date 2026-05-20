import { randomUUID } from "node:crypto";

import { createClient } from "@supabase/supabase-js";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import WebSocket from "ws";

import { authOptions } from "@/lib/auth";

export const runtime = "nodejs";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024;
const RLS_ERROR_MESSAGE =
  "Supabase Storage rejected the upload because of RLS. Check that SUPABASE_SERVICE_ROLE_KEY is the service_role key and restart the dev server.";
const WebSocketTransport = WebSocket as unknown as typeof globalThis.WebSocket;

function getSupabaseStorageClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Supabase storage environment variables are not configured.");
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
    realtime: {
      transport: WebSocketTransport,
    },
  });
}

function sanitizeFileName(fileName: string) {
  return fileName
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function ensurePublicBucket(
  supabase: ReturnType<typeof getSupabaseStorageClient>,
  bucket: string,
) {
  const { data: existingBucket } = await supabase.storage.getBucket(bucket);

  if (existingBucket) {
    return null;
  }

  const { error } = await supabase.storage.createBucket(bucket, {
    public: true,
  });

  if (error && !error.message.toLowerCase().includes("already exists")) {
    return error.message;
  }

  return null;
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Image file is required." }, { status: 400 });
  }

  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return NextResponse.json(
      { error: "Only JPG, PNG, WebP, and GIF images are allowed." },
      { status: 400 },
    );
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return NextResponse.json(
      { error: "Image must be 5 MB or smaller." },
      { status: 400 },
    );
  }

  try {
    const supabase = getSupabaseStorageClient();
    const bucket = process.env.SUPABASE_STORAGE_BUCKET ?? "movie-posters";
    const safeFileName = sanitizeFileName(file.name) || "poster";
    const filePath = `${session.user.id}/${randomUUID()}-${safeFileName}`;
    const bucketError = await ensurePublicBucket(supabase, bucket);

    if (bucketError) {
      return NextResponse.json({ error: bucketError }, { status: 500 });
    }

    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(filePath, await file.arrayBuffer(), {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      const message = uploadError.message
        .toLowerCase()
        .includes("row-level security")
        ? RLS_ERROR_MESSAGE
        : uploadError.message;

      return NextResponse.json({ error: message }, { status: 500 });
    }

    const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);

    return NextResponse.json({
      imageUrl: data.publicUrl,
      path: filePath,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to upload image to Supabase.",
      },
      { status: 500 },
    );
  }
}
