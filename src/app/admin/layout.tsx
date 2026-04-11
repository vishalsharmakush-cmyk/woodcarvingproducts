import { createClient } from "@/lib/supabase/server";
import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { getPendingCount } from "@/actions/vendor";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Login page renders without sidebar
  if (!user) {
    return <>{children}</>;
  }

  const pendingCount = await getPendingCount();

  return (
    <div className="flex min-h-screen bg-ivory">
      <AdminSidebar pendingCount={pendingCount} />
      <main className="flex-1 p-4 lg:p-8 overflow-auto pt-16 lg:pt-8">{children}</main>
    </div>
  );
}
