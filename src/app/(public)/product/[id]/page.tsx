import { getProduct } from "@/actions/products";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductInquiry } from "@/components/product/product-inquiry";
import { RecentlyViewedSection } from "@/components/product/recently-viewed-section";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) return {};
  return {
    title: `${product.name} | HYS`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  return (
    <div className="pt-28 pb-(--spacing-section)">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <ProductGallery images={product.images} name={product.name} />
          <div className="lg:pt-8">
            <ProductInquiry product={product} />
          </div>
        </div>
      </div>

      <RecentlyViewedSection currentProductId={product.id} />
    </div>
  );
}
