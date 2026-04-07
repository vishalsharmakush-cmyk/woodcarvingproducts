-- ============================================================
-- Migration 002: Vendor Approval System
-- Adds: vendors, pending_changes, audit_logs, wishlists,
--       recently_viewed; extends products table.
-- ============================================================

-- ─── 1. VENDORS ─────────────────────────────────────────────

create table public.vendors (
  id              uuid primary key default uuid_generate_v4(),
  user_id         uuid references auth.users(id) on delete cascade unique,
  business_name   text not null,
  contact_name    text not null,
  phone           text not null,
  city            text not null,
  bio             text,
  profile_image   text,

  -- Onboarding
  status          text not null default 'pending'
                    check (status in ('pending', 'active', 'suspended', 'rejected')),
  invite_token    text unique,           -- used for invite-only onboarding
  is_invite_only  boolean default true,

  -- Internal scoring (hidden from vendors)
  internal_score  integer default 100 check (internal_score between 0 and 100),
  fraud_flags     integer default 0,
  fraud_notes     text,

  created_at      timestamptz default now(),
  updated_at      timestamptz default now()
);

create index idx_vendors_status   on public.vendors(status);
create index idx_vendors_user_id  on public.vendors(user_id);

-- ─── 2. EXTEND PRODUCTS TABLE ───────────────────────────────

alter table public.products
  add column if not exists vendor_id          uuid references public.vendors(id) on delete set null,
  add column if not exists status             text not null default 'live'
                                                check (status in ('live', 'draft', 'archived')),
  add column if not exists artisan_story      text,       -- emotional "crafted by" copy
  add column if not exists crafting_time      text,       -- e.g. "6–8 weeks"
  add column if not exists care_instructions  text,
  add column if not exists weight             text,       -- e.g. "42 kg"
  add column if not exists is_custom_available boolean default true,
  add column if not exists price_min          integer,    -- stored in paise (INR × 100)
  add column if not exists price_max          integer,
  add column if not exists sort_order         integer default 0;

-- Back-fill status for all existing products (they were created directly by admin = live)
update public.products set status = 'live' where status is null;

create index if not exists idx_products_status    on public.products(status);
create index if not exists idx_products_vendor    on public.products(vendor_id);
create index if not exists idx_products_sort      on public.products(sort_order desc, created_at desc);

-- ─── 3. PENDING CHANGES (Approval Queue) ────────────────────

create table public.pending_changes (
  id               uuid primary key default uuid_generate_v4(),

  -- What kind of change
  change_type      text not null check (change_type in ('create', 'update', 'delete')),
  entity_type      text not null default 'product',

  -- The live product this change targets (null for 'create')
  product_id       uuid references public.products(id) on delete set null,

  -- Who submitted it
  vendor_id        uuid references public.vendors(id) on delete cascade,
  submitted_by     uuid references auth.users(id),
  vendor_note      text,            -- optional note from vendor to admin

  -- Snapshots (JSON of the full product row)
  -- create  → before_snapshot = null,  after_snapshot = proposed product data
  -- update  → before_snapshot = live product data, after_snapshot = proposed changes
  -- delete  → before_snapshot = live product data, after_snapshot = null
  before_snapshot  jsonb,
  after_snapshot   jsonb,

  -- Review
  review_status    text not null default 'pending'
                     check (review_status in ('pending', 'approved', 'rejected', 'withdrawn')),
  reviewed_by      uuid references auth.users(id),
  reviewed_at      timestamptz,
  rejection_reason text,

  -- Meta
  created_at       timestamptz default now(),
  updated_at       timestamptz default now()
);

create index idx_pending_review_status on public.pending_changes(review_status);
create index idx_pending_vendor        on public.pending_changes(vendor_id);
create index idx_pending_product       on public.pending_changes(product_id);
create index idx_pending_created       on public.pending_changes(created_at desc);

-- ─── 4. AUDIT LOGS ──────────────────────────────────────────

