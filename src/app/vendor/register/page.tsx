import { getVendorByToken } from "@/actions/vendor-auth";
import { VendorRegisterForm } from "@/components/vendor/vendor-register-form";

interface Props {
  searchParams: Promise<{ token?: string }>;
}

export default async function VendorRegisterPage({ searchParams }: Props) {
  const { token } = await searchParams;

  // ── No token ─────────────────────────────────────────────
  if (!token) {
    return <InvalidInvite message="No invite token found in this link." />;
  }

  // ── Validate token ────────────────────────────────────────
  const vendor = await getVendorByToken(token);

  if (!vendor) {
    return (
      <InvalidInvite message="This invite link is invalid, has already been used, or the account has been suspended." />
    );
  }

  // ── Valid — show registration form ────────────────────────
  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">

        {/* Brand */}
        <div className="text-center mb-10">
          <p className="font-heading text-3xl text-obsidian tracking-wide">HYS</p>
          <p className="text-xs tracking-[0.3em] uppercase text-gold mt-1">
            Vendor Portal
          </p>
        </div>

        {/* Welcome card */}
        <div className="bg-white border border-silver/10 p-8">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-wider text-gold mb-2">
              You&apos;ve been invited
            </p>
            <h1 className="font-heading text-2xl text-obsidian">
              {vendor.business_name}
            </h1>
            <p className="text-silver text-sm mt-1">
              Create your account to start submitting products.
            </p>
          </div>

          {/* Vendor details summary */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm mb-8 pb-8 border-b border-silver/10">
            <span className="text-silver">Contact</span>
            <span className="text-obsidian">{vendor.contact_name}</span>
            <span className="text-silver">Phone</span>
            <span className="text-obsidian">{vendor.phone}</span>
            <span className="text-silver">City</span>
            <span className="text-obsidian">{vendor.city}</span>
          </div>

          <VendorRegisterForm token={token} />
        </div>

        <p className="text-center text-xs text-silver mt-6">
          By registering you agree to HYS vendor terms and content guidelines.
        </p>
      </div>
    </div>
  );
}

function InvalidInvite({ message }: { message: string }) {
  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <p className="font-heading text-3xl text-obsidian mb-2">HYS</p>
        <p className="text-xs tracking-[0.3em] uppercase text-gold mb-10">
          Vendor Portal
        </p>
        <div className="bg-white border border-silver/10 p-10">
          <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-6">
            <span className="text-red-500 text-xl">✕</span>
          </div>
          <h2 className="font-heading text-xl text-obsidian mb-3">
            Invalid Invite
          </h2>
          <p className="text-silver text-sm leading-relaxed">{message}</p>
          <p className="text-silver text-sm mt-4">
            Please contact the HYS team for a new invite link.
          </p>
        </div>
      </div>
    </div>
  );
}
