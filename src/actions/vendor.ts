"use server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { PendingChange, Product, ChangeType } from "@/lib/types";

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

// ─── Submit a change for approval ───────────────────────────
//
// Vendors (or admin on behalf of vendor) call this instead of
// directly mutating products. The change sits in pending_changes
// until an admin approves or rejects it.

export async function submitProductChange(params: {
  changeType: ChangeType;
  productId?: string;       // required for update/delete; absent for create
  proposedData: Partial<Product>;
  vendorNote?: string;
  vendorId?: string;
}): Promise<PendingChange> {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) throw new Error("Unauthorized");

  const admin = createAdminClient();

  let beforeSnapshot: Partial<Product> | null = null;

  if (params.changeType !== "create" && params.productId) {
    const { data: current } = await admin
      .from("products")
      .select("*")
      .eq("id", params.productId)
      .single();
    beforeSnapshot = current ?? null;
  }

  const { data, error } = await admin
    .from("pending_changes")
    .insert({
      change_type: params.changeType,
      entity_type: "product",
      product_id: params.productId ?? null,
      vendor_id: params.vendorId ?? null,
      submitted_by: user.id,
      vendor_note: params.vendorNote ?? null,
      before_snapshot: beforeSnapshot,
      after_snapshot: params.changeType !== "delete" ? params.proposedData : null,
      review_status: "pending",
    })
    .select()
    .single();

  if (error) throw error;

  // Audit log
  await admin.from("audit_logs").insert({
    action: "change.submitted",
    entity_type: "pending_change",
    entity_id: data.id,
    actor_id: user.id,
    actor_role: "vendor",
    metadata: { change_type: params.changeType, product_id: params.productId },
  });

  return data;
}

// ─── Admin: list pending changes ─────────────────────────────

