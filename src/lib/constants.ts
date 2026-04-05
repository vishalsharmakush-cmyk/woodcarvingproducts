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
