"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { approveChange, rejectChange } from "@/actions/vendor";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";

interface Props {
  changeId: string;
}

export function ApprovalActions({ changeId }: Props) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "approving" | "rejecting">("idle");
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleApprove = async () => {
    setState("approving");
    setError(null);
    try {
      await approveChange(changeId);
      router.push("/admin/approvals");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to approve");
      setState("idle");
    }
  };

  const handleReject = async () => {
    if (!reason.trim()) {
      setError("Please provide a rejection reason.");
      return;
    }
    setState("rejecting");
    setError(null);
    try {
      await rejectChange(changeId, reason.trim());
      router.push("/admin/approvals");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to reject");
      setState("rejecting");
    }
  };

  return (
    <div className="flex flex-col items-end gap-3">
      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}

      {!showRejectForm ? (
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => setShowRejectForm(true)}
            disabled={state !== "idle"}
            className="border-red-200 text-red-600 hover:bg-red-50 hover:border-red-400"
          >
            <XCircle className="w-4 h-4 mr-2" />
            Reject
          </Button>
          <Button
            onClick={handleApprove}
            disabled={state !== "idle"}
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            {state === "approving" ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <CheckCircle className="w-4 h-4 mr-2" />
            )}
            {state === "approving" ? "Approving…" : "Approve & Publish"}
          </Button>
        </div>
      ) : (
        <div className="w-72 space-y-3">
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Reason for rejection (shown to vendor)…"
            rows={3}
            className="w-full text-sm border border-silver/30 p-3 resize-none focus:outline-none focus:border-gold/50 bg-white"
          />
          <div className="flex gap-2 justify-end">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setShowRejectForm(false);
                setReason("");
                setError(null);
              }}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              onClick={handleReject}
              disabled={state !== "idle"}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              {state === "rejecting" ? (
                <Loader2 className="w-3 h-3 mr-1 animate-spin" />
              ) : (
                <XCircle className="w-3 h-3 mr-1" />
              )}
              {state === "rejecting" ? "Rejecting…" : "Confirm Reject"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
