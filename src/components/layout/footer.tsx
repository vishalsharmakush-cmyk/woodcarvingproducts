import Link from "next/link";
import { CATEGORIES, SITE_NAME } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl({ type: "general" });

  return (
    <footer className="bg-obsidian text-ivory/60">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-heading text-3xl text-ivory mb-4">HYS</h3>
            <p className="text-sm leading-relaxed">
              Master-crafted furniture from the woodcarving capital of India.
              Each piece tells a story of heritage, artistry, and timeless luxury.
            </p>
          </div>

          {/* Collections */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-6">
              Collections
            </h4>
            <ul className="space-y-3">
              {CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/collections/${cat.slug}`}
                    className="text-sm hover:text-ivory transition-colors duration-300"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-6">
              Experience
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/custom" className="text-sm hover:text-ivory transition-colors duration-300">
                  Custom Design
                </Link>
              </li>
              <li>
                <Link href="/our-craft" className="text-sm hover:text-ivory transition-colors duration-300">
                  Our Craft
                </Link>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:text-ivory transition-colors duration-300"
                >
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-6">
              Atelier
            </h4>
            <address className="text-sm not-italic leading-relaxed">
              Saharanpur, Uttar Pradesh<br />
              India
            </address>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 text-sm tracking-[0.15em] uppercase border border-gold/40 text-gold px-5 py-2 hover:bg-gold hover:text-obsidian transition-all duration-500"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-ivory/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-ivory/30">
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <p className="text-xs text-ivory/35">
            Handcrafted with pride in Saharanpur, India
          </p>
        </div>
      </div>
    </footer>
  );
}
