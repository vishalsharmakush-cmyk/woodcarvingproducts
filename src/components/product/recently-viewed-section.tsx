"use client";

import { useState, useEffect } from "react";
import { ProductCard } from "@/components/product/product-card";
import { trackRecentlyViewed, getRecentlyViewed } from "@/actions/wishlist";
import { getOrCreateSessionId } from "@/lib/session";
import type { RecentlyViewedItem, Product } from "@/lib/types";

interface Props {
  currentProductId?: string;
}

export function RecentlyViewedSection({ currentProductId }: Props) {
  const [items, setItems] = useState<(RecentlyViewedItem & { product: Product })[]>([]);

  useEffect(() => {
    const sessionId = getOrCreateSessionId();
    if (!sessionId) return;

    async function load() {
      if (currentProductId) {
        await trackRecentlyViewed(sessionId, currentProductId);
      }
      const data = await getRecentlyViewed(sessionId, currentProductId);
      setItems(data.filter((item): item is RecentlyViewedItem & { product: Product } => !!item.product));
    }

    load().catch(console.error);
  }, [currentProductId]);

  if (items.length < 2) return null;

  return (
    <section className="py-16 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-10">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-3">
            Your Session
          </p>
          <h2 className="font-heading text-3xl text-obsidian">
            Continue Browsing
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {items.map((item) => (
            <ProductCard key={item.product_id} product={item.product} />
          ))}
        </div>
      </div>
    </section>
  );
}
