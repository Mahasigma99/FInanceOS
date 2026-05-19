/**
 * Global, static site metadata.
 * Edit here to update the app brand in one place.
 */
export const siteConfig = {
  name: "FinanceOS",
  shortName: "Finance",
  description:
    "A premium finance operating system for modern teams. Track spend, monitor cash, and accelerate growth.",
  url: "https://financeos.vercel.app",
  ogImage: "https://financeos.vercel.app/og.png",
  links: {
    github: "https://github.com/Mahasigma99/FInanceOS",
    twitter: "https://twitter.com/",
  },
  author: {
    name: "FinanceOS",
    handle: "@financeos",
  },
} as const;

export type SiteConfig = typeof siteConfig;
