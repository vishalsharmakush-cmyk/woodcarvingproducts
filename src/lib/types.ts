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
