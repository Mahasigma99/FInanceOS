import * as React from "react";
import { Navbar } from "@/components/layout/navbar";
import { Sidebar } from "@/components/layout/sidebar";
import { PageTransition } from "@/components/layout/page-transition";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

type DashboardShellProps = {
  children: React.ReactNode;
};

/**
 * DashboardShell — the global authenticated app frame. Composes the
 * fixed Sidebar, the sticky Navbar, and a content viewport that
 * receives a per-route page transition.
 *
 * Layout grid:
 *   ┌──────────────┬───────────────────────────────────────┐
 *   │              │ Navbar (sticky)                       │
 *   │  Sidebar     ├───────────────────────────────────────┤
 *   │  (fixed,     │ Main content (scrolls)                │
 *   │   lg:flex)   │                                       │
 *   └──────────────┴───────────────────────────────────────┘
 */
export function DashboardShell({ children }: DashboardShellProps) {
  return (
    <TooltipProvider>
      <div className="relative min-h-svh bg-background">
        <Sidebar />
        <div className={cn("flex min-h-svh flex-col", "lg:pl-64")}>
          <Navbar />
          <main className="flex-1">
            <PageTransition>
              <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
                {children}
              </div>
            </PageTransition>
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
}
