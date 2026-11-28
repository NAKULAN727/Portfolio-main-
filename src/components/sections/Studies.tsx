"use client";
import { useState, useId, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import LandmarkFlipbook, { type FlipbookId } from "@/components/LandmarkFlipbook";

type LandmarkId = FlipbookId;

type LandmarkData = {
  id: LandmarkId;
  code: string;
  stage: string;
  title: string;
  period: string;
  accent: string;
  glowRgba: string;
};

const LANDMARKS: LandmarkData[] = [
  {
    id: "school",
    code: "01",
    stage: "School",
    title: "Sri Vidhya Bharati MHSS",
    period: "2023–2024",
    accent: "#a78bfa",
    glowRgba: "rgba(124, 58, 237, 0.28)",
  },
  {
    id: "college",
    code: "02",
    stage: "College",
    title: "Sri Eshwar College of Engineering",
    period: "2024–2028",
    accent: "#00f5d4",
    glowRgba: "rgba(0, 245, 212, 0.28)",
  },
  {
    id: "company",
    code: "03",
    stage: "Company",
    title: "Future Career Destination",
    period: "Upcoming",
    accent: "#f72585",
    glowRgba: "rgba(247, 37, 133, 0.26)",
  },
];

/* ── Self-Contained Architectural SVG Building Illustrations ───────────────── */

function SchoolArchitecture({ selected }: { selected: boolean }) {
  const uid = useId();
  const glowId = `school-glow-${uid}`;

  return (
    <g>
      <defs>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8a2be2" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#8a2be2" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle plinth glow */}
      <ellipse cx="185" cy="308" rx="95" ry="12" fill={`url(#${glowId})`} opacity={selected ? 0.9 : 0.45} />

      {/* Connecting plaza pad to road */}
      <polygon
        points="156,306 214,306 226,326 144,326"
        fill="#121622"
        stroke={selected ? "#a78bfa" : "#25203a"}
        strokeWidth={selected ? "1.2" : "0.8"}
      />

      {/* Left Wing */}
      <rect x="104" y="236" width="48" height="70" fill="#0d111a" stroke={selected ? "#a78bfa" : "#292342"} strokeWidth="1.1" />
      <line x1="102" y1="236" x2="152" y2="236" stroke="#a78bfa" strokeOpacity="0.55" strokeWidth="1.4" />
      {[248, 266, 284].map((wy) => (
        <g key={`lw-${wy}`}>
          <rect x="114" y={wy} width="10" height="11" rx="1" fill="#7c3aed" fillOpacity="0.28" stroke="#a78bfa" strokeOpacity="0.35" strokeWidth="0.6" />
          <rect x="132" y={wy} width="10" height="11" rx="1" fill="#7c3aed" fillOpacity="0.22" stroke="#a78bfa" strokeOpacity="0.35" strokeWidth="0.6" />
        </g>
      ))}

      {/* Right Wing */}
      <rect x="218" y="236" width="48" height="70" fill="#0d111a" stroke={selected ? "#a78bfa" : "#292342"} strokeWidth="1.1" />
      <line x1="218" y1="236" x2="268" y2="236" stroke="#a78bfa" strokeOpacity="0.55" strokeWidth="1.4" />
      {[248, 266, 284].map((wy) => (
        <g key={`rw-${wy}`}>
          <rect x="228" y={wy} width="10" height="11" rx="1" fill="#7c3aed" fillOpacity="0.22" stroke="#a78bfa" strokeOpacity="0.35" strokeWidth="0.6" />
          <rect x="246" y={wy} width="10" height="11" rx="1" fill="#7c3aed" fillOpacity="0.28" stroke="#a78bfa" strokeOpacity="0.35" strokeWidth="0.6" />
        </g>
      ))}

      {/* Central Institutional Block */}
      <rect x="150" y="208" width="70" height="98" fill="#101521" stroke={selected ? "#a78bfa" : "#322952"} strokeWidth="1.2" />

      {/* Pediment & Roof Spire */}
      <polygon points="144,208 185,182 226,208" fill="#131826" stroke="#a78bfa" strokeOpacity={selected ? 0.9 : 0.55} strokeWidth="1.2" />
      <line x1="185" y1="182" x2="185" y2="168" stroke="#a78bfa" strokeOpacity="0.65" strokeWidth="1.2" />
      <circle cx="185" cy="167" r="1.8" fill="#a78bfa" />

      {/* Emblem Clock Circle */}
      <circle cx="185" cy="198" r="5.5" fill="#0d111a" stroke="#a78bfa" strokeOpacity="0.7" strokeWidth="1" />
      <path d="M 185 198 L 185 195 M 185 198 L 187.5 198" stroke="#a78bfa" strokeWidth="0.9" strokeLinecap="round" />

      {/* Central Portico Columns */}
      {[158, 170, 200, 212].map((cx) => (
        <line key={`col-${cx}`} x1={cx} y1="226" x2={cx} y2="306" stroke="#362c59" strokeWidth="2.2" />
      ))}

      {/* Upper Central Windows */}
      {[160, 175, 190, 205].map((wx) => (
        <rect key={`cw-${wx}`} x={wx - 3} y="236" width="6" height="18" rx="1" fill="#8a2be2" fillOpacity="0.32" stroke="#a78bfa" strokeOpacity="0.45" strokeWidth="0.6" />
      ))}

      {/* Entrance Portal */}
      <rect x="174" y="272" width="22" height="34" rx="2" fill="#7c3aed" fillOpacity="0.22" stroke="#a78bfa" strokeOpacity="0.6" strokeWidth="1" />
      <line x1="185" y1="272" x2="185" y2="306" stroke="#a78bfa" strokeOpacity="0.35" strokeWidth="0.8" />
    </g>
  );
}

