import { Sparkles } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type SidebarProps = {
  className?: string;
};

/**
 * Sidebar — desktop fixed-width column. Hidden below `lg`, replaced by
 * the mobile drawer. Anatomy: brand → nav → upgrade card.
 */
export function Sidebar({ className }: SidebarProps) {
  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-30 hidden w-64 shrink-0 lg:flex",
        "flex-col border-r border-sidebar-border bg-sidebar",
        className,
      )}
    >
      <div className="flex h-16 items-center px-5">
        <Logo />
      </div>

      <ScrollArea className="flex-1 px-3 pb-4">
        <SidebarNav className="pt-2" />
      </ScrollArea>

      <div className="px-3 pb-4">
        <UpgradeCard />
      </div>
    </aside>
  );
}

function UpgradeCard() {
  return (
    <Card className="relative overflow-hidden border-sidebar-border bg-gradient-to-br from-card to-sidebar-accent p-4">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full opacity-30 blur-2xl"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklab, var(--primary) 65%, transparent), transparent 70%)",
        }}
      />
      <div className="relative space-y-3">
        <div className="inline-flex size-8 items-center justify-center rounded-lg bg-primary/15 text-primary ring-1 ring-inset ring-primary/20">
          <Sparkles className="size-4" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold tracking-tight text-foreground">
            Upgrade to Pro
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Unlock advanced analytics, multi-account ledgers, and priority support.
          </p>
        </div>
        <Button size="sm" className="w-full">
          Upgrade now
        </Button>
      </div>
    </Card>
  );
}
