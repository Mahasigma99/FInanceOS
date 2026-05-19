import { cn } from "@/lib/utils";

type GradientBlurProps = {
  className?: string;
  variant?: "primary" | "spotlight" | "dual";
};

/**
 * GradientBlur — large, soft, color-bleeding blobs used as ambient
 * background lighting under hero areas, empty states, and the dashboard
 * shell. Render once near the top of a `relative` container.
 */
export function GradientBlur({
  className,
  variant = "primary",
}: GradientBlurProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      {variant === "primary" && (
        <div
          className="absolute -top-40 left-1/2 size-[640px] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, color-mix(in oklab, var(--primary) 55%, transparent), transparent 70%)",
          }}
        />
      )}

      {variant === "spotlight" && (
        <div
          className="absolute -top-32 right-[-10%] size-[520px] rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, color-mix(in oklab, var(--primary) 50%, transparent), transparent 70%)",
          }}
        />
      )}

      {variant === "dual" && (
        <>
          <div
            className="absolute -top-24 left-[-12%] size-[480px] rounded-full opacity-40 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, color-mix(in oklab, var(--primary) 55%, transparent), transparent 70%)",
            }}
          />
          <div
            className="absolute -bottom-32 right-[-8%] size-[520px] rounded-full opacity-30 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side, color-mix(in oklab, var(--chart-2) 55%, transparent), transparent 70%)",
            }}
          />
        </>
      )}
    </div>
  );
}
