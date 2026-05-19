import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

type LogoProps = {
  className?: string;
  href?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizeMap = {
  sm: { mark: "size-7", text: "text-sm" },
  md: { mark: "size-8", text: "text-[15px]" },
  lg: { mark: "size-10", text: "text-base" },
} as const;

/**
 * Logo — brand mark + optional wordmark, used in sidebars, navbars and
 * splash screens. Pure SVG so it never flashes during route changes.
 */
export function Logo({
  className,
  href = "/",
  showWordmark = true,
  size = "md",
}: LogoProps) {
  const sizes = sizeMap[size];

  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative inline-flex items-center justify-center rounded-[10px]",
          "bg-gradient-to-br from-primary to-primary/60 text-primary-foreground",
          "shadow-glow",
          sizes.mark,
        )}
        aria-hidden
      >
        <svg
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 18 L9 13 L13 17 L20 8" />
          <path d="M14 8 H20 V14" />
        </svg>
      </span>
      {showWordmark ? (
        <span
          className={cn(
            "font-semibold tracking-tight text-foreground",
            sizes.text,
          )}
        >
          {siteConfig.name}
        </span>
      ) : null}
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      aria-label={siteConfig.name}
      className="inline-flex items-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {content}
    </Link>
  );
}
