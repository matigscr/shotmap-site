"use client";

import Image from "next/image";
import { DownloadThenTrialLink } from "./DownloadThenTrialLink";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ProductPlaceholder } from "./Placeholders";

export function Hero() {
  const purchaseHref = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK || "/buy";

  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  return (
    <section
      ref={heroRef}
      data-pause-offscreen
      className="relative flex min-h-[calc(100svh-96px)] items-center overflow-x-hidden px-5 pb-5 pt-10 sm:min-h-[calc(100svh-104px)] sm:px-8 sm:pb-6 sm:pt-12 lg:min-h-[calc(100vh-112px)] lg:items-start lg:pb-5 lg:pt-12"
    >
      <motion.div
        style={{ y: shouldReduceMotion ? 0 : gridY }}
        className="cinematic-grid pointer-events-none absolute inset-0 opacity-65 will-change-transform"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-blue-500/10 to-transparent" />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative z-20 text-center lg:text-left">
          <motion.div
            className="motion-reveal relative mb-4 flex justify-center sm:mb-5 lg:justify-start"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-40 sm:h-40 sm:w-52 -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-blue-400/30 blur-3xl lg:left-[4.625rem] lg:translate-x-0" />
            <div className="relative h-[6.5rem] w-[6.5rem] sm:h-[9.25rem] sm:w-[9.25rem] overflow-hidden rounded-[1.3rem] shadow-[0_0_34px_rgba(59,130,246,0.54),0_18px_38px_rgba(0,0,0,0.48)]">
              <Image
                src="/shotmap-app-icon.png"
                alt="Shotmap Studio"
                width={148}
                height={148}
                priority
                sizes="(min-width: 640px) 148px, 104px"
                className="h-full w-full object-contain"
                draggable={false}
              />
            </div>
          </motion.div>
          <motion.h1
            className="motion-reveal mx-auto max-w-5xl text-[2.62rem] font-semibold leading-[0.98] tracking-normal text-white sm:text-6xl lg:text-[3.9rem] xl:text-[4rem]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.05 }}
          >
            Plan and communicate complex camera coverage with speed and clarity.
          </motion.h1>
          <motion.p
            className="motion-reveal mx-auto mt-5 max-w-2xl text-base sm:mt-6 sm:text-lg leading-8 text-slate-300 lg:mx-0"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.16 }}
          >
            Built for production - from multicam studio shows to narrative and reality.
          </motion.p>
          {/* Controls are interactive and visible on the first paint. */}
          <div className="relative z-30 mt-7 flex flex-col items-center justify-center gap-3 sm:mt-9 lg:items-start">
            <div className="flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <DownloadThenTrialLink
                className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-electric px-7 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-blue-400 active:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0d]"
              >
                Start Free Trial
              </DownloadThenTrialLink>
              <a
                href={purchaseHref}
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-blue-300/35 bg-blue-400/10 px-7 py-3 text-sm font-semibold text-blue-100 transition hover:border-blue-300/70 hover:bg-blue-400/18 active:bg-blue-400/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0d]"
              >
                Purchase License
              </a>
            </div>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 28 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="motion-reveal pointer-events-none relative z-0 self-start pt-0 sm:pt-1"
        >
          <div className="relative">
            <div className="relative hero-export-float motion-loop">
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[82%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-blue-400/16 blur-3xl" />
              <ProductPlaceholder
                label="FINAL_EXPORT_PLACEHOLDER"
                variant="export"
                className="shotmap-mobile-export relative"
              />
            </div>
          </div>
        </motion.div>
      </div>
      <a
        href="#shotmap-in-action"
        className="absolute bottom-0.5 left-1/2 z-20 flex h-11 w-11 -translate-x-1/2 items-center justify-center text-blue-100/30 transition hover:text-blue-100/55 active:text-blue-100/75 sm:bottom-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 rounded-full"
        aria-label="Scroll"
      >
        <span className="hero-scroll-bob motion-loop h-5 w-px bg-gradient-to-b from-current via-current/45 to-transparent" aria-hidden="true" />
      </a>
      {/* Preserve both ornamental animations with compositor-friendly CSS; the
          shared offscreen observer pauses motion-loop elements when hidden. */}
      <style jsx>{`
        .hero-export-float { animation: hero-export-float 10s ease-in-out infinite; }
        @keyframes hero-export-float {
          0%, 100% { transform: translate3d(0, -8px, 0) scale(1); }
          50% { transform: translate3d(0, 8px, 0) scale(1.012); }
        }
        .hero-scroll-bob { animation: hero-scroll-bob 2.8s ease-in-out infinite; }
        @keyframes hero-scroll-bob {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(0, 4px, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-export-float, .hero-scroll-bob { animation: none; }
        }
      `}</style>
    </section>
  );
}
