import {
  ArrowUpRight,
  Layers,
  Palette,
  Plus,
  Sparkles,
  Zap,
} from "lucide-react";
import type { ComponentProps } from "react";

import { PageHeader } from "@/components/shared/page-header";
import { GradientBlur } from "@/components/shared/gradient-blur";
import { IconBadge } from "@/components/shared/icon-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const foundationItems: Array<{
  title: string;
  description: string;
  icon: typeof Layers;
  tone: ComponentProps<typeof IconBadge>["tone"];
}> = [
  {
    title: "Design tokens",
    description:
      "OKLCH palette, premium shadows, and a 6-step radius scale wired through Tailwind v4 @theme.",
    icon: Palette,
    tone: "primary",
  },
  {
    title: "Modular architecture",
    description:
      "Feature-based src/ tree with config-driven navigation and reusable layout primitives.",
    icon: Layers,
    tone: "info",
  },
  {
    title: "Motion-first",
    description:
      "Shared variants, route transitions, and spring-tuned active-state animations from day one.",
    icon: Zap,
    tone: "warning",
  },
];

export default function DashboardHomePage() {
  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Step 1 · Foundation"
        title="Welcome to FinanceOS"
        description="Your premium finance workspace. The shell, design system, and animation foundation are live — features land in subsequent steps."
        actions={
          <>
            <Button variant="outline" size="sm">
              <Sparkles /> Tour
            </Button>
            <Button size="sm">
              <Plus /> New entry
            </Button>
          </>
        }
      />

      {/* Hero placeholder demonstrating the design system */}
      <section className="relative overflow-hidden rounded-3xl border border-border bg-card">
        <GradientBlur variant="dual" />
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.04]" />
        <div className="relative grid gap-8 p-8 sm:p-12 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div className="space-y-5">
            <Badge variant="secondary" className="gap-1.5">
              <span className="size-1.5 rounded-full bg-primary" /> v0.1 · Shell ready
            </Badge>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
              The premium frontend{" "}
              <span className="text-gradient-brand">foundation</span> is in place.
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
              Dark-first design tokens, an emerald accent system, semi-glass
              surfaces, motion choreography, and a fully responsive sidebar +
              navbar shell. Ready for charts, tables, and feature modules.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button>
                Explore design system <ArrowUpRight />
              </Button>
              <Button variant="outline">View on GitHub</Button>
            </div>
          </div>

          <div className="relative">
            <div className="glass relative rounded-2xl p-6 shadow-elevated">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Total balance
                </p>
                <Badge variant="success">+ 12.4%</Badge>
              </div>
              <p className="mt-4 font-numeric text-4xl font-semibold tracking-tight text-foreground">
                $48,219.42
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Across all connected accounts
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  { label: "Income", value: "$12.4k" },
                  { label: "Spend", value: "$4.2k" },
                  { label: "Saved", value: "$8.1k" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-lg border border-border/60 bg-card/40 px-3 py-2"
                  >
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      {kpi.label}
                    </p>
                    <p className="mt-0.5 font-numeric text-sm font-semibold text-foreground">
                      {kpi.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Foundation summary cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {foundationItems.map((item) => (
          <Card
            key={item.title}
            className="transition-colors hover:border-foreground/15"
          >
            <CardContent className="space-y-3 pt-6">
              <IconBadge icon={item.icon} tone={item.tone} />
              <div className="space-y-1">
                <p className="text-sm font-semibold tracking-tight text-foreground">
                  {item.title}
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
