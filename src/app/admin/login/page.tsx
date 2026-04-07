"use client";

import { useState } from "react";
import { signIn } from "@/actions/auth";
import { Button } from "@/components/ui/button";

export default function AdminLoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const result = await signIn(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-12">
          <h1 className="font-heading text-4xl text-ivory mb-2">HYS</h1>
          <p className="text-silver text-sm tracking-[0.2em] uppercase">
            Admin Panel
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs tracking-wide uppercase text-silver mb-2">
              Email
            </label>
            <input
              name="email"
              type="email"
              required
              className="w-full bg-charcoal border border-graphite text-ivory px-4 py-3 focus:border-gold focus:outline-none transition-colors"
              placeholder="admin@hys.com"
            />
          </div>
          <div>
            <label className="block text-xs tracking-wide uppercase text-silver mb-2">
              Password
            </label>
            <input
              name="password"
              type="password"
              required
              className="w-full bg-charcoal border border-graphite text-ivory px-4 py-3 focus:border-gold focus:outline-none transition-colors"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <p className="text-sm text-red-400 text-center">{error}</p>
          )}

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
      </div>
    </div>
  );
}
