"use client";

import { useState } from "react";
import { approveChangeWithEdits } from "@/actions/vendor";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle, Pencil, X } from "lucide-react";
import type { Product } from "@/lib/types";

interface Props {
  changeId: string;
  snapshot: Partial<Product>;
}

const EDITABLE_FIELDS: { key: keyof Product; label: string; multiline?: boolean }[] = [
  { key: "name",              label: "Product Name" },
  { key: "description",      label: "Description", multiline: true },
  { key: "category",         label: "Category" },
  { key: "wood_type",        label: "Wood Type" },
  { key: "dimensions",       label: "Dimensions" },
  { key: "weight",           label: "Weight" },
  { key: "price_range",      label: "Price Range" },
  { key: "artisan_story",    label: "Artisan Story", multiline: true },
  { key: "crafting_time",    label: "Crafting Time" },
  { key: "care_instructions",label: "Care Instructions", multiline: true },
  { key: "tags",             label: "Tags (comma separated)" },
];

export function ApprovalEditForm({ changeId, snapshot }: Props) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fields, setFields] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const { key } of EDITABLE_FIELDS) {
      const val = snapshot[key];
      init[key] = Array.isArray(val) ? val.join(", ") : String(val ?? "");
    }
    return init;
  });

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      const edits: Partial<Product> = {};
      for (const { key } of EDITABLE_FIELDS) {
        const raw = fields[key].trim();
        if (key === "tags") {
          (edits as Record<string, unknown>)[key] = raw
            ? raw.split(",").map((t) => t.trim()).filter(Boolean)
            : [];
        } else {
          (edits as Record<string, unknown>)[key] = raw || null;
        }
      }
      await approveChangeWithEdits(changeId, edits);
      window.location.href = "/admin/approvals";
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to approve with edits");
      setSaving(false);
    }
  };

  if (!editing) {
    return (
      <Button
        variant="outline"
        onClick={() => setEditing(true)}
        className="border-blue-200 text-blue-600 hover:bg-blue-50 hover:border-blue-400"
      >
        <Pencil className="w-4 h-4 mr-2" />
        Edit &amp; Approve
      </Button>
    );
  }

  return (
    <div className="mt-8 border border-blue-200 bg-blue-50/30 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-heading text-lg text-obsidian">Edit Before Approving</h3>
        <button
          onClick={() => setEditing(false)}
          className="text-silver hover:text-obsidian transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-4">
        {EDITABLE_FIELDS.map(({ key, label, multiline }) => (
          <div key={key} className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-start">
            <label className="text-sm text-silver pt-2">{label}</label>
            {multiline ? (
              <textarea
                value={fields[key]}
                onChange={(e) => setFields((p) => ({ ...p, [key]: e.target.value }))}
                rows={3}
                className="sm:col-span-2 w-full text-sm border border-silver/30 p-2.5 resize-none focus:outline-none focus:border-gold/50 bg-white"
              />
            ) : (
              <input
                type="text"
                value={fields[key]}
                onChange={(e) => setFields((p) => ({ ...p, [key]: e.target.value }))}
                className="sm:col-span-2 w-full text-sm border border-silver/30 p-2.5 focus:outline-none focus:border-gold/50 bg-white"
              />
            )}
          </div>
        ))}
      </div>

      {error && <p className="text-sm text-red-500 mt-4">{error}</p>}

      <div className="flex gap-3 mt-6">
        <Button
          onClick={handleSave}
          disabled={saving}
          className="bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          {saving ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <CheckCircle className="w-4 h-4 mr-2" />
          )}
          {saving ? "Saving…" : "Save Edits & Approve"}
        </Button>
        <Button variant="ghost" onClick={() => setEditing(false)} disabled={saving}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
