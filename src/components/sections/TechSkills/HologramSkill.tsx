"use client";
import { motion, AnimatePresence } from "framer-motion";
import TechIcon from "@/components/TechIcon";
import { FORCE_WHITE_ICONS, SkillItem } from "./techSkillsData";

interface HologramSkillProps {
  skill: SkillItem;
  accent: string;
  glowRgba: string;
  index: number;
  isActive: boolean;
  canHover: boolean;
  shouldReduceMotion: boolean | null;
  depthOffsetY?: number;
  depthRotateY?: number;
  onActivate: (skillName: string) => void;
  onDeactivate: () => void;
}

export default function HologramSkill({
  skill,
  accent,
  glowRgba,
  index,
  isActive,
  canHover,
  shouldReduceMotion,
  depthOffsetY = 0,
  depthRotateY = 0,
  onActivate,
  onDeactivate,
}: HologramSkillProps) {
  const iconColor = FORCE_WHITE_ICONS.has(skill.icon) ? "#ffffff" : undefined;

  // Deterministic subtle float parameters per skill index (never chaotic)
  const floatAmplitude = shouldReduceMotion ? 0 : 4 + (index % 3) * 1.5;
  const floatDuration = 3.6 + (index % 4) * 0.55;
  const floatDelay = (index % 5) * 0.25;

  return (
    <motion.div
      className={`relative flex flex-col items-center ${isActive ? "z-40" : "z-10"}`}
      style={{
        marginTop: depthOffsetY,
        perspective: "900px",
      }}
      initial={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 24, scale: 0.84 }
      }
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 16, scale: 0.86 }
      }
      transition={{
        duration: 0.38,
        delay: shouldReduceMotion ? 0 : 0.2 + index * 0.045,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {/* Gentle Floating Holographic Node */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                y: [0, -floatAmplitude, 0],
              }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : {
                duration: floatDuration,
                delay: floatDelay,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
      >
        <motion.button
          type="button"
          onClick={() => (isActive ? onDeactivate() : onActivate(skill.name))}
          onMouseEnter={() => {
            if (canHover) onActivate(skill.name);
          }}
          onMouseLeave={() => {
            if (canHover) onDeactivate();
          }}
          onFocus={() => onActivate(skill.name)}
          onBlur={() => onDeactivate()}
          aria-label={`${skill.name}: ${skill.description}`}
          aria-expanded={isActive}
          className="relative group flex flex-col items-center justify-center w-[94px] h-[98px] sm:w-[102px] sm:h-[106px] lg:w-[108px] lg:h-[112px] rounded-xl cursor-pointer focus:outline-none transition-colors"
          animate={{
            scale: isActive ? 1.09 : 1,
            rotateY: isActive || !canHover || shouldReduceMotion ? 0 : depthRotateY,
          }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          style={{
            transformStyle: "preserve-3d",
            background: isActive
              ? `linear-gradient(155deg, ${accent}26, rgba(10, 16, 28, 0.88))`
              : `linear-gradient(155deg, ${accent}14, rgba(10, 15, 25, 0.74))`,
            backdropFilter: "blur(10px)",
            boxShadow: isActive
              ? `0 0 28px ${glowRgba}, inset 0 0 0 1px ${accent}`
              : `0 10px 26px rgba(0,0,0,0.45), inset 0 0 0 1px ${accent}48`,
          }}
        >
          {/* Subtle Holographic Corner Brackets */}
          <span
            className="absolute top-1.5 left-1.5 w-2 h-2 border-t border-l pointer-events-none"
            style={{ borderColor: accent }}
          />
          <span
            className="absolute top-1.5 right-1.5 w-2 h-2 border-t border-r pointer-events-none"
            style={{ borderColor: accent }}
          />
          <span
            className="absolute bottom-1.5 left-1.5 w-2 h-2 border-b border-l pointer-events-none"
            style={{ borderColor: accent }}
          />
          <span
            className="absolute bottom-1.5 right-1.5 w-2 h-2 border-b border-r pointer-events-none"
            style={{ borderColor: accent }}
          />

          {/* Optional Basics Badge */}
          {skill.note && (
            <span
              className="absolute top-2 right-2 font-mono text-[8px] px-1.5 py-0.5 rounded-sm uppercase tracking-widest"
              style={{ background: `${accent}22`, color: accent }}
            >
              {skill.note}
            </span>
          )}

          {/* Official Technology Logo */}
          <div
            className="relative flex items-center justify-center transition-transform duration-300"
            style={{
              filter: isActive ? `drop-shadow(0 0 10px ${accent})` : `drop-shadow(0 0 6px ${accent}38)`,
            }}
          >
            <TechIcon icon={skill.icon} size={38} color={iconColor} />
          </div>

          {/* Technology Name */}
          <span className="mt-2.5 px-2 font-sans text-[11px] font-bold tracking-wide text-white text-center leading-tight">
            {skill.name}
          </span>

          {/* Subtle Hologram Base Pedestal Reflection */}
          <span
            className="mt-1.5 w-10 h-px rounded-full opacity-70"
            style={{
              background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
            }}
          />
        </motion.button>
      </motion.div>

      {/* Floating Info Label on Hover / Focus / Tap */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-none absolute -top-2 -translate-y-full w-48 sm:w-52 rounded-lg border p-2.5 text-center backdrop-blur-xl z-50"
            style={{
              background: "rgba(8, 12, 20, 0.95)",
              borderColor: `${accent}88`,
              boxShadow: `0 12px 30px rgba(0,0,0,0.75), 0 0 18px ${glowRgba}`,
            }}
          >
            <p className="font-sans text-xs font-bold text-white tracking-wide">
              {skill.name}
              {skill.note ? (
                <span className="ml-1.5 font-mono text-[9px] uppercase" style={{ color: accent }}>
                  · {skill.note}
                </span>
              ) : null}
            </p>
            <p className="font-mono text-[10px] leading-snug text-white/75 mt-1">
              {skill.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
