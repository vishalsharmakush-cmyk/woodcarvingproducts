import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { getImageUrl, formatIndianPrice } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const heroImage = product.images[0];

  const priceDisplay =
    product.price_range ??
    (product.price_min && product.price_max
      ? `${formatIndianPrice(product.price_min / 100)} – ${formatIndianPrice(product.price_max / 100)}`
      : null);

  return (
    <Link href={`/product/${product.id}`} className="group block hover:-translate-y-0.5 transition-transform duration-300">

      {/* Image container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-pearl mb-5">
        {heroImage ? (
          <Image
            src={getImageUrl(heroImage)}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-charcoal/10 to-charcoal/5 flex items-center justify-center">
            <span className="text-silver/40 font-heading text-2xl">HYS</span>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/8 transition-colors duration-500" />

        {/* Bestseller / New Arrival badge */}
        {(product.is_featured || product.is_new_arrival) && (
          <div className="absolute top-3 right-3">
            <span className="bg-gold text-obsidian text-[10px] uppercase tracking-[0.15em] px-2 py-1 font-medium">
              {product.is_featured ? "Bestseller" : "New Arrival"}
            </span>
          </div>
        )}

        {/* Custom available chip */}
        {product.is_custom_available && (
          <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="bg-obsidian/80 text-ivory text-[10px] uppercase tracking-[0.1em] px-2 py-1">
              Customisable
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="space-y-2 pb-6 border-b border-silver/10">
        <h3 className="font-heading text-xl text-obsidian group-hover:text-gold transition-colors duration-300 leading-snug">
          {product.name}
        </h3>

        {product.wood_type && (
          <p className="text-xs text-silver tracking-wide uppercase">
            {product.wood_type}
          </p>
        )}

        {priceDisplay && (
          <p className="text-sm text-ash mt-1">{priceDisplay}</p>
        )}

        {/* Tags */}
        {product.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-1">
            {product.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[10px] uppercase tracking-wider text-silver border border-silver/20 px-2 py-0.5"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
