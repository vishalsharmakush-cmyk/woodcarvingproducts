"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { submitProductChange } from "@/actions/vendor";
import { uploadProductImage } from "@/actions/upload";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { CATEGORIES, WOOD_TYPES } from "@/lib/constants";
import { getImageUrl } from "@/lib/utils";
import { X, CheckCircle, Eye } from "lucide-react";
import { ProductPreviewModal } from "@/components/vendor/product-preview-modal";
import { SmartUpload } from "@/components/ui/smart-upload";

interface Props {
  vendorId: string;
}

export function VendorSubmitForm({ vendorId }: Props) {
  const router = useRouter();

  const [name,         setName]         = useState("");
  const [description,  setDescription]  = useState("");
  const [category,     setCategory]     = useState("");
  const [woodType,     setWoodType]     = useState("");
  const [dimensions,   setDimensions]   = useState("");
  const [tags,         setTags]         = useState("");
  const [artisanStory, setArtisanStory] = useState("");
  const [craftingTime, setCraftingTime] = useState("");
  const [priceRange,   setPriceRange]   = useState("");
  const [images,       setImages]       = useState<string[]>([]);
  const [vendorNote,   setVendorNote]   = useState("");

  const [saving,        setSaving]        = useState(false);
  const [error,         setError]         = useState<string | null>(null);
  const [success,       setSuccess]       = useState(false);
  const [uploadingCount,setUploadingCount]= useState(0);
  const uploading = uploadingCount > 0;
  const [preview,       setPreview]       = useState(false);

  const handleImageUpload = async (file: File) => {
    setUploadingCount((c) => c + 1);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const path = await uploadProductImage(formData);
      setImages((prev) => [...prev, path]);
    } catch {
      setError("Image upload failed. Max 10MB, JPEG/PNG/WebP only.");
    } finally {
      setUploadingCount((c) => c - 1);
    }
  };

  const handleSubmit = async () => {
    if (!name || !category) {
      setError("Product name and category are required.");
      return;
    }
    setSaving(true);
    setError(null);

    try {
      await submitProductChange({
        changeType: "create",
        vendorId,
        proposedData: {
          name,
          description:        description || null,
          category,
          wood_type:          woodType || null,
          dimensions:         dimensions || null,
          tags:               tags.split(",").map((t) => t.trim()).filter(Boolean),
          artisan_story:      artisanStory || null,
          crafting_time:      craftingTime || null,
          price_range:        priceRange || null,
          images,
          is_featured:        false,
          is_new_arrival:     false,
          status:             "draft",
          is_custom_available:true,
          sort_order:         0,
          vendor_id:          vendorId,
          price_min:          null,
          price_max:          null,
          weight:             null,
          care_instructions:  null,
        },
        vendorNote: vendorNote || undefined,
      });
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (success) {
    return (
      <div className="bg-white border border-silver/10 p-10 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center mx-auto">
          <CheckCircle className="w-7 h-7 text-emerald-600" />
        </div>
        <div>
          <p className="font-heading text-xl text-obsidian">Submitted for Review</p>
          <p className="text-silver text-sm mt-2 max-w-xs mx-auto">
            The HYS team will review your product and get back to you. You can track the status on your dashboard.
          </p>
        </div>
        <Button onClick={() => router.push("/vendor/dashboard")} variant="outline">
          Back to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-7">

      {/* Core */}
      <Input
        id="name"
        label="Product Name *"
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
        placeholder="Describe the piece — its design, inspiration, and what makes it special…"
        rows={4}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <Select
          id="category"
          label="Category *"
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
          id="craftingTime"
          label="Crafting Time"
          value={craftingTime}
          onChange={(e) => setCraftingTime(e.target.value)}
          placeholder="e.g. 6–8 weeks"
        />
      </div>

      <Input
        id="priceRange"
        label="Indicative Price Range (₹)"
        value={priceRange}
        onChange={(e) => setPriceRange(e.target.value)}
        placeholder="e.g. ₹45,000 – ₹80,000"
      />

      <Input
        id="tags"
        label="Style Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        placeholder="e.g. royal, carved, mughal"
      />

      <Textarea
        id="artisanStory"
        label="Artisan Story"
        value={artisanStory}
        onChange={(e) => setArtisanStory(e.target.value)}
        placeholder="Tell us about the craftsman who made this — their background, technique, inspiration…"
        rows={3}
      />

      {/* Images */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-ash">Product Photos</p>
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
                  alt={`Product ${i + 1}`}
                  className="w-24 h-24 object-cover"
                />
                {i === 0 && (
                  <span className="absolute bottom-0 left-0 right-0 text-center text-[9px] uppercase tracking-wider bg-obsidian/70 text-gold py-0.5">
                    Cover
                  </span>
                )}
                <button
                  onClick={() => setImages((prev) => prev.filter((_, idx) => idx !== i))}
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
          uploading={uploading}
          label={images.length === 0 ? "Add Photos" : "Add More Photos"}
        />
      </div>

      {/* Note to admin */}
      <Textarea
        id="vendorNote"
        label="Note to HYS Team (optional)"
        value={vendorNote}
        onChange={(e) => setVendorNote(e.target.value)}
        placeholder="Anything you'd like the reviewer to know — special technique, material sourcing, etc."
        rows={2}
      />

      {error && (
        <p className="text-sm text-red-500 bg-red-50 border border-red-100 px-4 py-3">
          {error}
        </p>
      )}

      <div className="flex gap-3 pt-2 flex-wrap">
        <Button
          onClick={handleSubmit}
          disabled={saving || !name || !category}
        >
          {saving ? "Submitting…" : "Submit for Review"}
        </Button>
        <Button
          variant="outline"
          onClick={() => setPreview(true)}
          disabled={!name}
        >
          <Eye className="w-4 h-4 mr-2" />
          Preview Page
        </Button>
        <Button variant="ghost" onClick={() => router.push("/vendor/dashboard")}>
          Cancel
        </Button>
      </div>

      {preview && (
        <ProductPreviewModal
          data={{ name, description, category, woodType, dimensions, craftingTime, priceRange, tags, artisanStory, images }}
          onClose={() => setPreview(false)}
        />
      )}
    </div>
  );
}
