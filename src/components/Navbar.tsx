"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarCheck,
  CalendarPlus,
  ChevronDown,
  FolderKanban,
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

const PRIVATE_NAV_ITEMS = [
  { href: "/create-event", label: "Create Event", icon: CalendarPlus },
  { href: "/manage-events", label: "Manage Events", icon: FolderKanban },
  { href: "/joined-events", label: "Joined Events", icon: CalendarCheck },
  { href: "/profile", label: "Profile", icon: UserCircle },
];

export function Navbar() {
  const { data: session, isPending } = useSession();
  const pathname = usePathname();
  const router = useRouter();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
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
  )}&background=0f766e&color=fff`;

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#fafaf7]/90 backdrop-blur-md dark:border-emerald-950 dark:bg-[#0f1716]/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <BrandLogo />
          <nav className="hidden items-center gap-2 md:flex">
            <Link
              href="/upcoming-events"
              className={cn(
                "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                pathname === "/upcoming-events"
                  ? "bg-teal-50 text-teal-800 dark:bg-teal-950/70 dark:text-teal-300"
                  : "text-stone-700 hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-emerald-950/50"
              )}
            >
              Upcoming Events
            </Link>
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          {isPending ? (
            <div className="h-9 w-24 animate-pulse rounded-xl bg-stone-200" />
          ) : user ? (
            <div className="flex items-center gap-3">
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className="group relative flex items-center gap-2 rounded-full border border-stone-200 bg-white p-1 pr-2.5 transition hover:border-teal-600 cursor-pointer"
                  aria-expanded={dropdownOpen}
                  aria-haspopup="menu"
                >
                  <img
                    src={user.image || fallbackAvatar}
                    alt={user.name || "User profile"}
                    className="h-8 w-8 rounded-full object-cover"
                  />
                  <ChevronDown className="h-4 w-4 text-stone-500" />
                  <span className="pointer-events-none absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-stone-900 px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                    {user.name || user.email}
                  </span>
                </button>

                {dropdownOpen ? (
                  <div
                    role="menu"
                    className="surface-card absolute right-0 mt-2.5 w-56 rounded-2xl p-2 shadow-xl"
                  >
                    <div className="border-b border-stone-200 px-3 py-2">
                      <p className="truncate text-sm font-semibold text-stone-900">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-stone-500">
                        {user.email}
                      </p>
                    </div>
                    <div className="mt-1.5 space-y-1">
                      {PRIVATE_NAV_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                              "flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors",
                              pathname === item.href
                                ? "bg-teal-50 text-teal-800"
                                : "text-stone-700 hover:bg-stone-100"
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

              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div className="border-t border-stone-200 bg-[#fafaf7] px-4 py-4 md:hidden">
          <div className="space-y-2">
            <Link
              href="/upcoming-events"
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-stone-800 hover:bg-stone-100"
            >
              Upcoming Events
            </Link>

            {user ? (
              <>
                <div className="flex items-center gap-3 rounded-xl border border-stone-200 p-3">
                  <img
                    src={user.image || fallbackAvatar}
                    alt={user.name || "User profile"}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{user.name}</p>
                    <p className="truncate text-xs text-stone-500">
                      {user.email}
                    </p>
                  </div>
                </div>
                {PRIVATE_NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-stone-800 hover:bg-stone-100"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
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
