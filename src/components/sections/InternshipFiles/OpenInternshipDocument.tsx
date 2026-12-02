"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Icon } from "@iconify/react";
import TechIcon from "@/components/TechIcon";
import { InternshipRecord } from "./internshipsData";

interface OpenInternshipDocumentProps {
  record: InternshipRecord;
  onClose: () => void;
}

export default function OpenInternshipDocument({
  record,
  onClose,
}: OpenInternshipDocumentProps) {
  const shouldReduceMotion = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const [selectedModuleId, setSelectedModuleId] = useState(
    record.modules[0]?.id ?? ""
  );

  useEffect(() => {
    setSelectedModuleId(record.modules[0]?.id ?? "");
  }, [record]);

  // Focus Close Document button cleanly on open without scrolling the page
  useEffect(() => {
    closeBtnRef.current?.focus({ preventScroll: true });
  }, []);

  const activeModule =
    record.modules.find((m) => m.id === selectedModuleId) ?? record.modules[0];
  const activeIndex = record.modules.findIndex(
    (m) => m.id === activeModule?.id
  );

  return (
    <motion.div
      key={`open-doc-${record.id}`}
      initial={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 54, scaleY: 0.78, scaleX: 0.9 }
      }
      animate={{ opacity: 1, y: 0, scaleY: 1, scaleX: 1 }}
      exit={
        shouldReduceMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 48, scaleY: 0.76, scaleX: 0.88 }
      }
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.34,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ transformOrigin: "bottom center" }}
      className="w-full max-w-5xl mx-auto"
    >
      {/* Emerged Professional Paper / Document */}
      <article
        role="region"
        aria-label={`${record.company} Internship Document`}
        className="relative rounded-xl overflow-hidden"
        style={{
          background:
            "linear-gradient(168deg, #131926 0%, #0d121d 50%, #090d16 100%)",
          boxShadow:
            "0 30px 80px rgba(0, 0, 0, 0.9), 0 0 38px rgba(0, 245, 212, 0.14), inset 0 0 0 1px rgba(0, 245, 212, 0.32)",
        }}
      >
        {/* Subtle Light-Reveal Sweep Across Emerged Document */}
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none z-30"
            initial={{ x: "-100%", opacity: 0.55 }}
            animate={{ x: "120%", opacity: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            style={{
              background:
                "linear-gradient(105deg, transparent 20%, rgba(0, 245, 212, 0.16) 48%, rgba(14, 165, 233, 0.12) 56%, transparent 80%)",
            }}
          />
        )}

        {/* Top Luminous Edge Strip */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full"
          style={{
            background:
              "linear-gradient(90deg, #00f5d4, #0ea5e9 55%, #7c3aed)",
          }}
        />

        {/* Ambient Corner Accents */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-15 pointer-events-none"
          style={{ background: "#00f5d4" }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full blur-3xl opacity-15 pointer-events-none"
          style={{ background: "#7c3aed" }}
        />

        {/* Top Document Utility Bar with CLOSE DOCUMENT */}
        <div
          className="relative z-10 px-5 sm:px-9 py-3.5 border-b flex items-center justify-between gap-4"
          style={{
            borderColor: "rgba(148, 163, 184, 0.16)",
            background: "rgba(8, 11, 18, 0.72)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-teal shadow-[0_0_8px_#00f5d4]" />
            <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-white/65">
              {record.fileCode} // Open Document
            </span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close internship document"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm border font-mono text-[11px] font-bold uppercase tracking-widest text-white/85 hover:text-white hover:border-teal/60 transition-colors focus:outline-none focus:ring-2 focus:ring-teal"
            style={{
              borderColor: "rgba(148, 163, 184, 0.28)",
              background: "var(--c-surface)",
            }}
          >
            <span>Close Document</span>
            <Icon icon="ph:x-bold" className="w-3.5 h-3.5 text-teal" />
          </button>
        </div>

        {/* Document Content (Preserved Rich Dossier Layout) */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: shouldReduceMotion ? 0 : 0.12 }}
          className="relative z-10 p-5 sm:p-9 space-y-7"
        >
          {/* ── HEADER SECTION ────────────────────────────────────────────── */}
          <header
            className="pb-6 border-b flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            style={{ borderColor: "rgba(148, 163, 184, 0.18)" }}
          >
            <div className="flex items-start gap-4">
              <div
                className="w-11 h-11 rounded-lg border flex items-center justify-center flex-shrink-0"
                style={{
                  background: "rgba(0, 245, 212, 0.08)",
                  borderColor: "rgba(0, 245, 212, 0.3)",
                }}
              >
                <Icon icon="ph:file-text-duotone" className="w-6 h-6 text-teal" />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-teal font-semibold">
                    {record.role}
                  </span>
                  <span className="text-white/25">&bull;</span>
                  <span className="font-mono text-[10px] tracking-widest uppercase text-white/65">
                    Client: <strong className="text-white">{record.client}</strong>
                  </span>
                  <span className="text-white/25">&bull;</span>
                  <span
                    className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-sm border uppercase tracking-widest"
                    style={{
                      color: "#34d399",
                      borderColor: "rgba(52, 211, 153, 0.35)",
                      background: "rgba(16, 185, 129, 0.1)",
                    }}
                  >
                    {record.status} · {record.year}
                  </span>
                </div>

                <h3 className="heading-display text-3xl sm:text-4xl text-white tracking-wider leading-none mt-1.5">
                  {record.company}
                </h3>
              </div>
            </div>

            {record.githubUrl && (
              <a
                href={record.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start lg:self-center inline-flex items-center gap-2 px-4 py-2 rounded-sm border font-mono text-xs font-bold uppercase tracking-widest transition-all text-teal hover:bg-teal/10"
                style={{
                  borderColor: "rgba(0, 245, 212, 0.5)",
                  boxShadow: "0 0 18px rgba(0, 245, 212, 0.12)",
                }}
              >
                <Icon icon="simple-icons:github" className="w-3.5 h-3.5" />
                <span>GitHub</span>
                <Icon icon="ph:arrow-up-right-bold" className="w-3.5 h-3.5" />
              </a>
            )}
          </header>

          {/* ── SECTION 01 – PROJECT OVERVIEW ─────────────────────────────── */}
          <section
            className="rounded-xl border p-5 sm:p-6 space-y-3"
            style={{
              background: "rgba(8, 11, 18, 0.62)",
              borderColor: "rgba(148, 163, 184, 0.16)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-teal">
                01 // Project Overview
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-white/80">
                {record.projectTitle}
              </span>
            </div>

            <p className="font-mono text-sm leading-relaxed text-white/85">
              {record.description}
            </p>
            <p className="font-mono text-xs sm:text-sm leading-relaxed text-white/65 border-l-2 pl-3.5 border-teal/50">
              {record.highlights}
            </p>
          </section>

          {/* ── SECTION 02 – INTERACTIVE PROJECT MODULES ──────────────────── */}
          {activeModule && (
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-teal">
                  02 // Interactive Project Modules
                </span>
                <span className="font-mono text-[10px] tracking-widest uppercase text-white/45">
                  Select a module to inspect
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* Left: Interactive Module List */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {record.modules.map((mod) => {
                    const isActive = mod.id === activeModule.id;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => setSelectedModuleId(mod.id)}
                        aria-pressed={isActive}
                        className="text-left rounded-lg border px-3.5 py-2.5 transition-all flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-teal"
                        style={{
                          background: isActive
                            ? "linear-gradient(145deg, rgba(0,245,212,0.14), rgba(14,165,233,0.08))"
                            : "rgba(8, 11, 18, 0.72)",
                          borderColor: isActive
                            ? "#00f5d4"
                            : "rgba(148, 163, 184, 0.16)",
                          boxShadow: isActive
                            ? "0 0 20px rgba(0, 245, 212, 0.16)"
                            : "none",
                        }}
                      >
                        <div
                          className="w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0 border"
                          style={{
                            background: isActive
                              ? "rgba(0, 245, 212, 0.14)"
                              : "rgba(255, 255, 255, 0.03)",
                            borderColor: isActive
                              ? "rgba(0, 245, 212, 0.45)"
                              : "rgba(148, 163, 184, 0.18)",
                            color: isActive ? "#00f5d4" : "rgba(212,220,232,0.55)",
                          }}
                        >
                          <Icon icon={mod.icon} className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <span
                            className="font-mono text-[9px] tracking-[0.2em] uppercase block"
                            style={{
                              color: isActive
                                ? "#00f5d4"
                                : "rgba(212,220,232,0.4)",
                            }}
                          >
                            {mod.code}
                          </span>
                          <span className="font-sans text-xs font-bold text-white block truncate">
                            {mod.title}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Right: Selected Module Detail Panel */}
                <div className="lg:col-span-5 flex">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeModule.id}
                      initial={
                        shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -6 }
                      }
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="w-full rounded-xl border p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden"
                      style={{
                        background:
                          "linear-gradient(155deg, rgba(13, 19, 31, 0.92), rgba(8, 11, 18, 0.96))",
                        borderColor: "rgba(0, 245, 212, 0.35)",
                        boxShadow: "0 0 26px rgba(0, 245, 212, 0.1)",
                      }}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] font-bold tracking-[0.22em] uppercase text-teal">
                            {activeModule.code}
                          </span>
                          <span className="font-mono text-[10px] tracking-widest uppercase text-white/45">
                            {String(activeIndex + 1).padStart(2, "0")} /{" "}
                            {String(record.modules.length).padStart(2, "0")}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-lg border flex items-center justify-center flex-shrink-0"
                            style={{
                              background: "rgba(0, 245, 212, 0.1)",
                              borderColor: "rgba(0, 245, 212, 0.35)",
                            }}
                          >
                            <Icon
                              icon={activeModule.icon}
                              className="w-5 h-5 text-teal"
                            />
                          </div>
                          <h4 className="heading-display text-2xl sm:text-3xl text-white tracking-wide leading-none">
                            {activeModule.title}
                          </h4>
                        </div>

                        <div
                          className="h-px w-full"
                          style={{
                            background:
                              "linear-gradient(90deg, rgba(0,245,212,0.5), transparent)",
                          }}
                        />

                        <p className="font-mono text-xs sm:text-sm leading-relaxed text-white/85">
                          {activeModule.description}
                        </p>
                      </div>

                      <div
                        className="mt-6 pt-3 border-t flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-white/45"
                        style={{ borderColor: "rgba(148, 163, 184, 0.16)" }}
                      >
                        <span>Platform: CRM &amp; ERP</span>
                        <span className="text-teal">
                          Client: {record.client}
                        </span>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </section>
          )}

          {/* ── SECTION 03 – TECHNOLOGY STACK ─────────────────────────────── */}
          <section className="space-y-4">
            <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-teal block">
              03 // Technology Stack
            </span>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Frontend Panel */}
              <div
                className="rounded-xl border p-4 sm:p-5 space-y-3"
                style={{
                  background: "rgba(8, 11, 18, 0.72)",
                  borderColor: "rgba(148, 163, 184, 0.16)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/65 font-semibold">
                    Frontend
                  </span>
                  <span className="font-mono text-[10px] text-teal/80">
                    {record.frontend.length} Technologies
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {record.frontend.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border font-mono text-xs text-white/90 transition-colors hover:border-teal/55"
                      style={{
                        background: "var(--c-surface)",
                        borderColor: "var(--c-border)",
                      }}
                    >
                      <TechIcon icon={tech.icon} size={15} color={tech.color} />
                      <span>{tech.name}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Backend Panel */}
              <div
                className="rounded-xl border p-4 sm:p-5 space-y-3"
                style={{
                  background: "rgba(8, 11, 18, 0.72)",
                  borderColor: "rgba(148, 163, 184, 0.16)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/65 font-semibold">
                    Backend
                  </span>
                  <span className="font-mono text-[10px] text-purple-300/80">
                    {record.backend.length} Technologies
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {record.backend.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border font-mono text-xs text-white/90 transition-colors hover:border-purple-400/55"
                      style={{
                        background: "var(--c-surface)",
                        borderColor: "var(--c-border)",
                      }}
                    >
                      <TechIcon icon={tech.icon} size={15} color={tech.color} />
                      <span>{tech.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </motion.div>
      </article>
    </motion.div>
  );
}
