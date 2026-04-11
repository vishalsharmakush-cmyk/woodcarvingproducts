import Link from "next/link";

export function CraftsmanshipSection() {
  return (
    <section className="py-(--spacing-section) bg-obsidian text-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Map */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <iframe
              src="https://maps.google.com/maps?q=Saharanpur,Uttar+Pradesh,India&output=embed&z=13"
              className="absolute inset-0 w-full h-full border-0 grayscale"
              loading="lazy"
              title="Saharanpur, Uttar Pradesh, India"
            />
            {/* Dark overlay for brand tone */}
            <div className="absolute inset-0 bg-obsidian/30 pointer-events-none" />
            {/* Label */}
            <div className="absolute bottom-6 left-6 right-6 pointer-events-none">
              <p className="text-xs tracking-[0.3em] uppercase text-gold/90 drop-shadow">
                Saharanpur, India
              </p>
            </div>
          </div>

          {/* Story */}
          <div className="lg:pl-8">
            <p className="text-gold text-xs tracking-[0.4em] uppercase mb-6">
              Heritage of Mastery
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl leading-tight mb-8">
              200 Years of
              <br />
              Woodcarving Excellence
            </h2>
            <div className="space-y-6 text-ivory/75 leading-relaxed">
              <p>
                Saharanpur — a city where wood speaks. For over two centuries,
                master craftsmen have transformed raw timber into breathtaking
                works of art, passing techniques from generation to generation.
              </p>
              <p>
                Every piece from HYS carries this legacy. Our artisans spend
                weeks, sometimes months, hand-carving intricate patterns that
                machines simply cannot replicate. Each groove, each curve, each
                detail is a testament to human skill and artistic vision.
              </p>
              <p>
                This is not mass-produced furniture. This is art you live with.
              </p>
            </div>
            <Link
              href="/our-craft"
              className="inline-block mt-10 text-sm tracking-[0.2em] uppercase border-b border-gold text-gold pb-2 hover:text-gold-light hover:border-gold-light transition-colors duration-300"
            >
              Discover Our Craft
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
