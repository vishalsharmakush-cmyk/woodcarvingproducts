"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { signOut } from "@/actions/auth";
import {
  LayoutDashboard,
  Package,
  MessageSquare,
  LogOut,
  ExternalLink,
  ClipboardCheck,
  Store,
  Menu,
  X,
} from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

interface AdminSidebarProps {
  pendingCount?: number;
}

export function AdminSidebar({ pendingCount = 0 }: AdminSidebarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const NAV_ITEMS: NavItem[] = [
    { href: "/admin",           label: "Dashboard",  icon: LayoutDashboard },
    { href: "/admin/approvals", label: "Approvals",  icon: ClipboardCheck, badge: pendingCount },
    { href: "/admin/vendors",   label: "Vendors",    icon: Store },
    { href: "/admin/products",  label: "Products",   icon: Package },
    { href: "/admin/inquiries", label: "Inquiries",  icon: MessageSquare },
  ];

  const navContent = (
    <>
      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center justify-between px-4 py-3 rounded text-sm transition-colors",
                isActive
                  ? "bg-gold/10 text-gold"
                  : "text-silver hover:text-ivory hover:bg-charcoal"
              )}
            >
              <span className="flex items-center gap-3">
                <item.icon className="w-4 h-4" />
                {item.label}
              </span>
              {item.badge != null && item.badge > 0 && (
                <span className="bg-amber-500 text-obsidian text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-graphite space-y-1">
        <Link
          href="/"
          target="_blank"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 px-4 py-3 text-sm text-silver hover:text-ivory transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          View Site
        </Link>
        <form action={signOut}>
          <button
            type="submit"
            className="flex items-center gap-3 px-4 py-3 text-sm text-silver hover:text-red-400 transition-colors w-full"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </form>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-obsidian flex items-center justify-between px-4 py-3 border-b border-graphite">
        <Link href="/admin">
          <span className="font-heading text-xl text-ivory">HYS</span>
          <span className="text-xs text-gold ml-2 tracking-wider uppercase">Admin</span>
        </Link>
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="text-silver hover:text-ivory transition-colors p-1"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile drawer overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/50"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <aside
        className={cn(
          "lg:hidden fixed top-12 left-0 bottom-0 z-40 w-64 bg-obsidian flex flex-col transition-transform duration-300",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {navContent}
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 bg-obsidian min-h-screen flex-col flex-shrink-0">
        {/* Logo */}
        <div className="p-6 border-b border-graphite">
          <Link href="/admin">
            <span className="font-heading text-2xl text-ivory">HYS</span>
            <span className="text-xs text-gold ml-2 tracking-wider uppercase">Admin</span>
          </Link>
        </div>
        {navContent}
      </aside>
    </>
  );
}
