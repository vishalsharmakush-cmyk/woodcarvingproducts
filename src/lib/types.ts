// ─── Primitive enums ────────────────────────────────────────

export type ProductCategory =
  | "living-room"
  | "bedroom"
  | "dining"
  | "office"
  | "decor"
  | "outdoor";

export type FurnitureStyle = "royal" | "minimal" | "fusion";

export type WoodType = "sheesham" | "teak" | "walnut" | "mango" | "deodar";

export type BudgetRange =
  | "under-25k"
  | "25k-50k"
  | "50k-1l"
  | "1l-3l"
  | "3l-5l"
  | "above-5l";

export type RequestStatus = "new" | "in_discussion" | "quoted" | "closed";

export type ProductStatus = "live" | "draft" | "archived";

export type VendorStatus = "pending" | "active" | "suspended" | "rejected";

export type ChangeType = "create" | "update" | "delete";

export type ReviewStatus = "pending" | "approved" | "rejected" | "withdrawn";

// ─── Core entities ───────────────────────────────────────────

export interface Product {
  id: string;
  name: string;
  description: string | null;
  category: string;
  tags: string[];
  images: string[];
  is_featured: boolean;
  is_new_arrival: boolean;
  status: ProductStatus;

  // Pricing (stored in paise, display as ₹)
  price_min: number | null;
  price_max: number | null;
  price_range: string | null;   // legacy / display override

  // Physical attributes
  dimensions: string | null;
  weight: string | null;
  wood_type: string | null;

  // Rich content (luxury UX)
  artisan_story: string | null;
  crafting_time: string | null;
  care_instructions: string | null;
  is_custom_available: boolean;
  sort_order: number;

  // Relations
  vendor_id: string | null;

  created_at: string;
  updated_at: string;
}

export interface Vendor {
  id: string;
  user_id: string | null;
  business_name: string;
  contact_name: string;
  phone: string;
  city: string;
  bio: string | null;
  profile_image: string | null;
  status: VendorStatus;
  invite_token: string | null;
  is_invite_only: boolean;
  internal_score: number;       // 0–100; hidden from vendor
  fraud_flags: number;
  fraud_notes: string | null;
  created_at: string;
  updated_at: string;
}

// ─── Approval workflow ───────────────────────────────────────

export interface PendingChange {
  id: string;
  change_type: ChangeType;
  entity_type: string;
  product_id: string | null;
  vendor_id: string | null;
  submitted_by: string | null;
  vendor_note: string | null;
  before_snapshot: Partial<Product> | null;   // live product state at submission time
  after_snapshot: Partial<Product> | null;    // proposed new state
  review_status: ReviewStatus;
  reviewed_by: string | null;
  reviewed_at: string | null;
  rejection_reason: string | null;
  created_at: string;
  updated_at: string;
  // Joined fields (when fetched with vendor/product)
  vendor?: Pick<Vendor, "business_name" | "contact_name">;
  product?: Pick<Product, "name" | "category">;
}

// ─── Audit logs ───────────────────────────────────────────────

export interface AuditLog {
  id: string;
  action: string;
  entity_type: string;
  entity_id: string | null;
  actor_id: string | null;
  actor_role: "admin" | "vendor" | null;
  metadata: Record<string, unknown> | null;
  ip_address: string | null;
  created_at: string;
}

// ─── Wishlist & Recently Viewed ──────────────────────────────

export interface WishlistItem {
  id: string;
  session_id: string;
  product_id: string;
  emotional_tag: string | null;
  note: string | null;
  created_at: string;
  product?: Product;
}

export interface RecentlyViewedItem {
  id: string;
  session_id: string;
  product_id: string;
  viewed_at: string;
  product?: Product;
}

// ─── Forms ───────────────────────────────────────────────────

export interface CustomRequest {
  id: string;
  name: string;
  phone: string;
  city: string | null;
  furniture_type: string;
  style: string;
  wood_type: string;
  budget: string;
  description: string | null;
  image_url: string | null;
  status: RequestStatus;
  assigned_vendor_id: string | null;
  assigned_at: string | null;
  vendor_note: string | null;
  created_at: string;
  updated_at: string;
}

export interface CustomFormData {
  furnitureType: string;
  style: string;
  woodType: string;
  budget: string;
  description: string;
  imageFile: File | null;
  name: string;
  phone: string;
  city: string;
}

// ─── Pagination ──────────────────────────────────────────────

export interface PaginatedResult<T> {
  data: T[];
  nextCursor: string | null;   // cursor = last item's created_at ISO string
  total: number;
}
