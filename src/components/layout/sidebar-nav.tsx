"use client";

import { SidebarNavItem } from "@/components/layout/sidebar-nav-item";
import { Separator } from "@/components/ui/separator";
import { navSections, secondaryNav } from "@/config/navigation";
import { cn } from "@/lib/utils";

type SidebarNavProps = {
  className?: string;
  onNavigate?: () => void;
};

/**
 * SidebarNav — the navigation core (sections + secondary items).
 * Reused by the desktop sidebar and the mobile drawer so both stay
 * structurally identical.
 */
export function SidebarNav({ className, onNavigate }: SidebarNavProps) {
  return (
    <nav className={cn("flex flex-col gap-6", className)} aria-label="Primary">
      {navSections.map((section) => (
        <div key={section.title} className="space-y-1.5">
          <p className="px-3 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground/80">
            {section.title}
          </p>
          <ul className="space-y-0.5">
            {section.items.map((item) => (
              <li key={item.href}>
                <SidebarNavItem item={item} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
        </div>
      ))}

      <Separator className="bg-sidebar-border" />

      <ul className="space-y-0.5">
        {secondaryNav.map((item) => (
          <li key={item.href}>
            <SidebarNavItem item={item} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
