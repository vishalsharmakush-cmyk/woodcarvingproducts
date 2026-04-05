-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- Products table
create table public.products (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  description text,
  category text not null,
  tags text[] default '{}',
  images text[] default '{}',
  is_featured boolean default false,
  price_range text,
  dimensions text,
  wood_type text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Custom furniture requests
create table public.custom_requests (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  phone text not null,
  city text,
  furniture_type text not null,
  style text not null,
  wood_type text not null,
  budget text not null,
  description text,
  image_url text,
  status text default 'new' check (status in ('new', 'in_discussion', 'quoted', 'closed')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Indexes for common queries
create index idx_products_category on public.products(category);
create index idx_products_featured on public.products(is_featured) where is_featured = true;
create index idx_custom_requests_status on public.custom_requests(status);
create index idx_custom_requests_created on public.custom_requests(created_at desc);

-- Row Level Security
alter table public.products enable row level security;
alter table public.custom_requests enable row level security;

-- Products: anyone can read, only authenticated (admin) can write
create policy "Products are publicly readable"
  on public.products for select
  using (true);

create policy "Admins can insert products"
  on public.products for insert
  to authenticated
  with check (true);

create policy "Admins can update products"
  on public.products for update
  to authenticated
  using (true);

create policy "Admins can delete products"
  on public.products for delete
  to authenticated
  using (true);

-- Custom requests: anyone can insert (public form), only authenticated can read/update
create policy "Anyone can submit custom requests"
  on public.custom_requests for insert
  to anon, authenticated
  with check (true);

create policy "Admins can read custom requests"
  on public.custom_requests for select
  to authenticated
  using (true);

create policy "Admins can update custom requests"
  on public.custom_requests for update
  to authenticated
  using (true);

-- Storage bucket for product images and uploads
insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict do nothing;

-- Storage policies
create policy "Public image read access"
  on storage.objects for select
  using (bucket_id = 'images');

create policy "Anyone can upload images"
  on storage.objects for insert
  with check (bucket_id = 'images');

create policy "Admins can delete images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'images');

-- Updated_at trigger function
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger products_updated_at
  before update on public.products
  for each row execute function update_updated_at();

create trigger custom_requests_updated_at
  before update on public.custom_requests
  for each row execute function update_updated_at();
