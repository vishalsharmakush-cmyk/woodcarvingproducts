"use server";

import { createClient } from "@/lib/supabase/server";
import type { WishlistItem, RecentlyViewedItem } from "@/lib/types";

// ─── Add to wishlist ─────────────────────────────────────────

export async function addToWishlist(
  sessionId: string,
  productId: string,
  emotionalTag?: string,
  note?: string
): Promise<void> {
  const supabase = await createClient();

  await supabase.from("wishlists").upsert(
    {
      session_id:    sessionId,
      product_id:    productId,
      emotional_tag: emotionalTag ?? null,
      note:          note ?? null,
    },
    { onConflict: "session_id,product_id" }
  );
}

// ─── Remove from wishlist ────────────────────────────────────

export async function removeFromWishlist(
  sessionId: string,
  productId: string
): Promise<void> {
  const supabase = await createClient();

  await supabase
    .from("wishlists")
    .delete()
    .eq("session_id", sessionId)
    .eq("product_id", productId);
}

// ─── Get wishlist ────────────────────────────────────────────

export async function getWishlist(sessionId: string): Promise<WishlistItem[]> {
  const supabase = await createClient();

  const { data } = await supabase
    .from("wishlists")
    .select("*, product:product_id(*)")
    .eq("session_id", sessionId)
    .order("created_at", { ascending: false });

  return (data ?? []) as WishlistItem[];
}

// ─── Check if wishlisted ─────────────────────────────────────

export async function isWishlisted(
  sessionId: string,
  productId: string
): Promise<boolean> {
  const supabase = await createClient();

  const { data } = await supabase
    .from("wishlists")
    .select("id")
    .eq("session_id", sessionId)
    .eq("product_id", productId)
    .single();

  return !!data;
}

// ─── Track recently viewed ───────────────────────────────────

export async function trackRecentlyViewed(
  sessionId: string,
  productId: string
): Promise<void> {
  const supabase = await createClient();

  await supabase.from("recently_viewed").upsert(
    { session_id: sessionId, product_id: productId, viewed_at: new Date().toISOString() },
    { onConflict: "session_id,product_id" }
  );
}

// ─── Get recently viewed ─────────────────────────────────────

export async function getRecentlyViewed(
  sessionId: string,
  excludeProductId?: string
): Promise<RecentlyViewedItem[]> {
  const supabase = await createClient();

  let query = supabase
    .from("recently_viewed")
    .select("*, product:product_id(*)")
    .eq("session_id", sessionId)
    .order("viewed_at", { ascending: false })
    .limit(6);

  if (excludeProductId) {
    query = query.neq("product_id", excludeProductId);
  }

  const { data } = await query;
  return (data ?? []) as RecentlyViewedItem[];
}
