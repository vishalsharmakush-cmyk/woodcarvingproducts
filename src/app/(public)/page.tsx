import { Hero } from "@/components/home/hero";
import { FeaturedProducts } from "@/components/home/featured-products";
import { FeaturedCollections } from "@/components/home/featured-collections";
import { RecentlyViewedSection } from "@/components/product/recently-viewed-section";
import { CraftsmanshipSection } from "@/components/home/craftsmanship-section";
import { CtaSection } from "@/components/home/cta-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <FeaturedCollections />
      <RecentlyViewedSection />
      <CraftsmanshipSection />
      <CtaSection />
    </>
  );
}
