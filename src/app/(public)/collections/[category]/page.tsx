import { getProducts } from "@/actions/products";
import { ProductCard } from "@/components/product/product-card";
import { CATEGORIES } from "@/lib/constants";
import { notFound } from "next/navigation";
import Link from "next/link";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.slug === category);
  if (!cat) return {};
  return {
    title: `${cat.label} Collection | HYS`,
    description: cat.description,
  };
}

export default async function CollectionPage({ params }: Props) {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.slug === category);
  if (!cat) notFound();

  const { data: products, total } = await getProducts(category);

  return (
    <div className="pt-32 pb-(--spacing-section)">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">
            Collection
          </p>
          <h1 className="font-heading text-5xl sm:text-6xl text-obsidian mb-4">
            {cat.label}
          </h1>
          <p className="text-ash text-lg">{cat.description}</p>
          {total > 0 && (
            <p className="text-silver text-sm mt-2">{total} pieces</p>
          )}
        </div>

        {/* Category Nav */}
        <div className="flex overflow-x-auto sm:flex-wrap sm:justify-center gap-3 sm:gap-4 mb-16 -mx-6 px-6 sm:mx-0 sm:px-0 pb-1">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/collections/${c.slug}`}
              className={`flex-shrink-0 text-xs tracking-[0.15em] uppercase px-4 py-2 border transition-all duration-300 ${
                c.slug === category
                  ? "border-gold text-gold"
                  : "border-silver/30 text-silver hover:border-gold/50 hover:text-ash"
              }`}
            >
              {c.label}
            </Link>
          ))}
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="font-heading text-2xl text-silver mb-4">
              Coming Soon
            </p>
            <p className="text-ash">
              Our artisans are crafting new pieces for this collection.
            </p>
            <Link
              href="/custom"
              className="inline-block mt-8 text-sm tracking-[0.15em] uppercase border-b border-gold text-gold pb-2 hover:text-gold-light transition-colors"
            >
              Design a Custom Piece
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
