"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getCustomRequest, updateRequestStatus } from "@/actions/custom-requests";
import { getVendors } from "@/actions/vendors";
import { REQUEST_STATUSES, FURNITURE_TYPES, STYLES, WOOD_TYPES, BUDGET_RANGES } from "@/lib/constants";
import { formatDate, getImageUrl } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { AssignVendor } from "@/components/admin/assign-vendor";
import { ArrowLeft, Phone, MapPin, Calendar } from "lucide-react";
import type { CustomRequest, RequestStatus, Vendor } from "@/lib/types";

function getLabel(list: readonly { value: string; label: string }[], value: string) {
  return list.find((i) => i.value === value)?.label ?? value;
}

export default function InquiryDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [request,  setRequest]  = useState<CustomRequest | null>(null);
  const [vendors,  setVendors]  = useState<Pick<Vendor,"id"|"business_name"|"contact_name"|"city">[]>([]);
  const [loading,  setLoading]  = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    Promise.all([
      getCustomRequest(params.id as string),
      getVendors("active"),
    ]).then(([req, vens]) => {
      setRequest(req);
      setVendors(vens);
      setLoading(false);
    });
  }, [params.id]);

  const handleStatusChange = async (status: RequestStatus) => {
    if (!request) return;
    setUpdating(true);
    await updateRequestStatus(request.id, status);
    setRequest((prev) => prev ? { ...prev, status } : null);
    setUpdating(false);
  };

  if (loading) return <div className="flex items-center justify-center h-64"><p className="text-silver">Loading…</p></div>;
  if (!request) return <div className="text-center py-20"><p className="text-silver">Inquiry not found</p></div>;

  const whatsappUrl = buildWhatsAppUrl({
    type: "custom",
    furnitureType: getLabel(FURNITURE_TYPES, request.furniture_type),
    style: getLabel(STYLES, request.style),
    woodType: getLabel(WOOD_TYPES, request.wood_type),
    budget: getLabel(BUDGET_RANGES, request.budget),
    description: request.description ?? undefined,
    name: request.name,
  });

  return (
    <div className="max-w-4xl">
      <button onClick={() => router.push("/admin/inquiries")} className="flex items-center gap-2 text-sm text-silver hover:text-ash mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" />Back to Inquiries
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h1 className="font-heading text-3xl text-obsidian mb-2">{request.name}</h1>
            <div className="flex items-center gap-4 text-sm text-silver">
              <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" />{request.phone}</span>
              {request.city && <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{request.city}</span>}
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{formatDate(request.created_at)}</span>
            </div>
          </div>

          <div className="bg-white border border-silver/10 p-6">
            <h2 className="font-heading text-xl text-obsidian mb-4">Requirements</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                ["Furniture Type", getLabel(FURNITURE_TYPES, request.furniture_type)],
                ["Style",          getLabel(STYLES, request.style)],
                ["Wood Type",      getLabel(WOOD_TYPES, request.wood_type)],
                ["Budget",         getLabel(BUDGET_RANGES, request.budget)],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs uppercase tracking-wider text-silver mb-1">{label}</p>
                  <p className="text-obsidian capitalize">{value}</p>
                </div>
              ))}
            </div>
            {request.description && (
              <div className="pt-4 border-t border-silver/10 mt-4">
                <p className="text-xs uppercase tracking-wider text-silver mb-2">Vision</p>
                <p className="text-ash leading-relaxed">{request.description}</p>
              </div>
            )}
          </div>

          {request.image_url && (
            <div>
              <h2 className="font-heading text-xl text-obsidian mb-4">Inspiration Image</h2>
              <img src={getImageUrl(request.image_url)} alt="Customer inspiration" className="max-w-md border border-silver/10" />
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Status */}
          <div className="bg-white border border-silver/10 p-6">
            <h3 className="text-xs uppercase tracking-wider text-silver mb-4">Status</h3>
            <div className="space-y-2">
              {REQUEST_STATUSES.map((s) => (
                <button
                  key={s.value}
                  onClick={() => handleStatusChange(s.value as RequestStatus)}
                  disabled={updating}
                  className={cn(
                    "w-full text-left px-4 py-2.5 text-sm rounded transition-all",
                    request.status === s.value ? "bg-obsidian text-ivory" : "hover:bg-pearl text-ash"
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Assign to vendor */}
          <AssignVendor
            requestId={request.id}
            assignedVendorId={request.assigned_vendor_id}
            vendors={vendors}
            onAssigned={(vid) => setRequest((prev) => prev ? { ...prev, assigned_vendor_id: vid } : null)}
          />

          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <Button size="md" className="w-full">Open in WhatsApp</Button>
          </a>
          <a href={`tel:${request.phone}`}>
            <Button size="md" variant="outline" className="w-full mt-3">Call Customer</Button>
          </a>
        </div>
      </div>
    </div>
  );
}
