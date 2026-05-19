/**
 * Shared TypeScript types. Feature modules should re-export their own
 * domain-specific types from `src/features/<feature>/types.ts`.
 */

export type Trend = "up" | "down" | "flat";

export type Status = "success" | "warning" | "danger" | "info" | "neutral";

export type WithChildren<T = unknown> = T & { children: React.ReactNode };
