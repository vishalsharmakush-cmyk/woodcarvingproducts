import type { Product } from "@/lib/types";
import { getFeaturedProducts } from "@/actions/products";
import { ProductCard } from "@/components/product/product-card";

export async function FeaturedProducts() {
  let products: Product[] = [];
  try {
    products = await getFeaturedProducts(4);
  } catch {
    return null;
  }
  if (products.length === 0) return null;

  return (
    <section className="py-(--spacing-section) bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">
            Handpicked for You
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl text-obsidian">
            Featured Pieces
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
