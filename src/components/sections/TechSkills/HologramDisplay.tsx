"use client";
import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import HologramSkill from "./HologramSkill";
import { SkillCategory, SkillItem } from "./techSkillsData";

interface HologramDisplayProps {
  category: SkillCategory | null;
  onClose: () => void;
  shouldReduceMotion: boolean | null;
}

/**
 * Splits skills into balanced curved holographic tiers so 3, 5, 7, and 9 items
 * form an intentional spatial arc instead of an ordinary rectangular grid.
 */
function buildSpatialTiers(skills: SkillItem[]): SkillItem[][] {
  const n = skills.length;
  if (n <= 3) return [skills];
  if (n <= 5) return [skills.slice(0, 3), skills.slice(3)];
  if (n <= 7) return [skills.slice(0, 4), skills.slice(4)];
  return [skills.slice(0, 5), skills.slice(5)];
}

export default function HologramDisplay({
  category,
  onClose,
  shouldReduceMotion,
}: HologramDisplayProps) {
  const [activeSkillName, setActiveSkillName] = useState<string | null>(null);
  const [canHover, setCanHover] = useState(false);

  // Enable cursor-dependent 3D hover effects only on fine-pointer desktop devices
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCanHover(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCanHover(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    setActiveSkillName(null);
  }, [category?.id]);

  const tiers = useMemo(
    () => (category ? buildSpatialTiers(category.skills) : []),
    [category]
  );

  let runningIndex = 0;

  if (!category) return null;

  return (
    <motion.div
      key={category.id}
      className="relative w-full md:w-[55%] lg:w-[54%] flex flex-col md:flex-row items-center mt-8 md:mt-0 md:ml-8 lg:ml-10"
      initial={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, x: 24, scale: 0.95 }
      }
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.34,
        delay: shouldReduceMotion ? 0 : 0.14,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
          {/* Right-Side 3D Holographic Projection Chamber */}
          <div
            data-hologram-chamber="true"
            className="relative flex-1 w-full rounded-2xl border px-4 py-5 sm:px-6 sm:py-6 overflow-visible transition-colors duration-300"
            style={{
              background: `linear-gradient(145deg, rgba(10, 16, 28, 0.8) 0%, rgba(8, 12, 22, 0.62) 65%, ${category.accent}16 100%)`,
              borderColor: `${category.accent}66`,
              boxShadow: `0 0 46px ${category.glowRgba}, inset 0 0 36px ${category.accent}12`,
              backdropFilter: "blur(10px)",
            }}
          >
            {/* Subtle Scanline Texture */}
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none opacity-25"
              style={{
                backgroundImage: `repeating-linear-gradient(0deg, ${category.accent}18 0px, ${category.accent}18 1px, transparent 1px, transparent 4px)`,
              }}
            />

            {/* Ambient Category Corner Accent */}
            <div
              className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full blur-3xl pointer-events-none opacity-20"
              style={{ background: category.accent }}
            />

            {/* Header Row: Category Title + Close/Back Control */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 mb-5 sm:mb-6 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{
                    background: category.accent,
                    boxShadow: `0 0 12px ${category.accent}`,
                  }}
                />
                <div>
                  <p
                    className="font-mono text-[9px] tracking-[0.24em] uppercase opacity-85"
                    style={{ color: category.accent }}
                  >
                    Holographic Projection // {category.folderCode}
                  </p>
                  <h3 className="heading-display text-2xl sm:text-3xl text-white tracking-wider leading-none mt-0.5">
                    {category.label}
                  </h3>
                </div>
                <span
                  className="ml-1 font-mono text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm border"
                  style={{
                    color: category.accent,
                    borderColor: `${category.accent}45`,
                    background: `${category.accent}14`,
                  }}
                >
                  {category.skills.length} Nodes
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close holographic projection"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border font-mono text-[11px] uppercase tracking-widest text-white/85 hover:text-white transition-all focus:outline-none focus:ring-2"
                style={{
                  borderColor: `${category.accent}78`,
                  background: "rgba(8, 12, 20, 0.88)",
                  boxShadow: `0 0 16px ${category.glowRgba}`,
                }}
              >
                <Icon icon="ph:arrow-left-bold" className="w-3.5 h-3.5" style={{ color: category.accent }} />
                <span>Close</span>
              </button>
            </div>

            {/* Layered 3D Spatial Holographic Nodes */}
            <div
              className="relative z-20 flex flex-col items-center gap-3 sm:gap-4"
              style={{ perspective: "1200px" }}
            >
              {tiers.map((tier, tierIdx) => {
                const count = tier.length;
                const mid = (count - 1) / 2;

                return (
                  <div
                    key={tierIdx}
                    className="flex flex-wrap justify-center items-start gap-2.5 sm:gap-3.5 lg:gap-4"
                  >
                    {tier.map((skill, colIdx) => {
                      const idx = runningIndex++;
                      const distFromCenter = Math.abs(colIdx - mid);
                      const depthOffsetY = canHover ? Math.round(distFromCenter * 7) : 0;
                      const depthRotateY = canHover ? Math.round((mid - colIdx) * 6) : 0;

                      return (
                        <HologramSkill
                          key={skill.name}
                          skill={skill}
                          accent={category.accent}
                          glowRgba={category.glowRgba}
                          index={idx}
                          isActive={activeSkillName === skill.name}
                          canHover={canHover}
                          shouldReduceMotion={shouldReduceMotion}
                          depthOffsetY={depthOffsetY}
                          depthRotateY={depthRotateY}
                          onActivate={(name) => setActiveSkillName(name)}
                          onDeactivate={() => setActiveSkillName(null)}
                        />
                      );
                    })}
                  </div>
                );
              })}
            </div>

            {/* Subtle Instruction Caption */}
            <p className="relative z-10 text-center font-mono text-[10px] tracking-[0.18em] uppercase text-white/40 mt-5">
              {canHover
                ? "Hover any node to inspect · Press Esc or Close to return"
                : "Tap any node to inspect · Tap Close to return"}
            </p>
          </div>
        </motion.div>
  );
}
