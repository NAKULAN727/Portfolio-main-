"use client";
import { motion } from "framer-motion";
import DesktopFolders from "./DesktopFolders";
import { CategoryId, SkillCategory } from "./techSkillsData";

interface WorkstationProps {
  categories: SkillCategory[];
  selectedCategory: CategoryId | null;
  onSelectCategory: (id: CategoryId) => void;
  shouldReduceMotion: boolean | null;
  canUse3D: boolean;
}

/* ── Minimalist Physical Keyboard & Wireless Mouse SVG ────────────────────── */
function DeskPeripherals({ accent }: { accent: string }) {
  return (
    <div className="relative z-20 -mt-1 flex items-center justify-center gap-3 sm:gap-5 w-full px-4 pointer-events-none select-none">
      {/* Low-Profile Matte-Black Mechanical/Chiclet Keyboard */}
      <svg
        viewBox="0 0 340 76"
        className="w-[54%] max-w-[320px] min-w-[160px] h-auto drop-shadow-[0_12px_18px_rgba(0,0,0,0.85)]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="kb-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1c2331" />
            <stop offset="100%" stopColor="#0d1119" />
          </linearGradient>
        </defs>
        {/* Perspective Unibody Frame */}
        <polygon
          points="16,4 324,4 336,70 4,70"
          fill="url(#kb-body)"
          stroke="#2b3548"
          strokeWidth="1.2"
        />
        {/* Bottom Front Lip */}
        <polygon points="4,70 336,70 334,74 6,74" fill="#070a10" />
        {/* Subtle Cyan Under-Edge Reflection */}
        <line x1="18" y1="73" x2="322" y2="73" stroke={accent} strokeOpacity="0.32" strokeWidth="1" />

        {/* Row 1 (Function / Top Keys) */}
        <rect x="24" y="10" width="16" height="9" rx="1.5" fill="#101520" stroke={accent} strokeOpacity="0.6" strokeWidth="0.8" />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect
            key={`r1-${i}`}
            x={44 + i * 22}
            y="10"
            width="18"
            height="9"
            rx="1.5"
            fill="#0e131d"
            stroke="#222b3c"
            strokeWidth="0.7"
          />
        ))}
        <rect x="308" y="10" width="10" height="9" rx="1.5" fill="#0e131d" stroke="#222b3c" strokeWidth="0.7" />

        {/* Row 2 */}
        {Array.from({ length: 13 }).map((_, i) => (
          <rect
            key={`r2-${i}`}
            x={21 + i * 22.8}
            y="23"
            width={i === 12 ? 22 : 19}
            height="10"
            rx="1.5"
            fill="#0e131d"
            stroke="#222b3c"
            strokeWidth="0.7"
          />
        ))}

        {/* Row 3 */}
        <rect x="18" y="37" width="28" height="10" rx="1.5" fill="#0e131d" stroke="#222b3c" strokeWidth="0.7" />
        {Array.from({ length: 10 }).map((_, i) => (
          <rect
            key={`r3-${i}`}
            x={50 + i * 23}
            y="37"
            width="19"
            height="10"
            rx="1.5"
            fill="#0e131d"
            stroke="#222b3c"
            strokeWidth="0.7"
          />
        ))}
        <rect x="280" y="37" width="42" height="10" rx="1.5" fill="#0e131d" stroke="#222b3c" strokeWidth="0.7" />

        {/* Row 4 (Spacebar & Modifiers) */}
        <rect x="14" y="51" width="24" height="11" rx="1.5" fill="#0e131d" stroke="#222b3c" strokeWidth="0.7" />
        <rect x="42" y="51" width="24" height="11" rx="1.5" fill="#0e131d" stroke="#222b3c" strokeWidth="0.7" />
        <rect x="70" y="51" width="24" height="11" rx="1.5" fill="#0e131d" stroke="#222b3c" strokeWidth="0.7" />
        <rect x="98" y="51" width="128" height="11" rx="2" fill="#101622" stroke="#283347" strokeWidth="0.8" />
        <rect x="230" y="51" width="22" height="11" rx="1.5" fill="#0e131d" stroke="#222b3c" strokeWidth="0.7" />
        <rect x="256" y="51" width="22" height="11" rx="1.5" fill="#0e131d" stroke="#222b3c" strokeWidth="0.7" />
        <rect x="282" y="51" width="44" height="11" rx="1.5" fill="#0e131d" stroke="#222b3c" strokeWidth="0.7" />
      </svg>

      {/* Sleek Sculpted Wireless Mouse */}
      <svg
        viewBox="0 0 54 78"
        className="w-[8.5%] max-w-[46px] min-w-[26px] h-auto drop-shadow-[0_12px_16px_rgba(0,0,0,0.85)]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="mouse-shell" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e2636" />
            <stop offset="55%" stopColor="#111622" />
            <stop offset="100%" stopColor="#090c14" />
          </linearGradient>
        </defs>
        {/* Mouse Body */}
        <path
          d="M 10 26 C 10 10, 18 4, 27 4 C 36 4, 44 10, 44 26 L 46 50 C 46 66, 38 74, 27 74 C 16 74, 8 66, 8 50 Z"
          fill="url(#mouse-shell)"
          stroke="#2d384d"
          strokeWidth="1.2"
        />
        {/* Button Split Seam */}
        <line x1="11" y1="28" x2="43" y2="28" stroke="#1e2738" strokeWidth="0.9" />
        <line x1="27" y1="5" x2="27" y2="28" stroke="#1e2738" strokeWidth="0.9" />
        {/* Scroll Wheel */}
        <rect x="24.5" y="11" width="5" height="11" rx="2.5" fill="#0a0e17" stroke={accent} strokeOpacity="0.65" strokeWidth="0.9" />
        {/* Subtle Base Rim Accent */}
        <path
          d="M 12 64 C 16 71, 38 71, 42 64"
          stroke={accent}
          strokeOpacity="0.35"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default function Workstation({
  categories,
  selectedCategory,
  onSelectCategory,
  shouldReduceMotion,
  canUse3D,
}: WorkstationProps) {
  const isProjecting = selectedCategory !== null;
  const activeCategory = categories.find((c) => c.id === selectedCategory) ?? null;
  const activeAccent = activeCategory?.accent ?? "#00f5d4";

  return (
    <div style={{ perspective: "1400px" }} className="w-full flex justify-center">
      <motion.div
        layout={!shouldReduceMotion}
        className="relative w-full max-w-[780px] mx-auto flex flex-col items-center"
        animate={{
          rotateY: isProjecting && canUse3D && !shouldReduceMotion ? 20 : 0,
          rotateX: isProjecting && canUse3D && !shouldReduceMotion ? 2 : 0,
          scale: isProjecting ? 0.96 : 1,
        }}
        transition={{
          duration: shouldReduceMotion ? 0.01 : isProjecting ? 0.48 : 0.18,
          ease: isProjecting ? [0.16, 1, 0.3, 1] : "easeOut",
        }}
        style={{ transformStyle: "preserve-3d", transformOrigin: "center center" }}
      >
      {/* Subtle Top Projector Optical Emitter integrated on Top Monitor Edge */}
      <div
        className="w-32 sm:w-48 h-1 rounded-t-full transition-all duration-500"
        style={{
          background: isProjecting
            ? `linear-gradient(90deg, transparent, ${activeAccent}, #00f5d4, transparent)`
            : "linear-gradient(90deg, transparent, rgba(0,245,212,0.28), transparent)",
          boxShadow: isProjecting
            ? `0 -4px 18px ${activeCategory?.glowRgba ?? "rgba(0,245,212,0.4)"}`
            : "none",
        }}
      />

      {/* ── PHYSICAL ALL-IN-ONE DESKTOP MONITOR ──────────────────────────── */}
      <div
        className={`relative w-full rounded-[18px] p-[2px] transition-all ${isProjecting ? "duration-300" : "duration-150"}`}
        style={{
          background: isProjecting
            ? `linear-gradient(145deg, ${activeAccent}99 0%, #2a3447 40%, #161c28 100%)`
            : "linear-gradient(145deg, #323e54 0%, #1d2433 45%, #111621 100%)",
          boxShadow: isProjecting
            ? `0 26px 65px rgba(0,0,0,0.88), 0 0 32px ${activeCategory?.glowRgba ?? "rgba(0,245,212,0.18)"}`
            : "0 28px 70px rgba(0,0,0,0.88), 0 0 24px rgba(0,245,212,0.08)",
        }}
      >
        {/* Matte-Black Outer Monitor Housing */}
        <div
          className="rounded-[16px] pt-2.5 px-2.5 pb-0 sm:pt-3 sm:px-3 overflow-hidden relative"
          style={{
            background: "linear-gradient(180deg, #131823 0%, #0d1119 100%)",
          }}
        >
          {/* Top Bezel Webcam Lens */}
          <div className="flex items-center justify-center gap-2 pb-2">
            <span className="w-1 h-1 rounded-full bg-white/15" />
            <span
              className="w-2 h-2 rounded-full border border-white/20 flex items-center justify-center"
              style={{ background: "#05070b" }}
            >
              <span
                className="w-1 h-1 rounded-full transition-colors duration-300"
                style={{
                  background: isProjecting ? "#00f5d4" : "#1e3a5f",
                  boxShadow: isProjecting ? "0 0 6px #00f5d4" : "none",
                }}
              />
            </span>
            <span className="w-1 h-1 rounded-full bg-white/15" />
          </div>

          {/* 16:9 Recessed Physical Glass Screen */}
          <div
            className={`relative w-full rounded-[6px] border overflow-hidden flex flex-col justify-between transition-all ${
              isProjecting ? "duration-300" : "duration-150"
            } ${
              isProjecting
                ? "min-h-[220px] sm:aspect-[16/9]"
                : "min-h-[260px] sm:aspect-[16/9]"
            }`}
            style={{
              background:
                "radial-gradient(ellipse 85% 75% at 50% 42%, #0e1626 0%, #080c14 70%, #05070c 100%)",
              borderColor: "#04060a",
              boxShadow: "inset 0 2px 14px rgba(0,0,0,0.95), inset 0 0 0 1px rgba(255,255,255,0.04)",
            }}
          >
            {/* Subtle Glass Screen Diagonal Sheen Reflection */}
            <div
              className="absolute inset-0 pointer-events-none z-30"
              style={{
                background:
                  "linear-gradient(122deg, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0.015) 26%, transparent 46%)",
              }}
            />

            {/* Subtle Desktop Wallpaper Ambient Accent */}
            <div
              className="absolute inset-0 pointer-events-none opacity-45"
              style={{
                background:
                  "radial-gradient(circle at 25% 35%, rgba(0,245,212,0.07), transparent 45%), radial-gradient(circle at 78% 65%, rgba(124,58,237,0.08), transparent 45%)",
              }}
            />

            {/* Desktop OS Top Menu Bar */}
            <div
              className="relative z-20 flex items-center justify-between px-3 sm:px-4 h-7 border-b text-[10px] font-mono"
              style={{
                background: "rgba(5, 8, 14, 0.72)",
                borderColor: "rgba(255, 255, 255, 0.08)",
              }}
            >
              <div className="flex items-center gap-2.5">
                <span className="font-bold tracking-widest text-teal">N-OS</span>
                <span className="hidden sm:inline text-white/30">|</span>
                <span className="hidden sm:inline text-white/55 tracking-wider">
                  ~/desktop/tech-skills
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    background: activeAccent,
                    boxShadow: `0 0 8px ${activeAccent}`,
                  }}
                />
                <span className="text-white/60 tracking-wider uppercase text-[9px] sm:text-[10px]">
                  {isProjecting ? `Projecting: ${selectedCategory}` : "5 Directories"}
                </span>
              </div>
            </div>

            {/* Desktop Workspace Area with the 5 Interactive OS Folders */}
            <div className="relative z-20 flex-1 flex items-center justify-center px-3 sm:px-6 py-4">
              <DesktopFolders
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={onSelectCategory}
                shouldReduceMotion={shouldReduceMotion}
                compact={isProjecting}
              />
            </div>

            {/* Bottom Desktop OS Dock Pill */}
            <div className="relative z-20 pb-2.5 flex justify-center pointer-events-none">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border backdrop-blur-md"
                style={{
                  background: "rgba(10, 14, 22, 0.7)",
                  borderColor: "rgba(255, 255, 255, 0.08)",
                }}
              >
                {categories.map((c) => {
                  const active = selectedCategory === c.id;
                  return (
                    <span
                      key={c.id}
                      className="rounded-full transition-all duration-300"
                      style={{
                        width: active ? "16px" : "5px",
                        height: "5px",
                        background: c.accent,
                        opacity: active ? 1 : 0.45,
                        boxShadow: active ? `0 0 8px ${c.accent}` : "none",
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Physical Matte-Black Bottom Monitor Chin */}
          <div
            className="h-7 sm:h-9 px-4 flex items-center justify-between relative"
            style={{
              background: "linear-gradient(180deg, #121722 0%, #0c1018 100%)",
            }}
          >
            <span className="w-3" />
            {/* Centered Minimal Metallic Hardware Emblem */}
            <div className="w-5 h-1 rounded-full bg-white/15" />
            {/* Power LED */}
            <div className="flex items-center gap-1.5">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: activeAccent,
                  boxShadow: `0 0 8px ${activeAccent}`,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── PHYSICAL MONITOR STAND (NECK + SOLID BASE) ───────────────────── */}
      <div className="relative z-10 w-full flex flex-col items-center pointer-events-none">
        {/* Top Chin Cast Shadow on Stand Neck */}
        <div
          className="w-[15%] max-w-[112px] min-w-[68px] h-2.5"
          style={{
            background: "linear-gradient(180deg, rgba(0,0,0,0.85) 0%, transparent 100%)",
          }}
        />
        {/* Tapered Brushed-Metal Stand Neck */}
        <div
          className="-mt-2.5 w-[14%] max-w-[112px] min-w-[64px] h-11 sm:h-14 relative"
          style={{
            clipPath: "polygon(15% 0%, 85% 0%, 100% 100%, 0% 100%)",
            background:
              "linear-gradient(90deg, #0b0f17 0%, #1c2434 28%, #283348 50%, #1a2231 72%, #0a0d14 100%)",
            boxShadow: "inset 0 4px 10px rgba(0,0,0,0.7)",
          }}
        />

        {/* Wide Solid Flat Monitor Base */}
        <div
          className="-mt-px w-[38%] max-w-[288px] min-w-[168px] h-3.5 relative"
          style={{
            clipPath: "polygon(9% 0%, 91% 0%, 100% 100%, 0% 100%)",
            background:
              "linear-gradient(180deg, #252f42 0%, #151b27 65%, #0c1018 100%)",
          }}
        />
        {/* Base Front Bevel & Subtle Cyan Edge Illumination */}
        <div
          className="w-[38%] max-w-[288px] min-w-[168px] h-[2px] rounded-b-sm transition-all duration-500"
          style={{
            background: `linear-gradient(90deg, transparent, ${activeAccent}88, transparent)`,
            boxShadow: `0 4px 18px ${activeCategory?.glowRgba ?? "rgba(0,245,212,0.18)"}`,
          }}
        />
      </div>

      {/* ── DESK SURFACE PLANE + KEYBOARD & MOUSE ────────────────────────── */}
      <div className="relative w-full max-w-[820px] -mt-2 pt-4 pb-2 flex flex-col items-center">
        {/* Subtle Desk Surface Horizon */}
        <div
          className="absolute inset-x-0 top-1 h-28 rounded-[50%] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 35%, rgba(20, 28, 42, 0.55) 0%, rgba(10, 14, 22, 0.28) 55%, transparent 80%)",
          }}
        />
        <div
          className="absolute inset-x-6 top-2 h-px pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.08) 50%, transparent)",
          }}
        />

        <DeskPeripherals accent={activeAccent} />
      </div>
      </motion.div>
    </div>
  );
}
