import { getPendingChanges } from "@/actions/vendor";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle, XCircle, ArrowRight } from "lucide-react";

const STATUS_CONFIG = {
  pending:  { label: "Pending",  color: "bg-amber-500/10 text-amber-600 border-amber-200",  icon: Clock },
  approved: { label: "Approved", color: "bg-emerald-500/10 text-emerald-600 border-emerald-200", icon: CheckCircle },
  rejected: { label: "Rejected", color: "bg-red-500/10 text-red-600 border-red-200",        icon: XCircle },
  withdrawn:{ label: "Withdrawn",color: "bg-silver/10 text-silver border-silver/20",         icon: XCircle },
} as const;

const CHANGE_LABELS = {
  create: "New Product",
  update: "Edit Product",
  delete: "Delete Product",
} as const;

export default async function ApprovalsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const activeFilter = (status as keyof typeof STATUS_CONFIG) ?? "pending";

  const [allChanges, filtered] = await Promise.all([
    getPendingChanges(),
    getPendingChanges(activeFilter),
  ]);

  const counts = {
    pending:  allChanges.filter((c) => c.review_status === "pending").length,
    approved: allChanges.filter((c) => c.review_status === "approved").length,
    rejected: allChanges.filter((c) => c.review_status === "rejected").length,
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-3xl text-obsidian">Approval Queue</h1>
        <p className="text-silver text-sm mt-1">
          Review vendor product submissions before they go live.
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6">
        {(["pending", "approved", "rejected"] as const).map((s) => (
          <Link
            key={s}
            href={`/admin/approvals?status=${s}`}
            className={`flex items-center gap-2 px-4 py-2 text-sm border transition-colors ${
              activeFilter === s
                ? "bg-obsidian text-ivory border-obsidian"
                : "bg-white text-ash border-silver/20 hover:border-gold/40"
            }`}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
            <span
              className={`text-xs px-1.5 py-0.5 rounded-full ${
                activeFilter === s ? "bg-gold/20 text-gold" : "bg-silver/10 text-silver"
              }`}
            >
              {counts[s as keyof typeof counts] ?? 0}
            </span>
          </Link>
        ))}
      </div>

      {/* Changes list */}
      <div className="bg-white border border-silver/10 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-silver">
              {activeFilter === "pending"
                ? "No pending changes — all caught up."
                : `No ${activeFilter} changes.`}
            </p>
          </div>
        ) : (
          filtered.map((change) => {
            const cfg = STATUS_CONFIG[change.review_status as keyof typeof STATUS_CONFIG];
            const Icon = cfg?.icon ?? Clock;
            const productName =
              change.after_snapshot?.name ??
              change.before_snapshot?.name ??
              (change.product as { name?: string } | undefined)?.name ??
              "Unknown Product";

            return (
              <Link
                key={change.id}
                href={`/admin/approvals/${change.id}`}
                className="flex items-center gap-4 p-4 border-b border-silver/10 last:border-0 hover:bg-pearl/50 transition-colors group"
              >
                {/* Change type badge */}
                <div className="flex-shrink-0">
                  <span
                    className={`text-xs font-medium px-2 py-1 uppercase tracking-wider border ${
                      change.change_type === "create"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : change.change_type === "delete"
                        ? "bg-red-50 text-red-700 border-red-200"
                        : "bg-blue-50 text-blue-700 border-blue-200"
                    }`}
                  >
                    {CHANGE_LABELS[change.change_type as keyof typeof CHANGE_LABELS]}
                  </span>
                </div>

                {/* Product name + vendor */}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-obsidian truncate">{productName}</p>
                  <p className="text-sm text-silver mt-0.5">
                    {(change.vendor as { business_name?: string } | undefined)?.business_name ?? "Direct submission"}
                    {" · "}
                    {formatDate(change.created_at)}
                  </p>
                  {change.vendor_note && (
                    <p className="text-xs text-ash italic mt-1 truncate">
                      &ldquo;{change.vendor_note}&rdquo;
                    </p>
                  )}
                </div>

                {/* Status */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className={`flex items-center gap-1.5 text-xs px-2 py-1 border rounded-full ${cfg?.color}`}>
                    <Icon className="w-3 h-3" />
                    {cfg?.label}
                  </span>
                  <ArrowRight className="w-4 h-4 text-silver group-hover:text-gold transition-colors" />
                </div>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}
