"use server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { CustomRequest, RequestStatus } from "@/lib/types";

export async function submitCustomRequest(data: {
  name: string;
  phone: string;
  city: string;
  furniture_type: string;
  style: string;
  wood_type: string;
  budget: string;
  description: string;
  image_url: string | null;
}): Promise<CustomRequest> {
  const supabase = await createClient();

  const { data: request, error } = await supabase
    .from("custom_requests")
    .insert({
      ...data,
      status: "new" as RequestStatus,
    })
    .select()
    .single();

  if (error) throw error;
  return request;
}

export async function getCustomRequests(
  status?: RequestStatus
): Promise<CustomRequest[]> {
  const supabase = await createClient();

  let query = supabase
    .from("custom_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (status) {
    query = query.eq("status", status);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

export async function getCustomRequest(
  id: string
): Promise<CustomRequest | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("custom_requests")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data;
}

export async function updateRequestStatus(
  id: string,
  status: RequestStatus
): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("custom_requests")
    .update({ status })
    .eq("id", id);
  if (error) throw error;
}

// ─── Admin: assign request to a vendor ───────────────────────

export async function assignRequestToVendor(
  requestId: string,
  vendorId: string | null,
  vendorNote?: string
): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const admin = createAdminClient();
  const { error } = await admin
    .from("custom_requests")
    .update({
      assigned_vendor_id: vendorId,
      assigned_at:        vendorId ? new Date().toISOString() : null,
      vendor_note:        vendorNote ?? null,
    })
    .eq("id", requestId);

  if (error) throw error;

  await admin.from("audit_logs").insert({
    action:      vendorId ? "request.assigned" : "request.unassigned",
    entity_type: "custom_request",
    entity_id:   requestId,
    actor_id:    user.id,
    actor_role:  "admin",
    metadata:    { vendor_id: vendorId, vendor_note: vendorNote },
  });
}

// ─── Vendor: get requests assigned to me ─────────────────────

export async function getMyAssignedRequests(): Promise<CustomRequest[]> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const admin = createAdminClient();

  // Get vendor record for this user
  const { data: vendor } = await admin
    .from("vendors")
    .select("id")
    .eq("user_id", user.id)
    .single();

  if (!vendor) return [];

  const { data, error } = await admin
    .from("custom_requests")
    .select("*")
    .eq("assigned_vendor_id", vendor.id)
    .order("assigned_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}
