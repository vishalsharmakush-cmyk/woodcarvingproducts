import Link from "next/link";
import { CATEGORIES } from "@/lib/constants";

const FEATURED_CATEGORIES = CATEGORIES.slice(0, 4);

// Warm wood-tone gradient per card — distinct earthy identity for each collection
const CARD_GRADIENTS = [
  "from-walnut/70 via-walnut/30 to-obsidian",      // warm chestnut brown
  "from-teak/30 via-graphite to-charcoal",          // golden amber
  "from-[#2C3D2E]/80 via-charcoal to-obsidian",    // deep forest
  "from-rosewood/45 via-charcoal to-obsidian",      // rosewood burgundy
];

export function FeaturedCollections() {
  return (
    <section className="py-(--spacing-section) bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">
            Curated for You
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl text-obsidian">
            Our Collections
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_CATEGORIES.map((cat, i) => (
            <Link
              key={cat.slug}
              href={`/collections/${cat.slug}`}
              className="group relative aspect-[3/4] overflow-hidden bg-charcoal"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${CARD_GRADIENTS[i]} group-hover:scale-105 transition-transform duration-700`} />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-heading text-2xl text-ivory mb-2">
                  {cat.label}
                </h3>
                <p className="text-ivory/50 text-sm">{cat.description}</p>
                <div className="mt-4 flex items-center gap-2 text-gold text-xs tracking-[0.2em] uppercase opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                  Explore
                  <span className="text-lg">&rarr;</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
