"use client";
import { motion } from "framer-motion";
import { CategoryId, SkillCategory } from "./techSkillsData";

interface DesktopFoldersProps {
  categories: SkillCategory[];
  selectedCategory: CategoryId | null;
  onSelectCategory: (id: CategoryId) => void;
  shouldReduceMotion: boolean | null;
  compact?: boolean;
}

function OSFolderGlyph({
  accent,
  active,
  count,
  compact,
}: {
  accent: string;
  active: boolean;
  count: number;
  compact?: boolean;
}) {
  return (
    <div className="relative flex items-center justify-center">
      {/* Subtle Desktop Icon Ambient Glow */}
      <div
        className="absolute inset-1 rounded-xl blur-md transition-opacity duration-300 pointer-events-none"
        style={{
          background: accent,
          opacity: active ? 0.48 : 0.08,
        }}
      />
      <svg
        viewBox="0 0 72 58"
        className={`relative z-10 transition-transform duration-300 group-hover:scale-105 ${
          compact ? "w-9 h-7 sm:w-10 sm:h-8 lg:w-11 lg:h-9" : "w-14 h-11 sm:w-16 sm:h-[52px]"
        }`}
        fill="none"
        aria-hidden="true"
      >
        {/* Folder Back Plate */}
        <path
          d="M 5 13 C 5 9.2, 8 6.5, 11.8 6.5 L 26 6.5 L 31.5 12 L 60.2 12 C 64 12, 67 14.8, 67 18.5 L 67 47 C 67 50.8, 64 53.5, 60.2 53.5 L 11.8 53.5 C 8 53.5, 5 50.8, 5 47 Z"
          fill="#0c1220"
          stroke={accent}
          strokeOpacity={active ? 0.95 : 0.55}
          strokeWidth="1.4"
        />
        {/* Paper Sheet Peeking Inside Folder */}
        <rect
          x="12"
          y="15"
          width="48"
          height="10"
          rx="2"
          fill="#182236"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="0.8"
        />
        {/* Folder Front Body */}
        <path
          d="M 5 21 L 67 21 L 67 47 C 67 50.8, 64 53.5, 60.2 53.5 L 11.8 53.5 C 8 53.5, 5 50.8, 5 47 Z"
          fill={active ? `${accent}2b` : "#121a2b"}
          stroke={accent}
          strokeOpacity={active ? 1 : 0.65}
          strokeWidth="1.4"
        />
        {/* Subtle Top Edge Highlight */}
        <line
          x1="8"
          y1="22.5"
          x2="64"
          y2="22.5"
          stroke={accent}
          strokeOpacity={active ? 0.75 : 0.35}
          strokeWidth="1"
        />
        {/* Folder Data Indicator Bar */}
        <line
          x1="14"
          y1="34"
          x2="38"
          y2="34"
          stroke={accent}
          strokeOpacity={active ? 0.9 : 0.45}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <line
          x1="14"
          y1="40"
          x2="28"
          y2="40"
          stroke={accent}
          strokeOpacity={active ? 0.6 : 0.25}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>

      {/* Small OS File Count Pill */}
      <span
        className="absolute -top-1 -right-1.5 z-20 px-1.5 py-0.5 rounded-full font-mono text-[9px] font-bold border leading-none"
        style={{
          background: "#090d16",
          borderColor: active ? accent : `${accent}55`,
          color: accent,
          boxShadow: active ? `0 0 10px ${accent}55` : "none",
        }}
      >
        {count}
      </span>
    </div>
  );
}

export default function DesktopFolders({
  categories,
  selectedCategory,
  onSelectCategory,
  shouldReduceMotion,
  compact = false,
}: DesktopFoldersProps) {
  return (
    <div
      className={`grid items-center justify-items-center transition-all duration-150 ${
        compact
          ? "grid-cols-3 lg:grid-cols-5 gap-1.5 sm:gap-2"
          : "grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-5"
      }`}
    >
      {categories.map((cat, idx) => {
        const isSelected = selectedCategory === cat.id;
        const isDimmed = selectedCategory !== null && !isSelected;

        return (
          <motion.button
            key={cat.id}
            type="button"
            data-folder-id={cat.id}
            aria-label={`Open ${cat.label} folder, ${cat.skills.length} technologies`}
            aria-pressed={isSelected}
            onClick={() => onSelectCategory(cat.id)}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            whileHover={shouldReduceMotion ? undefined : { y: -3 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
            className={`group relative flex flex-col items-center text-center rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-teal ${
              compact ? "px-2 py-1.5" : "px-3 py-2.5 sm:px-4 sm:py-3"
            }`}
            style={{
              background: isSelected
                ? `linear-gradient(155deg, ${cat.accent}2b, ${cat.accent}12)`
                : "transparent",
              boxShadow: isSelected
                ? `inset 0 0 0 1px ${cat.accent}cc, 0 0 22px ${cat.glowRgba}`
                : "none",
              opacity: isDimmed ? 0.42 : 1,
            }}
          >
            {/* Category-Synced Pulsing Illumination Ring on Selected Folder */}
            {isSelected && !shouldReduceMotion && (
              <motion.span
                aria-hidden="true"
                className="absolute -inset-0.5 rounded-lg border pointer-events-none"
                style={{
                  borderColor: `${cat.accent}bf`,
                  boxShadow: `0 0 18px ${cat.glowRgba}`,
                }}
                animate={{ opacity: [0.35, 0.9, 0.35], scale: [0.99, 1.03, 0.99] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
              />
            )}

            {/* Hover OS Selection Backdrop */}
            {!isSelected && (
              <span className="absolute inset-0 rounded-lg bg-white/[0.04] border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            )}

            <OSFolderGlyph
              accent={cat.accent}
              active={isSelected}
              count={cat.skills.length}
              compact={compact}
            />

            <span
              className={`relative z-10 mt-2 font-sans font-semibold tracking-wide transition-colors ${
                compact ? "text-[10px] sm:text-[11px]" : "text-[11px] sm:text-xs"
              }`}
              style={{
                color: isSelected ? cat.accent : "#e2e8f0",
              }}
            >
              {cat.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
