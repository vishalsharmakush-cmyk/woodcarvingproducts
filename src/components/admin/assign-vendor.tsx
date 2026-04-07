"use client";

import { useState } from "react";
import { assignRequestToVendor } from "@/actions/custom-requests";
import { UserCheck, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Vendor } from "@/lib/types";

interface Props {
  requestId: string;
  assignedVendorId: string | null;
  vendors: Pick<Vendor, "id" | "business_name" | "contact_name" | "city">[];
  onAssigned: (vendorId: string | null) => void;
}

export function AssignVendor({ requestId, assignedVendorId, vendors, onAssigned }: Props) {
  const [selected, setSelected] = useState(assignedVendorId ?? "");
  const [note,     setNote]     = useState("");
  const [saving,   setSaving]   = useState(false);
  const [done,     setDone]     = useState(false);

  const currentVendor = vendors.find((v) => v.id === assignedVendorId);

  const handleAssign = async () => {
    setSaving(true);
    try {
      await assignRequestToVendor(requestId, selected || null, note || undefined);
      onAssigned(selected || null);
      setDone(true);
      setTimeout(() => setDone(false), 2500);
    } finally {
      setSaving(false);
    }
  };

  const handleUnassign = async () => {
    setSaving(true);
    try {
      await assignRequestToVendor(requestId, null);
      setSelected("");
      onAssigned(null);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white border border-silver/10 p-6 space-y-4">
      <h3 className="text-xs uppercase tracking-wider text-silver flex items-center gap-2">
        <UserCheck className="w-3.5 h-3.5" />
        Assign to Vendor
      </h3>

      {/* Currently assigned */}
      {currentVendor && (
        <div className="flex items-center justify-between bg-gold/5 border border-gold/20 px-3 py-2.5 text-sm">
          <div>
            <p className="font-medium text-obsidian">{currentVendor.business_name}</p>
            <p className="text-xs text-silver">{currentVendor.city}</p>
          </div>
          <button
            onClick={handleUnassign}
            disabled={saving}
            className="text-silver hover:text-red-500 transition-colors ml-2"
            title="Remove assignment"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Vendor dropdown */}
      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        className="w-full border border-silver/30 bg-white px-3 py-2.5 text-sm text-obsidian focus:outline-none focus:border-gold/50"
      >
        <option value="">— Select a vendor —</option>
        {vendors.map((v) => (
          <option key={v.id} value={v.id}>
            {v.business_name} · {v.city}
          </option>
        ))}
      </select>

      {/* Note to vendor */}
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Note for the vendor (optional) — e.g. customer budget, special requirements…"
        rows={2}
        className="w-full border border-silver/30 bg-white px-3 py-2 text-sm text-obsidian placeholder-silver focus:outline-none focus:border-gold/50 resize-none"
      />

      <Button
        onClick={handleAssign}
        disabled={saving || !selected || selected === assignedVendorId}
        size="sm"
        className="w-full"
      >
        {saving ? (
          <><Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />Assigning…</>
        ) : done ? (
          "Assigned!"
        ) : (
          "Assign Vendor"
        )}
      </Button>
    </div>
  );
}
