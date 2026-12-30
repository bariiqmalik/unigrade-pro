"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";

const PUBLIC_PATHS = new Set([
  "/login",
  "/privacy",
  "/terms",
  "/about",
  "/contact",
  "/how-we-calculate",
]);

export function AuthGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isPublic = PUBLIC_PATHS.has(pathname);
  const [checked, setChecked] = useState(!isSupabaseConfigured || isPublic);

  useEffect(() => {
    if (!isSupabaseConfigured || isPublic) {
      setChecked(true);
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      setChecked(true);
      return;
    }

    let cancelled = false;

    supabase.auth.getSession().then(({ data }) => {
      if (cancelled) return;
      if (!data.session) {
        router.replace("/login");
      } else {
        setChecked(true);
      }
    });

    const { data: subscription } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session && !PUBLIC_PATHS.has(window.location.pathname)) {
        router.replace("/login");
      }
    });

    return () => {
      cancelled = true;
      subscription.subscription.unsubscribe();
    };
  }, [isPublic, pathname, router]);

  if (!checked) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-muted-foreground">
        Checking session…
      </div>
    );
  }

  return <>{children}</>;
}
