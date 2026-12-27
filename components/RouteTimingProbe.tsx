"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// Local opt-in diagnostic, independent of any analytics provider. The
// normal site never renders this UI or records timing. Enable it only
// in a test tab by visiting /?perf-debug=1; disable via ?perf-debug=0.
export function RouteTimingProbe() {
  const pathname = usePathname();
  const enabled = useRef(false);
  const pending = useRef<{ destination: string; started: number } | null>(null);
  const [visible, setVisible] = useState(false);
  const [result, setResult] = useState("Ready; select an internal page link.");

  useEffect(() => {
    try {
      const mode = new URLSearchParams(window.location.search).get("perf-debug");
      if (mode === "1") sessionStorage.setItem("shotmap-route-debug", "1");
      if (mode === "0") sessionStorage.removeItem("shotmap-route-debug");
      enabled.current = sessionStorage.getItem("shotmap-route-debug") === "1";
    } catch { enabled.current = false; }
    if (!enabled.current) return;
    setVisible(true);
    const begin = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!anchor || anchor.hasAttribute("download") || (anchor.target && anchor.target !== "_self")) return;
      const url = new URL(anchor.href);
      if (url.origin !== location.origin || url.pathname === location.pathname || /\.[a-z0-9]+$/i.test(url.pathname)) return;
      pending.current = { destination: url.pathname, started: performance.now() };
      setResult(`Navigating → ${url.pathname}`);
    };
    document.addEventListener("click", begin, { capture: true, passive: true });
    return () => document.removeEventListener("click", begin, true);
  }, []);

  useEffect(() => {
    if (!enabled.current || !pending.current || pending.current.destination !== pathname) return;
    let first = 0, second = 0;
    const check = () => {
      const active = pending.current;
      if (!active || active.destination !== pathname || first || second) return;
      const main = document.querySelector("main");
      if (!main || main.getAttribute("aria-busy") === "true" || !main.querySelector("h1")) return;
      first = requestAnimationFrame(() => {
        second = requestAnimationFrame(() => {
          const elapsed = Math.round(performance.now() - active.started);
          setResult(`Click → destination painted: ${elapsed} ms (${active.destination})`);
          pending.current = null;
          observer.disconnect();
        });
      });
    };
    const observer = new MutationObserver(check);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-busy"] });
    check();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [pathname]);

  return visible ? (
    <aside role="status" aria-live="polite" className="pointer-events-none fixed bottom-2 right-2 z-[9999] rounded-md border border-blue-300/40 bg-slate-950/95 px-3 py-2 text-xs text-blue-200 shadow-lg">
      {result}
    </aside>
  ) : null;
}