export async function getPendingChanges(
  status?: string
): Promise<PendingChange[]> {
  await requireAdmin();
  const admin = createAdminClient();

  let query = admin
    .from("pending_changes")
    .select(
      `
      *,
      vendor:vendor_id ( business_name, contact_name ),
      product:product_id ( name, category )
    `
    )
    .order("created_at", { ascending: false });

  if (status) {
    query = query.eq("review_status", status);
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as PendingChange[];
}

export async function getPendingChange(id: string): Promise<PendingChange | null> {
  await requireAdmin();
  const admin = createAdminClient();

  const { data, error } = await admin
    .from("pending_changes")
    .select(
      `
      *,
      vendor:vendor_id ( business_name, contact_name ),
      product:product_id ( name, category )
    `
    )
    .eq("id", id)
    .single();

  if (error) return null;
  return data as PendingChange;
}

export async function getPendingCount(): Promise<number> {
  await requireAdmin();
  const admin = createAdminClient();

  const { count } = await admin
    .from("pending_changes")
    .select("*", { count: "exact", head: true })
    .eq("review_status", "pending");

  return count ?? 0;
}

// ─── Admin: approve a pending change ────────────────────────

export async function approveChange(id: string): Promise<void> {
  const user = await requireAdmin();
  const admin = createAdminClient();

  const { data: change, error: fetchError } = await admin
    .from("pending_changes")
    .select("*")
    .eq("id", id)
    .single();

  if (fetchError || !change) throw new Error("Change not found");
  if (change.review_status !== "pending") {
    throw new Error("Change is no longer pending");
  }

  // Apply the change to the live products table
  if (change.change_type === "create") {
    const { error } = await admin
      .from("products")
      .insert({ ...(change.after_snapshot as object), status: "live" });
    if (error) throw error;
  } else if (change.change_type === "update" && change.product_id) {
    const { error } = await admin
      .from("products")
      .update({ ...(change.after_snapshot as object) })
      .eq("id", change.product_id);
    if (error) throw error;
  } else if (change.change_type === "delete" && change.product_id) {
    const { error } = await admin
      .from("products")
      .update({ status: "archived" })
      .eq("id", change.product_id);
    if (error) throw error;
  }

  // Mark the change as approved
  await admin
    .from("pending_changes")
    .update({
      review_status: "approved",
      reviewed_by: user.id,
      reviewed_at: new Date().toISOString(),
    })
    .eq("id", id);

  // Audit log
  await admin.from("audit_logs").insert({
    action: "change.approved",
    entity_type: "pending_change",
    entity_id: id,
    actor_id: user.id,
    actor_role: "admin",
    metadata: {
      change_type: change.change_type,
      product_id: change.product_id,
    },
  });
}

// ─── Admin: approve with edits (admin corrects data before publishing) ──────

export async function approveChangeWithEdits(
  id: string,
  edits: Partial<Product>
): Promise<void> {
  const user = await requireAdmin();
  const admin = createAdminClient();

  const { data: change, error: fetchError } = await admin
    .from("pending_changes")
    .select("*")
    .eq("id", id)
    .single();

  if (fetchError || !change) throw new Error("Change not found");
  if (change.review_status !== "pending") throw new Error("Change is no longer pending");

  const merged = { ...(change.after_snapshot as object ?? {}), ...edits };

  if (change.change_type === "create") {
    const { error } = await admin.from("products").insert({ ...merged, status: "live" });
    if (error) throw error;
  } else if (change.change_type === "update" && change.product_id) {
    const { error } = await admin.from("products").update(merged).eq("id", change.product_id);
    if (error) throw error;
  }

  await admin
    .from("pending_changes")
    .update({
      after_snapshot: merged,
      review_status: "approved",
      reviewed_by: user.id,
      reviewed_at: new Date().toISOString(),
    })
    .eq("id", id);

  await admin.from("audit_logs").insert({
    action: "change.approved_with_edits",
    entity_type: "pending_change",
    entity_id: id,
    actor_id: user.id,
    actor_role: "admin",
    metadata: { change_type: change.change_type, product_id: change.product_id },
  });
}

// ─── Admin: reject a pending change ──────────────────────────

export async function rejectChange(id: string, reason: string): Promise<void> {
  const user = await requireAdmin();
  const admin = createAdminClient();

  const { error } = await admin
    .from("pending_changes")
    .update({
      review_status: "rejected",
      reviewed_by: user.id,
      reviewed_at: new Date().toISOString(),
      rejection_reason: reason,
    })
    .eq("id", id)
    .eq("review_status", "pending"); // safety: only reject pending ones

  if (error) throw error;

  await admin.from("audit_logs").insert({
    action: "change.rejected",
    entity_type: "pending_change",
    entity_id: id,
    actor_id: user.id,
    actor_role: "admin",
    metadata: { rejection_reason: reason },
  });
}

// ─── Admin: rollback (re-apply before_snapshot) ──────────────
//
// Creates a new pending change with the before_snapshot as after_snapshot,
// so the rollback still goes through the approval queue.

export async function requestRollback(
  changeId: string,
  note?: string
): Promise<PendingChange> {
  const user = await requireAdmin();
  const admin = createAdminClient();

  const { data: original } = await admin
    .from("pending_changes")
    .select("*")
    .eq("id", changeId)
    .single();

  if (!original || !original.before_snapshot) {
    throw new Error("Nothing to roll back to");
  }

  const rollback = await admin
    .from("pending_changes")
    .insert({
      change_type: "update",
      entity_type: "product",
      product_id: original.product_id,
      submitted_by: user.id,
      vendor_note: note ?? `Rollback of change ${changeId}`,
      before_snapshot: original.after_snapshot,
      after_snapshot: original.before_snapshot,
      review_status: "pending",
    })
    .select()
    .single();

  if (rollback.error) throw rollback.error;

  await admin.from("audit_logs").insert({
    action: "change.rollback_requested",
    entity_type: "pending_change",
    entity_id: rollback.data.id,
    actor_id: user.id,
    actor_role: "admin",
    metadata: { original_change_id: changeId },
  });

  return rollback.data as PendingChange;
}

// ─── Vendor: list own pending changes ────────────────────────

export async function getMyPendingChanges(): Promise<PendingChange[]> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const admin = createAdminClient();
  const { data, error } = await admin
    .from("pending_changes")
    .select("*")
    .eq("submitted_by", user.id)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}
