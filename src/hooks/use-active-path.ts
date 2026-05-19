"use client";

import { usePathname } from "next/navigation";

/**
 * useActivePath — returns helpers for matching the current route against
 * navigation hrefs. Centralized so sidebar, mobile nav, and breadcrumbs
 * all stay perfectly in sync.
 */
export function useActivePath() {
  const pathname = usePathname() ?? "/";

  function isActive(href: string): boolean {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return { pathname, isActive };
}
