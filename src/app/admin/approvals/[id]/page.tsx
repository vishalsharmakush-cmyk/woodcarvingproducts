import { getPendingChange } from "@/actions/vendor";
import { ApprovalActions } from "@/components/admin/approval-actions";
import { ApprovalEditForm } from "@/components/admin/approval-edit-form";
import { getImageUrl, formatDate } from "@/lib/utils";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Product } from "@/lib/types";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ApprovalDetailPage({ params }: Props) {
  const { id } = await params;
  const change = await getPendingChange(id);
  if (!change) notFound();

  const before = change.before_snapshot as Partial<Product> | null;
  const after  = change.after_snapshot  as Partial<Product> | null;

  const FIELDS: { key: keyof Product; label: string }[] = [
    { key: "name",               label: "Product Name" },
    { key: "description",        label: "Description" },
    { key: "category",           label: "Category" },
    { key: "wood_type",          label: "Wood Type" },
    { key: "dimensions",         label: "Dimensions" },
    { key: "weight",             label: "Weight" },
    { key: "price_range",        label: "Price Range" },
    { key: "artisan_story",      label: "Artisan Story" },
    { key: "crafting_time",      label: "Crafting Time" },
    { key: "care_instructions",  label: "Care Instructions" },
    { key: "is_featured",        label: "Featured" },
    { key: "is_custom_available",label: "Custom Available" },
    { key: "status",             label: "Status" },
    { key: "tags",               label: "Tags" },
  ];

  return (
    <div className="max-w-5xl">
      {/* Back */}
      <Link
        href="/admin/approvals"
        className="inline-flex items-center gap-2 text-sm text-silver hover:text-obsidian transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Approval Queue
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span
              className={`text-xs font-medium px-2 py-1 uppercase tracking-wider border ${
                change.change_type === "create"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : change.change_type === "delete"
                  ? "bg-red-50 text-red-700 border-red-200"
                  : "bg-blue-50 text-blue-700 border-blue-200"
              }`}
            >
              {change.change_type === "create"
                ? "New Product"
                : change.change_type === "update"
                ? "Edit Product"
                : "Delete Product"}
            </span>
            <span
              className={`text-xs px-2 py-1 rounded-full border ${
                change.review_status === "pending"
                  ? "bg-amber-50 text-amber-700 border-amber-200"
                  : change.review_status === "approved"
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-red-50 text-red-700 border-red-200"
              }`}
            >
              {change.review_status.charAt(0).toUpperCase() +
                change.review_status.slice(1)}
            </span>
          </div>
          <h1 className="font-heading text-3xl text-obsidian">
            {after?.name ?? before?.name ?? "Product Change"}
          </h1>
          <p className="text-silver text-sm mt-1">
            Submitted {formatDate(change.created_at)}
            {(change.vendor as { business_name?: string } | undefined)?.business_name && (
              <> by {(change.vendor as { business_name: string }).business_name}</>
            )}
          </p>
        </div>

        {/* Approve / Reject / Edit actions */}
        {change.review_status === "pending" && (
          <div className="flex flex-wrap gap-2">
            <ApprovalEditForm changeId={change.id} snapshot={after ?? {}} />
            <ApprovalActions changeId={change.id} />
          </div>
        )}
      </div>

      {/* Vendor note */}
      {change.vendor_note && (
        <div className="mb-8 p-4 bg-gold/5 border border-gold/20">
          <p className="text-xs uppercase tracking-wider text-gold mb-1">
            Note from vendor
          </p>
          <p className="text-ash text-sm italic">&ldquo;{change.vendor_note}&rdquo;</p>
        </div>
      )}

      {/* Rejection reason */}
      {change.review_status === "rejected" && change.rejection_reason && (
        <div className="mb-8 p-4 bg-red-50 border border-red-200">
          <p className="text-xs uppercase tracking-wider text-red-500 mb-1">
            Rejection reason
          </p>
          <p className="text-red-700 text-sm">{change.rejection_reason}</p>
        </div>
      )}

      {/* Before / After comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* BEFORE */}
        <div className="bg-white border border-silver/10 overflow-hidden">
          <div className="px-6 py-4 border-b border-silver/10 bg-silver/5">
            <h2 className="text-sm font-medium text-silver uppercase tracking-wider">
              {change.change_type === "create" ? "No previous state" : "Before"}
            </h2>
          </div>
          {before ? (
            <div className="p-6 space-y-3">
              {FIELDS.map(({ key, label }) => {
                const val = before[key];
                if (val === undefined || val === null) return null;
                const displayVal = Array.isArray(val) ? val.join(", ") : String(val);
                return (
                  <div key={key} className="grid grid-cols-2 gap-2 text-sm">
                    <span className="text-silver">{label}</span>
                    <span className="text-ash">{displayVal || "—"}</span>
                  </div>
                );
              })}
              {before.images && before.images.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs text-silver uppercase tracking-wider mb-2">Images</p>
                  <div className="flex flex-wrap gap-2">
                    {before.images.map((img, i) => (
                      <img
                        key={i}
                        src={getImageUrl(img)}
                        alt=""
                        className="w-20 h-20 object-cover border border-silver/20"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="p-6 text-silver text-sm">
              {change.change_type === "create"
                ? "This is a new product — no existing state."
                : "Before snapshot unavailable."}
            </p>
          )}
        </div>

        {/* AFTER */}
        <div className="bg-white border border-silver/10 overflow-hidden">
          <div className="px-6 py-4 border-b border-silver/10 bg-emerald-50/50">
            <h2 className="text-sm font-medium text-emerald-600 uppercase tracking-wider">
              {change.change_type === "delete" ? "Will be archived" : "After (proposed)"}
            </h2>
          </div>
          {after ? (
            <div className="p-6 space-y-3">
              {FIELDS.map(({ key, label }) => {
                const beforeVal = before?.[key];
                const afterVal  = after[key];
                if (afterVal === undefined || afterVal === null) return null;

                const beforeDisplay = Array.isArray(beforeVal)
                  ? beforeVal.join(", ")
                  : String(beforeVal ?? "");
                const afterDisplay = Array.isArray(afterVal)
                  ? afterVal.join(", ")
                  : String(afterVal);

                const changed = beforeDisplay !== afterDisplay;

                return (
                  <div
                    key={key}
                    className={`grid grid-cols-2 gap-2 text-sm ${
                      changed ? "bg-emerald-50/60 -mx-2 px-2 py-1 rounded" : ""
                    }`}
                  >
                    <span className="text-silver">{label}</span>
                    <span className={changed ? "text-emerald-700 font-medium" : "text-ash"}>
                      {afterDisplay || "—"}
                    </span>
                  </div>
                );
              })}
              {after.images && after.images.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs text-silver uppercase tracking-wider mb-2">Images</p>
                  <div className="flex flex-wrap gap-2">
                    {after.images.map((img, i) => (
                      <img
                        key={i}
                        src={getImageUrl(img)}
                        alt=""
                        className="w-20 h-20 object-cover border border-silver/20"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="p-6 text-silver text-sm">
              {change.change_type === "delete"
                ? "Product will be archived (soft-delete). No new state."
                : "After snapshot unavailable."}
            </p>
          )}
        </div>
      </div>

      {/* Edit before approve — full form below comparison */}
      {change.review_status === "pending" && after && (
        <ApprovalEditForm changeId={change.id} snapshot={after} />
      )}
    </div>
  );
}
