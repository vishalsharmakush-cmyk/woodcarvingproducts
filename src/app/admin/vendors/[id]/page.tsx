"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  getVendor,
  createVendor,
  updateVendor,
  deleteVendor,
  activateVendor,
  suspendVendor,
  regenerateInviteToken,
} from "@/actions/vendors";
import {
  Trash2,
  CheckCircle,
  PauseCircle,
  RefreshCw,
  Copy,
  Check,
} from "lucide-react";
import type { VendorStatus } from "@/lib/types";

const STATUS_OPTIONS: { value: VendorStatus; label: string }[] = [
  { value: "pending",   label: "Pending — awaiting activation" },
  { value: "active",    label: "Active — can submit products" },
  { value: "suspended", label: "Suspended — access paused" },
  { value: "rejected",  label: "Rejected — not onboarded" },
];

export default function VendorEditPage() {
  const params  = useParams();
  const router  = useRouter();
  const isNew   = params.id === "new";

  const [loading, setLoading]   = useState(!isNew);
  const [saving, setSaving]     = useState(false);
  const [copied, setCopied]     = useState(false);

  // Fields
  const [businessName,  setBusinessName]  = useState("");
  const [contactName,   setContactName]   = useState("");
  const [phone,         setPhone]         = useState("");
  const [city,          setCity]          = useState("");
  const [bio,           setBio]           = useState("");
  const [status,        setStatus]        = useState<VendorStatus>("active");
  const [internalScore, setInternalScore] = useState("100");
  const [fraudFlags,    setFraudFlags]    = useState("0");
  const [fraudNotes,    setFraudNotes]    = useState("");
  const [inviteToken,   setInviteToken]   = useState<string | null>(null);

  useEffect(() => {
    if (!isNew) {
      getVendor(params.id as string).then((v) => {
        if (v) {
          setBusinessName(v.business_name);
          setContactName(v.contact_name);
          setPhone(v.phone);
          setCity(v.city);
          setBio(v.bio ?? "");
          setStatus(v.status);
          setInternalScore(String(v.internal_score));
          setFraudFlags(String(v.fraud_flags));
          setFraudNotes(v.fraud_notes ?? "");
          setInviteToken(v.invite_token);
        }
        setLoading(false);
      });
    }
  }, [isNew, params.id]);

  const handleSave = async () => {
    if (!businessName || !contactName || !phone || !city) return;
    setSaving(true);
    try {
      const payload = {
        business_name:  businessName,
        contact_name:   contactName,
        phone,
        city,
        bio:            bio || undefined,
        status,
        internal_score: parseInt(internalScore) || 100,
        fraud_flags:    parseInt(fraudFlags) || 0,
        fraud_notes:    fraudNotes || undefined,
      };

      if (isNew) {
        await createVendor(payload);
      } else {
        await updateVendor(params.id as string, payload);
      }
      router.push("/admin/vendors");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this vendor? This cannot be undone.")) return;
    await deleteVendor(params.id as string);
    router.push("/admin/vendors");
  };

  const handleActivate = async () => {
    await activateVendor(params.id as string);
    setStatus("active");
  };

  const handleSuspend = async () => {
    await suspendVendor(params.id as string);
    setStatus("suspended");
  };

  const handleRegenerateToken = async () => {
    const token = await regenerateInviteToken(params.id as string);
    setInviteToken(token);
  };

  const copyInviteLink = () => {
    const url = `${window.location.origin}/vendor/register?token=${inviteToken}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-silver">Loading…</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-heading text-3xl text-obsidian">
          {isNew ? "Add Vendor" : "Edit Vendor"}
        </h1>
        {!isNew && (
          <div className="flex items-center gap-3">
            {status !== "active" ? (
              <button
                onClick={handleActivate}
                className="flex items-center gap-1.5 text-sm text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                <CheckCircle className="w-4 h-4" />
                Activate
              </button>
            ) : (
              <button
                onClick={handleSuspend}
                className="flex items-center gap-1.5 text-sm text-amber-600 hover:text-amber-700 transition-colors"
              >
                <PauseCircle className="w-4 h-4" />
                Suspend
              </button>
            )}
            <button
              onClick={handleDelete}
              className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        )}
      </div>

      <div className="space-y-8">

        {/* ── Business info ── */}
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wider text-gold">Business Details</p>
          <div className="border-b border-silver/10 pb-8 pt-4 space-y-6">
            <Input
              id="businessName"
              label="Business / Brand Name"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="e.g. Ansari Wood Crafts"
              required
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Input
                id="contactName"
                label="Contact Person"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="e.g. Mohammed Ansari"
                required
              />
              <Input
                id="phone"
                label="Phone / WhatsApp"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 9876543210"
                required
              />
            </div>
            <Input
              id="city"
              label="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Saharanpur"
              required
            />
            <Textarea
              id="bio"
              label="About the Vendor (optional)"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Brief description of their craft, speciality, years of experience…"
              rows={3}
            />
          </div>
        </div>

        {/* ── Account settings ── */}
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wider text-gold">Account Settings</p>
          <div className="border-b border-silver/10 pb-8 pt-4 space-y-6">
            <Select
              id="status"
              label="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value as VendorStatus)}
              options={STATUS_OPTIONS}
              placeholder="Select status"
            />
          </div>
        </div>

        {/* ── Internal scoring (hidden from vendor) ── */}
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-wider text-gold">
            Internal Scoring
            <span className="ml-2 text-silver normal-case tracking-normal">— not visible to vendor</span>
          </p>
          <div className="border-b border-silver/10 pb-8 pt-4 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <Input
                  id="internalScore"
                  label="Trust Score (0 – 100)"
                  value={internalScore}
                  onChange={(e) => setInternalScore(e.target.value)}
                  placeholder="100"
                />
                <p className="text-xs text-silver mt-1">
                  100 = fully trusted, 0 = high risk. Affects approval priority.
                </p>
              </div>
              <div>
                <Input
                  id="fraudFlags"
                  label="Fraud Flag Count"
                  value={fraudFlags}
                  onChange={(e) => setFraudFlags(e.target.value)}
                  placeholder="0"
                />
                <p className="text-xs text-silver mt-1">
                  Auto-highlighted on dashboard if &gt; 0.
                </p>
              </div>
            </div>
            <Textarea
              id="fraudNotes"
              label="Internal Notes (fraud / risk)"
              value={fraudNotes}
              onChange={(e) => setFraudNotes(e.target.value)}
              placeholder="Any suspicious activity, complaints, disputes…"
              rows={2}
            />
          </div>
        </div>

        {/* ── Invite link ── */}
        {!isNew && inviteToken && (
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-wider text-gold">Invite Link</p>
            <div className="border-b border-silver/10 pb-8 pt-4 space-y-3">
              <p className="text-sm text-ash">
                Share this link with the vendor to let them register and connect their account.
              </p>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-xs bg-pearl border border-silver/20 px-3 py-2 truncate text-silver">
                  {typeof window !== "undefined"
                    ? `${window.location.origin}/vendor/register?token=${inviteToken}`
                    : `/vendor/register?token=${inviteToken}`}
                </code>
                <button
                  onClick={copyInviteLink}
                  className="flex items-center gap-1.5 text-xs border border-silver/20 px-3 py-2 hover:border-gold/40 transition-colors shrink-0"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <button
                onClick={handleRegenerateToken}
                className="flex items-center gap-1.5 text-xs text-silver hover:text-obsidian transition-colors"
              >
                <RefreshCw className="w-3 h-3" />
                Regenerate link
              </button>
            </div>
          </div>
        )}

        {/* ── Actions ── */}
        <div className="flex gap-4 pt-2">
          <Button
            onClick={handleSave}
            disabled={saving || !businessName || !contactName || !phone || !city}
          >
            {saving ? "Saving…" : isNew ? "Create Vendor" : "Save Changes"}
          </Button>
          <Button variant="ghost" onClick={() => router.push("/admin/vendors")}>
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}
