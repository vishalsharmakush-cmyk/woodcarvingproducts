# HYS Luxury Woodcarved Furniture Platform — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a luxury digital showroom + custom furniture experience platform for HYS Woodcarved Furniture & Home Decors — focused on lead conversion via WhatsApp, not e-commerce.

**Architecture:** Next.js 15 App Router with TypeScript for the frontend, Supabase for backend (PostgreSQL, Storage, Auth). No user login required for the public site. Admin panel uses Supabase Auth. Server Actions handle all data mutations. The platform is a cinematic showroom experience that drives inquiries, not a shopping cart.

**Tech Stack:** Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Supabase (DB + Storage + Auth), Google Fonts (Playfair Display + Inter)

---

## File Structure

```
d2h/
├── src/
│   ├── app/
│   │   ├── layout.tsx                          # Root layout: fonts, metadata, global providers
│   │   ├── page.tsx                            # Homepage: cinematic luxury landing
│   │   ├── globals.css                         # Tailwind directives + custom luxury styles
│   │   │
│   │   ├── collections/
│   │   │   └── [category]/
│   │   │       └── page.tsx                    # Product listing by category
│   │   │
│   │   ├── product/
│   │   │   └── [id]/
│   │   │       └── page.tsx                    # Immersive product detail
│   │   │
│   │   ├── custom/
│   │   │   └── page.tsx                        # Multi-step custom configurator
│   │   │
│   │   ├── our-craft/
│   │   │   └── page.tsx                        # Craftsmanship story page
│   │   │
│   │   └── admin/
│   │       ├── layout.tsx                      # Admin shell: sidebar + auth guard
│   │       ├── page.tsx                        # Admin dashboard
│   │       ├── login/
│   │       │   └── page.tsx                    # Admin login
│   │       ├── products/
│   │       │   ├── page.tsx                    # Product list + management
│   │       │   └── [id]/
│   │       │       └── page.tsx                # Product edit form
│   │       └── inquiries/
│   │           ├── page.tsx                    # Inquiry pipeline view
│   │           └── [id]/
│   │               └── page.tsx                # Inquiry detail
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.tsx                      # Luxury button variants
│   │   │   ├── input.tsx                       # Styled form input
│   │   │   ├── select.tsx                      # Styled select dropdown
│   │   │   ├── textarea.tsx                    # Styled textarea
│   │   │   ├── badge.tsx                       # Status badges
│   │   │   ├── image-zoom.tsx                  # Click-to-zoom image viewer
│   │   │   └── file-upload.tsx                 # Drag-and-drop image upload
│   │   │
│   │   ├── layout/
│   │   │   ├── header.tsx                      # Public site header/nav
│   │   │   ├── footer.tsx                      # Public site footer
│   │   │   └── admin-sidebar.tsx               # Admin navigation sidebar
│   │   │
│   │   ├── home/
│   │   │   ├── hero.tsx                        # Full-width cinematic hero
│   │   │   ├── featured-collections.tsx        # Collection cards grid
│   │   │   ├── craftsmanship-section.tsx       # Saharanpur story teaser
│   │   │   └── cta-section.tsx                 # Final call-to-action
│   │   │
│   │   ├── product/
│   │   │   ├── product-card.tsx                # Card for listings
│   │   │   ├── product-gallery.tsx             # Multi-image gallery with zoom
│   │   │   └── product-inquiry.tsx             # "Request Quote" panel
│   │   │
│   │   └── custom/
│   │       ├── configurator.tsx                # Multi-step form orchestrator
│   │       ├── step-furniture-type.tsx          # Step 1: Furniture type
│   │       ├── step-style.tsx                  # Step 2: Style selection
│   │       ├── step-wood.tsx                   # Step 3: Wood type
│   │       ├── step-budget.tsx                 # Step 4: Budget range
│   │       ├── step-upload.tsx                 # Step 5: Inspiration upload
│   │       ├── step-description.tsx            # Step 6: Vision description
│   │       └── step-contact.tsx                # Step 7: Name/phone/city + submit
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts                       # Browser-side Supabase client
│   │   │   ├── server.ts                       # Server-side Supabase client (cookies)
│   │   │   └── middleware.ts                   # Auth session refresh middleware
│   │   ├── types.ts                            # Database row types + enums
│   │   ├── whatsapp.ts                         # WhatsApp deep-link builder
│   │   └── constants.ts                        # Categories, styles, wood types, config
│   │
│   ├── actions/
│   │   ├── products.ts                         # Server actions: CRUD products
│   │   ├── custom-requests.ts                  # Server actions: submit + update requests
│   │   └── upload.ts                           # Server actions: image upload to Storage
│   │
│   └── middleware.ts                           # Next.js middleware: refresh Supabase session
│
├── public/
│   └── images/
│       ├── hero.jpg                            # Placeholder hero image
│       └── craft-story.jpg                     # Placeholder craftsmanship image
│
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql              # Products + custom_requests tables + RLS
│
├── .env.local.example                          # Environment variable template
├── tailwind.config.ts                          # (not needed with Tailwind v4 CSS config)
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## Task 1: Project Scaffolding & Configuration

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `src/app/globals.css`, `src/app/layout.tsx`, `.env.local.example`

- [ ] **Step 1: Initialize Next.js project**

```bash
cd D:/d2h
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --turbopack --yes
```

- [ ] **Step 2: Install dependencies**

```bash
npm install @supabase/supabase-js @supabase/ssr
npm install lucide-react
npm install clsx
```

- [ ] **Step 3: Create environment template**

Create `.env.local.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Copy to `.env.local` and fill in actual values.

- [ ] **Step 4: Configure globals.css with luxury design system**

Replace `src/app/globals.css` with:

```css
@import "tailwindcss";

@theme {
  /* Luxury Color Palette */
  --color-obsidian: #0B0B0B;
  --color-charcoal: #1A1A1A;
  --color-graphite: #2D2D2D;
  --color-ash: #4A4A4A;
  --color-silver: #8A8A8A;
  --color-pearl: #F5F0EB;
  --color-ivory: #FAF8F5;
  --color-white: #FFFFFF;

  --color-gold: #C6A15B;
  --color-gold-light: #D4B87A;
  --color-gold-dark: #A8873D;

  --color-walnut: #5C3D2E;
  --color-teak: #B8860B;
  --color-rosewood: #65000B;

  /* Typography */
  --font-heading: "Playfair Display", Georgia, serif;
  --font-body: "Inter", system-ui, sans-serif;

  /* Spacing scale overrides for luxury whitespace */
  --spacing-section: 8rem;
  --spacing-section-sm: 5rem;

  /* Transitions */
  --ease-luxury: cubic-bezier(0.16, 1, 0.3, 1);
}

/* Base styles */
body {
  font-family: var(--font-body);
  color: var(--color-obsidian);
  background-color: var(--color-ivory);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Luxury heading defaults */
h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  font-weight: 400;
  letter-spacing: -0.02em;
}

/* Smooth scroll */
html {
  scroll-behavior: smooth;
}

/* Selection color */
::selection {
  background-color: var(--color-gold);
  color: var(--color-white);
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: var(--color-ivory);
}
::-webkit-scrollbar-thumb {
  background: var(--color-silver);
  border-radius: 3px;
}

/* Utility animations */
@keyframes fade-in {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fade-in-slow {
  from { opacity: 0; }
  to { opacity: 1; }
}

.animate-fade-in {
  animation: fade-in 0.8s var(--ease-luxury) both;
}

.animate-fade-in-slow {
  animation: fade-in-slow 1.2s var(--ease-luxury) both;
}

.animate-delay-1 { animation-delay: 0.1s; }
.animate-delay-2 { animation-delay: 0.2s; }
.animate-delay-3 { animation-delay: 0.3s; }
.animate-delay-4 { animation-delay: 0.4s; }
```

- [ ] **Step 5: Configure root layout with fonts**

Replace `src/app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HYS Woodcarved Furniture & Home Decors | Luxury Handcrafted Furniture",
  description:
    "Experience the art of Saharanpur woodcarving. Bespoke luxury furniture handcrafted by master artisans for the world's most discerning homes.",
  keywords: ["luxury furniture", "woodcarved", "Saharanpur", "handcrafted", "bespoke"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 6: Create placeholder homepage**

Replace `src/app/page.tsx` with:

```tsx
export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-obsidian">
      <div className="text-center">
        <h1 className="text-5xl text-ivory mb-4">HYS</h1>
        <p className="text-silver text-lg tracking-[0.3em] uppercase">
          Woodcarved Furniture & Home Decors
        </p>
      </div>
    </main>
  );
}
```

- [ ] **Step 7: Verify dev server starts**

```bash
cd D:/d2h && npm run dev
```

Visit `http://localhost:3000` — should show centered "HYS" text on dark background with serif heading and sans-serif subtitle.

- [ ] **Step 8: Commit**

```bash
git init && git add -A && git commit -m "feat: scaffold Next.js project with luxury design system"
```

---

## Task 2: Supabase Schema, Types & Client Setup

**Files:**
- Create: `supabase/migrations/001_initial_schema.sql`, `src/lib/types.ts`, `src/lib/supabase/client.ts`, `src/lib/supabase/server.ts`, `src/lib/supabase/middleware.ts`, `src/middleware.ts`

- [ ] **Step 1: Create database migration**

Create `supabase/migrations/001_initial_schema.sql`:

```sql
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
```

- [ ] **Step 2: Create TypeScript types**

Create `src/lib/types.ts`:

```ts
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

export interface Product {
  id: string;
  name: string;
  description: string | null;
  category: string;
  tags: string[];
  images: string[];
  is_featured: boolean;
  price_range: string | null;
  dimensions: string | null;
  wood_type: string | null;
  created_at: string;
  updated_at: string;
}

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
```

- [ ] **Step 3: Create Supabase browser client**

Create `src/lib/supabase/client.ts`:

```ts
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
```

- [ ] **Step 4: Create Supabase server client**

Create `src/lib/supabase/server.ts`:

```ts
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Called from Server Component — ignore
          }
        },
      },
    }
  );
}
```

