"use client";
import { useId } from "react";

interface AnimatedNLogoProps {
  size?: number;
  width?: number;
  height?: number;
  strokeWidth?: number;
  className?: string;
}

/**
 * Reusable animated uppercase "N" lettermark rendered as three sequential SVG strokes
 * using lightweight CSS keyframes with reduced-motion support.
 */
export default function AnimatedNLogo({
  size = 34,
  width,
  height,
  strokeWidth = 3.2,
  className = "",
}: AnimatedNLogoProps) {
  const gradientId = useId();
  const w = width ?? size;
  const h = height ?? size;

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="N Logo"
      className={`n-logo-svg overflow-visible ${className}`.trim()}
    >
      <defs>
        <linearGradient
          id={gradientId}
          gradientUnits="userSpaceOnUse"
          x1="9"
          y1="30"
          x2="27"
          y2="6"
        >
          <stop offset="0%" stopColor="#00f5d4" />
          <stop offset="50%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>

      {/* 1. Bottom-left to top-left (vertical upward) */}
      <path
        d="M 9 30 L 9 6"
        stroke={`url(#${gradientId})`}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={24}
        className="n-logo-seg-1"
      />

      {/* 2. Top-left to bottom-right (diagonal downward) */}
      <path
        d="M 9 6 L 27 30"
        stroke={`url(#${gradientId})`}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={30}
        className="n-logo-seg-2"
      />

      {/* 3. Bottom-right to top-right (vertical upward) */}
      <path
        d="M 27 30 L 27 6"
        stroke={`url(#${gradientId})`}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={24}
        className="n-logo-seg-3"
      />
    </svg>
  );
}
