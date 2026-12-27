"use client";

import { useReducedMotion, useScroll, useTransform } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { BackgroundBase } from "./BackgroundBase";
import { backgroundMotion, backgroundOpacity } from "./backgroundConfig";
import { GridOverlay } from "./GridOverlay";
import { SchematicLayer } from "./SchematicLayer";

// Coordinate purely decorative CSS loops without a per-frame React/JS loop.
// The ordinary page sections stay server-rendered and can opt in via an attribute.
function useDecorativeMotionVisibility() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const syncVisibility = () => {
      root.toggleAttribute("data-motion-paused", document.hidden);
    };
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);
      root.removeAttribute("data-motion-paused");
    };
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const sections = document.querySelectorAll<HTMLElement>("[data-pause-offscreen]");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        (entry.target as HTMLElement).dataset.motionOffscreen = String(!entry.isIntersecting);
      }
    });
    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      sections.forEach((section) => delete section.dataset.motionOffscreen);
    };
  }, [pathname]);
}

export function ParallaxWrapper() {
  useDecorativeMotionVisibility();
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const gridY = useTransform(scrollYProgress, [0, 1], [0, backgroundMotion.gridParallaxY]);
  const schematicY = useTransform(scrollYProgress, [0, 1], [0, backgroundMotion.schematicParallaxY]);
  const schematicX = useTransform(scrollYProgress, [0, 1], [0, backgroundMotion.schematicParallaxX]);
  const schematicScale = useTransform(scrollYProgress, [0, 1], [1, backgroundMotion.schematicScale]);

  return (
    <div className={`pointer-events-none fixed inset-0 z-0 overflow-hidden${pathname === "/access" ? " hidden" : ""}`} aria-hidden="true">
      <BackgroundBase />
      <GridOverlay y={gridY} opacity={backgroundOpacity.grid} reduceMotion={shouldReduceMotion} />
      <SchematicLayer
        x={shouldReduceMotion ? undefined : schematicX}
        y={shouldReduceMotion ? undefined : schematicY}
        scale={shouldReduceMotion ? undefined : schematicScale}
        intensity="quiet"
        reduceMotion={shouldReduceMotion}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(80,120,255,0.035)_0%,transparent_28%,rgba(10,10,13,0.24)_78%,rgba(10,10,13,0.54)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,transparent_0%,rgba(10,10,13,0.28)_66%,rgba(0,0,0,0.42)_100%)]" />
    </div>
  );
}