- [ ] **Step 5: Create Supabase middleware helper**

Create `src/lib/supabase/middleware.ts`:

```ts
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Protect admin routes (except login)
  if (
    !user &&
    request.nextUrl.pathname.startsWith("/admin") &&
    !request.nextUrl.pathname.startsWith("/admin/login")
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
```

- [ ] **Step 6: Create Next.js middleware**

Create `src/middleware.ts`:

```ts
import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|images/|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
```

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat: add Supabase schema, types, and client setup"
```

---

## Task 3: Constants & Utility Functions

**Files:**
- Create: `src/lib/constants.ts`, `src/lib/whatsapp.ts`, `src/lib/utils.ts`

- [ ] **Step 1: Create constants**

Create `src/lib/constants.ts`:

```ts
export const SITE_NAME = "HYS Woodcarved Furniture & Home Decors";
export const SITE_TAGLINE = "The Art of Living, Carved in Wood";

export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210";

export const CATEGORIES = [
  { slug: "living-room", label: "Living Room", description: "Sofas, coffee tables, TV units & more" },
  { slug: "bedroom", label: "Bedroom", description: "Beds, wardrobes, dressers & nightstands" },
  { slug: "dining", label: "Dining", description: "Dining tables, chairs & sideboards" },
  { slug: "office", label: "Office", description: "Desks, bookshelves & cabinets" },
  { slug: "decor", label: "Home Decor", description: "Mirrors, wall panels, sculptures & accents" },
  { slug: "outdoor", label: "Outdoor", description: "Garden furniture & patio sets" },
] as const;

export const FURNITURE_TYPES = [
  { value: "sofa", label: "Sofa & Seating" },
  { value: "bed", label: "Bed & Headboard" },
  { value: "dining-table", label: "Dining Table" },
  { value: "cabinet", label: "Cabinet & Storage" },
  { value: "desk", label: "Desk & Study" },
  { value: "coffee-table", label: "Coffee Table" },
  { value: "bookshelf", label: "Bookshelf" },
  { value: "mirror-frame", label: "Mirror Frame" },
  { value: "wall-panel", label: "Wall Panel" },
  { value: "temple", label: "Temple / Mandir" },
  { value: "partition", label: "Room Partition" },
  { value: "other", label: "Other / Custom Piece" },
] as const;

export const STYLES = [
  {
    value: "royal",
    label: "Royal Heritage",
    description: "Ornate carvings, Mughal-inspired patterns, grand proportions",
  },
  {
    value: "minimal",
    label: "Contemporary Minimal",
    description: "Clean lines, subtle texture, modern elegance",
  },
  {
    value: "fusion",
    label: "Fusion",
    description: "Traditional craft meets modern design sensibility",
  },
] as const;

export const WOOD_TYPES = [
  { value: "sheesham", label: "Sheesham (Indian Rosewood)", description: "Rich grain, exceptional durability" },
  { value: "teak", label: "Teak", description: "Golden tone, weather-resistant, timeless" },
  { value: "walnut", label: "Walnut", description: "Dark, refined, naturally luxurious" },
  { value: "mango", label: "Mango Wood", description: "Unique grain patterns, sustainable choice" },
  { value: "deodar", label: "Deodar Cedar", description: "Aromatic, light-toned, Himalayan heritage" },
] as const;

export const BUDGET_RANGES = [
  { value: "under-25k", label: "Under ₹25,000" },
  { value: "25k-50k", label: "₹25,000 – ₹50,000" },
  { value: "50k-1l", label: "₹50,000 – ₹1,00,000" },
  { value: "1l-3l", label: "₹1,00,000 – ₹3,00,000" },
  { value: "3l-5l", label: "₹3,00,000 – ₹5,00,000" },
  { value: "above-5l", label: "Above ₹5,00,000" },
] as const;

export const REQUEST_STATUSES = [
  { value: "new", label: "New", color: "bg-blue-500" },
  { value: "in_discussion", label: "In Discussion", color: "bg-yellow-500" },
  { value: "quoted", label: "Quoted", color: "bg-green-500" },
  { value: "closed", label: "Closed", color: "bg-gray-500" },
] as const;
```

- [ ] **Step 2: Create WhatsApp utility**

Create `src/lib/whatsapp.ts`:

```ts
import { WHATSAPP_NUMBER } from "./constants";

interface ProductInquiry {
  type: "product";
  productName: string;
  productCategory: string;
}

interface CustomInquiry {
  type: "custom";
  furnitureType: string;
  style: string;
  woodType: string;
  budget: string;
  description?: string;
  name: string;
}

interface GeneralInquiry {
  type: "general";
}

type InquiryContext = ProductInquiry | CustomInquiry | GeneralInquiry;

export function buildWhatsAppUrl(context: InquiryContext): string {
  let message: string;

  switch (context.type) {
    case "product":
      message = [
        `Hello HYS,`,
        ``,
        `I'm interested in: *${context.productName}*`,
        `Category: ${context.productCategory}`,
        ``,
        `I'd love to learn more about availability, customization options, and pricing.`,
        ``,
        `Looking forward to hearing from you.`,
      ].join("\n");
      break;

    case "custom":
      message = [
        `Hello HYS,`,
        ``,
        `I'd like to discuss a custom furniture piece:`,
        ``,
        `• *Type:* ${context.furnitureType}`,
        `• *Style:* ${context.style}`,
        `• *Wood:* ${context.woodType}`,
        `• *Budget:* ${context.budget}`,
        context.description ? `• *Vision:* ${context.description}` : "",
        ``,
        `Submitted by: ${context.name}`,
        ``,
        `Please connect me with a design consultant.`,
      ]
        .filter(Boolean)
        .join("\n");
      break;

    case "general":
      message = [
        `Hello HYS,`,
        ``,
        `I'm interested in your handcrafted furniture collection.`,
        `I'd love to discuss my requirements with your team.`,
      ].join("\n");
      break;
  }

  const encoded = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}
```

- [ ] **Step 3: Create utility helpers**

Create `src/lib/utils.ts`:

```ts
import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function getImageUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/images/${path}`;
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
```

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: add constants, WhatsApp utility, and helpers"
```

---

## Task 4: Base UI Components

**Files:**
- Create: `src/components/ui/button.tsx`, `src/components/ui/input.tsx`, `src/components/ui/select.tsx`, `src/components/ui/textarea.tsx`, `src/components/ui/badge.tsx`, `src/components/ui/file-upload.tsx`, `src/components/ui/image-zoom.tsx`

- [ ] **Step 1: Create Button component**

Create `src/components/ui/button.tsx`:

```tsx
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-medium tracking-wide uppercase transition-all duration-500",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          {
            "bg-gold text-obsidian hover:bg-gold-light active:bg-gold-dark":
              variant === "primary",
            "bg-obsidian text-ivory hover:bg-charcoal":
              variant === "secondary",
            "border border-gold text-gold hover:bg-gold hover:text-obsidian":
              variant === "outline",
            "text-gold hover:text-gold-light bg-transparent":
              variant === "ghost",
          },
          {
            "text-xs px-4 py-2": size === "sm",
            "text-sm px-6 py-3": size === "md",
            "text-base px-8 py-4": size === "lg",
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export { Button };
```

- [ ] **Step 2: Create Input component**

Create `src/components/ui/input.tsx`:

```tsx
import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label htmlFor={id} className="block text-sm tracking-wide uppercase text-ash">
            {label}
          </label>
        )}
        <input
          id={id}
          ref={ref}
          className={cn(
            "w-full bg-transparent border-b border-silver/30 pb-3 pt-1",
            "text-obsidian placeholder:text-silver/50",
            "focus:border-gold focus:outline-none transition-colors duration-300",
            error && "border-rosewood",
            className
          )}
          {...props}
        />
        {error && <p className="text-sm text-rosewood">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
export { Input };
```

- [ ] **Step 3: Create Select component**

Create `src/components/ui/select.tsx`:

```tsx
import { cn } from "@/lib/utils";
import { SelectHTMLAttributes, forwardRef } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: readonly { value: string; label: string }[];
  placeholder?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, options, placeholder, id, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label htmlFor={id} className="block text-sm tracking-wide uppercase text-ash">
            {label}
          </label>
        )}
        <select
          id={id}
          ref={ref}
          className={cn(
            "w-full bg-transparent border-b border-silver/30 pb-3 pt-1",
            "text-obsidian focus:border-gold focus:outline-none transition-colors duration-300",
            "appearance-none cursor-pointer",
            error && "border-rosewood",
            className
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="text-sm text-rosewood">{error}</p>}
      </div>
    );
  }
);

Select.displayName = "Select";
export { Select };
```

- [ ] **Step 4: Create Textarea component**

Create `src/components/ui/textarea.tsx`:

```tsx
import { cn } from "@/lib/utils";
import { TextareaHTMLAttributes, forwardRef } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label htmlFor={id} className="block text-sm tracking-wide uppercase text-ash">
            {label}
          </label>
        )}
        <textarea
          id={id}
          ref={ref}
          className={cn(
            "w-full bg-transparent border-b border-silver/30 pb-3 pt-1",
            "text-obsidian placeholder:text-silver/50 resize-none",
            "focus:border-gold focus:outline-none transition-colors duration-300",
            error && "border-rosewood",
            className
          )}
          rows={4}
          {...props}
        />
        {error && <p className="text-sm text-rosewood">{error}</p>}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
