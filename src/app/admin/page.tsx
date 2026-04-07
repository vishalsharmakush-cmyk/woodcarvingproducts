import { getCustomRequests } from "@/actions/custom-requests";
import { adminGetProducts } from "@/actions/products";
import { getPendingChanges } from "@/actions/vendor";
import {
  Package,
  MessageSquare,
  AlertCircle,
  TrendingUp,
  ClipboardCheck,
} from "lucide-react";
import Link from "next/link";

export default async function AdminDashboard() {
  const [{ data: products }, requests, pendingChanges] = await Promise.all([
    adminGetProducts(),
    getCustomRequests(),
    getPendingChanges("pending"),
  ]);

  const newRequests = requests.filter((r) => r.status === "new");
  const featuredCount = products.filter((p) => p.is_featured).length;

  const stats = [
    {
      label: "Total Products",
      value: products.length,
      icon: Package,
      href: "/admin/products",
      highlight: false,
    },
    {
      label: "Pending Approvals",
      value: pendingChanges.length,
      icon: ClipboardCheck,
      href: "/admin/approvals",
      highlight: pendingChanges.length > 0,
    },
    {
      label: "Total Inquiries",
      value: requests.length,
      icon: MessageSquare,
      href: "/admin/inquiries",
      highlight: false,
    },
    {
      label: "New Inquiries",
      value: newRequests.length,
      icon: AlertCircle,
      href: "/admin/inquiries",
      highlight: newRequests.length > 0,
    },
    {
      label: "Featured",
      value: featuredCount,
      icon: TrendingUp,
      href: "/admin/products",
      highlight: false,
    },
  ];

  return (
    <div>
      <h1 className="font-heading text-3xl text-obsidian mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className={`bg-white border p-6 hover:border-gold/30 transition-colors ${
              stat.highlight ? "border-amber-300" : "border-silver/10"
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <stat.icon
                className={`w-5 h-5 ${stat.highlight ? "text-amber-500" : "text-silver"}`}
              />
              {stat.highlight && (
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              )}
            </div>
            <p className="text-3xl font-heading text-obsidian">{stat.value}</p>
            <p className="text-sm text-silver mt-1">{stat.label}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pending approvals preview */}
        {pendingChanges.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading text-xl text-obsidian">
                Pending Approvals
              </h2>
              <Link
                href="/admin/approvals"
                className="text-sm text-gold hover:text-gold-light transition-colors"
              >
                Review All &rarr;
              </Link>
            </div>
            <div className="bg-white border border-silver/10 overflow-hidden">
              {pendingChanges.slice(0, 5).map((change) => {
                const name =
                  (change.after_snapshot as { name?: string } | null)?.name ??
                  (change.before_snapshot as { name?: string } | null)?.name ??
                  "Product";
                return (
                  <Link
                    key={change.id}
                    href={`/admin/approvals/${change.id}`}
                    className="flex items-center justify-between p-4 border-b border-silver/10 last:border-0 hover:bg-pearl/50 transition-colors"
                  >
                    <div>
                      <p className="font-medium text-obsidian text-sm">{name}</p>
                      <p className="text-xs text-silver capitalize mt-0.5">
                        {change.change_type} request
                      </p>
                    </div>
                    <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full">
                      Needs review
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Recent inquiries */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-xl text-obsidian">
              Recent Inquiries
            </h2>
            <Link
              href="/admin/inquiries"
              className="text-sm text-gold hover:text-gold-light transition-colors"
            >
              View All &rarr;
            </Link>
          </div>
          <div className="bg-white border border-silver/10 overflow-hidden">
            {requests.slice(0, 5).map((req) => (
              <Link
                key={req.id}
                href={`/admin/inquiries/${req.id}`}
                className="flex items-center justify-between p-4 border-b border-silver/10 last:border-0 hover:bg-pearl/50 transition-colors"
              >
                <div>
                  <p className="font-medium text-obsidian text-sm">{req.name}</p>
                  <p className="text-xs text-silver capitalize mt-0.5">
                    {req.furniture_type.replace("-", " ")} &middot; {req.style}
                  </p>
                </div>
                <span className="text-xs uppercase tracking-wider text-silver">
                  {req.status.replace("_", " ")}
                </span>
              </Link>
            ))}
            {requests.length === 0 && (
              <p className="p-8 text-center text-silver text-sm">No inquiries yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
