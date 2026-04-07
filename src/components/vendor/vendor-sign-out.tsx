"use client";

import { signOut } from "@/actions/auth";

export function VendorSignOut() {
  return (
    <form action={signOut}>
      <button
        type="submit"
        className="text-xs text-silver hover:text-ivory transition-colors tracking-wide"
      >
        Sign Out
      </button>
    </form>
  );
}
