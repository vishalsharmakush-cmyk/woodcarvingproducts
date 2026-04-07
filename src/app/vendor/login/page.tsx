"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { vendorSignIn } from "@/actions/vendor-auth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";

export default function VendorLoginPage() {
  const router = useRouter();
  const [email,   setEmail]   = useState("");
  const [password,setPassword]= useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await vendorSignIn(email, password);

    if (!result.success) {
      setError(result.error);
      setLoading(false);
      return;
    }

    router.push("/vendor/dashboard");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center px-4">
      <div className="w-full max-w-sm">

        {/* Brand */}
        <div className="text-center mb-10">
          <Link href="/">
            <p className="font-heading text-3xl text-obsidian tracking-wide">HYS</p>
          </Link>
          <p className="text-xs tracking-[0.3em] uppercase text-gold mt-1">
            Vendor Portal
          </p>
        </div>

        <div className="bg-white border border-silver/10 p-8">
          <h1 className="font-heading text-2xl text-obsidian mb-1">Welcome back</h1>
          <p className="text-silver text-sm mb-8">Sign in to manage your products.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              id="email"
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />

            <div className="space-y-1.5">
              <label htmlFor="password" className="block text-sm tracking-wide uppercase text-ash">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPwd ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Your password"
                  required
                  className="w-full border border-silver/30 bg-white px-4 py-3 text-sm text-obsidian placeholder-silver focus:outline-none focus:border-gold/60 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-silver hover:text-ash transition-colors"
                >
                  {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-sm text-red-500 bg-red-50 border border-red-100 px-4 py-3">
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={loading || !email || !password}
              className="w-full"
            >
              {loading ? "Signing in…" : "Sign In"}
            </Button>
          </form>
        </div>

        <p className="text-center text-xs text-silver mt-6">
          Don&apos;t have an account?{" "}
          <span className="text-ash">
            Contact HYS to receive an invite link.
          </span>
        </p>
      </div>
    </div>
  );
}