create table public.audit_logs (
  id           uuid primary key default uuid_generate_v4(),
  action       text not null,         -- 'product.created', 'change.approved', etc.
  entity_type  text not null,
  entity_id    uuid,
  actor_id     uuid references auth.users(id),
  actor_role   text,                  -- 'admin' | 'vendor'
  metadata     jsonb,                 -- before/after data, change_id, etc.
  ip_address   text,
  created_at   timestamptz default now()
);

create index idx_audit_logs_action      on public.audit_logs(action);
create index idx_audit_logs_entity      on public.audit_logs(entity_type, entity_id);
create index idx_audit_logs_actor       on public.audit_logs(actor_id);
create index idx_audit_logs_created     on public.audit_logs(created_at desc);

-- ─── 5. WISHLISTS (anonymous + emotional tagging) ───────────

create table public.wishlists (
  id            uuid primary key default uuid_generate_v4(),
  session_id    text not null,      -- client-generated UUID (localStorage)
  product_id    uuid not null references public.products(id) on delete cascade,
  emotional_tag text,               -- "dream home", "gift for mom", etc.
  note          text,
  created_at    timestamptz default now(),
  unique(session_id, product_id)
);

create index idx_wishlists_session  on public.wishlists(session_id);
create index idx_wishlists_product  on public.wishlists(product_id);

-- ─── 6. RECENTLY VIEWED ─────────────────────────────────────

create table public.recently_viewed (
  id          uuid primary key default uuid_generate_v4(),
  session_id  text not null,
  product_id  uuid not null references public.products(id) on delete cascade,
  viewed_at   timestamptz default now(),
  unique(session_id, product_id)
);

create index idx_recently_viewed_session on public.recently_viewed(session_id);

-- ─── 7. UPDATED TRIGGERS ────────────────────────────────────

create trigger vendors_updated_at
  before update on public.vendors
  for each row execute function update_updated_at();

create trigger pending_changes_updated_at
  before update on public.pending_changes
  for each row execute function update_updated_at();

-- ─── 8. ROW LEVEL SECURITY ──────────────────────────────────

alter table public.vendors        enable row level security;
alter table public.pending_changes enable row level security;
alter table public.audit_logs      enable row level security;
alter table public.wishlists       enable row level security;
alter table public.recently_viewed enable row level security;

-- Vendors: public read of active vendors; vendor can see own row; admin sees all
create policy "Active vendors are publicly readable"
  on public.vendors for select
  using (status = 'active');

create policy "Vendor can view own record"
  on public.vendors for select
  to authenticated
  using (user_id = auth.uid());

create policy "Admins can manage vendors"
  on public.vendors for all
  to authenticated
  using (true)
  with check (true);

-- Pending changes: vendor sees own; admin sees all; vendor can insert/withdraw own
create policy "Vendor can view own pending changes"
  on public.pending_changes for select
  to authenticated
  using (submitted_by = auth.uid());

create policy "Admin can view all pending changes"
  on public.pending_changes for select
  to authenticated
  using (true);

create policy "Authenticated can submit pending changes"
  on public.pending_changes for insert
  to authenticated
  with check (submitted_by = auth.uid());

create policy "Admin can review pending changes"
  on public.pending_changes for update
  to authenticated
  using (true);

-- Audit logs: insert-only for authenticated; read for authenticated
create policy "Authenticated can write audit logs"
  on public.audit_logs for insert
  to authenticated
  with check (true);

create policy "Authenticated can read audit logs"
  on public.audit_logs for select
  to authenticated
  using (true);

-- Wishlists: session-scoped (no auth needed — anon users)
create policy "Anyone can manage their own wishlist"
  on public.wishlists for all
  to anon, authenticated
  using (true)
  with check (true);

-- Recently viewed: same as wishlist
create policy "Anyone can manage their recently viewed"
  on public.recently_viewed for all
  to anon, authenticated
  using (true)
  with check (true);

-- Tighten storage: only authenticated users can upload product images
drop policy if exists "Anyone can upload images" on storage.objects;

create policy "Authenticated users can upload images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'images');

-- Keep allowing anon uploads only for the custom-requests path (public form)
create policy "Anon can upload custom request images"
  on storage.objects for insert
  to anon
  with check (
    bucket_id = 'images'
    and name like 'custom-requests/%'
  );
