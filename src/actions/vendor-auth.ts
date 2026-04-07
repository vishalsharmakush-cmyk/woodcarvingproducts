"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import type { Vendor } from "@/lib/types";

// ─── Validate token (used on page load) ──────────────────────

export async function getVendorByToken(token: string): Promise<Vendor | null> {
  const admin = createAdminClient();

  const { data, error } = await admin
    .from("vendors")
    .select("*")
    .eq("invite_token", token)
    .single();

  if (error || !data) return null;

  // Reject if already linked to an account
  if (data.user_id) return null;

  // Reject if vendor is suspended/rejected
  if (data.status === "suspended" || data.status === "rejected") return null;

  return data as Vendor;
}

// ─── Register vendor account ──────────────────────────────────

export async function registerVendorAccount(
  token: string,
  email: string,
  password: string
): Promise<{ success: true } | { success: false; error: string }> {
  const admin = createAdminClient();

  // 1. Validate token
  const { data: vendor, error: tokenError } = await admin
    .from("vendors")
    .select("id, user_id, status")
    .eq("invite_token", token)
    .single();

  if (tokenError || !vendor) {
    return { success: false, error: "Invalid or expired invite link." };
  }

  if (vendor.user_id) {
    return { success: false, error: "This invite has already been used." };
  }

  if (vendor.status === "suspended" || vendor.status === "rejected") {
    return { success: false, error: "This vendor account is not active." };
  }

  // 2. Create Supabase Auth user
  const { data: authData, error: authError } =
    await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // skip email confirmation for invite flow
    });

  if (authError || !authData.user) {
    return {
      success: false,
      error: authError?.message ?? "Failed to create account.",
    };
  }

  // 3. Link auth user to vendor record + mark token as used
  const { error: updateError } = await admin
    .from("vendors")
    .update({
      user_id:      authData.user.id,
      status:       "active",
      invite_token: null, // invalidate token after use
    })
    .eq("id", vendor.id);

  if (updateError) {
    // Rollback: delete the auth user we just created
    await admin.auth.admin.deleteUser(authData.user.id);
    return { success: false, error: "Failed to link account. Please try again." };
  }

  // 4. Audit log
  await admin.from("audit_logs").insert({
    action:      "vendor.registered",
    entity_type: "vendor",
    entity_id:   vendor.id,
    actor_id:    authData.user.id,
    actor_role:  "vendor",
    metadata:    { email },
  });

  return { success: true };
}

// ─── Vendor sign in ───────────────────────────────────────────

export async function vendorSignIn(
  email: string,
  password: string
): Promise<{ success: true } | { success: false; error: string }> {
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { success: false, error: "Invalid email or password." };
  }

  return { success: true };
}

// ─── Get current vendor (from session) ───────────────────────

export async function getMyVendorProfile(): Promise<Vendor | null> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const admin = createAdminClient();
  const { data, error } = await admin
    .from("vendors")
    .select("*")
    .eq("user_id", user.id)
    .single();

  if (error || !data) return null;
  return data as Vendor;
}
