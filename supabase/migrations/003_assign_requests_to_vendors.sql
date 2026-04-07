-- Migration 003: Assign custom requests to vendors

alter table public.custom_requests
  add column if not exists assigned_vendor_id uuid references public.vendors(id) on delete set null,
  add column if not exists assigned_at        timestamptz,
  add column if not exists vendor_note        text;   -- admin note to vendor when assigning

create index if not exists idx_custom_requests_vendor
  on public.custom_requests(assigned_vendor_id);

-- Vendors can read requests assigned to them
create policy "Vendor can view assigned requests"
  on public.custom_requests for select
  to authenticated
  using (
    assigned_vendor_id in (
      select id from public.vendors where user_id = auth.uid()
    )
  );
