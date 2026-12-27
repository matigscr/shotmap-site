"use client";

import type { MotionValue } from "framer-motion";
import type { CSSProperties } from "react";
import { motion } from "framer-motion";
import { backgroundMotion } from "./backgroundConfig";

type GridOverlayProps = {
  y: MotionValue<number>;
  opacity?: number;
  reduceMotion?: boolean | null;
};

export function GridOverlay({ y, opacity = 0.72, reduceMotion = false }: GridOverlayProps) {
  return (
    <motion.div
      style={{ y: reduceMotion ? 0 : y, opacity }}
      className="coverage-grid-plane absolute -inset-x-28 -inset-y-32 origin-center"
    >
      <div
        style={{
          "--grid-drift-x": `${backgroundMotion.gridDriftX}px`,
          "--grid-drift-y": `${backgroundMotion.gridDriftY}px`
        } as CSSProperties}
        className={`coverage-grid-drift absolute inset-0 ${reduceMotion ? "" : "coverage-grid-drift-animation motion-loop"}`}
      />
      <div className="coverage-grid-falloff absolute inset-0" />
    </motion.div>
  );
}
