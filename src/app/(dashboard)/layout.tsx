import { DashboardShell } from "@/components/layout/dashboard-shell";

/**
 * Dashboard route-group layout. Every page inside `app/(dashboard)/`
 * automatically gets the sidebar + navbar shell.
 */
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell>{children}</DashboardShell>;
}
