"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerVendorAccount, vendorSignIn } from "@/actions/vendor-auth";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, CheckCircle } from "lucide-react";

interface Props {
  token: string;
}

export function VendorRegisterForm({ token }: Props) {
  const router = useRouter();

  const [email,     setEmail]     = useState("");
  const [password,  setPassword]  = useState("");
  const [confirm,   setConfirm]   = useState("");
  const [showPwd,   setShowPwd]   = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState<string | null>(null);
  const [done,      setDone]      = useState(false);

  const validate = (): string | null => {
    if (!email.includes("@"))          return "Enter a valid email address.";
    if (password.length < 8)           return "Password must be at least 8 characters.";
    if (password !== confirm)          return "Passwords do not match.";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) { setError(validationError); return; }

    setLoading(true);
    setError(null);

    const result = await registerVendorAccount(token, email, password);

    if (!result.success) {
      setError(result.error);
      setLoading(false);
      return;
    }

    // Auto sign-in after registration
    await vendorSignIn(email, password);
    setDone(true);

    // Redirect to vendor dashboard (future) or admin for now
    setTimeout(() => router.push("/admin"), 2000);
  };

  if (done) {
    return (
      <div className="text-center py-4 space-y-4">
        <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center mx-auto">
          <CheckCircle className="w-7 h-7 text-emerald-600" />
        </div>
        <div>
          <p className="font-heading text-xl text-obsidian">Account Created</p>
          <p className="text-silver text-sm mt-1">
            Redirecting you to the portal…
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        id="email"
        label="Email Address"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        required
      />

      {/* Password with show/hide */}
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
            placeholder="Minimum 8 characters"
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

      <Input
        id="confirm"
        label="Confirm Password"
        type="password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        placeholder="Re-enter password"
        required
      />

      {error && (
        <p className="text-sm text-red-500 bg-red-50 border border-red-100 px-4 py-3">
          {error}
        </p>
      )}

      <Button
        type="submit"
        disabled={loading || !email || !password || !confirm}
        className="w-full mt-2"
      >
        {loading ? "Creating Account…" : "Create Account & Continue"}
      </Button>
    </form>
  );
}
