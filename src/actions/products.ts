"use server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { Product, PaginatedResult } from "@/lib/types";

const PAGE_SIZE = 24;

// ─── Auth guard ──────────────────────────────────────────────

async function requireAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user) throw new Error("Unauthorized");
  return user;
}

// ─── Public queries (only live products) ────────────────────

export async function getProducts(
  category?: string,
  cursor?: string
): Promise<PaginatedResult<Product>> {
  const supabase = await createClient();

  let query = supabase
    .from("products")
    .select("*", { count: "exact" })
    .eq("status", "live")
    .order("sort_order", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(PAGE_SIZE);

  if (category) query = query.eq("category", category);
  if (cursor) query = query.lt("created_at", cursor);

  const { data, error, count } = await query;
  if (error) throw error;

  const items = data ?? [];
  const lastItem = items[items.length - 1];

  return {
    data: items,
    nextCursor: items.length === PAGE_SIZE ? lastItem.created_at : null,
    total: count ?? 0,
  };
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("status", "live")
    .eq("is_featured", true)
    .order("sort_order", { ascending: false })
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data ?? [];
}

export async function getNewArrivals(limit = 8): Promise<Product[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("status", "live")
    .eq("is_new_arrival", true)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data ?? [];
}

export async function getProduct(id: string): Promise<Product | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .eq("status", "live")
    .single();

  if (error) return null;
  return data;
}

// ─── Admin queries (all statuses) ───────────────────────────

export async function adminGetProducts(
  status?: string,
  cursor?: string
): Promise<PaginatedResult<Product>> {
  await requireAdmin();
  const admin = createAdminClient();

  let query = admin
    .from("products")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .limit(PAGE_SIZE);

  if (status) query = query.eq("status", status);
  if (cursor) query = query.lt("created_at", cursor);

  const { data, error, count } = await query;
  if (error) throw error;

  const items = data ?? [];
  const lastItem = items[items.length - 1];

  return {
    data: items,
    nextCursor: items.length === PAGE_SIZE ? lastItem.created_at : null,
    total: count ?? 0,
  };
}

export async function adminGetProduct(id: string): Promise<Product | null> {
  await requireAdmin();
  const admin = createAdminClient();

  const { data, error } = await admin
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data;
}

// ─── Admin mutations (direct — audit logged) ─────────────────

export async function createProduct(
  product: Omit<Product, "id" | "created_at" | "updated_at">
): Promise<Product> {
  const user = await requireAdmin();
  const admin = createAdminClient();

  const { data, error } = await admin
    .from("products")
    .insert({ ...product, status: product.status ?? "live" })
    .select()
    .single();

  if (error) throw error;

  // Audit log
  await admin.from("audit_logs").insert({
    action: "product.created",
    entity_type: "product",
    entity_id: data.id,
    actor_id: user.id,
    actor_role: "admin",
    metadata: { after: data },
  });

  return data;
}

export async function updateProduct(
  id: string,
  updates: Partial<Omit<Product, "id" | "created_at" | "updated_at">>
): Promise<Product> {
  const user = await requireAdmin();
  const admin = createAdminClient();

  // Snapshot before state
  const { data: before } = await admin
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  const { data, error } = await admin
    .from("products")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  await admin.from("audit_logs").insert({
    action: "product.updated",
    entity_type: "product",
    entity_id: id,
    actor_id: user.id,
    actor_role: "admin",
    metadata: { before, after: data },
  });

  return data;
}

export async function deleteProduct(id: string): Promise<void> {
  const user = await requireAdmin();
  const admin = createAdminClient();

  const { data: before } = await admin
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  const { error } = await admin.from("products").delete().eq("id", id);
  if (error) throw error;

  await admin.from("audit_logs").insert({
    action: "product.deleted",
    entity_type: "product",
    entity_id: id,
    actor_id: user.id,
    actor_role: "admin",
    metadata: { before },
  });
}
