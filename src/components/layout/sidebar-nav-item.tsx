"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import type { NavItem } from "@/config/navigation";
import { useActivePath } from "@/hooks/use-active-path";

type SidebarNavItemProps = {
  item: NavItem;
  onNavigate?: () => void;
};

/**
 * SidebarNavItem — single nav row used in both the desktop sidebar and
 * the mobile drawer. Active state animates a subtle pill with a left
 * indicator using a shared layout transition.
 */
export function SidebarNavItem({ item, onNavigate }: SidebarNavItemProps) {
  const { isActive } = useActivePath();
  const active = isActive(item.href);
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={cn(
        "group relative flex h-9 items-center gap-2.5 rounded-lg px-3 text-sm",
        "outline-none transition-colors",
        "focus-visible:ring-2 focus-visible:ring-sidebar-ring",
        active
          ? "text-sidebar-accent-foreground"
          : "text-muted-foreground hover:text-sidebar-accent-foreground hover:bg-sidebar-accent",
        item.disabled && "pointer-events-none opacity-40",
      )}
    >
      {active && (
        <motion.span
          layoutId="sidebar-active-pill"
          aria-hidden
          className="absolute inset-0 rounded-lg bg-sidebar-accent ring-1 ring-inset ring-sidebar-border"
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
      )}
      <Icon
        strokeWidth={2}
        className={cn(
          "relative z-10 size-4 shrink-0 transition-colors",
          active ? "text-primary" : "text-muted-foreground group-hover:text-foreground",
        )}
      />
      <span
        className={cn(
          "relative z-10 truncate font-medium",
          active && "text-foreground",
        )}
      >
        {item.label}
      </span>
      {item.badge ? (
        <Badge
          variant="default"
          className="relative z-10 ml-auto h-4 px-1.5"
        >
          {item.badge}
        </Badge>
      ) : null}
    </Link>
  );
}
