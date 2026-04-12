import type { Product } from "@/lib/types";
import { getFeaturedProducts } from "@/actions/products";
import { ProductCard } from "@/components/product/product-card";

export async function FeaturedProducts() {
  let products: Product[] = [];
  try {
    products = await getFeaturedProducts(8);
  } catch {
    return null;
  }
  if (products.length === 0) return null;

  return (
    <section className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">
            Customer Favourites
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl text-obsidian">
            Bestsellers
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
