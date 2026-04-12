import type { Product } from "@/lib/types";
import { getNewArrivals } from "@/actions/products";
import { ProductCard } from "@/components/product/product-card";

export async function NewArrivals() {
  let products: Product[] = [];
  try {
    products = await getNewArrivals(8);
  } catch {
    return null;
  }
  if (products.length === 0) return null;

  return (
    <section className="py-14 sm:py-20 bg-pearl">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">
            Just In
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl text-obsidian">
            New Arrivals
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
