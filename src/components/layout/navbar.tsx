import { MobileNav } from "@/components/layout/mobile-nav";
import { NotificationsButton } from "@/components/layout/notifications-button";
import { SearchTrigger } from "@/components/layout/search-trigger";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { UserMenu } from "@/components/layout/user-menu";
import { Logo } from "@/components/shared/logo";
import { Separator } from "@/components/ui/separator";

/**
 * Navbar — sticky top bar that lives above the main content. Hosts the
 * mobile-nav trigger, brand mark on small screens, command-K search,
 * notifications, theme toggle, and user menu. Backdrop-blurred so the
 * page content scrolls subtly underneath.
 */
export function Navbar() {
  return (
    <header
      className="
        sticky top-0 z-20 flex h-16 items-center gap-3
        border-b border-border bg-background/70 px-4 backdrop-blur-xl
        supports-[backdrop-filter]:bg-background/55 sm:px-6
      "
    >
      {/* Left cluster: mobile nav + responsive logo */}
      <div className="flex items-center gap-2 lg:hidden">
        <MobileNav />
        <Logo size="sm" showWordmark={false} />
      </div>

      {/* Center: search */}
      <div className="flex flex-1 items-center justify-start">
        <SearchTrigger className="max-w-xl" />
      </div>

      {/* Right cluster */}
      <div className="flex items-center gap-1.5">
        <NotificationsButton />
        <ThemeToggle />
        <Separator orientation="vertical" className="mx-1 hidden h-6 sm:block" />
        <UserMenu />
      </div>
    </header>
  );
}
