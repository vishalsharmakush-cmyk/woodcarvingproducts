import { Hero } from "@/components/home/hero";
import { FeaturedProducts } from "@/components/home/featured-products";
import { NewArrivals } from "@/components/home/new-arrivals";
import { FeaturedCollections } from "@/components/home/featured-collections";
import { RecentlyViewedSection } from "@/components/product/recently-viewed-section";
import { CraftsmanshipSection } from "@/components/home/craftsmanship-section";
import { CtaSection } from "@/components/home/cta-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <NewArrivals />
      <FeaturedCollections />
      <RecentlyViewedSection />
      <CraftsmanshipSection />
      <CtaSection />
    </>
  );
}
