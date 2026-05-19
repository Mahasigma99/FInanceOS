import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * IconBadge — a tinted, rounded square that wraps a Lucide icon.
 * Perfect for KPI cards, list-item leading icons, and feature highlights.
 */
const iconBadgeVariants = cva(
  cn(
    "inline-flex items-center justify-center rounded-xl",
    "ring-1 ring-inset transition-colors",
  ),
  {
    variants: {
      tone: {
        primary: "bg-primary/12 text-primary ring-primary/20",
        success: "bg-success/12 text-success ring-success/20",
        warning: "bg-warning/15 text-warning ring-warning/25",
        info: "bg-info/12 text-info ring-info/20",
        danger: "bg-destructive/12 text-destructive ring-destructive/20",
        muted: "bg-muted text-muted-foreground ring-border",
      },
      size: {
        sm: "size-7 [&_svg]:size-3.5",
        md: "size-9 [&_svg]:size-4",
        lg: "size-11 [&_svg]:size-5",
        xl: "size-14 [&_svg]:size-6",
      },
    },
    defaultVariants: {
      tone: "primary",
      size: "md",
    },
  },
);

type IconBadgeProps = Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> &
  VariantProps<typeof iconBadgeVariants> & {
    icon: LucideIcon;
    label?: string;
  };

export function IconBadge({
  icon: Icon,
  tone,
  size,
  label,
  className,
  ...props
}: IconBadgeProps) {
  return (
    <span
      data-slot="icon-badge"
      role={label ? "img" : undefined}
      aria-label={label}
      className={cn(iconBadgeVariants({ tone, size }), className)}
      {...props}
    >
      <Icon strokeWidth={2} aria-hidden />
    </span>
  );
}

export { iconBadgeVariants };
