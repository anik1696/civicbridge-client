"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarCheck,
  CalendarPlus,
  ChevronDown,
  FolderKanban,
  LayoutGrid,
  LogOut,
  Menu,
  UserCircle,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { signOut, useSession } from "@/lib/auth-client";
import { BrandLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";
import { Button, buttonVariants } from "./ui/Button";
import { cn } from "@/lib/utils";

const EVENT_MENU_ITEMS = [
  { href: "/create-event", label: "Create Event", icon: CalendarPlus },
  { href: "/manage-events", label: "Manage Events", icon: FolderKanban },
  { href: "/joined-events", label: "Joined Events", icon: CalendarCheck },
];

export function Navbar() {
  const { data: session, isPending } = useSession();
  const pathname = usePathname();
  const router = useRouter();
  const [eventsMenuOpen, setEventsMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const eventsMenuRef = useRef<HTMLDivElement>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setEventsMenuOpen(false);
    setProfileMenuOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as Node;
      if (eventsMenuRef.current && !eventsMenuRef.current.contains(target)) {
        setEventsMenuOpen(false);
      }
      if (profileMenuRef.current && !profileMenuRef.current.contains(target)) {
        setProfileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  async function handleLogout() {
    try {
      await signOut();
      toast.success("Signed out successfully.");
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Could not sign out. Please try again.");
    }
  }

  const user = session?.user;
  const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    user?.name || "User"
  )}&background=0f172a&color=fff`;
  const isEventRouteActive = EVENT_MENU_ITEMS.some((item) => pathname === item.href);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#f8fafc]/90 backdrop-blur-xl dark:border-slate-800 dark:bg-[#0f172a]/90">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6 lg:gap-8">
          <BrandLogo />
          <nav className="hidden items-center gap-1.5 md:flex">
            <Link
              href="/upcoming-events"
              className={cn(
                "whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold transition-all",
                pathname === "/upcoming-events"
                  ? "bg-orange-50 text-[#c2410c] dark:bg-slate-800 dark:text-orange-400"
                  : "text-slate-700 hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-800/80"
              )}
            >
              Upcoming Events
            </Link>

            {user ? (
              <div className="relative" ref={eventsMenuRef}>
                <button
                  type="button"
                  onClick={() => {
                    setEventsMenuOpen((prev) => !prev);
                    setProfileMenuOpen(false);
                  }}
                  aria-expanded={eventsMenuOpen}
                  aria-haspopup="menu"
                  className={cn(
                    "inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold transition-all cursor-pointer",
                    isEventRouteActive || eventsMenuOpen
                      ? "bg-orange-50 text-[#c2410c] dark:bg-slate-800 dark:text-orange-400"
                      : "text-slate-700 hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-800/80"
                  )}
                >
                  <LayoutGrid className="h-4 w-4" />
                  <span>My Events</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      eventsMenuOpen && "rotate-180"
                    )}
                  />
                </button>

                {eventsMenuOpen ? (
                  <div
                    role="menu"
                    className="surface-card absolute left-0 mt-2.5 w-56 rounded-xl p-2 shadow-xl"
                  >
                    <p className="px-3 pb-1.5 pt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                      Event Actions
                    </p>
                    <div className="space-y-1">
                      {EVENT_MENU_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                              "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                              pathname === item.href
                                ? "bg-orange-50 text-[#c2410c]"
                                : "text-slate-700 hover:bg-slate-100"
                            )}
                          >
                            <Icon className="h-4 w-4" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          {isPending ? (
            <div className="h-9 w-24 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
          ) : user ? (
            <div className="flex items-center gap-2.5">
              <div className="relative" ref={profileMenuRef}>
                <button
                  type="button"
                  onClick={() => {
                    setProfileMenuOpen((prev) => !prev);
                    setEventsMenuOpen(false);
                  }}
                  className="group relative flex items-center gap-2 rounded-lg border border-slate-200 bg-white p-1 pr-2.5 shadow-xs transition hover:border-[#ea580c]/50 cursor-pointer"
                  aria-expanded={profileMenuOpen}
                  aria-haspopup="menu"
                >
                  <img
                    src={user.image || fallbackAvatar}
                    alt={user.name || "User profile"}
                    className="h-8 w-8 rounded-md object-cover ring-1 ring-slate-200"
                  />
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 text-slate-500 transition-transform",
                      profileMenuOpen && "rotate-180"
                    )}
                  />
                  <span className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#0f172a] px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                    {user.name || user.email}
                  </span>
                </button>

                {profileMenuOpen ? (
                  <div
                    role="menu"
                    className="surface-card absolute right-0 mt-2.5 w-56 rounded-xl p-2 shadow-xl"
                  >
                    <div className="border-b border-slate-100 px-3 py-2.5">
                      <p className="truncate text-sm font-bold text-[#0f172a]">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {user.email}
                      </p>
                    </div>
                    <div className="mt-1.5">
                      <Link
                        href="/profile"
                        className={cn(
                          "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                          pathname === "/profile"
                            ? "bg-orange-50 text-[#c2410c]"
                            : "text-slate-700 hover:bg-slate-100"
                        )}
                      >
                        <UserCircle className="h-4 w-4" />
                        <span>Profile</span>
                      </Link>
                    </div>
                  </div>
                ) : null}
              </div>

              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-3.5 w-3.5" />
                <span>Logout</span>
              </Button>
            </div>
          ) : (
            <Link
              href="/login"
              className={buttonVariants({ variant: "primary", size: "md" })}
            >
              Login
            </Link>
          )}
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div className="border-t border-slate-200 bg-[#f8fafc] px-4 py-4 md:hidden">
          <div className="space-y-2">
            <Link
              href="/upcoming-events"
              className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-200/70"
            >
              Upcoming Events
            </Link>

            {user ? (
              <>
                <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3">
                  <img
                    src={user.image || fallbackAvatar}
                    alt={user.name || "User profile"}
                    className="h-10 w-10 rounded-md object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#0f172a]">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-slate-500">{user.email}</p>
                  </div>
                </div>
                <p className="px-3 pt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  My Events
                </p>
                {EVENT_MENU_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-200/70"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
                <div className="border-t border-slate-200 pt-2">
                  <Link
                    href="/profile"
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-200/70"
                  >
                    <UserCircle className="h-4 w-4" />
                    <span>Profile</span>
                  </Link>
                </div>
                <Button
                  variant="outline"
                  size="md"
                  className="w-full"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </Button>
              </>
            ) : (
              <Link
                href="/login"
                className={buttonVariants({
                  variant: "primary",
                  size: "md",
                  className: "w-full",
                })}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
