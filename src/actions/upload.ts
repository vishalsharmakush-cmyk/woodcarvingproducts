"use server";

import { createClient } from "@/lib/supabase/server";

const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];

// ─── Upload a product image (admin / authenticated) ──────────

export async function uploadProductImage(formData: FormData): Promise<string> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  return upload(formData, "products", supabase);
}

// ─── Upload a custom request inspiration image (public) ──────

export async function uploadImage(formData: FormData): Promise<string> {
  const supabase = await createClient();
  return upload(formData, "custom-requests", supabase);
}

// ─── Shared upload logic ─────────────────────────────────────

async function upload(
  formData: FormData,
  prefix: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any
): Promise<string> {
  const file = formData.get("file") as File | null;
  if (!file) throw new Error("No file provided");

  if (file.size > MAX_SIZE_BYTES) {
    throw new Error("File too large. Maximum size is 10 MB.");
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error("Invalid file type. Only JPEG, PNG, WebP, and AVIF are allowed.");
  }

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const path = `${prefix}/${fileName}`;

  const { error } = await supabase.storage.from("images").upload(path, file, {
    contentType: file.type,
    cacheControl: "31536000", // 1 year — images are immutable (content-addressed)
  });

  if (error) throw error;
  return path;
}
