import { getVendors } from "@/actions/vendors";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { Plus, ShieldAlert, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const STATUS_STYLES: Record<string, string> = {
  active:    "bg-emerald-50 text-emerald-700 border-emerald-200",
  pending:   "bg-amber-50   text-amber-700   border-amber-200",
  suspended: "bg-red-50     text-red-600     border-red-200",
  rejected:  "bg-silver/10  text-silver      border-silver/20",
};

export default async function VendorsPage() {
  const vendors = await getVendors();

  const counts = {
    total:     vendors.length,
    active:    vendors.filter((v) => v.status === "active").length,
    pending:   vendors.filter((v) => v.status === "pending").length,
    suspended: vendors.filter((v) => v.status === "suspended").length,
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading text-3xl text-obsidian">Vendors</h1>
          <p className="text-silver text-sm mt-1">
            {counts.active} active · {counts.pending} pending · {counts.suspended} suspended
          </p>
        </div>
        <Link href="/admin/vendors/new">
          <Button size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Vendor
          </Button>
        </Link>
      </div>

      <div className="bg-white border border-silver/10 overflow-hidden">
        {/* Table header */}
        <div className="grid grid-cols-[1fr_140px_120px_80px_80px_100px] gap-4 p-4 border-b border-silver/10 text-xs uppercase tracking-wider text-silver">
          <span>Vendor</span>
          <span>City</span>
          <span>Status</span>
          <span>Score</span>
          <span>Flags</span>
          <span>Added</span>
        </div>

        {vendors.map((vendor) => (
          <Link
            key={vendor.id}
            href={`/admin/vendors/${vendor.id}`}
            className="grid grid-cols-[1fr_140px_120px_80px_80px_100px] gap-4 p-4 items-center border-b border-silver/10 last:border-0 hover:bg-pearl/50 transition-colors group"
          >
            {/* Name + contact */}
            <div>
              <p className="font-medium text-obsidian group-hover:text-gold transition-colors">
                {vendor.business_name}
              </p>
              <p className="text-sm text-silver mt-0.5">{vendor.contact_name} · {vendor.phone}</p>
            </div>

            <span className="text-sm text-ash">{vendor.city}</span>

            {/* Status badge */}
            <span>
              <span className={`text-xs px-2 py-0.5 border rounded-full capitalize ${STATUS_STYLES[vendor.status] ?? STATUS_STYLES.pending}`}>
                {vendor.status}
              </span>
            </span>

            {/* Internal score (0–100) */}
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-gold" />
              <span className="text-sm text-obsidian">{vendor.internal_score}</span>
            </div>

            {/* Fraud flags */}
            <div className="flex items-center gap-1">
              {vendor.fraud_flags > 0 ? (
                <>
                  <ShieldAlert className="w-3 h-3 text-red-500" />
                  <span className="text-sm text-red-500">{vendor.fraud_flags}</span>
                </>
              ) : (
                <span className="text-sm text-silver">—</span>
              )}
            </div>

            <span className="text-sm text-silver">{formatDate(vendor.created_at)}</span>
          </Link>
        ))}

        {vendors.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-silver mb-4">No vendors yet</p>
            <Link href="/admin/vendors/new">
              <Button size="sm" variant="outline">Add First Vendor</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
