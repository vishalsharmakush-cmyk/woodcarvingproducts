import { getMyVendorProfile } from "@/actions/vendor-auth";
import { getMyPendingChanges } from "@/actions/vendor";
import { getMyAssignedRequests } from "@/actions/custom-requests";
import { FURNITURE_TYPES, STYLES, BUDGET_RANGES } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Plus, Clock, CheckCircle, XCircle, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VendorSignOut } from "@/components/vendor/vendor-sign-out";

const CHANGE_STATUS_CONFIG = {
  pending:   { label: "Under Review", color: "bg-amber-50 text-amber-700 border-amber-200",   icon: Clock },
  approved:  { label: "Approved",     color: "bg-emerald-50 text-emerald-700 border-emerald-200", icon: CheckCircle },
  rejected:  { label: "Rejected",     color: "bg-red-50 text-red-600 border-red-200",          icon: XCircle },
  withdrawn: { label: "Withdrawn",    color: "bg-silver/10 text-silver border-silver/20",      icon: XCircle },
} as const;

const CHANGE_TYPE_LABELS = {
  create: "New product",
  update: "Edit product",
  delete: "Delete product",
} as const;

export default async function VendorDashboardPage() {
  const vendor = await getMyVendorProfile();

  // Not logged in or not a vendor → redirect to login
  if (!vendor) redirect("/vendor/login");

  // Suspended vendors see a block screen
  if (vendor.status === "suspended" || vendor.status === "rejected") {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center px-4">
        <div className="max-w-sm text-center bg-white border border-silver/10 p-10">
          <p className="font-heading text-xl text-obsidian mb-3">Account Suspended</p>
          <p className="text-silver text-sm">
            Your vendor account has been suspended. Please contact HYS for assistance.
          </p>
        </div>
      </div>
    );
  }

  const [changes, assignedRequests] = await Promise.all([
    getMyPendingChanges(),
    getMyAssignedRequests(),
  ]);

  const pending  = changes.filter((c) => c.review_status === "pending").length;
  const approved = changes.filter((c) => c.review_status === "approved").length;
  const rejected = changes.filter((c) => c.review_status === "rejected").length;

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

      <main className="max-w-4xl mx-auto px-6 py-10">

        {/* Welcome */}
        <div className="mb-10">
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-1">Dashboard</p>
          <h1 className="font-heading text-3xl text-obsidian">
            Hello, {vendor.contact_name.split(" ")[0]}
          </h1>
          <p className="text-silver text-sm mt-1">{vendor.city} · {vendor.phone}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { label: "Under Review", value: pending,  color: "text-amber-600" },
            { label: "Approved",     value: approved, color: "text-emerald-600" },
            { label: "Rejected",     value: rejected, color: "text-red-500" },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-silver/10 p-6">
              <p className={`text-3xl font-heading ${s.color}`}>{s.value}</p>
              <p className="text-silver text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Submit new product CTA */}
        <div className="bg-obsidian p-6 flex items-center justify-between mb-10">
          <div>
            <p className="text-ivory font-heading text-lg">Submit a New Product</p>
            <p className="text-silver text-sm mt-1">
              All submissions go through admin review before going live.
            </p>
          </div>
          <Link href="/vendor/submit">
            <Button className="bg-gold text-obsidian hover:bg-gold-light shrink-0">
              <Plus className="w-4 h-4 mr-2" />
              Submit Product
            </Button>
          </Link>
        </div>

        {/* Assigned custom requests */}
        {assignedRequests.length > 0 && (
          <div className="mb-10">
            <h2 className="font-heading text-xl text-obsidian mb-4">
              Custom Orders Assigned to You
            </h2>
            <div className="bg-white border border-silver/10 overflow-hidden">
              {assignedRequests.map((req) => {
                const furnitureLabel = FURNITURE_TYPES.find(f => f.value === req.furniture_type)?.label ?? req.furniture_type;
                const styleLabel     = STYLES.find(s => s.value === req.style)?.label ?? req.style;
                const budgetLabel    = BUDGET_RANGES.find(b => b.value === req.budget)?.label ?? req.budget;
                return (
                  <div key={req.id} className="p-4 border-b border-silver/10 last:border-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-medium text-obsidian">{req.name}</p>
                        <p className="text-sm text-silver mt-0.5">
                          {furnitureLabel} · {styleLabel} · {budgetLabel}
                        </p>
                        {req.description && (
                          <p className="text-xs text-ash mt-1 italic">&ldquo;{req.description}&rdquo;</p>
                        )}
                        {req.vendor_note && (
                          <div className="mt-2 bg-gold/5 border border-gold/20 px-3 py-2 text-xs text-ash">
                            <span className="text-gold font-medium">Note from HYS: </span>
                            {req.vendor_note}
                          </div>
                        )}
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-xs text-silver">{formatDate(req.assigned_at ?? req.created_at)}</p>
                        <a
                          href={`https://wa.me/${req.phone}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block mt-2 text-xs bg-obsidian text-ivory px-3 py-1.5 hover:bg-charcoal transition-colors"
                        >
                          WhatsApp Customer
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Submissions history */}
        <div>
          <h2 className="font-heading text-xl text-obsidian mb-4">Your Submissions</h2>

          <div className="bg-white border border-silver/10 overflow-hidden">
            {changes.length === 0 ? (
              <div className="p-10 text-center">
                <Package className="w-8 h-8 text-silver/40 mx-auto mb-3" />
                <p className="text-silver text-sm">No submissions yet.</p>
                <p className="text-silver/60 text-xs mt-1">
                  Submit your first product to get started.
                </p>
              </div>
            ) : (
              changes.map((change) => {
                const cfg = CHANGE_STATUS_CONFIG[change.review_status as keyof typeof CHANGE_STATUS_CONFIG];
                const Icon = cfg?.icon ?? Clock;
                const name =
                  (change.after_snapshot as { name?: string } | null)?.name ??
                  (change.before_snapshot as { name?: string } | null)?.name ??
                  "Product";

                return (
                  <div
                    key={change.id}
                    className="flex items-center justify-between p-4 border-b border-silver/10 last:border-0"
                  >
                    <div>
                      <p className="font-medium text-obsidian text-sm">{name}</p>
                      <p className="text-xs text-silver mt-0.5 capitalize">
                        {CHANGE_TYPE_LABELS[change.change_type as keyof typeof CHANGE_TYPE_LABELS]}
                        {" · "}
                        {formatDate(change.created_at)}
                      </p>
                      {change.review_status === "rejected" && change.rejection_reason && (
                        <p className="text-xs text-red-500 mt-1 italic">
                          Reason: {change.rejection_reason}
                        </p>
                      )}
                      {change.vendor_note && (
                        <p className="text-xs text-silver/60 italic mt-0.5">
                          &ldquo;{change.vendor_note}&rdquo;
                        </p>
                      )}
                    </div>

                    <span className={`flex items-center gap-1.5 text-xs px-2 py-1 border rounded-full shrink-0 ${cfg?.color}`}>
                      <Icon className="w-3 h-3" />
                      {cfg?.label}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

