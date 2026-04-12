"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { CATEGORIES, WOOD_TYPES } from "@/lib/constants";
import {
  adminGetProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from "@/actions/products";
import { submitProductChange } from "@/actions/vendor";
import { uploadProductImage } from "@/actions/upload";
import { getImageUrl } from "@/lib/utils";
import { Trash2, X, Send } from "lucide-react";
import { SmartUpload } from "@/components/ui/smart-upload";
import type { Product } from "@/lib/types";

const STATUS_OPTIONS = [
  { value: "live",     label: "Live — visible to public" },
  { value: "draft",    label: "Draft — hidden from public" },
  { value: "archived", label: "Archived" },
];

export default function ProductEditPage() {
  const params = useParams();
  const router = useRouter();
  const isNew = params.id === "new";
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [submitMode, setSubmitMode] = useState<"direct" | "approval">("direct");

  // Core fields
  const [name, setName]               = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory]       = useState("");
  const [woodType, setWoodType]       = useState("");
  const [dimensions, setDimensions]   = useState("");
  const [weight, setWeight]           = useState("");
  const [tags, setTags]               = useState("");
  const [isFeatured, setIsFeatured]       = useState(false);
  const [isNewArrival, setIsNewArrival]   = useState(false);
  const [images, setImages]           = useState<string[]>([]);
  const [status, setStatus]           = useState<"live" | "draft" | "archived">("live");

  // Pricing
  const [priceRange, setPriceRange]   = useState("");
  const [priceMin, setPriceMin]       = useState("");
  const [priceMax, setPriceMax]       = useState("");

  // Rich content
  const [artisanStory, setArtisanStory]           = useState("");
  const [craftingTime, setCraftingTime]           = useState("");
  const [careInstructions, setCareInstructions]   = useState("");
  const [isCustomAvailable, setIsCustomAvailable] = useState(true);

  // Upload — counter so multiple concurrent uploads track correctly
  const [uploadingCount, setUploadingCount] = useState(0);
  const uploading = uploadingCount > 0;
  const [uploadError, setUploadError] = useState<string | null>(null);

  // Approval
  const [vendorNote, setVendorNote] = useState("");

  useEffect(() => {
    if (!isNew) {
      adminGetProduct(params.id as string).then((p) => {
        if (p) {
          setName(p.name);
          setDescription(p.description ?? "");
          setCategory(p.category);
          setWoodType(p.wood_type ?? "");
          setDimensions(p.dimensions ?? "");
          setWeight(p.weight ?? "");
          setTags(p.tags.join(", "));
          setIsFeatured(p.is_featured);
          setIsNewArrival(p.is_new_arrival ?? false);
          setImages(p.images);
          setStatus(p.status ?? "live");
          setPriceRange(p.price_range ?? "");
          setPriceMin(p.price_min ? String(Math.round(p.price_min / 100)) : "");
          setPriceMax(p.price_max ? String(Math.round(p.price_max / 100)) : "");
          setArtisanStory(p.artisan_story ?? "");
          setCraftingTime(p.crafting_time ?? "");
          setCareInstructions(p.care_instructions ?? "");
          setIsCustomAvailable(p.is_custom_available ?? true);
        }
        setLoading(false);
      });
    }
  }, [isNew, params.id]);

  const handleImageUpload = async (file: File) => {
    setUploadError(null);
    setUploadingCount((c) => c + 1);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const path = await uploadProductImage(formData);
      setImages((prev) => [...prev, path]);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Upload failed. Please try again.");
    } finally {
      setUploadingCount((c) => c - 1);
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const buildData = (): Omit<Product, "id" | "created_at" | "updated_at"> => ({
    name,
    description:         description || null,
    category,
    wood_type:           woodType || null,
    dimensions:          dimensions || null,
    weight:              weight || null,
    tags:                tags.split(",").map((t) => t.trim()).filter(Boolean),
    is_featured:         isFeatured,
    is_new_arrival:      isNewArrival,
    images,
    status,
    price_range:         priceRange || null,
    price_min:           priceMin ? Math.round(parseFloat(priceMin) * 100) : null,
    price_max:           priceMax ? Math.round(parseFloat(priceMax) * 100) : null,
    artisan_story:       artisanStory || null,
    crafting_time:       craftingTime || null,
    care_instructions:   careInstructions || null,
    is_custom_available: isCustomAvailable,
    sort_order:          0,
    vendor_id:           null,
  });

  const handleSaveDirect = async () => {
    if (!name || !category) return;
    setSaving(true);
    try {
      const data = buildData();
      if (isNew) {
        await createProduct(data);
      } else {
        await updateProduct(params.id as string, data);
      }
      router.push("/admin/products");
    } finally {
      setSaving(false);
    }
  };

  const handleSubmitForApproval = async () => {
    if (!name || !category) return;
    setSaving(true);
    try {
      await submitProductChange({
        changeType:   isNew ? "create" : "update",
        productId:    isNew ? undefined : (params.id as string),
        proposedData: buildData(),
        vendorNote:   vendorNote || undefined,
      });
      router.push("/admin/approvals");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    await deleteProduct(params.id as string);
    router.push("/admin/products");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-silver">Loading…</p>
      </div>
    );
  }

  const isSubmitDisabled = saving || !name || !category;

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

        {/* ── Core ── */}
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
          placeholder="Describe the piece, its inspiration, and craftsmanship…"
          rows={4}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Input
            id="dimensions"
            label="Dimensions"
            value={dimensions}
            onChange={(e) => setDimensions(e.target.value)}
            placeholder="e.g. 220 × 90 × 85 cm"
          />
          <Input
            id="weight"
            label="Weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            placeholder="e.g. 42 kg"
          />
        </div>

        {/* ── Pricing ── */}
        <div className="space-y-4">
          <label className="block text-sm tracking-wide uppercase text-ash">
            Pricing
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input
              id="priceMin"
              label="Min Price (₹)"
              value={priceMin}
              onChange={(e) => setPriceMin(e.target.value)}
              placeholder="e.g. 45000"
            />
            <Input
              id="priceMax"
              label="Max Price (₹)"
              value={priceMax}
              onChange={(e) => setPriceMax(e.target.value)}
              placeholder="e.g. 120000"
            />
            <Input
              id="priceRange"
              label="Display Range (override)"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              placeholder="e.g. ₹45,000 – ₹1,20,000"
            />
          </div>
        </div>

        {/* ── Rich content ── */}
        <Textarea
          id="artisanStory"
          label="Artisan Story"
          value={artisanStory}
          onChange={(e) => setArtisanStory(e.target.value)}
          placeholder="Who made this piece? What inspired it? Tell the human story behind the craft…"
          rows={3}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Input
            id="craftingTime"
            label="Crafting Time"
            value={craftingTime}
            onChange={(e) => setCraftingTime(e.target.value)}
            placeholder="e.g. 6–8 weeks"
          />
          <Select
            id="status"
            label="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value as "live" | "draft" | "archived")}
            options={STATUS_OPTIONS}
            placeholder="Select status"
          />
        </div>

        <Textarea
          id="careInstructions"
          label="Care Instructions"
          value={careInstructions}
          onChange={(e) => setCareInstructions(e.target.value)}
          placeholder="How to clean and maintain this piece…"
          rows={2}
        />

        <Input
          id="tags"
          label="Tags (comma separated)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="e.g. royal, carved, mughal"
        />

        {/* ── Flags ── */}
        <div className="flex flex-wrap items-center gap-8">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              id="featured"
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="w-4 h-4 accent-gold"
            />
            <span className="text-sm text-ash">Bestseller</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              id="newArrival"
              type="checkbox"
              checked={isNewArrival}
              onChange={(e) => setIsNewArrival(e.target.checked)}
              className="w-4 h-4 accent-gold"
            />
            <span className="text-sm text-ash">New Arrival</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              id="customAvailable"
              type="checkbox"
              checked={isCustomAvailable}
              onChange={(e) => setIsCustomAvailable(e.target.checked)}
              className="w-4 h-4 accent-gold"
            />
            <span className="text-sm text-ash">Available for Custom Orders</span>
          </label>
        </div>

        {/* ── Images ── */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium text-ash">
              Product Images
            </label>
            {images.length > 0 && (
              <span className="text-xs text-silver">
                {images.length} photo{images.length > 1 ? "s" : ""} · First = cover
              </span>
            )}
          </div>

          {images.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {images.map((img, i) => (
                <div key={i} className="relative group">
                  <img
                    src={getImageUrl(img)}
                    alt={`Product image ${i + 1}`}
                    className="w-24 h-24 object-cover"
                  />
                  {i === 0 && (
                    <span className="absolute bottom-0 left-0 right-0 text-center text-[9px] uppercase tracking-wider bg-obsidian/70 text-gold py-0.5">
                      Cover
                    </span>
                  )}
                  <button
                    onClick={() => removeImage(i)}
                    className="absolute -top-2 -right-2 bg-obsidian text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <SmartUpload
            onFile={handleImageUpload}
            onError={setUploadError}
            uploading={uploading}
            label={images.length === 0 ? "Add Photos" : "Add More Photos"}
          />
          {uploadError && (
            <p className="text-sm text-red-500">{uploadError}</p>
          )}
        </div>

        {/* ── Submit mode toggle + actions ── */}
        <div className="border-t border-silver/10 pt-8 space-y-6">

          <div className="flex gap-2">
            {(["direct", "approval"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setSubmitMode(mode)}
                className={`px-4 py-2 text-sm border transition-colors ${
                  submitMode === mode
                    ? "bg-obsidian text-ivory border-obsidian"
                    : "bg-white text-ash border-silver/20 hover:border-gold/30"
                }`}
              >
                {mode === "direct" ? "Publish Directly" : "Submit for Approval"}
              </button>
            ))}
          </div>

          {submitMode === "approval" && (
            <Textarea
              id="vendorNote"
              label="Note to Admin (optional)"
              value={vendorNote}
              onChange={(e) => setVendorNote(e.target.value)}
              placeholder="Any context for the reviewer…"
              rows={2}
            />
          )}

          <div className="flex gap-4">
            {submitMode === "direct" ? (
              <Button
                onClick={handleSaveDirect}
                disabled={isSubmitDisabled}
              >
                {saving ? "Saving…" : isNew ? "Create Product" : "Save Changes"}
              </Button>
            ) : (
              <Button
                onClick={handleSubmitForApproval}
                disabled={isSubmitDisabled}
                variant="outline"
              >
                <Send className="w-4 h-4 mr-2" />
                {saving ? "Submitting…" : "Submit for Approval"}
              </Button>
            )}
            <Button
              variant="ghost"
              onClick={() => router.push("/admin/products")}
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
