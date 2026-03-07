import { redirect } from "next/navigation";
import { getCurrentUser, getCurrentUserRole } from "@/lib/supabase/auth";
import { AdminLayoutShell } from "@/components/admin/AdminLayoutShell";

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const user = await getCurrentUser();
  if (!user) redirect(`/${locale}/login?redirect=/${locale}/admin`);
  const role = await getCurrentUserRole();
  if (role !== "admin") redirect(`/${locale}`);

  return <AdminLayoutShell locale={locale}>{children}</AdminLayoutShell>;
}
