"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { getImageUrl } from "@/lib/utils";
import { CATEGORIES, WOOD_TYPES } from "@/lib/constants";
import { Button } from "@/components/ui/button";

export interface PreviewData {
  name:         string;
  description:  string;
  category:     string;
  woodType:     string;
  dimensions:   string;
  craftingTime: string;
  priceRange:   string;
  tags:         string;   // comma-separated string
  artisanStory: string;
  images:       string[];
}

interface Props {
  data: PreviewData;
  onClose: () => void;
}

export function ProductPreviewModal({ data, onClose }: Props) {
  const [activeImg, setActiveImg] = useState(0);

  const categoryLabel =
    CATEGORIES.find((c) => c.slug === data.category)?.label ?? data.category;

  const woodLabel =
    WOOD_TYPES.find((w) => w.value === data.woodType)?.label ?? data.woodType;

  const tagList = data.tags
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const specs = [
    data.woodType     && { label: "Wood",       value: woodLabel },
    data.dimensions   && { label: "Dimensions",  value: data.dimensions },
    data.craftingTime && { label: "Lead Time",   value: data.craftingTime },
    tagList.length    && { label: "Style",       value: tagList.join(", ") },
    { label: "Custom", value: "Available on request", highlight: true },
  ].filter(Boolean) as { label: string; value: string; highlight?: boolean }[];

  return (
    <div className="fixed inset-0 z-50 bg-obsidian/80 flex items-start justify-center overflow-y-auto p-4 animate-fade-in-slow">
      <div className="relative w-full max-w-5xl bg-ivory my-8 shadow-2xl">

        {/* Preview banner */}
        <div className="bg-gold px-6 py-2.5 flex items-center justify-between">
          <p className="text-obsidian text-xs font-medium tracking-wider uppercase">
            Preview — This is how your product page will look
          </p>
          <button
            onClick={onClose}
            className="text-obsidian/60 hover:text-obsidian transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ── Simulated Header ── */}
        <div className="border-b border-silver/10 px-8 py-4 flex items-center justify-between bg-white">
          <span className="font-heading text-xl text-obsidian">HYS</span>
          <div className="flex gap-6 text-xs tracking-widest uppercase text-silver">
            <span>Collections</span>
            <span>Custom</span>
            <span>Our Craft</span>
          </div>
        </div>

        {/* ── Product Content ── */}
        <div className="pt-10 pb-16 px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

            {/* Gallery */}
            <div className="space-y-4">
              <div className="aspect-square overflow-hidden bg-pearl relative">
                {data.images.length > 0 ? (
                  <>
                    <img
                      src={getImageUrl(data.images[activeImg])}
                      alt={data.name}
                      className="w-full h-full object-cover"
                    />
                    {data.images.length > 1 && (
                      <>
                        <button
                          onClick={() => setActiveImg((i) => Math.max(0, i - 1))}
                          disabled={activeImg === 0}
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 flex items-center justify-center disabled:opacity-30"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setActiveImg((i) => Math.min(data.images.length - 1, i + 1))}
                          disabled={activeImg === data.images.length - 1}
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 flex items-center justify-center disabled:opacity-30"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-silver/30 font-heading text-4xl">HYS</span>
                  </div>
                )}
              </div>

              {/* Thumbnails */}
              {data.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {data.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={`w-20 h-20 shrink-0 overflow-hidden transition-all duration-300 ${
                        i === activeImg ? "ring-2 ring-gold" : "opacity-50 hover:opacity-80"
                      }`}
                    >
                      <img
                        src={getImageUrl(img)}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div className="space-y-8 lg:pt-4">

              {/* Category + Name */}
              <div>
                <p className="text-xs tracking-[0.35em] uppercase text-gold mb-3">
                  {categoryLabel || "Category"}
                </p>
                <h1 className="font-heading text-4xl sm:text-5xl text-obsidian leading-[1.1] mb-5">
                  {data.name || "Product Name"}
                </h1>
                {data.description && (
                  <p className="text-ash leading-relaxed">{data.description}</p>
                )}
              </div>

              {/* Price */}
              {data.priceRange && (
                <div>
                  <p className="text-xs uppercase tracking-widest text-silver mb-1">
                    Starting from
                  </p>
                  <p className="font-heading text-2xl text-obsidian">{data.priceRange}</p>
                  <p className="text-xs text-silver mt-1">
                    Final pricing depends on customisation.
                  </p>
                </div>
              )}

              {/* Spec grid */}
              {specs.length > 0 && (
                <div className="space-y-4 py-6 border-y border-silver/20">
                  {specs.map((s) => (
                    <div key={s.label} className="flex justify-between text-sm gap-4">
                      <span className="text-silver uppercase tracking-wide shrink-0">{s.label}</span>
                      <span className={`text-right capitalize ${s.highlight ? "text-gold" : "text-obsidian"}`}>
                        {s.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Artisan story */}
              {data.artisanStory && (
                <div className="space-y-2">
                  <p className="text-xs tracking-[0.3em] uppercase text-gold">
                    The Craft Behind This Piece
                  </p>
                  <p className="text-ash leading-relaxed text-sm">{data.artisanStory}</p>
                </div>
              )}

              {/* Pricing fallback */}
              {!data.priceRange && (
                <p className="text-sm text-ash">
                  Each piece is handcrafted to order. Pricing reflects the artisan&apos;s
                  time, the quality of timber, and the complexity of carving.
                </p>
              )}

              {/* CTA */}
              <div className="space-y-3 pt-2">
                <div className="w-full bg-gold text-obsidian text-sm tracking-[0.15em] uppercase text-center py-4 cursor-default select-none">
                  Request a Quote on WhatsApp
                </div>
                <p className="text-center text-xs text-silver">
                  Our consultants typically respond within 2 hours
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Close footer */}
        <div className="border-t border-silver/10 px-8 py-4 bg-white flex items-center justify-between">
          <p className="text-xs text-silver">
            This is a preview only — product is not live yet.
          </p>
          <Button variant="outline" onClick={onClose}>
            Close Preview
          </Button>
        </div>
      </div>
    </div>
  );
}
