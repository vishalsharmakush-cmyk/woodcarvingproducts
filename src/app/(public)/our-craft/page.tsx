import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Craft | HYS — Saharanpur Woodcarving Heritage",
  description:
    "Discover the 200-year legacy of Saharanpur woodcarving and the master artisans behind every HYS piece.",
};

export default function OurCraftPage() {
  return (
    <div className="pt-28">
      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-obsidian">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: "url('/images/craft-story.jpg')" }}
          />
        </div>
        <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-6">
            Saharanpur, India
          </p>
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl text-ivory leading-tight">
            The Hands Behind
            <br />
            the Art
          </h1>
        </div>
      </section>

      {/* Story sections */}
      <section className="py-(--spacing-section) bg-ivory">
        <div className="max-w-4xl mx-auto px-6 space-y-20">
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl text-obsidian mb-8">
              A Legacy Carved in Time
            </h2>
            <div className="space-y-6 text-ash leading-relaxed text-lg">
              <p>
                Saharanpur, nestled in the foothills of the Shivalik range, has been
                the epicenter of Indian woodcarving for over two centuries. What began
                as a tradition patronized by Mughal courts has evolved into one of
                India&apos;s most celebrated craft traditions.
              </p>
              <p>
                At HYS, we work with families who have been carving wood for five,
                sometimes six generations. Each artisan brings not just skill, but a
                deep understanding of wood — its grain, its temperament, its
                potential for beauty.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-3xl sm:text-4xl text-obsidian mb-8">
              The Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                {
                  title: "Selection",
                  desc: "Every piece begins with carefully selected timber — seasoned, inspected, and chosen for its unique character.",
                },
                {
                  title: "Carving",
                  desc: "Master artisans translate design into wood using traditional hand tools, spending weeks on intricate details.",
                },
                {
                  title: "Finishing",
                  desc: "Multiple rounds of sanding, polishing, and finishing bring out the wood's natural beauty and ensure lasting quality.",
                },
              ].map((item, idx) => (
                <div key={item.title} className="border-t border-gold/30 pt-6">
                  <span className="font-heading text-6xl text-gold/12 leading-none mb-1 block select-none">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-heading text-xl text-obsidian mb-3">
                    {item.title}
                  </h3>
                  <p className="text-ash text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center py-16 border-y border-silver/20">
            <h2 className="font-heading text-3xl sm:text-4xl text-obsidian mb-6">
              Ready to create something extraordinary?
            </h2>
            <Link
              href="/custom"
              className="inline-block text-sm tracking-[0.2em] uppercase bg-obsidian text-ivory px-10 py-5 hover:bg-charcoal transition-all duration-500"
            >
              Start Your Custom Design
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
