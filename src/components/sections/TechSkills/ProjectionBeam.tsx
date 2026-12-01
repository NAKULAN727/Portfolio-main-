"use client";
import { useState, useEffect, useId, RefObject } from "react";
import { motion } from "framer-motion";
import { SkillCategory } from "./techSkillsData";

interface ProjectionBeamProps {
  stageRef: RefObject<HTMLDivElement | null>;
  category: SkillCategory | null;
  shouldReduceMotion: boolean | null;
}

type BeamCoords = {
  width: number;
  height: number;
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  conePath: string;
  innerGlowPath: string;
};

export default function ProjectionBeam({
  stageRef,
  category,
  shouldReduceMotion,
}: ProjectionBeamProps) {
  const [coords, setCoords] = useState<BeamCoords | null>(null);
  const uid = useId();
  const coneGradId = `beam-cone-${uid}`;
  const innerConeGradId = `beam-inner-${uid}`;
  const originGlowId = `beam-origin-${uid}`;
  const blurFilterId = `beam-blur-${uid}`;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !category) {
      setCoords(null);
      return;
    }

    const measure = () => {
      const sRect = stage.getBoundingClientRect();
      const folderEl = stage.querySelector<HTMLElement>(
        `[data-folder-id="${category.id}"]`
      );
      const chamberEl = stage.querySelector<HTMLElement>(
        `[data-hologram-chamber="true"]`
      );
      if (!folderEl || !chamberEl) return;

      const fRect = folderEl.getBoundingClientRect();
      const cRect = chamberEl.getBoundingClientRect();

      const sx = fRect.left - sRect.left + fRect.width * 0.5;
      const sy = fRect.top - sRect.top + fRect.height * 0.42;

      const isVertical = cRect.top >= fRect.bottom - 16;

      if (isVertical) {
        const tx = cRect.left - sRect.left + cRect.width * 0.5;
        const ty = cRect.top - sRect.top + 4;
        const txLeft = cRect.left - sRect.left + 26;
        const txRight = cRect.right - sRect.left - 26;
        const txInnerL = cRect.left - sRect.left + cRect.width * 0.25;
        const txInnerR = cRect.left - sRect.left + cRect.width * 0.75;

        setCoords({
          width: sRect.width,
          height: sRect.height,
          sx,
          sy,
          tx,
          ty,
          conePath: `M ${sx - 8} ${sy} L ${sx + 8} ${sy} L ${txRight} ${ty} L ${txLeft} ${ty} Z`,
          innerGlowPath: `M ${sx - 3} ${sy} L ${sx + 3} ${sy} L ${txInnerR} ${ty} L ${txInnerL} ${ty} Z`,
        });
      } else {
        const tx = cRect.left - sRect.left + 4;
        const ty = cRect.top - sRect.top + cRect.height * 0.5;
        const tyTop = cRect.top - sRect.top + 26;
        const tyBot = cRect.bottom - sRect.top - 26;
        const tyInnerTop = cRect.top - sRect.top + cRect.height * 0.26;
        const tyInnerBot = cRect.top - sRect.top + cRect.height * 0.74;

        setCoords({
          width: sRect.width,
          height: sRect.height,
          sx,
          sy,
          tx,
          ty,
          conePath: `M ${sx} ${sy - 7} L ${tx} ${tyTop} L ${tx} ${tyBot} L ${sx} ${sy + 7} Z`,
          innerGlowPath: `M ${sx} ${sy - 3} L ${tx} ${tyInnerTop} L ${tx} ${tyInnerBot} L ${sx} ${sy + 3} Z`,
        });
      }
    };

    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      measure();
      if (now - start < 850) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);

    const observer = new ResizeObserver(() => measure());
    observer.observe(stage);
    window.addEventListener("resize", measure);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [stageRef, category]);

  const accent = category?.accent ?? "#00D6B8";

  if (!category || !coords) return null;

  return (
    <motion.svg
      key={`beam-${category.id}`}
      viewBox={`0 0 ${Math.max(1, coords.width)} ${Math.max(1, coords.height)}`}
      className="pointer-events-none absolute inset-0 w-full h-full z-30 overflow-visible"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: shouldReduceMotion ? 0.01 : 0.24 }}
      aria-hidden="true"
    >
          <defs>
            {/* Soft Gaussian edge feather for volumetric light */}
            <filter id={blurFilterId} x="-15%" y="-15%" width="130%" height="130%">
              <feGaussianBlur stdDeviation="4" />
            </filter>

            {/* Primary translucent volumetric light gradient */}
            <linearGradient
              id={coneGradId}
              gradientUnits="userSpaceOnUse"
              x1={coords.sx}
              y1={coords.sy}
              x2={coords.tx}
              y2={coords.ty}
            >
              <stop offset="0%" stopColor={accent} stopOpacity="0.42" />
              <stop offset="45%" stopColor={accent} stopOpacity="0.18" />
              <stop offset="100%" stopColor={accent} stopOpacity="0.02" />
            </linearGradient>

            {/* Inner soft core luminescence (volumetric, not a thin line) */}
            <linearGradient
              id={innerConeGradId}
              gradientUnits="userSpaceOnUse"
              x1={coords.sx}
              y1={coords.sy}
              x2={coords.tx}
              y2={coords.ty}
            >
              <stop offset="0%" stopColor={accent} stopOpacity="0.52" />
              <stop offset="55%" stopColor={accent} stopOpacity="0.14" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </linearGradient>

            {/* Soft radial folder light emission */}
            <radialGradient id={originGlowId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={accent} stopOpacity="0.55" />
              <stop offset="50%" stopColor={accent} stopOpacity="0.18" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft Origin Aura & Subtle Expanding Light Waves on Selected Folder */}
          <circle cx={coords.sx} cy={coords.sy} r="30" fill={`url(#${originGlowId})`} />
          {!shouldReduceMotion && (
            <>
              <motion.circle
                cx={coords.sx}
                cy={coords.sy}
                r="8"
                fill="none"
                stroke={accent}
                strokeWidth="1.2"
                initial={{ r: 8, opacity: 0.6 }}
                animate={{ r: [8, 32], opacity: [0.6, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
              />
              <motion.circle
                cx={coords.sx}
                cy={coords.sy}
                r="8"
                fill="none"
                stroke={accent}
                strokeWidth="1"
                initial={{ r: 8, opacity: 0.45 }}
                animate={{ r: [8, 32], opacity: [0.45, 0] }}
                transition={{ duration: 2.2, delay: 1.1, repeat: Infinity, ease: "easeOut" }}
              />
            </>
          )}

          {/* Smooth Feathered Outer Volumetric Light Cone */}
          <motion.path
            d={coords.conePath}
            fill={`url(#${coneGradId})`}
            filter={`url(#${blurFilterId})`}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: [0, 1, 0.85, 1] }
            }
            transition={
              shouldReduceMotion
                ? { duration: 0.01 }
                : { duration: 3.4, times: [0, 0.12, 0.55, 1], repeat: Infinity, ease: "easeInOut" }
            }
          />

          {/* Soft Inner Volumetric Wash (replaces any sharp center wire) */}
          <motion.path
            d={coords.innerGlowPath}
            fill={`url(#${innerConeGradId})`}
            filter={`url(#${blurFilterId})`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.35 }}
          />
        </motion.svg>
  );
}
