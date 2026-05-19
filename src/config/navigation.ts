import {
  ArrowLeftRight,
  BarChart3,
  CreditCard,
  HelpCircle,
  LayoutDashboard,
  PiggyBank,
  Receipt,
  Settings,
  TrendingUp,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  disabled?: boolean;
};

export type NavSection = {
  title: string;
  items: NavItem[];
};

/**
 * Sidebar navigation source of truth. Sections render with a small caps title
 * and grouped items. Order here = order on screen.
 */
export const navSections: NavSection[] = [
  {
    title: "Overview",
    items: [
      { label: "Dashboard", href: "/", icon: LayoutDashboard },
      { label: "Analytics", href: "/analytics", icon: BarChart3 },
      { label: "Performance", href: "/performance", icon: TrendingUp },
    ],
  },
  {
    title: "Finance",
    items: [
      { label: "Accounts", href: "/accounts", icon: Wallet },
      { label: "Transactions", href: "/transactions", icon: ArrowLeftRight },
      { label: "Cards", href: "/cards", icon: CreditCard, badge: "New" },
      { label: "Invoices", href: "/invoices", icon: Receipt },
      { label: "Savings", href: "/savings", icon: PiggyBank },
    ],
  },
  {
    title: "Workspace",
    items: [
      { label: "Team", href: "/team", icon: Users },
      { label: "Settings", href: "/settings", icon: Settings },
    ],
  },
];

export const secondaryNav: NavItem[] = [
  { label: "Help & support", href: "/help", icon: HelpCircle },
];
