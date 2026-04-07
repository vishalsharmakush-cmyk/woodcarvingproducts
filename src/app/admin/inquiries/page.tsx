"use client";

import { useEffect, useState } from "react";
import { getCustomRequests } from "@/actions/custom-requests";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { REQUEST_STATUSES } from "@/lib/constants";
import Link from "next/link";
import type { CustomRequest, RequestStatus } from "@/lib/types";

export default function AdminInquiriesPage() {
  const [requests, setRequests] = useState<CustomRequest[]>([]);
  const [filter, setFilter] = useState<RequestStatus | "all">("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCustomRequests().then((data) => {
      setRequests(data);
      setLoading(false);
    });
  }, []);

  const filtered =
    filter === "all" ? requests : requests.filter((r) => r.status === filter);

  const statusCounts = REQUEST_STATUSES.map((s) => ({
    ...s,
    count: requests.filter((r) => r.status === s.value).length,
  }));

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-silver">Loading inquiries...</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-heading text-3xl text-obsidian mb-8">Inquiries</h1>

      {/* Status filters */}
      <div className="flex flex-wrap gap-3 mb-8">
        <button
          onClick={() => setFilter("all")}
          className={cn(
            "text-xs tracking-wider uppercase px-4 py-2 border transition-all",
            filter === "all"
              ? "border-obsidian text-obsidian"
              : "border-silver/30 text-silver hover:border-ash"
          )}
        >
          All ({requests.length})
        </button>
        {statusCounts.map((s) => (
          <button
            key={s.value}
            onClick={() => setFilter(s.value as RequestStatus)}
            className={cn(
              "text-xs tracking-wider uppercase px-4 py-2 border transition-all",
              filter === s.value
                ? "border-obsidian text-obsidian"
                : "border-silver/30 text-silver hover:border-ash"
            )}
          >
            {s.label} ({s.count})
          </button>
        ))}
      </div>

      {/* List */}
      <div className="bg-white border border-silver/10">
        {filtered.map((req) => {
          const statusConfig = REQUEST_STATUSES.find((s) => s.value === req.status);
          return (
            <Link
              key={req.id}
              href={`/admin/inquiries/${req.id}`}
              className="flex items-center justify-between p-5 border-b border-silver/10 last:border-0 hover:bg-pearl/50 transition-colors"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <p className="font-medium text-obsidian">{req.name}</p>
                  <span
                    className={cn(
                      "text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full text-white",
                      statusConfig?.color ?? "bg-gray-500"
                    )}
                  >
                    {statusConfig?.label}
                  </span>
                </div>
                <p className="text-sm text-silver capitalize">
                  {req.furniture_type.replace("-", " ")} &middot; {req.style} &middot;{" "}
                  {req.wood_type}
                </p>
              </div>
              <div className="text-right ml-4">
                <p className="text-sm text-silver">{formatDate(req.created_at)}</p>
                <p className="text-xs text-silver/60">{req.city}</p>
              </div>
            </Link>
          );
        })}

        {filtered.length === 0 && (
          <p className="p-8 text-center text-silver">No inquiries found</p>
        )}
      </div>
    </div>
  );
}
