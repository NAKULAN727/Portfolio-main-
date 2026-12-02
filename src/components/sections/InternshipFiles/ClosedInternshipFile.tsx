"use client";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { InternshipRecord } from "./internshipsData";

interface ClosedInternshipFileProps {
  record: InternshipRecord;
  isOpening: boolean;
  onOpen: (id: string) => void;
  shouldReduceMotion: boolean | null;
}

export default function ClosedInternshipFile({
  record,
  isOpening,
  onOpen,
  shouldReduceMotion,
}: ClosedInternshipFileProps) {
  return (
    <div style={{ perspective: "1400px" }} className="w-full">
      <motion.button
        type="button"
        data-file-id={record.id}
        onClick={() => onOpen(record.id)}
        aria-label={`Open ${record.company} internship file (${record.year})`}
        initial={
          shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }
        }
        animate={
          isOpening
            ? {
                scale: 1.03,
                y: -4,
                opacity: shouldReduceMotion ? 0 : 1,
              }
            : { opacity: 1, y: 0, scale: 1 }
        }
        exit={
          shouldReduceMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 1.04, y: -8 }
        }
        whileHover={
          shouldReduceMotion || isOpening
            ? undefined
            : { y: -5, rotateX: 3 }
        }
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformStyle: "preserve-3d" }}
        className="group relative w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded-xl cursor-pointer"
      >
        {/* Folder Back Plate + Top Directory Tab */}
        <div className="relative pt-7">
          {/* Top-Left Chamfered File Tab */}
          <div
            className="absolute top-0 left-0 h-8 px-4 pr-7 flex items-center gap-2 rounded-tl-lg border-t border-l"
            style={{
              clipPath: "polygon(0 0, 84% 0, 100% 100%, 0 100%)",
              background: "linear-gradient(180deg, #182234 0%, #111827 100%)",
              borderColor: "rgba(0, 245, 212, 0.45)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-teal shadow-[0_0_8px_#00f5d4]" />
            <span className="font-mono text-[10px] font-bold tracking-[0.22em] uppercase text-teal">
              {record.fileCode} // {record.year}
            </span>
          </div>

          {/* Folder Back Rim */}
          <div
            aria-hidden="true"
            className="absolute top-7 inset-x-0 h-5 rounded-tr-xl border-t border-x"
            style={{
              background: "#0c111c",
              borderColor: "rgba(148, 163, 184, 0.2)",
            }}
          />

          {/* Inner Document Edge Peeking from Folder Slot (Slides Up When Opening) */}
          <motion.div
            aria-hidden="true"
            className="mx-3 h-4 rounded-t-sm border-t border-x relative z-10"
            animate={
              isOpening && !shouldReduceMotion
                ? { y: -18, opacity: 1 }
                : { y: 2, opacity: 0.9 }
            }
            transition={{ duration: 0.22, ease: "easeOut" }}
            style={{
              background: "linear-gradient(180deg, #1b253a 0%, #121928 100%)",
              borderColor: "rgba(0, 245, 212, 0.35)",
              boxShadow: "0 -4px 14px rgba(0, 245, 212, 0.14)",
            }}
          >
            <div
              className="mx-4 mt-1.5 h-px opacity-60"
              style={{
                background:
                  "linear-gradient(90deg, rgba(0,245,212,0.7), rgba(14,165,233,0.4), transparent)",
              }}
            />
          </motion.div>

          {/* Front 3D Folder Cover Flap (Hinges Open on Click) */}
          <motion.div
            animate={
              isOpening && !shouldReduceMotion
                ? { rotateX: -62, opacity: 0.15 }
                : { rotateX: 0, opacity: 1 }
            }
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            style={{
              transformOrigin: "bottom center",
              transformStyle: "preserve-3d",
              background:
                "linear-gradient(155deg, #131a29 0%, #0d121d 55%, #090d16 100%)",
              boxShadow:
                "0 24px 55px rgba(0, 0, 0, 0.85), 0 0 26px rgba(0, 245, 212, 0.12), inset 0 0 0 1px rgba(0, 245, 212, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
            }}
            className="relative z-20 -mt-1.5 rounded-xl px-6 py-7 sm:px-8 sm:py-8 overflow-hidden"
          >
            {/* Subtle Ambient Electric-Blue & Cyan Corner Glow */}
            <div
              aria-hidden="true"
              className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl opacity-20 group-hover:opacity-35 transition-opacity pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, #00f5d4 0%, #0ea5e9 55%, transparent 100%)",
              }}
            />

            {/* Top Edge Accent Bar */}
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-[2px]"
              style={{
                background:
                  "linear-gradient(90deg, #00f5d4, #0ea5e9 55%, #7c3aed)",
              }}
            />

            {/* File Body */}
            <div className="relative z-10 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-teal font-semibold">
                      {record.role}
                    </span>
                    <span className="text-white/25">&bull;</span>
                    <span className="font-mono text-[10px] tracking-widest uppercase text-white/60">
                      {record.year}
                    </span>
                  </div>
                  <h3 className="heading-display text-3xl sm:text-4xl text-white tracking-wider leading-none">
                    {record.company}
                  </h3>
                </div>

                <div
                  className="w-11 h-11 rounded-lg border flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
                  style={{
                    background: "rgba(0, 245, 212, 0.08)",
                    borderColor: "rgba(0, 245, 212, 0.32)",
                  }}
                >
                  <Icon icon="ph:folder-lock-duotone" className="w-5 h-5 text-teal" />
                </div>
              </div>

              {/* Compact Metadata Row */}
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-white/65">
                <span
                  className="px-2.5 py-1 rounded-sm border text-[10px] uppercase tracking-widest"
                  style={{
                    background: "rgba(8, 11, 18, 0.7)",
                    borderColor: "var(--c-border)",
                  }}
                >
                  Client: <strong className="text-white">{record.client}</strong>
                </span>
                <span
                  className="px-2.5 py-1 rounded-sm border text-[10px] uppercase tracking-widest"
                  style={{
                    color: "#34d399",
                    borderColor: "rgba(52, 211, 153, 0.3)",
                    background: "rgba(16, 185, 129, 0.08)",
                  }}
                >
                  {record.status}
                </span>
              </div>

              {/* Bottom Open File Prompt */}
              <div
                className="pt-4 border-t flex items-center justify-between"
                style={{ borderColor: "rgba(148, 163, 184, 0.16)" }}
              >
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/45">
                  {record.projectTitle}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-teal group-hover:translate-x-1 transition-transform">
                  <span>Open File</span>
                  <Icon icon="ph:caret-right-bold" className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.button>
    </div>
  );
}
