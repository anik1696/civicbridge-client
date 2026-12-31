"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { EventsGridSkeleton } from "./Skeletons";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isPending && !session?.user) {
      const nextUrl = encodeURIComponent(pathname || "/");
      router.replace(`/login?redirect=${nextUrl}`);
    }
  }, [isPending, session, router, pathname]);

  if (isPending) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
        <div className="h-8 w-64 animate-pulse rounded-lg bg-stone-200" />
        <div className="h-4 w-96 max-w-full animate-pulse rounded bg-stone-200" />
        <EventsGridSkeleton count={3} />
      </div>
    );
  }

  if (!session?.user) {
    return null;
  }

  return <>{children}</>;
}
