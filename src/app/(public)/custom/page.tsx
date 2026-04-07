import { Configurator } from "@/components/custom/configurator";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design Your Custom Furniture | HYS",
  description:
    "Create a bespoke furniture piece crafted to your exact vision by master Saharanpur woodcarvers.",
};

export default function CustomPage() {
  return (
    <div className="pt-32 pb-(--spacing-section)">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-gold text-xs tracking-[0.4em] uppercase mb-4">
            Bespoke Experience
          </p>
          <h1 className="font-heading text-5xl sm:text-6xl text-obsidian mb-6">
            Design Your Masterpiece
          </h1>
          <p className="text-ash text-lg max-w-2xl mx-auto">
            Tell us what you envision. Our master craftsmen will bring it to
            life, carved from the finest timber with generations of expertise.
          </p>
        </div>

        <Configurator />
      </div>
    </div>
  );
}
