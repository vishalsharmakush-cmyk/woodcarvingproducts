"use server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { randomBytes } from "crypto";
import type { Vendor, VendorStatus } from "@/lib/types";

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

// ─── List ────────────────────────────────────────────────────

export async function getVendors(status?: VendorStatus): Promise<Vendor[]> {
  await requireAdmin();
  const admin = createAdminClient();

  let query = admin
    .from("vendors")
    .select("*")
    .order("created_at", { ascending: false });

  if (status) query = query.eq("status", status);

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

export async function getVendor(id: string): Promise<Vendor | null> {
  await requireAdmin();
  const admin = createAdminClient();

  const { data, error } = await admin
    .from("vendors")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data;
}

export async function getVendorCount(): Promise<number> {
  await requireAdmin();
  const admin = createAdminClient();

  const { count } = await admin
    .from("vendors")
    .select("*", { count: "exact", head: true })
    .eq("status", "active");

  return count ?? 0;
}

// ─── Create ──────────────────────────────────────────────────

export async function createVendor(input: {
  business_name: string;
  contact_name: string;
  phone: string;
  city: string;
  bio?: string;
  status?: VendorStatus;
  internal_score?: number;
}): Promise<Vendor> {
  const actor = await requireAdmin();
  const admin = createAdminClient();

  // Generate invite token
  const invite_token = randomBytes(16).toString("hex");

  const { data, error } = await admin
    .from("vendors")
    .insert({
      business_name:  input.business_name,
      contact_name:   input.contact_name,
      phone:          input.phone,
      city:           input.city,
      bio:            input.bio ?? null,
      status:         input.status ?? "active",
      internal_score: input.internal_score ?? 100,
      invite_token,
      is_invite_only: true,
    })
    .select()
    .single();

  if (error) throw error;

  await admin.from("audit_logs").insert({
    action:      "vendor.created",
    entity_type: "vendor",
    entity_id:   data.id,
    actor_id:    actor.id,
    actor_role:  "admin",
    metadata:    { business_name: input.business_name },
  });

  return data;
}

// ─── Update ──────────────────────────────────────────────────

export async function updateVendor(
  id: string,
  updates: Partial<{
    business_name:  string;
    contact_name:   string;
    phone:          string;
    city:           string;
    bio:            string;
    status:         VendorStatus;
    internal_score: number;
    fraud_flags:    number;
    fraud_notes:    string;
  }>
): Promise<Vendor> {
  const actor = await requireAdmin();
  const admin = createAdminClient();

  const { data, error } = await admin
    .from("vendors")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  await admin.from("audit_logs").insert({
    action:      "vendor.updated",
    entity_type: "vendor",
    entity_id:   id,
    actor_id:    actor.id,
    actor_role:  "admin",
    metadata:    updates,
  });

  return data;
}

// ─── Status shortcuts ─────────────────────────────────────────

export async function activateVendor(id: string)  { return updateVendor(id, { status: "active" }); }
export async function suspendVendor(id: string)   { return updateVendor(id, { status: "suspended" }); }
export async function rejectVendor(id: string)    { return updateVendor(id, { status: "rejected" }); }

// ─── Regenerate invite token ──────────────────────────────────

export async function regenerateInviteToken(id: string): Promise<string> {
  await requireAdmin();
  const admin = createAdminClient();

  const invite_token = randomBytes(16).toString("hex");

  const { error } = await admin
    .from("vendors")
    .update({ invite_token })
    .eq("id", id);

  if (error) throw error;
  return invite_token;
}

// ─── Delete ──────────────────────────────────────────────────

export async function deleteVendor(id: string): Promise<void> {
  const actor = await requireAdmin();
  const admin = createAdminClient();

  const { error } = await admin.from("vendors").delete().eq("id", id);
  if (error) throw error;

  await admin.from("audit_logs").insert({
    action:      "vendor.deleted",
    entity_type: "vendor",
    entity_id:   id,
    actor_id:    actor.id,
    actor_role:  "admin",
    metadata:    {},
  });
}