export { Textarea };
```

- [ ] **Step 5: Create Badge component**

Create `src/components/ui/badge.tsx`:

```tsx
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "gold" | "success" | "warning" | "info";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-xs font-medium tracking-wider uppercase rounded-full",
        {
          "bg-charcoal/10 text-charcoal": variant === "default",
          "bg-gold/10 text-gold-dark": variant === "gold",
          "bg-green-50 text-green-700": variant === "success",
          "bg-yellow-50 text-yellow-700": variant === "warning",
          "bg-blue-50 text-blue-700": variant === "info",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
```

- [ ] **Step 6: Create FileUpload component**

Create `src/components/ui/file-upload.tsx`:

```tsx
"use client";

import { cn } from "@/lib/utils";
import { Upload, X } from "lucide-react";
import { useCallback, useState } from "react";

interface FileUploadProps {
  onFileSelect: (file: File | null) => void;
  accept?: string;
  maxSizeMB?: number;
  label?: string;
}

export function FileUpload({
  onFileSelect,
  accept = "image/*",
  maxSizeMB = 10,
  label = "Upload an image",
}: FileUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(
    (file: File) => {
      setError(null);
      if (file.size > maxSizeMB * 1024 * 1024) {
        setError(`File must be under ${maxSizeMB}MB`);
        return;
      }
      const url = URL.createObjectURL(file);
      setPreview(url);
      onFileSelect(file);
    },
    [maxSizeMB, onFileSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const clear = useCallback(() => {
    setPreview(null);
    setError(null);
    onFileSelect(null);
  }, [onFileSelect]);

  return (
    <div className="space-y-2">
      <label className="block text-sm tracking-wide uppercase text-ash">{label}</label>

      {preview ? (
        <div className="relative group">
          <img
            src={preview}
            alt="Upload preview"
            className="w-full h-48 object-cover rounded-lg"
          />
          <button
            type="button"
            onClick={clear}
            className="absolute top-2 right-2 bg-obsidian/70 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          className={cn(
            "border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors duration-300",
            dragActive ? "border-gold bg-gold/5" : "border-silver/30 hover:border-gold/50"
          )}
        >
          <input
            type="file"
            accept={accept}
            onChange={handleChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            style={{ position: "absolute" }}
          />
          <div className="relative pointer-events-none">
            <Upload className="w-8 h-8 mx-auto mb-3 text-silver" />
            <p className="text-sm text-ash">
              Drag & drop or <span className="text-gold">browse</span>
            </p>
            <p className="text-xs text-silver mt-1">PNG, JPG up to {maxSizeMB}MB</p>
          </div>
        </div>
      )}

      {error && <p className="text-sm text-rosewood">{error}</p>}
    </div>
  );
}
```

- [ ] **Step 7: Create ImageZoom component**

Create `src/components/ui/image-zoom.tsx`:

```tsx
"use client";

import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { useState } from "react";

interface ImageZoomProps {
  src: string;
  alt: string;
  className?: string;
}

export function ImageZoom({ src, alt, className }: ImageZoomProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <img
        src={src}
        alt={alt}
        className={cn("cursor-zoom-in", className)}
        onClick={() => setIsOpen(true)}
      />

      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-obsidian/95 flex items-center justify-center p-4 animate-fade-in-slow"
          onClick={() => setIsOpen(false)}
        >
          <button
            className="absolute top-6 right-6 text-ivory/70 hover:text-ivory transition-colors"
            onClick={() => setIsOpen(false)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={src}
            alt={alt}
            className="max-w-full max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
```

- [ ] **Step 8: Commit**

```bash
git add -A && git commit -m "feat: add luxury UI component library"
```

---

## Task 5: Layout Components (Header + Footer)

**Files:**
- Create: `src/components/layout/header.tsx`, `src/components/layout/footer.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Create Header**

Create `src/components/layout/header.tsx`:

```tsx
"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/collections/living-room", label: "Collections" },
  { href: "/custom", label: "Custom Design" },
  { href: "/our-craft", label: "Our Craft" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-700",
        scrolled
          ? "bg-obsidian/95 backdrop-blur-md py-4"
          : "bg-transparent py-6"
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group">
          <span className="font-heading text-2xl text-ivory tracking-wider">
            HYS
          </span>
          <span className="hidden sm:inline text-ivory/40 text-xs tracking-[0.25em] uppercase ml-3">
            Woodcarved Luxury
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-ivory/70 text-sm tracking-[0.15em] uppercase hover:text-gold transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/custom"
            className="text-sm tracking-[0.15em] uppercase border border-gold/50 text-gold px-5 py-2 hover:bg-gold hover:text-obsidian transition-all duration-500"
          >
            Start Your Design
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-ivory"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-obsidian/98 backdrop-blur-xl animate-fade-in">
          <div className="px-6 py-8 space-y-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-ivory/80 text-lg tracking-wide hover:text-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/custom"
              onClick={() => setMobileOpen(false)}
              className="block text-center text-sm tracking-[0.15em] uppercase border border-gold/50 text-gold px-5 py-3 hover:bg-gold hover:text-obsidian transition-all duration-500"
            >
              Start Your Design
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
```

- [ ] **Step 2: Create Footer**

Create `src/components/layout/footer.tsx`:

```tsx
import Link from "next/link";
import { CATEGORIES, SITE_NAME } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl({ type: "general" });

  return (
    <footer className="bg-obsidian text-ivory/60">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-heading text-3xl text-ivory mb-4">HYS</h3>
            <p className="text-sm leading-relaxed">
              Master-crafted furniture from the woodcarving capital of India.
              Each piece tells a story of heritage, artistry, and timeless luxury.
            </p>
          </div>

          {/* Collections */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-6">
              Collections
            </h4>
            <ul className="space-y-3">
              {CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/collections/${cat.slug}`}
                    className="text-sm hover:text-ivory transition-colors duration-300"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-6">
              Experience
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/custom" className="text-sm hover:text-ivory transition-colors duration-300">
                  Custom Design
                </Link>
              </li>
              <li>
                <Link href="/our-craft" className="text-sm hover:text-ivory transition-colors duration-300">
                  Our Craft
                </Link>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-ivory transition-colors duration-300"
                >
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-6">
              Atelier
            </h4>
            <address className="text-sm not-italic leading-relaxed">
              Saharanpur, Uttar Pradesh<br />
              India
            </address>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 text-sm tracking-[0.15em] uppercase border border-gold/40 text-gold px-5 py-2 hover:bg-gold hover:text-obsidian transition-all duration-500"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-ivory/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-ivory/30">
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <p className="text-xs text-ivory/20">
            Handcrafted with pride in Saharanpur, India
          </p>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 3: Update root layout to include Header + Footer on public pages**

We need a layout for public pages that includes the header and footer. Create `src/app/(public)/layout.tsx`:

```tsx
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
```

Move the homepage into the public route group. Move `src/app/page.tsx` to `src/app/(public)/page.tsx`. Then move collections, product, custom, and our-craft route dirs under `(public)/` as well (they'll be created in later tasks).

- [ ] **Step 4: Commit**

```bash
git add -A && git commit -m "feat: add header and footer with luxury styling"
```

---

## Task 6: Cinematic Homepage

**Files:**
- Create: `src/components/home/hero.tsx`, `src/components/home/featured-collections.tsx`, `src/components/home/craftsmanship-section.tsx`, `src/components/home/cta-section.tsx`
- Modify: `src/app/(public)/page.tsx`

- [ ] **Step 1: Create Hero section**

Create `src/components/home/hero.tsx`:

```tsx
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-obsidian">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: "url('/images/hero.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-transparent to-obsidian" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <p className="text-gold text-xs tracking-[0.4em] uppercase mb-8 animate-fade-in">
          Saharanpur&apos;s Finest Woodcraft
        </p>
        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-ivory leading-[1.1] mb-8 animate-fade-in animate-delay-1">
          The Art of Living,
          <br />
          <span className="text-gold">Carved in Wood</span>
        </h1>
        <p className="text-ivory/50 text-lg sm:text-xl max-w-2xl mx-auto mb-12 animate-fade-in animate-delay-2">
          Bespoke furniture handcrafted by master artisans for the world&apos;s
          most discerning homes
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in animate-delay-3">
          <Link
            href="/collections/living-room"
            className="text-sm tracking-[0.2em] uppercase bg-gold text-obsidian px-8 py-4 hover:bg-gold-light transition-all duration-500"
          >
            Explore Collections
          </Link>
          <Link
            href="/custom"
            className="text-sm tracking-[0.2em] uppercase border border-ivory/30 text-ivory px-8 py-4 hover:border-gold hover:text-gold transition-all duration-500"
          >
            Design Your Own
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animate-delay-4">
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-gold/50" />
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create Featured Collections section**

Create `src/components/home/featured-collections.tsx`:

```tsx
import Link from "next/link";
import { CATEGORIES } from "@/lib/constants";

const FEATURED_CATEGORIES = CATEGORIES.slice(0, 4);

export function FeaturedCollections() {
  return (
    <section className="py-(--spacing-section) bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">
            Curated for You
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl text-obsidian">
            Our Collections
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_CATEGORIES.map((cat, i) => (
            <Link
              key={cat.slug}
              href={`/collections/${cat.slug}`}
              className="group relative aspect-[3/4] overflow-hidden bg-charcoal"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Placeholder gradient — replace with actual images */}
              <div className="absolute inset-0 bg-gradient-to-br from-charcoal to-graphite group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-heading text-2xl text-ivory mb-2">
                  {cat.label}
                </h3>
                <p className="text-ivory/50 text-sm">{cat.description}</p>
                <div className="mt-4 flex items-center gap-2 text-gold text-xs tracking-[0.2em] uppercase opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                  Explore
                  <span className="text-lg">&rarr;</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Create Craftsmanship section**

Create `src/components/home/craftsmanship-section.tsx`:

```tsx
import Link from "next/link";

export function CraftsmanshipSection() {
  return (
    <section className="py-(--spacing-section) bg-obsidian text-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/craft-story.jpg')",
              }}
            />
            {/* Fallback gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-walnut/60 to-obsidian/40" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-xs tracking-[0.3em] uppercase text-gold/80">
                Saharanpur, India
              </p>
            </div>
          </div>

          {/* Story */}
          <div className="lg:pl-8">
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-6">
              Heritage of Mastery
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl leading-tight mb-8">
              200 Years of
              <br />
              Woodcarving Excellence
            </h2>
            <div className="space-y-6 text-ivory/60 leading-relaxed">
              <p>
                Saharanpur — a city where wood speaks. For over two centuries,
                master craftsmen have transformed raw timber into breathtaking
                works of art, passing techniques from generation to generation.
              </p>
              <p>
                Every piece from HYS carries this legacy. Our artisans spend
                weeks, sometimes months, hand-carving intricate patterns that
                machines simply cannot replicate. Each groove, each curve, each
                detail is a testament to human skill and artistic vision.
              </p>
              <p>
                This is not mass-produced furniture. This is art you live with.
              </p>
            </div>
            <Link
              href="/our-craft"
              className="inline-block mt-10 text-sm tracking-[0.2em] uppercase border-b border-gold text-gold pb-2 hover:text-gold-light hover:border-gold-light transition-colors duration-300"
            >
              Discover Our Craft
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Create CTA section**

Create `src/components/home/cta-section.tsx`:

```tsx
import Link from "next/link";

export function CtaSection() {
  return (
    <section className="py-(--spacing-section) bg-ivory">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="text-gold text-xs tracking-[0.4em] uppercase mb-6">
          Your Vision, Our Craft
        </p>
        <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl text-obsidian leading-tight mb-8">
          Imagine Your Dream Piece.
          <br />
          <span className="text-gold">We&apos;ll Carve It.</span>
        </h2>
        <p className="text-ash text-lg max-w-2xl mx-auto mb-12">
          From a sketch on a napkin to a masterpiece in your home. Our design
          consultants will guide you through every detail.
        </p>
        <Link
          href="/custom"
          className="inline-block text-sm tracking-[0.2em] uppercase bg-obsidian text-ivory px-10 py-5 hover:bg-charcoal transition-all duration-500"
        >
          Start Your Custom Design
        </Link>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Compose Homepage**

Update `src/app/(public)/page.tsx`:

```tsx
import { Hero } from "@/components/home/hero";
import { FeaturedCollections } from "@/components/home/featured-collections";
import { CraftsmanshipSection } from "@/components/home/craftsmanship-section";
import { CtaSection } from "@/components/home/cta-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCollections />
      <CraftsmanshipSection />
      <CtaSection />
    </>
  );
}
```

- [ ] **Step 6: Add placeholder images**

Create minimal placeholder images so the site doesn't break. Use `public/images/` directory — these will be replaced with real photos later. For now, create a simple SVG or leave the CSS gradients as visual fallbacks (which we already have in the components).

```bash
# Create placeholder directory
mkdir -p public/images
```

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat: build cinematic homepage with hero, collections, craftsmanship, and CTA"
```

---

## Task 7: Product Listing & Detail Pages

**Files:**
- Create: `src/components/product/product-card.tsx`, `src/components/product/product-gallery.tsx`, `src/components/product/product-inquiry.tsx`, `src/app/(public)/collections/[category]/page.tsx`, `src/app/(public)/product/[id]/page.tsx`, `src/actions/products.ts`

- [ ] **Step 1: Create server actions for products**

Create `src/actions/products.ts`:

```ts
"use server";

import { createClient } from "@/lib/supabase/server";
import type { Product } from "@/lib/types";

export async function getProducts(category?: string): Promise<Product[]> {
  const supabase = await createClient();

  let query = supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (category) {
    query = query.eq("category", category);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(8);

  if (error) throw error;
  return data ?? [];
}

export async function getProduct(id: string): Promise<Product | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data;
}

export async function createProduct(
  product: Omit<Product, "id" | "created_at" | "updated_at">
): Promise<Product> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .insert(product)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateProduct(
  id: string,
  updates: Partial<Omit<Product, "id" | "created_at" | "updated_at">>
): Promise<Product> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteProduct(id: string): Promise<void> {
  const supabase = await createClient();

  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw error;
}
```

- [ ] **Step 2: Create ProductCard component**

Create `src/components/product/product-card.tsx`:

```tsx
import Link from "next/link";
import type { Product } from "@/lib/types";
import { getImageUrl } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const heroImage = product.images[0];

  return (
    <Link
      href={`/product/${product.id}`}
      className="group block"
    >
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-pearl mb-4">
        {heroImage ? (
          <img
            src={getImageUrl(heroImage)}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-charcoal/10 to-charcoal/5 flex items-center justify-center">
            <span className="text-silver/40 font-heading text-2xl">HYS</span>
          </div>
        )}
        <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/10 transition-colors duration-500" />
      </div>

      {/* Info */}
      <div>
        <h3 className="font-heading text-xl text-obsidian group-hover:text-gold transition-colors duration-300">
          {product.name}
        </h3>
        {product.wood_type && (
          <p className="text-sm text-silver mt-1 capitalize">{product.wood_type}</p>
        )}
      </div>
    </Link>
  );
}
```

- [ ] **Step 3: Create ProductGallery component**

Create `src/components/product/product-gallery.tsx`:

```tsx
"use client";

import { getImageUrl } from "@/lib/utils";
import { ImageZoom } from "@/components/ui/image-zoom";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className="aspect-square bg-pearl flex items-center justify-center">
        <span className="text-silver/40 font-heading text-4xl">HYS</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Main image */}
      <div className="aspect-square overflow-hidden bg-pearl">
        <ImageZoom
          src={getImageUrl(images[activeIndex])}
          alt={`${name} - Image ${activeIndex + 1}`}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={cn(
                "w-20 h-20 flex-shrink-0 overflow-hidden transition-all duration-300",
                i === activeIndex
                  ? "ring-2 ring-gold opacity-100"
                  : "opacity-50 hover:opacity-80"
              )}
            >
              <img
                src={getImageUrl(img)}
                alt={`${name} thumbnail ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 4: Create ProductInquiry component**

Create `src/components/product/product-inquiry.tsx`:

```tsx
"use client";

import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Product } from "@/lib/types";

export function ProductInquiry({ product }: { product: Product }) {
  const whatsappUrl = buildWhatsAppUrl({
    type: "product",
    productName: product.name,
    productCategory: product.category,
  });

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs tracking-[0.3em] uppercase text-gold mb-3">
          {product.category.replace("-", " ")}
        </p>
        <h1 className="font-heading text-4xl sm:text-5xl text-obsidian mb-4">
          {product.name}
        </h1>
        {product.description && (
          <p className="text-ash leading-relaxed">{product.description}</p>
        )}
      </div>

      {/* Details */}
      <div className="space-y-4 py-6 border-y border-silver/20">
        {product.wood_type && (
          <div className="flex justify-between text-sm">
            <span className="text-silver uppercase tracking-wide">Wood</span>
            <span className="text-obsidian capitalize">{product.wood_type}</span>
          </div>
        )}
        {product.dimensions && (
          <div className="flex justify-between text-sm">
            <span className="text-silver uppercase tracking-wide">Dimensions</span>
            <span className="text-obsidian">{product.dimensions}</span>
          </div>
        )}
        {product.tags.length > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-silver uppercase tracking-wide">Style</span>
            <span className="text-obsidian capitalize">{product.tags.join(", ")}</span>
          </div>
        )}
      </div>

      {/* Pricing philosophy */}
      <div>
        <p className="text-sm text-ash mb-6">
          Each piece is handcrafted to order. Pricing reflects the artisan&apos;s time,
          the quality of timber, and the complexity of carving. Request a personalized
          quote from our design team.
        </p>
      </div>

      {/* CTA */}
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
        <Button size="lg" className="w-full">
          Request a Quote on WhatsApp
        </Button>
      </a>

      <p className="text-center text-xs text-silver">
        Our consultants typically respond within 2 hours
      </p>
    </div>
  );
}
```

- [ ] **Step 5: Create Collection (category) page**

Create `src/app/(public)/collections/[category]/page.tsx`:

```tsx
import { getProducts } from "@/actions/products";
import { ProductCard } from "@/components/product/product-card";
import { CATEGORIES } from "@/lib/constants";
import { notFound } from "next/navigation";
import Link from "next/link";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.slug === category);
  if (!cat) return {};
  return {
    title: `${cat.label} Collection | HYS`,
    description: cat.description,
  };
}

export default async function CollectionPage({ params }: Props) {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.slug === category);
  if (!cat) notFound();

  const products = await getProducts(category);

  return (
    <div className="pt-32 pb-(--spacing-section)">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">
            Collection
          </p>
          <h1 className="font-heading text-5xl sm:text-6xl text-obsidian mb-4">
            {cat.label}
          </h1>
          <p className="text-ash text-lg">{cat.description}</p>
        </div>

        {/* Category Nav */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/collections/${c.slug}`}
              className={`text-xs tracking-[0.15em] uppercase px-4 py-2 border transition-all duration-300 ${
                c.slug === category
                  ? "border-gold text-gold"
                  : "border-silver/30 text-silver hover:border-gold/50 hover:text-ash"
              }`}
            >
              {c.label}
            </Link>
          ))}
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="font-heading text-2xl text-silver mb-4">
              Coming Soon
            </p>
            <p className="text-ash">
              Our artisans are crafting new pieces for this collection.
            </p>
            <Link
              href="/custom"
              className="inline-block mt-8 text-sm tracking-[0.15em] uppercase border-b border-gold text-gold pb-2 hover:text-gold-light transition-colors"
            >
              Design a Custom Piece
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 6: Create Product detail page**

Create `src/app/(public)/product/[id]/page.tsx`:

```tsx
import { getProduct } from "@/actions/products";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductInquiry } from "@/components/product/product-inquiry";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) return {};
  return {
    title: `${product.name} | HYS`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  return (
    <div className="pt-28 pb-(--spacing-section)">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Gallery */}
          <ProductGallery images={product.images} name={product.name} />

          {/* Details + Inquiry */}
          <div className="lg:pt-8">
            <ProductInquiry product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat: add product listing, detail pages, and WhatsApp inquiry"
```

---

## Task 8: Custom Furniture Configurator (Flagship Feature)

**Files:**
- Create: All files under `src/components/custom/`, `src/app/(public)/custom/page.tsx`, `src/actions/custom-requests.ts`, `src/actions/upload.ts`

- [ ] **Step 1: Create server actions for custom requests and uploads**

Create `src/actions/custom-requests.ts`:

```ts
"use server";

import { createClient } from "@/lib/supabase/server";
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
```

Create `src/actions/upload.ts`:

```ts
"use server";

import { createClient } from "@/lib/supabase/server";

export async function uploadImage(formData: FormData): Promise<string> {
  const supabase = await createClient();
  const file = formData.get("file") as File;

  if (!file) throw new Error("No file provided");

  const ext = file.name.split(".").pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const path = `custom-requests/${fileName}`;

  const { error } = await supabase.storage
    .from("images")
    .upload(path, file);

  if (error) throw error;
  return path;
}
```

- [ ] **Step 2: Create Configurator orchestrator**

Create `src/components/custom/configurator.tsx`:

```tsx
"use client";

import { useState } from "react";
import { StepFurnitureType } from "./step-furniture-type";
import { StepStyle } from "./step-style";
import { StepWood } from "./step-wood";
import { StepBudget } from "./step-budget";
import { StepUpload } from "./step-upload";
import { StepDescription } from "./step-description";
import { StepContact } from "./step-contact";
import type { CustomFormData } from "@/lib/types";
import { cn } from "@/lib/utils";

const STEPS = [
  "Furniture Type",
  "Style",
  "Wood",
  "Budget",
  "Inspiration",
  "Vision",
  "Contact",
] as const;

const INITIAL_DATA: CustomFormData = {
  furnitureType: "",
  style: "",
  woodType: "",
  budget: "",
  description: "",
  imageFile: null,
  name: "",
  phone: "",
  city: "",
};

export function Configurator() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<CustomFormData>(INITIAL_DATA);

  const update = (fields: Partial<CustomFormData>) => {
    setData((prev) => ({ ...prev, ...fields }));
  };

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress */}
      <div className="mb-16">
        <div className="flex items-center justify-between mb-4">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center">
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-500",
                  i < step
                    ? "bg-gold text-obsidian"
                    : i === step
                    ? "border-2 border-gold text-gold"
                    : "border border-silver/30 text-silver"
                )}
              >
                {i < step ? "✓" : i + 1}
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={cn(
                    "hidden sm:block w-12 lg:w-20 h-px mx-2 transition-colors duration-500",
                    i < step ? "bg-gold" : "bg-silver/20"
                  )}
                />
              )}
            </div>
          ))}
        </div>
        <p className="text-center text-xs tracking-[0.2em] uppercase text-ash">
          Step {step + 1} of {STEPS.length} — {STEPS[step]}
        </p>
      </div>

      {/* Step Content */}
      <div className="min-h-[400px]">
        {step === 0 && (
          <StepFurnitureType
            value={data.furnitureType}
            onChange={(v) => update({ furnitureType: v })}
            onNext={next}
          />
        )}
        {step === 1 && (
          <StepStyle
            value={data.style}
            onChange={(v) => update({ style: v })}
            onNext={next}
            onBack={back}
          />
        )}
        {step === 2 && (
          <StepWood
            value={data.woodType}
            onChange={(v) => update({ woodType: v })}
            onNext={next}
            onBack={back}
          />
        )}
        {step === 3 && (
          <StepBudget
            value={data.budget}
            onChange={(v) => update({ budget: v })}
            onNext={next}
            onBack={back}
          />
        )}
        {step === 4 && (
          <StepUpload
            value={data.imageFile}
            onChange={(f) => update({ imageFile: f })}
            onNext={next}
            onBack={back}
          />
        )}
        {step === 5 && (
          <StepDescription
            value={data.description}
            onChange={(v) => update({ description: v })}
            onNext={next}
            onBack={back}
          />
        )}
        {step === 6 && (
          <StepContact data={data} onUpdate={update} onBack={back} />
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Create Step 1 — Furniture Type**

Create `src/components/custom/step-furniture-type.tsx`:

```tsx
"use client";

import { FURNITURE_TYPES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onNext: () => void;
}

export function StepFurnitureType({ value, onChange, onNext }: Props) {
  return (
    <div>
      <h2 className="font-heading text-3xl sm:text-4xl text-obsidian text-center mb-4">
        What are you looking for?
      </h2>
      <p className="text-ash text-center mb-12">
        Select the type of furniture you&apos;d like us to craft for you
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {FURNITURE_TYPES.map((ft) => (
          <button
            key={ft.value}
            onClick={() => {
              onChange(ft.value);
              setTimeout(onNext, 300);
            }}
            className={cn(
              "p-6 border text-center transition-all duration-300 hover:border-gold",
              value === ft.value
                ? "border-gold bg-gold/5 text-obsidian"
                : "border-silver/20 text-ash"
            )}
          >
            <span className="text-sm font-medium">{ft.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Create Step 2 — Style**

Create `src/components/custom/step-style.tsx`:

```tsx
"use client";

import { STYLES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepStyle({ value, onChange, onNext, onBack }: Props) {
  return (
    <div>
      <h2 className="font-heading text-3xl sm:text-4xl text-obsidian text-center mb-4">
        Choose your style
      </h2>
      <p className="text-ash text-center mb-12">
        Each style reflects a different philosophy of craft and design
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {STYLES.map((s) => (
          <button
            key={s.value}
            onClick={() => {
              onChange(s.value);
              setTimeout(onNext, 300);
            }}
            className={cn(
              "p-8 border text-left transition-all duration-300 hover:border-gold group",
              value === s.value
                ? "border-gold bg-gold/5"
                : "border-silver/20"
            )}
          >
            <h3 className="font-heading text-xl text-obsidian mb-3 group-hover:text-gold transition-colors">
              {s.label}
            </h3>
            <p className="text-sm text-ash leading-relaxed">
              {s.description}
            </p>
          </button>
        ))}
      </div>

      <div className="mt-12 flex justify-start">
        <button
          onClick={onBack}
          className="text-sm text-silver hover:text-ash transition-colors uppercase tracking-wide"
        >
          &larr; Back
        </button>
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Create Step 3 — Wood Type**

Create `src/components/custom/step-wood.tsx`:

```tsx
"use client";

import { WOOD_TYPES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepWood({ value, onChange, onNext, onBack }: Props) {
  return (
    <div>
      <h2 className="font-heading text-3xl sm:text-4xl text-obsidian text-center mb-4">
        Select your wood
      </h2>
      <p className="text-ash text-center mb-12">
        The soul of your furniture begins with the timber
      </p>

      <div className="space-y-4">
        {WOOD_TYPES.map((w) => (
          <button
            key={w.value}
            onClick={() => {
              onChange(w.value);
              setTimeout(onNext, 300);
            }}
            className={cn(
              "w-full p-6 border flex items-center justify-between transition-all duration-300 hover:border-gold group",
              value === w.value
                ? "border-gold bg-gold/5"
                : "border-silver/20"
            )}
          >
            <div className="text-left">
              <h3 className="font-heading text-lg text-obsidian group-hover:text-gold transition-colors">
                {w.label}
              </h3>
              <p className="text-sm text-ash mt-1">{w.description}</p>
            </div>
            <div
              className={cn(
                "w-5 h-5 rounded-full border-2 flex-shrink-0 ml-4 transition-all",
                value === w.value
                  ? "border-gold bg-gold"
                  : "border-silver/40"
              )}
            />
          </button>
        ))}
      </div>

      <div className="mt-12 flex justify-start">
        <button
          onClick={onBack}
          className="text-sm text-silver hover:text-ash transition-colors uppercase tracking-wide"
        >
          &larr; Back
        </button>
      </div>
    </div>
  );
}
```

- [ ] **Step 6: Create Step 4 — Budget**

Create `src/components/custom/step-budget.tsx`:

```tsx
"use client";

import { BUDGET_RANGES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepBudget({ value, onChange, onNext, onBack }: Props) {
  return (
    <div>
      <h2 className="font-heading text-3xl sm:text-4xl text-obsidian text-center mb-4">
        Your investment range
      </h2>
      <p className="text-ash text-center mb-12">
        This helps our artisans recommend the right materials and level of detail
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {BUDGET_RANGES.map((b) => (
          <button
            key={b.value}
            onClick={() => {
              onChange(b.value);
              setTimeout(onNext, 300);
            }}
            className={cn(
              "p-6 border text-center transition-all duration-300 hover:border-gold",
              value === b.value
                ? "border-gold bg-gold/5 text-obsidian"
                : "border-silver/20 text-ash"
            )}
          >
            <span className="text-base font-medium">{b.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-12 flex justify-start">
        <button
          onClick={onBack}
          className="text-sm text-silver hover:text-ash transition-colors uppercase tracking-wide"
        >
          &larr; Back
        </button>
      </div>
    </div>
  );
}
```

- [ ] **Step 7: Create Step 5 — Upload Inspiration**

Create `src/components/custom/step-upload.tsx`:

```tsx
"use client";

import { FileUpload } from "@/components/ui/file-upload";
import { Button } from "@/components/ui/button";

interface Props {
  value: File | null;
  onChange: (f: File | null) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepUpload({ value, onChange, onNext, onBack }: Props) {
  return (
    <div>
      <h2 className="font-heading text-3xl sm:text-4xl text-obsidian text-center mb-4">
        Share your inspiration
      </h2>
      <p className="text-ash text-center mb-12">
        Upload a photo that captures the look or feel you envision. This is optional.
      </p>

      <div className="max-w-md mx-auto">
        <FileUpload
          onFileSelect={onChange}
          label="Inspiration Image"
          maxSizeMB={10}
        />
      </div>

      <div className="mt-12 flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-sm text-silver hover:text-ash transition-colors uppercase tracking-wide"
        >
          &larr; Back
        </button>
        <Button onClick={onNext} variant={value ? "primary" : "outline"}>
          {value ? "Continue" : "Skip This Step"}
        </Button>
      </div>
    </div>
  );
}
```

- [ ] **Step 8: Create Step 6 — Description**

Create `src/components/custom/step-description.tsx`:

```tsx
"use client";

import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepDescription({ value, onChange, onNext, onBack }: Props) {
  return (
    <div>
      <h2 className="font-heading text-3xl sm:text-4xl text-obsidian text-center mb-4">
        Describe your vision
      </h2>
      <p className="text-ash text-center mb-12">
        Tell us about the look, the feeling, the details you imagine.
        The more you share, the closer we get to your dream.
      </p>

      <div className="max-w-lg mx-auto">
        <Textarea
          id="description"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="I envision a grand dining table with intricate floral carvings along the edges, seating eight, with a warm honey finish..."
          rows={6}
        />
      </div>

      <div className="mt-12 flex items-center justify-between">
        <button
          onClick={onBack}
          className="text-sm text-silver hover:text-ash transition-colors uppercase tracking-wide"
        >
          &larr; Back
        </button>
        <Button onClick={onNext} variant={value.trim() ? "primary" : "outline"}>
          {value.trim() ? "Continue" : "Skip This Step"}
        </Button>
      </div>
    </div>
  );
}
```

- [ ] **Step 9: Create Step 7 — Contact + Submit**

Create `src/components/custom/step-contact.tsx`:

```tsx
"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { submitCustomRequest } from "@/actions/custom-requests";
import { uploadImage } from "@/actions/upload";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  FURNITURE_TYPES,
  STYLES,
  WOOD_TYPES,
  BUDGET_RANGES,
} from "@/lib/constants";
import type { CustomFormData } from "@/lib/types";

interface Props {
  data: CustomFormData;
  onUpdate: (fields: Partial<CustomFormData>) => void;
  onBack: () => void;
}

function getLabel(
  list: readonly { value: string; label: string }[],
  value: string
): string {
  return list.find((i) => i.value === value)?.label ?? value;
}

export function StepContact({ data, onUpdate, onBack }: Props) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = data.name.trim() && data.phone.trim();

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setSubmitting(true);
    setError(null);

    try {
      let imageUrl: string | null = null;

      if (data.imageFile) {
        const formData = new FormData();
        formData.append("file", data.imageFile);
        imageUrl = await uploadImage(formData);
      }

      await submitCustomRequest({
        name: data.name,
        phone: data.phone,
        city: data.city,
        furniture_type: data.furnitureType,
        style: data.style,
        wood_type: data.woodType,
        budget: data.budget,
        description: data.description,
        image_url: imageUrl,
      });

      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again or contact us directly on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl({
    type: "custom",
    furnitureType: getLabel(FURNITURE_TYPES, data.furnitureType),
    style: getLabel(STYLES, data.style),
    woodType: getLabel(WOOD_TYPES, data.woodType),
    budget: getLabel(BUDGET_RANGES, data.budget),
    description: data.description,
    name: data.name,
  });

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-3xl text-gold">✓</span>
        </div>
        <h2 className="font-heading text-3xl text-obsidian mb-4">
          Your Vision Has Been Received
        </h2>
        <p className="text-ash max-w-md mx-auto mb-10">
          Our design consultant will review your requirements and reach out shortly.
          For an instant conversation:
        </p>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          <Button size="lg">
            Continue on WhatsApp
          </Button>
        </a>
      </div>
    );
  }

  return (
    <div>
      <h2 className="font-heading text-3xl sm:text-4xl text-obsidian text-center mb-4">
        Almost there
      </h2>
      <p className="text-ash text-center mb-12">
        Share your contact details so our design consultant can reach you
      </p>

      <div className="max-w-md mx-auto space-y-8">
        <Input
          id="name"
          label="Your Name"
          value={data.name}
          onChange={(e) => onUpdate({ name: e.target.value })}
          placeholder="e.g. Priya Sharma"
          required
        />
        <Input
          id="phone"
          label="Phone / WhatsApp Number"
          value={data.phone}
          onChange={(e) => onUpdate({ phone: e.target.value })}
          placeholder="e.g. +91 98765 43210"
          type="tel"
          required
        />
        <Input
          id="city"
          label="City (optional)"
          value={data.city}
          onChange={(e) => onUpdate({ city: e.target.value })}
          placeholder="e.g. Mumbai"
        />

        {error && (
          <p className="text-sm text-rosewood text-center">{error}</p>
        )}

        <Button
          size="lg"
          className="w-full"
          onClick={handleSubmit}
          disabled={!canSubmit || submitting}
        >
          {submitting ? "Submitting..." : "Submit & Connect on WhatsApp"}
        </Button>

        <p className="text-center text-xs text-silver">
          Your information is only used to discuss your custom furniture request
        </p>
      </div>

      <div className="mt-12 flex justify-start">
        <button
          onClick={onBack}
          className="text-sm text-silver hover:text-ash transition-colors uppercase tracking-wide"
        >
          &larr; Back
        </button>
      </div>
    </div>
  );
}
```

- [ ] **Step 10: Create the Custom page**

Create `src/app/(public)/custom/page.tsx`:

```tsx
import { Configurator } from "@/components/custom/configurator";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design Your Custom Furniture | HYS",
  description:
    "Create a bespoke furniture piece crafted to your exact vision by master Saharanpur woodcarvers.",
};

export default function CustomPage() {
  return (
    <div className="pt-32 pb-(--spacing-section)">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">
            Bespoke Experience
          </p>
          <h1 className="font-heading text-5xl sm:text-6xl text-obsidian mb-6">
            Design Your Masterpiece
          </h1>
          <p className="text-ash text-lg max-w-2xl mx-auto">
            Tell us what you envision. Our master craftsmen will bring it to
            life, carved from the finest timber with generations of expertise.
          </p>
        </div>

        <Configurator />
      </div>
    </div>
  );
}
```

- [ ] **Step 11: Commit**

```bash
git add -A && git commit -m "feat: build multi-step custom furniture configurator with WhatsApp integration"
```

---

## Task 9: Our Craft Page

**Files:**
- Create: `src/app/(public)/our-craft/page.tsx`

- [ ] **Step 1: Create Our Craft page**

Create `src/app/(public)/our-craft/page.tsx`:

```tsx
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Craft | HYS — Saharanpur Woodcarving Heritage",
  description:
    "Discover the 200-year legacy of Saharanpur woodcarving and the master artisans behind every HYS piece.",
};

export default function OurCraftPage() {
  return (
    <div className="pt-28">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-obsidian">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: "url('/images/craft-story.jpg')" }}
          />
        </div>
        <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-6">
            Saharanpur, India
          </p>
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl text-ivory leading-tight">
            The Hands Behind
            <br />
            the Art
          </h1>
        </div>
      </section>

      {/* Story sections */}
      <section className="py-(--spacing-section) bg-ivory">
        <div className="max-w-4xl mx-auto px-6 space-y-20">
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl text-obsidian mb-8">
              A Legacy Carved in Time
            </h2>
            <div className="space-y-6 text-ash leading-relaxed text-lg">
              <p>
                Saharanpur, nestled in the foothills of the Shivalik range, has been
                the epicenter of Indian woodcarving for over two centuries. What began
                as a tradition patronized by Mughal courts has evolved into one of
                India&apos;s most celebrated craft traditions.
              </p>
              <p>
                At HYS, we work with families who have been carving wood for five,
                sometimes six generations. Each artisan brings not just skill, but a
                deep understanding of wood — its grain, its temperament, its
                potential for beauty.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-3xl sm:text-4xl text-obsidian mb-8">
              The Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                {
                  title: "Selection",
                  desc: "Every piece begins with carefully selected timber — seasoned, inspected, and chosen for its unique character.",
                },
                {
                  title: "Carving",
                  desc: "Master artisans translate design into wood using traditional hand tools, spending weeks on intricate details.",
                },
                {
                  title: "Finishing",
                  desc: "Multiple rounds of sanding, polishing, and finishing bring out the wood's natural beauty and ensure lasting quality.",
                },
              ].map((item) => (
                <div key={item.title} className="border-t border-gold/30 pt-6">
                  <h3 className="font-heading text-xl text-obsidian mb-3">
                    {item.title}
                  </h3>
                  <p className="text-ash text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center py-16 border-y border-silver/20">
            <h2 className="font-heading text-3xl sm:text-4xl text-obsidian mb-6">
              Ready to create something extraordinary?
            </h2>
            <Link
              href="/custom"
              className="inline-block text-sm tracking-[0.2em] uppercase bg-obsidian text-ivory px-10 py-5 hover:bg-charcoal transition-all duration-500"
            >
              Start Your Custom Design
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add -A && git commit -m "feat: add Our Craft storytelling page"
```

---

## Task 10: Admin Authentication & Layout

**Files:**
- Create: `src/app/admin/login/page.tsx`, `src/app/admin/layout.tsx`, `src/app/admin/page.tsx`, `src/components/layout/admin-sidebar.tsx`, `src/actions/auth.ts`

- [ ] **Step 1: Create auth action**

Create `src/actions/auth.ts`:

```ts
"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function signIn(formData: FormData) {
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  });

  if (error) {
    return { error: error.message };
  }

  redirect("/admin");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
```

- [ ] **Step 2: Create Admin login page**

Create `src/app/admin/login/page.tsx`:

```tsx
"use client";

import { useState } from "react";
import { signIn } from "@/actions/auth";
import { Button } from "@/components/ui/button";

export default function AdminLoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const result = await signIn(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-12">
          <h1 className="font-heading text-4xl text-ivory mb-2">HYS</h1>
          <p className="text-silver text-sm tracking-[0.2em] uppercase">
            Admin Panel
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs tracking-wide uppercase text-silver mb-2">
              Email
            </label>
            <input
              name="email"
              type="email"
              required
              className="w-full bg-charcoal border border-graphite text-ivory px-4 py-3 focus:border-gold focus:outline-none transition-colors"
              placeholder="admin@hys.com"
            />
          </div>
          <div>
            <label className="block text-xs tracking-wide uppercase text-silver mb-2">
              Password
            </label>
            <input
              name="password"
              type="password"
              required
              className="w-full bg-charcoal border border-graphite text-ivory px-4 py-3 focus:border-gold focus:outline-none transition-colors"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-sm text-red-400 text-center">{error}</p>
          )}

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Create Admin sidebar**

Create `src/components/layout/admin-sidebar.tsx`:

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { signOut } from "@/actions/auth";
import { LayoutDashboard, Package, MessageSquare, LogOut, ExternalLink } from "lucide-react";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/inquiries", label: "Inquiries", icon: MessageSquare },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-obsidian min-h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-graphite">
        <Link href="/admin">
          <span className="font-heading text-2xl text-ivory">HYS</span>
          <span className="text-xs text-gold ml-2 tracking-wider uppercase">Admin</span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded text-sm transition-colors",
                isActive
                  ? "bg-gold/10 text-gold"
                  : "text-silver hover:text-ivory hover:bg-charcoal"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-graphite space-y-1">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-4 py-3 text-sm text-silver hover:text-ivory transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          View Site
        </Link>
        <form action={signOut}>
          <button
            type="submit"
            className="flex items-center gap-3 px-4 py-3 text-sm text-silver hover:text-red-400 transition-colors w-full"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </form>
      </div>
    </aside>
  );
}
```

- [ ] **Step 4: Create Admin layout**

Create `src/app/admin/layout.tsx`:

```tsx
import { AdminSidebar } from "@/components/layout/admin-sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-ivory">
      <AdminSidebar />
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
```

Note: The login page should not include the sidebar. Since `/admin/login` falls under the admin layout, we need the login page to have its own non-nested layout. To handle this, the admin `layout.tsx` should check auth state and conditionally render the sidebar, OR we restructure routes. The simplest approach: move login outside the admin route group.

Move `src/app/admin/login/page.tsx` to `src/app/(auth)/admin/login/page.tsx` with its own minimal layout, OR make the admin layout conditionally render:

Replace `src/app/admin/layout.tsx` with:

```tsx
import { createClient } from "@/lib/supabase/server";
import { AdminSidebar } from "@/components/layout/admin-sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  // Login page renders without sidebar
  if (!user) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-ivory">
      <AdminSidebar />
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
```

- [ ] **Step 5: Create Admin dashboard**

Create `src/app/admin/page.tsx`:

```tsx
import { getCustomRequests } from "@/actions/custom-requests";
import { getProducts } from "@/actions/products";
import { Package, MessageSquare, AlertCircle, TrendingUp } from "lucide-react";
import Link from "next/link";

export default async function AdminDashboard() {
  const [products, requests] = await Promise.all([
    getProducts(),
    getCustomRequests(),
  ]);

  const newRequests = requests.filter((r) => r.status === "new");

  const stats = [
    {
      label: "Total Products",
      value: products.length,
      icon: Package,
      href: "/admin/products",
    },
    {
      label: "Total Inquiries",
      value: requests.length,
      icon: MessageSquare,
      href: "/admin/inquiries",
    },
    {
      label: "New Inquiries",
      value: newRequests.length,
      icon: AlertCircle,
      href: "/admin/inquiries",
      highlight: newRequests.length > 0,
    },
    {
      label: "Featured Products",
      value: products.filter((p) => p.is_featured).length,
      icon: TrendingUp,
      href: "/admin/products",
    },
  ];

  return (
    <div>
      <h1 className="font-heading text-3xl text-obsidian mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="bg-white border border-silver/10 p-6 hover:border-gold/30 transition-colors"
          >
            <div className="flex items-center justify-between mb-4">
              <stat.icon className="w-5 h-5 text-silver" />
              {stat.highlight && (
                <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              )}
            </div>
            <p className="text-3xl font-heading text-obsidian">{stat.value}</p>
            <p className="text-sm text-silver mt-1">{stat.label}</p>
          </Link>
        ))}
      </div>

      {/* Recent inquiries */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading text-xl text-obsidian">Recent Inquiries</h2>
          <Link
            href="/admin/inquiries"
            className="text-sm text-gold hover:text-gold-light transition-colors"
          >
            View All &rarr;
          </Link>
        </div>

        <div className="bg-white border border-silver/10 overflow-hidden">
          {requests.slice(0, 5).map((req) => (
            <Link
              key={req.id}
              href={`/admin/inquiries/${req.id}`}
              className="flex items-center justify-between p-4 border-b border-silver/10 last:border-0 hover:bg-pearl/50 transition-colors"
            >
              <div>
                <p className="font-medium text-obsidian">{req.name}</p>
                <p className="text-sm text-silver capitalize">
                  {req.furniture_type.replace("-", " ")} &middot; {req.style}
                </p>
              </div>
              <span className="text-xs uppercase tracking-wider text-silver">
                {req.status.replace("_", " ")}
              </span>
            </Link>
          ))}
          {requests.length === 0 && (
            <p className="p-8 text-center text-silver">No inquiries yet</p>
          )}
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: add admin authentication, sidebar, and dashboard"
```

---

## Task 11: Admin Product Management

**Files:**
- Create: `src/app/admin/products/page.tsx`, `src/app/admin/products/[id]/page.tsx`

- [ ] **Step 1: Create products list page**

Create `src/app/admin/products/page.tsx`:

```tsx
import { getProducts } from "@/actions/products";
import { getImageUrl } from "@/lib/utils";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading text-3xl text-obsidian">Products</h1>
        <Link href="/admin/products/new">
          <Button size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </Button>
        </Link>
      </div>

      <div className="bg-white border border-silver/10 overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-[80px_1fr_150px_100px_100px] gap-4 p-4 border-b border-silver/10 text-xs uppercase tracking-wider text-silver">
          <span>Image</span>
          <span>Product</span>
          <span>Category</span>
          <span>Featured</span>
          <span>Date</span>
        </div>

        {/* Rows */}
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/admin/products/${product.id}`}
            className="grid grid-cols-[80px_1fr_150px_100px_100px] gap-4 p-4 items-center border-b border-silver/10 last:border-0 hover:bg-pearl/50 transition-colors"
          >
            <div className="w-16 h-16 bg-pearl overflow-hidden">
              {product.images[0] ? (
                <img
                  src={getImageUrl(product.images[0])}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-silver/30 text-xs">
                  HYS
                </div>
              )}
            </div>
            <div>
              <p className="font-medium text-obsidian">{product.name}</p>
              <p className="text-sm text-silver truncate max-w-xs">
                {product.description}
              </p>
            </div>
            <span className="text-sm text-ash capitalize">
              {product.category.replace("-", " ")}
            </span>
            <span className="text-sm">
              {product.is_featured ? (
                <span className="text-gold">★ Featured</span>
              ) : (
                <span className="text-silver">—</span>
              )}
            </span>
            <span className="text-sm text-silver">
              {formatDate(product.created_at)}
            </span>
          </Link>
        ))}

        {products.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-silver mb-4">No products yet</p>
            <Link href="/admin/products/new">
              <Button size="sm" variant="outline">
                Add Your First Product
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Create product edit/create page**

Create `src/app/admin/products/[id]/page.tsx`:

```tsx
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { CATEGORIES, WOOD_TYPES } from "@/lib/constants";
import {
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from "@/actions/products";
import { uploadImage } from "@/actions/upload";
import { getImageUrl } from "@/lib/utils";
import { Trash2, Plus, X } from "lucide-react";
import type { Product } from "@/lib/types";

export default function ProductEditPage() {
  const params = useParams();
  const router = useRouter();
  const isNew = params.id === "new";
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [woodType, setWoodType] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [tags, setTags] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    if (!isNew) {
      getProduct(params.id as string).then((p) => {
        if (p) {
          setName(p.name);
          setDescription(p.description ?? "");
          setCategory(p.category);
          setWoodType(p.wood_type ?? "");
          setDimensions(p.dimensions ?? "");
          setTags(p.tags.join(", "));
          setIsFeatured(p.is_featured);
          setImages(p.images);
        }
        setLoading(false);
      });
    }
  }, [isNew, params.id]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    const path = await uploadImage(formData);
    setImages((prev) => [...prev, path]);
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    setSaving(true);
    const data = {
      name,
      description: description || null,
      category,
      wood_type: woodType || null,
      dimensions: dimensions || null,
      tags: tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      is_featured: isFeatured,
      images,
      price_range: null,
    };

    if (isNew) {
      await createProduct(data);
    } else {
      await updateProduct(params.id as string, data);
    }
    router.push("/admin/products");
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    await deleteProduct(params.id as string);
    router.push("/admin/products");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-silver">Loading...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading text-3xl text-obsidian">
          {isNew ? "Add Product" : "Edit Product"}
        </h1>
        {!isNew && (
          <button
            onClick={handleDelete}
            className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
        )}
      </div>

      <div className="space-y-8">
        <Input
          id="name"
          label="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Royal Carved Sofa Set"
          required
        />

        <Textarea
          id="description"
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the piece, its inspiration, and craftsmanship..."
          rows={4}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          <Select
            id="category"
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={CATEGORIES.map((c) => ({ value: c.slug, label: c.label }))}
            placeholder="Select category"
          />
          <Select
            id="woodType"
            label="Wood Type"
            value={woodType}
            onChange={(e) => setWoodType(e.target.value)}
            options={WOOD_TYPES.map((w) => ({ value: w.value, label: w.label }))}
            placeholder="Select wood"
          />
        </div>

        <Input
          id="dimensions"
          label="Dimensions"
          value={dimensions}
          onChange={(e) => setDimensions(e.target.value)}
          placeholder="e.g. 220 x 90 x 85 cm"
        />

        <Input
          id="tags"
          label="Tags (comma separated)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="e.g. royal, carved, mughal"
        />

        <div className="flex items-center gap-3">
          <input
            id="featured"
            type="checkbox"
            checked={isFeatured}
            onChange={(e) => setIsFeatured(e.target.checked)}
            className="w-4 h-4 accent-gold"
          />
          <label htmlFor="featured" className="text-sm text-ash">
            Mark as Featured Product
          </label>
        </div>

        {/* Images */}
        <div className="space-y-4">
          <label className="block text-sm tracking-wide uppercase text-ash">
            Product Images
          </label>
          <div className="flex flex-wrap gap-4">
            {images.map((img, i) => (
              <div key={i} className="relative w-24 h-24 group">
                <img
                  src={getImageUrl(img)}
                  alt={`Product image ${i + 1}`}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => removeImage(i)}
                  className="absolute -top-2 -right-2 bg-obsidian text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            <label className="w-24 h-24 border-2 border-dashed border-silver/30 flex items-center justify-center cursor-pointer hover:border-gold/50 transition-colors">
              <Plus className="w-6 h-6 text-silver" />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <Button onClick={handleSave} disabled={saving || !name || !category}>
            {saving ? "Saving..." : isNew ? "Create Product" : "Save Changes"}
          </Button>
          <Button
            variant="ghost"
            onClick={() => router.push("/admin/products")}
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "feat: add admin product management (CRUD + image upload)"
```

---

## Task 12: Admin Inquiry Management

**Files:**
- Create: `src/app/admin/inquiries/page.tsx`, `src/app/admin/inquiries/[id]/page.tsx`

- [ ] **Step 1: Create inquiries list page**

Create `src/app/admin/inquiries/page.tsx`:

```tsx
"use client";

import { useEffect, useState } from "react";
import { getCustomRequests } from "@/actions/custom-requests";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { REQUEST_STATUSES } from "@/lib/constants";
import Link from "next/link";
import type { CustomRequest, RequestStatus } from "@/lib/types";

export default function AdminInquiriesPage() {
  const [requests, setRequests] = useState<CustomRequest[]>([]);
  const [filter, setFilter] = useState<RequestStatus | "all">("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCustomRequests().then((data) => {
      setRequests(data);
      setLoading(false);
    });
  }, []);

  const filtered =
    filter === "all" ? requests : requests.filter((r) => r.status === filter);

  const statusCounts = REQUEST_STATUSES.map((s) => ({
    ...s,
    count: requests.filter((r) => r.status === s.value).length,
  }));

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-silver">Loading inquiries...</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-heading text-3xl text-obsidian mb-8">Inquiries</h1>

      {/* Status filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        <button
          onClick={() => setFilter("all")}
          className={cn(
            "text-xs tracking-wider uppercase px-4 py-2 border transition-all",
            filter === "all"
              ? "border-obsidian text-obsidian"
              : "border-silver/30 text-silver hover:border-ash"
          )}
        >
          All ({requests.length})
        </button>
        {statusCounts.map((s) => (
          <button
            key={s.value}
            onClick={() => setFilter(s.value as RequestStatus)}
            className={cn(
              "text-xs tracking-wider uppercase px-4 py-2 border transition-all",
              filter === s.value
                ? "border-obsidian text-obsidian"
                : "border-silver/30 text-silver hover:border-ash"
            )}
          >
            {s.label} ({s.count})
          </button>
        ))}
      </div>

      {/* List */}
      <div className="bg-white border border-silver/10">
        {filtered.map((req) => {
          const statusConfig = REQUEST_STATUSES.find((s) => s.value === req.status);
          return (
            <Link
              key={req.id}
              href={`/admin/inquiries/${req.id}`}
              className="flex items-center justify-between p-5 border-b border-silver/10 last:border-0 hover:bg-pearl/50 transition-colors"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <p className="font-medium text-obsidian">{req.name}</p>
                  <span
                    className={cn(
                      "text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full text-white",
                      statusConfig?.color ?? "bg-gray-500"
                    )}
                  >
                    {statusConfig?.label}
                  </span>
                </div>
                <p className="text-sm text-silver capitalize">
                  {req.furniture_type.replace("-", " ")} &middot; {req.style} &middot;{" "}
                  {req.wood_type}
                </p>
              </div>
              <div className="text-right ml-4">
                <p className="text-sm text-silver">{formatDate(req.created_at)}</p>
                <p className="text-xs text-silver/60">{req.city}</p>
              </div>
            </Link>
          );
        })}

        {filtered.length === 0 && (
          <p className="p-8 text-center text-silver">No inquiries found</p>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Create inquiry detail page**

Create `src/app/admin/inquiries/[id]/page.tsx`:

```tsx
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  getCustomRequest,
  updateRequestStatus,
} from "@/actions/custom-requests";
import { REQUEST_STATUSES, FURNITURE_TYPES, STYLES, WOOD_TYPES, BUDGET_RANGES } from "@/lib/constants";
import { formatDate, getImageUrl } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Phone, MapPin, Calendar } from "lucide-react";
import type { CustomRequest, RequestStatus } from "@/lib/types";