function CollegeArchitecture({
  selected,
  shouldReduceMotion,
}: {
  selected: boolean;
  shouldReduceMotion: boolean | null;
}) {
  const uid = useId();
  const auraId = `college-aura-${uid}`;
  const glowId = `college-glow-${uid}`;
  const glassId = `college-glass-${uid}`;
  const edgeId = `college-edge-${uid}`;

  return (
    <g>
      <defs>
        <radialGradient id={auraId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00f5d4" stopOpacity="0.14" />
          <stop offset="55%" stopColor="#0ea5e9" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#080a0f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00f5d4" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#0ea5e9" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#00f5d4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={glassId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00f5d4" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id={edgeId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00f5d4" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>

      {/* Focal Ambient Aura behind College */}
      <ellipse cx="560" cy="240" rx="145" ry="95" fill={`url(#${auraId})`} opacity={selected ? 0.95 : 0.7} />
      <ellipse cx="560" cy="308" rx="132" ry="14" fill={`url(#${glowId})`} opacity={selected ? 0.95 : 0.65} />

      {/* Connecting Plaza to Road */}
      <polygon
        points="510,306 610,306 626,326 494,326"
        fill="#111824"
        stroke={selected ? "#00f5d4" : "#1c3b47"}
        strokeWidth={selected ? "1.3" : "0.9"}
      />
      <line x1="526" y1="316" x2="594" y2="316" stroke="#00f5d4" strokeOpacity="0.35" strokeWidth="1" />

      {/* Wide Ground Campus Podium */}
      <rect x="452" y="276" width="216" height="30" fill="#0d131d" stroke={selected ? "#00f5d4" : "#1d3545"} strokeWidth="1.2" />
      <rect x="522" y="278" width="76" height="28" fill={`url(#${glassId})`} fillOpacity="0.38" stroke="#00f5d4" strokeOpacity="0.65" strokeWidth="1" />
      {[536, 552, 568, 584].map((mx) => (
        <line key={`atrium-${mx}`} x1={mx} y1="278" x2={mx} y2="306" stroke="#00f5d4" strokeOpacity="0.28" strokeWidth="0.8" />
      ))}

      {/* Left Academic Wing */}
      <rect x="458" y="224" width="50" height="52" fill="#0c111a" stroke={selected ? "#0ea5e9" : "#1b2e42"} strokeWidth="1.1" />
      {[234, 246, 258].map((ly) => (
        <line key={`ll-${ly}`} x1="464" y1={ly} x2="502" y2={ly} stroke="#0ea5e9" strokeOpacity="0.4" strokeWidth="2" />
      ))}

      {/* Right Academic Wing */}
      <rect x="612" y="224" width="50" height="52" fill="#0c111a" stroke={selected ? "#0ea5e9" : "#1b2e42"} strokeWidth="1.1" />
      {[234, 246, 258].map((ly) => (
        <line key={`rl-${ly}`} x1="618" y1={ly} x2="656" y2={ly} stroke="#0ea5e9" strokeOpacity="0.4" strokeWidth="2" />
      ))}

      {/* Main Engineering Central Tower */}
      <rect x="508" y="162" width="104" height="114" fill="#101724" stroke={`url(#${edgeId})`} strokeWidth={selected ? "1.6" : "1.2"} />

      {/* Glass Curtain Wall Vertical Bays */}
      {[520, 534, 548, 572, 586, 600].map((gx) => (
        <line key={`cg-${gx}`} x1={gx} y1="166" x2={gx} y2="274" stroke="#0ea5e9" strokeOpacity="0.2" strokeWidth="0.8" />
      ))}
      {[178, 228, 246, 262].map((fy) => (
        <line key={`fb-${fy}`} x1="512" y1={fy} x2="608" y2={fy} stroke="#00f5d4" strokeOpacity="0.32" strokeWidth="1" />
      ))}

      {/* Cantilevered Innovation Bridge */}
      <rect x="472" y="194" width="176" height="22" rx="2" fill="#121c2c" stroke="#00f5d4" strokeOpacity={selected ? 0.95 : 0.65} strokeWidth="1.3" />
      <line x1="480" y1="205" x2="640" y2="205" stroke="#00f5d4" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="10 6" />
      <line x1="488" y1="216" x2="508" y2="244" stroke="#0ea5e9" strokeOpacity="0.6" strokeWidth="1.4" />
      <line x1="632" y1="216" x2="612" y2="244" stroke="#0ea5e9" strokeOpacity="0.6" strokeWidth="1.4" />

      {/* Architectural Rooftop Crown & Telemetry Node */}
      <polygon points="516,162 528,148 592,148 604,162" fill="#0f1726" stroke="#00f5d4" strokeOpacity="0.7" strokeWidth="1.1" />
      <line x1="560" y1="148" x2="560" y2="130" stroke="#00f5d4" strokeWidth="1.4" />
      <circle cx="560" cy="128" r="2.8" fill="#00f5d4" />
      {!shouldReduceMotion && (
        <motion.circle
          cx="560"
          cy="128"
          r="3"
          stroke="#00f5d4"
          strokeWidth="1"
          fill="none"
          animate={{ r: [3, 13], opacity: [0.75, 0] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
        />
      )}
    </g>
  );
}

function CompanyArchitecture({ selected }: { selected: boolean }) {
  const uid = useId();
  const glowId = `company-glow-${uid}`;
  const edgeId = `company-edge-${uid}`;

  return (
    <g>
      <defs>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f72585" stopOpacity="0.34" />
          <stop offset="65%" stopColor="#3b82f6" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#f72585" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={edgeId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#f72585" />
        </linearGradient>
      </defs>

      {/* Plinth glow */}
      <ellipse cx="935" cy="308" rx="95" ry="12" fill={`url(#${glowId})`} opacity={selected ? 0.9 : 0.45} />

      {/* Connecting plaza pad to road */}
      <polygon
        points="904,306 966,306 978,326 892,326"
        fill="#111623"
        stroke={selected ? "#f72585" : "#2d203d"}
        strokeWidth={selected ? "1.2" : "0.8"}
      />

      {/* Corporate Podium Base */}
      <rect x="864" y="278" width="142" height="28" fill="#0d111a" stroke={selected ? "#3b82f6" : "#222b45"} strokeWidth="1.1" />
      <rect x="906" y="282" width="58" height="24" fill="#3b82f6" fillOpacity="0.18" stroke="#f72585" strokeOpacity="0.45" strokeWidth="0.9" />

      {/* Main High-Rise Glass Tower */}
      <rect x="886" y="146" width="98" height="132" fill="#0f1522" stroke={`url(#${edgeId})`} strokeWidth={selected ? "1.5" : "1.1"} />

      {/* Angled Corporate Crown */}
      <polygon points="886,146 984,116 984,146" fill="#121828" stroke="#f72585" strokeOpacity={selected ? 0.9 : 0.6} strokeWidth="1.2" />
      <line x1="974" y1="119" x2="974" y2="96" stroke="#3b82f6" strokeOpacity="0.75" strokeWidth="1.3" />
      <circle cx="974" cy="95" r="2" fill="#f72585" />

      {/* Vertical Architectural Edge Light Strips */}
      <line x1="890" y1="150" x2="890" y2="274" stroke="#3b82f6" strokeOpacity="0.55" strokeWidth="1.2" />
      <line x1="980" y1="124" x2="980" y2="274" stroke="#f72585" strokeOpacity="0.6" strokeWidth="1.2" />

      {/* Horizontal Curtain-Wall Floor Bands */}
      {[162, 178, 194, 210, 226, 242, 258].map((cy, idx) => (
        <g key={`cf-${cy}`}>
          <line x1="894" y1={cy} x2="976" y2={cy} stroke="#1e293b" strokeWidth="1" />
          {idx % 2 === 0 ? (
            <line x1="900" y1={cy - 6} x2="938" y2={cy - 6} stroke="#3b82f6" strokeOpacity="0.45" strokeWidth="2" />
          ) : (
            <line x1="934" y1={cy - 6} x2="970" y2={cy - 6} stroke="#f72585" strokeOpacity="0.38" strokeWidth="2" />
          )}
        </g>
      ))}
    </g>
  );
}

/* ── Sleek Modern EV / Autonomous Car Silhouette ─────────────────────────── */
function SleekCar({ horizontal = true }: { horizontal?: boolean }) {
  const beamId = useId();

  if (!horizontal) {
    return (
      <g>
        <defs>
          <linearGradient id={beamId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00f5d4" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#00f5d4" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points="-7,16 7,16 14,42 -14,42" fill={`url(#${beamId})`} />
        <rect x="-8" y="-16" width="16" height="32" rx="6" fill="#141a24" stroke="#334155" strokeWidth="1" />
        <rect x="-5.5" y="-8" width="11" height="16" rx="3.5" fill="#09101d" stroke="#00f5d4" strokeOpacity="0.5" strokeWidth="0.8" />
        <line x1="-5" y1="15" x2="-2" y2="15" stroke="#00f5d4" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="2" y1="15" x2="5" y2="15" stroke="#00f5d4" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="-5" y1="-15" x2="5" y2="-15" stroke="#f72585" strokeOpacity="0.7" strokeWidth="1.1" strokeLinecap="round" />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={beamId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#00f5d4" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#00f5d4" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points="24,-4 76,-11 76,6 24,1" fill={`url(#${beamId})`} />
      <ellipse cx="0" cy="4" rx="22" ry="2.2" fill="#00f5d4" fillOpacity="0.16" />
      <path
        d="M -23 2 L -23 -3 L -15 -5 L -5 -11 L 9 -11 L 19 -5 L 24 -3 L 24 2 Z"
        fill="#141b26"
        stroke="#3b485e"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      <path d="M -12 -5 L -4 -9.5 L 8 -9.5 L 15 -5 Z" fill="#080e1a" stroke="#00f5d4" strokeOpacity="0.45" strokeWidth="0.7" />
      <line x1="-16" y1="-2" x2="18" y2="-2" stroke="#00f5d4" strokeOpacity="0.28" strokeWidth="0.7" />
      <line x1="22" y1="-3" x2="24.5" y2="-2.2" stroke="#00f5d4" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="-23.5" y1="-3" x2="-21.5" y2="-3" stroke="#f72585" strokeOpacity="0.85" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="-14" cy="2.5" r="3.6" fill="#080b10" stroke="#475569" strokeWidth="1" />
      <circle cx="-14" cy="2.5" r="1.3" fill="#00f5d4" fillOpacity="0.45" />
      <circle cx="14" cy="2.5" r="3.6" fill="#080b10" stroke="#475569" strokeWidth="1" />
      <circle cx="14" cy="2.5" r="1.3" fill="#00f5d4" fillOpacity="0.45" />
    </g>
  );
}

/* ── Compact Mobile Architectural Thumbnails ───────────────────────────────── */
function MobileLandmarkIcon({ id, selected }: { id: LandmarkId; selected: boolean }) {
  if (id === "school") {
    return (
      <svg viewBox="0 0 64 56" className="w-14 h-12 flex-shrink-0" fill="none">
        <rect x="6" y="26" width="14" height="24" fill="#0d111a" stroke={selected ? "#a78bfa" : "#2f274a"} strokeWidth="1" />
        <rect x="44" y="26" width="14" height="24" fill="#0d111a" stroke={selected ? "#a78bfa" : "#2f274a"} strokeWidth="1" />
        <rect x="20" y="18" width="24" height="32" fill="#111624" stroke="#a78bfa" strokeOpacity={selected ? 0.9 : 0.5} strokeWidth="1.1" />
        <polygon points="18,18 32,9 46,18" fill="#141928" stroke="#a78bfa" strokeOpacity="0.7" strokeWidth="1" />
        <rect x="28" y="36" width="8" height="14" fill="#7c3aed" fillOpacity="0.3" stroke="#a78bfa" strokeOpacity="0.6" strokeWidth="0.8" />
      </svg>
    );
  }
  if (id === "college") {
    return (
      <svg viewBox="0 0 64 56" className="w-14 h-12 flex-shrink-0" fill="none">
        <rect x="8" y="40" width="48" height="10" fill="#0d131d" stroke="#00f5d4" strokeOpacity="0.45" strokeWidth="1" />
        <rect x="18" y="14" width="28" height="26" fill="#101826" stroke="#00f5d4" strokeOpacity={selected ? 0.95 : 0.6} strokeWidth="1.2" />
        <rect x="10" y="22" width="44" height="7" rx="1" fill="#121e2e" stroke="#0ea5e9" strokeOpacity="0.85" strokeWidth="1" />
        <line x1="32" y1="14" x2="32" y2="7" stroke="#00f5d4" strokeWidth="1.2" />
        <circle cx="32" cy="6" r="1.6" fill="#00f5d4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 56" className="w-14 h-12 flex-shrink-0" fill="none">
      <rect x="10" y="42" width="44" height="8" fill="#0d111a" stroke="#3b82f6" strokeOpacity="0.45" strokeWidth="1" />
      <rect x="18" y="14" width="28" height="28" fill="#0f1522" stroke="#f72585" strokeOpacity={selected ? 0.9 : 0.55} strokeWidth="1.1" />
      <polygon points="18,14 46,6 46,14" fill="#13192a" stroke="#f72585" strokeOpacity="0.7" strokeWidth="1" />
      <line x1="23" y1="22" x2="41" y2="22" stroke="#3b82f6" strokeOpacity="0.55" strokeWidth="1.4" />
      <line x1="23" y1="29" x2="41" y2="29" stroke="#f72585" strokeOpacity="0.45" strokeWidth="1.4" />
    </svg>
  );
}

/* ── Main Section Component ──────────────────────────────────────────────── */
export default function Studies() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<LandmarkId | null>(null);

  const closeFlipbook = useCallback(() => setSelectedId(null), []);

  return (
    <section id="studies" className="py-24 md:py-28 px-4 sm:px-6 max-w-6xl mx-auto relative overflow-hidden">
      {/* Preserved Section Heading */}
      <motion.div
        className="section-divider mb-12 relative z-10"
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-heading text-center">
          My <span className="text-gradient-teal accent-serif italic pr-2">Education</span>
        </h2>
      </motion.div>

      {/* ── DESKTOP FUTURISTIC ARCHITECTURAL LANDSCAPE ───────────────────── */}
      <motion.div
        className="hidden md:block relative z-10 rounded-xl border overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #080a0f 0%, #0b0f17 75%, #090c12 100%)",
          borderColor: "var(--c-border)",
          boxShadow: "0 12px 48px rgba(0, 0, 0, 0.55)",
        }}
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.7 }}
      >
        <svg
          viewBox="0 0 1120 426"
          className="w-full h-auto block select-none"
          role="region"
          aria-label="Interactive Academic Road Journey: School, College, Company"
        >
          <defs>
            <pattern id="edu-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e2530" strokeWidth="0.6" strokeOpacity="0.45" />
            </pattern>
            <linearGradient id="horizon-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#080a0f" stopOpacity="0.95" />
              <stop offset="65%" stopColor="#080a0f" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#080a0f" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="road-edge-glow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#00f5d4" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#f72585" stopOpacity="0.35" />
            </linearGradient>
          </defs>

          {/* Architectural Grid Backdrop */}
          <rect x="0" y="0" width="1120" height="326" fill="url(#edu-grid)" />
          <rect x="0" y="0" width="1120" height="220" fill="url(#horizon-fade)" />

          {/* Subtle Dark Skyline / Elevation Ridge */}
          <path
            d="M 0 284 L 90 278 L 130 288 L 280 286 L 340 270 L 420 284 L 460 284 L 680 284 L 740 264 L 820 282 L 1015 280 L 1065 268 L 1120 276 L 1120 326 L 0 326 Z"
            fill="#0a0e16"
            stroke="#161d2b"
            strokeWidth="1"
          />

          {/* Ground Horizon Line */}
          <line x1="0" y1="306" x2="1120" y2="306" stroke="#1a2232" strokeWidth="1" />

          {/* ── LANDMARK 1: SCHOOL ───────────────────────────────────────── */}
          <motion.g
            className="cursor-pointer outline-none"
            role="button"
            tabIndex={0}
            aria-label="Open School Workspace: Sri Vidhya Bharati MHSS"
            onClick={() => setSelectedId("school")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedId("school");
              }
            }}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          >
            <rect x="96" y="160" width="178" height="170" fill="transparent" />
            <SchoolArchitecture selected={selectedId === "school"} />
            <text
              x="185"
              y="388"
              textAnchor="middle"
              fill={selectedId === "school" ? "#a78bfa" : "#d4dce8"}
              fontSize="11"
              fontWeight="700"
              letterSpacing="2.5"
              style={{ fontFamily: "Open Sans, sans-serif" }}
            >
              01 · SCHOOL
            </text>
            <text
              x="185"
              y="404"
              textAnchor="middle"
              fill="#64748b"
              fontSize="9"
              letterSpacing="1.5"
              style={{ fontFamily: "Open Sans, sans-serif" }}
            >
              2023–2024 · COMPLETED
            </text>
          </motion.g>

          {/* ── LANDMARK 2: COLLEGE (FOCAL POINT) ────────────────────────── */}
          <motion.g
            className="cursor-pointer outline-none"
            role="button"
            tabIndex={0}
            aria-label="Open College Workspace: Sri Eshwar College of Engineering"
            onClick={() => setSelectedId("college")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedId("college");
              }
            }}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          >
            <rect x="444" y="122" width="232" height="208" fill="transparent" />
            <CollegeArchitecture selected={selectedId === "college"} shouldReduceMotion={shouldReduceMotion} />
            <text
              x="560"
              y="388"
              textAnchor="middle"
              fill={selectedId === "college" ? "#00f5d4" : "#ffffff"}
              fontSize="11.5"
              fontWeight="700"
              letterSpacing="2.5"
              style={{ fontFamily: "Open Sans, sans-serif" }}
            >
              02 · COLLEGE
            </text>
            <text
              x="560"
              y="404"
              textAnchor="middle"
              fill="#00f5d4"
              fillOpacity="0.8"
              fontSize="9"
              letterSpacing="1.5"
              style={{ fontFamily: "Open Sans, sans-serif" }}
            >
              2024–2028 · CURRENT
            </text>
          </motion.g>

          {/* ── LANDMARK 3: COMPANY (FUTURE DESTINATION) ─────────────────── */}
          <motion.g
            className="cursor-pointer outline-none"
            role="button"
            tabIndex={0}
            aria-label="Open Future Career Destination Workspace"
            onClick={() => setSelectedId("company")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedId("company");
              }
            }}
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.3 }}
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          >
            <rect x="856" y="90" width="158" height="240" fill="transparent" />
            <CompanyArchitecture selected={selectedId === "company"} />
            <text
              x="935"
              y="388"
              textAnchor="middle"
              fill={selectedId === "company" ? "#f72585" : "#d4dce8"}
              fontSize="11"
              fontWeight="700"
              letterSpacing="2.5"
              style={{ fontFamily: "Open Sans, sans-serif" }}
            >
              03 · COMPANY
            </text>
            <text
              x="935"
              y="404"
              textAnchor="middle"
              fill="#64748b"
              fontSize="9"
              letterSpacing="1.5"
              style={{ fontFamily: "Open Sans, sans-serif" }}
            >
              FUTURE DESTINATION
            </text>
          </motion.g>

          {/* ── CONTINUOUS DARK CHARCOAL ROAD ────────────────────────────── */}
          <g>
            <rect x="0" y="326" width="1120" height="40" fill="#10151f" />
            <line x1="0" y1="326" x2="1120" y2="326" stroke="url(#road-edge-glow)" strokeWidth="1.4" />
            <line x1="0" y1="366" x2="1120" y2="366" stroke="#1e2530" strokeWidth="1.2" />
            <line
              x1="0"
              y1="346"
              x2="1120"
              y2="346"
              stroke="#00f5d4"
              strokeOpacity="0.4"
              strokeWidth="1.4"
              strokeDasharray="16 14"
            />
            <circle cx="185" cy="326" r="4" fill="#0d111a" stroke="#a78bfa" strokeWidth="1.5" />
            <circle cx="560" cy="326" r="4.8" fill="#00f5d4" stroke="#080a0f" strokeWidth="1.5" />
            <circle cx="935" cy="326" r="4" fill="#0d111a" stroke="#f72585" strokeWidth="1.5" />
          </g>

          {/* ── SLEEK MODERN CAR (Independent Animation) ─────────────────── */}
          {shouldReduceMotion ? (
            <g transform="translate(610, 338)">
              <SleekCar horizontal />
            </g>
          ) : (
            <motion.g
              initial={{ x: 560, y: 338, opacity: 0 }}
              animate={{
                x: [560, 582, 755, 755, 560],
                opacity: [0, 1, 1, 0, 0],
              }}
              transition={{
                duration: 18,
                times: [0, 0.08, 0.82, 0.92, 1],
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <SleekCar horizontal />
            </motion.g>
          )}
        </svg>
      </motion.div>

      {/* ── MOBILE VERTICALLY FLOWING ROAD JOURNEY ───────────────────────── */}
      <div className="md:hidden relative z-10 mt-4">
        <div className="relative pl-14 space-y-6">
          {/* Vertical Charcoal Road Spine */}
          <div
            className="absolute left-2 top-3 bottom-3 w-9 rounded-sm overflow-hidden border"
            style={{ background: "#10151f", borderColor: "var(--c-border)" }}
          >
            <div
              className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to bottom, rgba(0,245,212,0.5) 0px, rgba(0,245,212,0.5) 10px, transparent 10px, transparent 20px)",
              }}
            />

            {shouldReduceMotion ? (
              <svg viewBox="-16 -24 32 72" className="absolute left-1/2 -translate-x-1/2 top-[54%] w-7 h-14 overflow-visible">
                <SleekCar horizontal={false} />
              </svg>
            ) : (
              <motion.div
                className="absolute left-1/2 -translate-x-1/2 w-7 h-14 pointer-events-none"
                style={{ top: "48%" }}
                animate={{
                  y: [0, 8, 58, 58, 0],
                  opacity: [0, 1, 1, 0, 0],
                }}
                transition={{
                  duration: 16,
                  times: [0, 0.08, 0.82, 0.92, 1],
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <svg viewBox="-16 -24 32 72" className="w-full h-full overflow-visible">
                  <SleekCar horizontal={false} />
                </svg>
              </motion.div>
            )}
          </div>

          {/* Mobile Clickable Landmarks */}
          {LANDMARKS.map((item, idx) => {
            const active = selectedId === item.id;
            return (
              <motion.div
                key={item.id}
                className="relative"
                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
              >
                <span
                  className="absolute -left-[41px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 z-10"
                  style={{
                    background: item.id === "college" ? "#00f5d4" : "#080a0f",
                    borderColor: item.accent,
                    boxShadow: active || item.id === "college" ? `0 0 10px ${item.accent}` : "none",
                  }}
                />

                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className="w-full text-left rounded-lg border p-4 transition-all flex items-center gap-3.5"
                  style={{
                    background: "var(--c-card)",
                    borderColor: active ? item.accent : "var(--c-border)",
                    boxShadow: active ? `0 0 22px ${item.glowRgba}` : "none",
                  }}
                >
                  <MobileLandmarkIcon id={item.id} selected={active} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest" style={{ color: item.accent }}>
                        {item.code} · {item.stage}
                      </span>
                      <span className="font-mono text-[10px] text-white/45">{item.period}</span>
                    </div>
                    <h3 className="heading-display text-xl text-white mt-0.5 truncate">{item.title}</h3>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ── INTERACTIVE 3D FLIPBOOK (School, College & Company) ──────────── */}
      <LandmarkFlipbook
        bookId={selectedId}
        onClose={closeFlipbook}
      />
    </section>
  );
}
