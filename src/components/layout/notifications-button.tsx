"use client";

import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

/**
 * NotificationsButton — bell icon with a pulse dot indicator.
 * Wired only to a tooltip for now; will host a popover panel later.
 */
export function NotificationsButton({ count = 3 }: { count?: number }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={count ? `${count} unread notifications` : "Notifications"}
          className="relative text-muted-foreground hover:text-foreground"
        >
          <Bell className="size-4" />
          {count > 0 && (
            <span
              className="absolute right-2 top-2 flex size-1.5"
              aria-hidden
            >
              <span className="absolute inline-flex size-full rounded-full bg-primary opacity-75 animate-ping" />
              <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
            </span>
          )}
        </Button>
      </TooltipTrigger>
      <TooltipContent>Notifications</TooltipContent>
    </Tooltip>
  );
}
