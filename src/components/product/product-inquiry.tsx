"use client";

import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Product } from "@/lib/types";
import { formatIndianPrice } from "@/lib/utils";
import { WishlistButton } from "@/components/product/wishlist-button";

interface Props {
  product: Product;
}

export function ProductInquiry({ product }: Props) {
  const whatsappUrl = buildWhatsAppUrl({
    type: "product",
    productName: product.name,
    productCategory: product.category,
  });

  const priceDisplay = product.price_range ??
    (product.price_min && product.price_max
      ? `${formatIndianPrice(product.price_min / 100)} – ${formatIndianPrice(product.price_max / 100)}`
      : null);

  return (
    <div className="space-y-8">

      {/* Category + Name */}
      <div>
        <p className="text-xs tracking-[0.35em] uppercase text-gold mb-3">
          {product.category.replace(/-/g, " ")}
        </p>
        <div className="flex items-start justify-between gap-4 mb-5">
          <h1 className="font-heading text-4xl sm:text-5xl text-obsidian leading-[1.1]">
            {product.name}
          </h1>
          <WishlistButton productId={product.id} productName={product.name} />
        </div>
        {product.description && (
          <p className="text-ash leading-relaxed text-[1.05rem]">
            {product.description}
          </p>
        )}
      </div>

      {/* Pricing */}
      {priceDisplay && (
        <div>
          <p className="text-xs uppercase tracking-widest text-silver mb-1">
            Starting from
          </p>
          <p className="font-heading text-2xl text-obsidian">{priceDisplay}</p>
          <p className="text-xs text-silver mt-1">
            Final pricing depends on customisation. Request a quote below.
          </p>
        </div>
      )}

      {/* Spec grid */}
      <div className="space-y-4 py-6 border-y border-silver/20">
        {product.wood_type && (
          <SpecRow label="Wood" value={product.wood_type.replace(/-/g, " ")} />
        )}
        {product.dimensions && (
          <SpecRow label="Dimensions" value={product.dimensions} />
        )}
        {product.weight && (
          <SpecRow label="Weight" value={product.weight} />
        )}
        {product.crafting_time && (
          <SpecRow label="Lead Time" value={product.crafting_time} />
        )}
        {product.tags.length > 0 && (
          <SpecRow label="Style" value={product.tags.join(", ")} />
        )}
        {product.is_custom_available && (
          <SpecRow label="Custom" value="Available on request" highlight />
        )}
      </div>

      {/* Artisan Story */}
      {product.artisan_story && (
        <div className="bg-pearl border-l-2 border-gold/40 pl-5 py-4 pr-4 space-y-2">
          <p className="text-xs tracking-[0.3em] uppercase text-gold">
            The Craft Behind This Piece
          </p>
          <p className="text-ash leading-relaxed text-sm">
            {product.artisan_story}
          </p>
        </div>
      )}

      {/* Care Instructions */}
      {product.care_instructions && (
        <details className="group">
          <summary className="flex items-center justify-between cursor-pointer text-sm text-silver hover:text-obsidian transition-colors list-none select-none py-2 border-b border-silver/10">
            <span className="uppercase tracking-wider text-xs">Care Instructions</span>
            <span className="text-lg leading-none group-open:rotate-45 transition-transform duration-200">+</span>
          </summary>
          <p className="pt-3 text-sm text-ash leading-relaxed">
            {product.care_instructions}
          </p>
        </details>
      )}

      {/* Pricing philosophy (fallback if no price set) */}
      {!priceDisplay && (
        <p className="text-sm text-ash">
          Each piece is handcrafted to order. Pricing reflects the artisan&apos;s
          time, the quality of timber, and the complexity of carving. Request a
          personalised quote from our design team.
        </p>
      )}

      {/* CTA */}
      <div className="space-y-3 pt-2">
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          <Button size="lg" className="w-full">
            Request a Quote on WhatsApp
          </Button>
        </a>
        <p className="text-center text-xs text-silver">
          Our consultants typically respond within 2 hours
        </p>
      </div>
    </div>
  );
}

function SpecRow({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex justify-between text-sm gap-4">
      <span className="text-silver uppercase tracking-wide shrink-0">{label}</span>
      <span className={`text-right capitalize ${highlight ? "text-gold" : "text-obsidian"}`}>
        {value}
      </span>
    </div>
  );
}
