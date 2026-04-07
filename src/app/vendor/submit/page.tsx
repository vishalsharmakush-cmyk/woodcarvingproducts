import { getMyVendorProfile } from "@/actions/vendor-auth";
import { VendorSubmitForm } from "@/components/vendor/vendor-submit-form";
import { VendorSignOut } from "@/components/vendor/vendor-sign-out";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function VendorSubmitPage() {
  const vendor = await getMyVendorProfile();
  if (!vendor) redirect("/vendor/login");

  if (vendor.status === "suspended" || vendor.status === "rejected") {
    redirect("/vendor/dashboard");
  }

  return (
    <div className="min-h-screen bg-ivory">
      {/* Header */}
      <header className="bg-obsidian px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="font-heading text-xl text-ivory">HYS</span>
          <span className="text-xs text-gold tracking-wider uppercase">Vendor</span>
          <span className="text-silver/40 text-xs">|</span>
          <span className="text-silver text-sm">{vendor.business_name}</span>
        </div>
        <VendorSignOut />
      </header>

      <main className="max-w-2xl mx-auto px-6 py-10">
        <Link
          href="/vendor/dashboard"
          className="inline-flex items-center gap-2 text-sm text-silver hover:text-obsidian transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-1">New Submission</p>
          <h1 className="font-heading text-3xl text-obsidian">Submit a Product</h1>
          <p className="text-silver text-sm mt-2">
            Fill in the details below. Your submission will be reviewed by the HYS team before going live.
          </p>
        </div>

        <VendorSubmitForm vendorId={vendor.id} />
      </main>
    </div>
  );
}