function getLabel(
  list: readonly { value: string; label: string }[],
  value: string
): string {
  return list.find((i) => i.value === value)?.label ?? value;
}

export default function InquiryDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [request, setRequest] = useState<CustomRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    getCustomRequest(params.id as string).then((data) => {
      setRequest(data);
      setLoading(false);
    });
  }, [params.id]);

  const handleStatusChange = async (status: RequestStatus) => {
    if (!request) return;
    setUpdating(true);
    await updateRequestStatus(request.id, status);
    setRequest((prev) => (prev ? { ...prev, status } : null));
    setUpdating(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-silver">Loading...</p>
      </div>
    );
  }

  if (!request) {
    return (
      <div className="text-center py-20">
        <p className="text-silver">Inquiry not found</p>
      </div>
    );
  }

  const whatsappUrl = buildWhatsAppUrl({
    type: "custom",
    furnitureType: getLabel(FURNITURE_TYPES, request.furniture_type),
    style: getLabel(STYLES, request.style),
    woodType: getLabel(WOOD_TYPES, request.wood_type),
    budget: getLabel(BUDGET_RANGES, request.budget),
    description: request.description ?? undefined,
    name: request.name,
  });

  return (
    <div className="max-w-4xl">
      <button
        onClick={() => router.push("/admin/inquiries")}
        className="flex items-center gap-2 text-sm text-silver hover:text-ash mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Inquiries
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h1 className="font-heading text-3xl text-obsidian mb-2">
              {request.name}
            </h1>
            <div className="flex items-center gap-4 text-sm text-silver">
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5" />
                {request.phone}
              </span>
              {request.city && (
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {request.city}
                </span>
              )}
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(request.created_at)}
              </span>
            </div>
          </div>

          {/* Requirements */}
          <div className="bg-white border border-silver/10 p-6 space-y-4">
            <h2 className="font-heading text-xl text-obsidian mb-4">
              Requirements
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-silver mb-1">
                  Furniture Type
                </p>
                <p className="text-obsidian capitalize">
                  {getLabel(FURNITURE_TYPES, request.furniture_type)}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-silver mb-1">
                  Style
                </p>
                <p className="text-obsidian capitalize">
                  {getLabel(STYLES, request.style)}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-silver mb-1">
                  Wood Type
                </p>
                <p className="text-obsidian capitalize">
                  {getLabel(WOOD_TYPES, request.wood_type)}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-silver mb-1">
                  Budget
                </p>
                <p className="text-obsidian">
                  {getLabel(BUDGET_RANGES, request.budget)}
                </p>
              </div>
            </div>

            {request.description && (
              <div className="pt-4 border-t border-silver/10">
                <p className="text-xs uppercase tracking-wider text-silver mb-2">
                  Vision
                </p>
                <p className="text-ash leading-relaxed">{request.description}</p>
              </div>
            )}
          </div>

          {/* Inspiration image */}
          {request.image_url && (
            <div>
              <h2 className="font-heading text-xl text-obsidian mb-4">
                Inspiration Image
              </h2>
              <img
                src={getImageUrl(request.image_url)}
                alt="Customer inspiration"
                className="max-w-md rounded border border-silver/10"
              />
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status */}
          <div className="bg-white border border-silver/10 p-6">
            <h3 className="text-xs uppercase tracking-wider text-silver mb-4">
              Status
            </h3>
            <div className="space-y-2">
              {REQUEST_STATUSES.map((s) => (
                <button
                  key={s.value}
                  onClick={() => handleStatusChange(s.value as RequestStatus)}
                  disabled={updating}
                  className={cn(
                    "w-full text-left px-4 py-2.5 text-sm rounded transition-all",
                    request.status === s.value
                      ? "bg-obsidian text-ivory"
                      : "hover:bg-pearl text-ash"
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick actions */}
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <Button size="md" className="w-full">
              Open in WhatsApp
            </Button>
          </a>

          <a href={`tel:${request.phone}`}>
            <Button size="md" variant="outline" className="w-full mt-3">
              Call Customer
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "feat: add admin inquiry management with status pipeline"
```

---

## Task 13: Final Polish & Verification

**Files:**
- Verify: all pages render, navigation works, forms submit

- [ ] **Step 1: Create a `not-found.tsx` for the public site**

Create `src/app/(public)/not-found.tsx`:

```tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-ivory pt-28">
      <div className="text-center">
        <h1 className="font-heading text-7xl text-obsidian mb-4">404</h1>
        <p className="text-ash text-lg mb-8">This page doesn&apos;t exist</p>
        <Link
          href="/"
          className="text-sm tracking-[0.2em] uppercase border-b border-gold text-gold pb-2 hover:text-gold-light transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Update next.config.ts for image domains**

Update `next.config.ts`:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
```

- [ ] **Step 3: Run build to verify no errors**

```bash
cd D:/d2h && npm run build
```

Fix any TypeScript or build errors that arise.

- [ ] **Step 4: Final commit**

```bash
git add -A && git commit -m "feat: add 404 page, image config, and build verification"
```

---

## Summary

This plan builds the complete HYS Luxury Platform MVP:

| Task | Component | Key Deliverable |
|------|-----------|-----------------|
| 1 | Scaffolding | Next.js + Tailwind + luxury design tokens |
| 2 | Supabase | Schema, types, client (browser + server + middleware) |
| 3 | Utilities | Constants, WhatsApp builder, helpers |
| 4 | UI Library | Button, Input, Select, Textarea, Badge, FileUpload, ImageZoom |
| 5 | Layout | Header (scroll-aware, mobile menu) + Footer |
| 6 | Homepage | Hero, Collections, Craftsmanship story, CTA |
| 7 | Products | Listing, detail, gallery, inquiry → WhatsApp |
| 8 | Configurator | 7-step premium form → Supabase + WhatsApp |
| 9 | Our Craft | Storytelling page for Saharanpur heritage |
| 10 | Admin Auth | Login, session middleware, sidebar, dashboard |
| 11 | Admin Products | CRUD + image upload |
| 12 | Admin Inquiries | Pipeline view + status management + WhatsApp |
| 13 | Polish | 404, image config, build verification |
