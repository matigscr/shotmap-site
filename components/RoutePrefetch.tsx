"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const primaryRoutes = ["/trial", "/access", "/download", "/downloads", "/"];
const legalRoutes = ["/terms", "/privacy", "/refund", "/eula", "/access-subscription-terms"];

// This site has small, static marketing pages. Warm the actual Next Router
// cache during idle time, even when a destination's link is below the fold.
// Do not prefetch checkout, app launch, file downloads, or hash links.
export function RoutePrefetch() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    if (connection?.saveData || /^(slow-2g|2g)$/.test(connection?.effectiveType ?? "")) return;

    let primaryIdle: number | undefined;
    let legalIdle: number | undefined;
    let legalTimer: number | undefined;
    let primaryTimer: number | undefined;

    const warm = (routes: string[]) => {
      for (const href of routes) {
        if (href !== pathname) router.prefetch(href);
      }
    };
    const warmPrimary = () => {
      warm(primaryRoutes);
      // Legal pages are low priority and should not compete with the first paint.
      legalTimer = window.setTimeout(() => {
        if (typeof window.requestIdleCallback === "function") {
          legalIdle = window.requestIdleCallback(() => warm(legalRoutes), { timeout: 2000 });
        } else {
          warm(legalRoutes);
        }
      }, 1200);
    };

    if (typeof window.requestIdleCallback === "function") {
      primaryIdle = window.requestIdleCallback(warmPrimary, { timeout: 750 });
    } else {
      primaryTimer = window.setTimeout(warmPrimary, 200);
    }

    return () => {
      if (primaryIdle !== undefined) window.cancelIdleCallback(primaryIdle);
      if (legalIdle !== undefined) window.cancelIdleCallback(legalIdle);
      if (legalTimer !== undefined) window.clearTimeout(legalTimer);
      if (primaryTimer !== undefined) window.clearTimeout(primaryTimer);
    };
  }, [router, pathname]);

  return null;
}
