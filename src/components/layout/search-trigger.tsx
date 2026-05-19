"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";

type SearchTriggerProps = {
  className?: string;
};

/**
 * SearchTrigger — a fake search field that *looks* like a real input but
 * acts as a button. In a future step it will open a command palette.
 */
export function SearchTrigger({ className }: SearchTriggerProps) {
  return (
    <button
      type="button"
      aria-label="Search"
      className={cn(
        "group inline-flex h-9 w-full max-w-md items-center gap-2 rounded-lg",
        "border border-border bg-card/60 px-3 text-sm text-muted-foreground",
        "transition-colors hover:bg-accent hover:text-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <Search className="size-4" />
      <span className="flex-1 truncate text-left">
        Search transactions, accounts…
      </span>
      <span className="ml-auto hidden items-center gap-1 sm:inline-flex">
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </span>
    </button>
  );
}
