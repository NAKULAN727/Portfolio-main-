"use client";
import { useState, useEffect, useRef, useCallback, useId, ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Icon } from "@iconify/react";

export type FlipbookId = "school" | "college" | "company";

type BookTheme = {
  accent: string;
  secondaryAccent: string;
  glowRgba: string;
  borderRgba: string;
  badgeBg: string;
};

type BookSheet = {
  title: string;
  front: (helpers: { goToPage: (page: number) => void; closeBook: () => void }) => ReactNode;
  back: ReactNode;
  isCover?: boolean;
};

type BookConfig = {
  id: FlipbookId;
  ariaLabel: string;
  chronicleLabel: string;
  institutionShort: string;
  theme: BookTheme;
  sheets: BookSheet[];
};

/* ── Shared Editorial Helpers ────────────────────────────────────────────── */

function PageFooter({
  pageNum,
  side,
  institution,
  accent,
}: {
  pageNum: number;
  side: "left" | "right";
  institution: string;
  accent: string;
}) {
  return (
    <div
      className={`mt-auto pt-3 border-t flex items-center justify-between text-[10px] font-mono tracking-[0.2em] uppercase text-white/40 ${
        side === "left" ? "flex-row" : "flex-row-reverse"
      }`}
      style={{ borderColor: `${accent}29` }}
    >
      <span>{String(pageNum).padStart(2, "0")}</span>
      <span>{institution}</span>
    </div>
  );
}

function BookCoverFront({
  eyebrow,
  statusLabel,
  titleTop,
  titleAccent,
  subtitle,
  period,
  icon,
  coverGraphic,
  theme,
  onOpenClick,
}: {
  eyebrow: string;
  statusLabel: string;
  titleTop: string;
  titleAccent: string;
  subtitle?: string;
  period: string;
  icon: string;
  coverGraphic?: ReactNode;
  theme: BookTheme;
  onOpenClick: () => void;
}) {
  return (
    <div
      onClick={onOpenClick}
      className="w-full h-full rounded-r-xl rounded-l-[3px] relative overflow-hidden flex flex-col justify-between p-7 sm:p-9 cursor-pointer select-none"
      style={{
        background: "linear-gradient(145deg, #0b1020 0%, #11182c 48%, #090d19 100%)",
        boxShadow: `inset 0 0 0 1px ${theme.borderRgba}, inset 14px 0 28px rgba(0,0,0,0.65), 0 20px 55px rgba(0,0,0,0.75), 0 0 36px ${theme.glowRgba}`,
      }}
    >
      {/* Left Spine Binding Crease */}
      <div
        className="absolute inset-y-0 left-0 w-5 pointer-events-none"
        style={{
          background: `linear-gradient(90deg, rgba(4,6,12,0.95) 0%, ${theme.accent}29 45%, rgba(0,0,0,0.4) 80%, transparent 100%)`,
        }}
      />

      {/* Double Foil Inner Frame */}
      <div
        className="absolute inset-4 rounded-lg pointer-events-none border"
        style={{ borderColor: `${theme.accent}40` }}
      />
      <div
        className="absolute inset-5 rounded-md pointer-events-none border"
        style={{ borderColor: `${theme.accent}1a` }}
      />

      {/* Ambient Glow */}
      <div
        className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl pointer-events-none opacity-30"
        style={{ background: theme.secondaryAccent }}
      />

      {/* Top Metadata */}
      <div className="relative z-10 pl-3 flex items-center justify-between gap-2">
        <span
          className="font-mono text-[10px] tracking-[0.24em] uppercase"
          style={{ color: theme.accent }}
        >
          {eyebrow}
        </span>
        <span
          className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase px-2.5 py-0.5 rounded-sm border whitespace-nowrap"
          style={{
            color: theme.accent,
            borderColor: `${theme.accent}66`,
            background: theme.badgeBg,
          }}
        >
          {statusLabel}
        </span>
      </div>

      {/* Center Emblem & Title */}
      <div className="relative z-10 pl-3 my-auto space-y-5 text-center">
        {coverGraphic ? (
          coverGraphic
        ) : (
          <div
            className="w-12 h-12 mx-auto rounded-full border flex items-center justify-center"
            style={{
              borderColor: `${theme.accent}73`,
              background: theme.badgeBg,
              boxShadow: `0 0 24px ${theme.glowRgba}`,
            }}
          >
            <Icon icon={icon} className="w-6 h-6" style={{ color: theme.accent }} />
          </div>
        )}

        <div className="space-y-2">
          <p className="font-mono text-[10px] tracking-[0.26em] uppercase text-white/50">
            {subtitle ?? "Academic Chronicle"}
          </p>
          <h3 className="heading-display text-3xl sm:text-4xl text-white tracking-wider leading-[1.05]">
            {titleTop}
            <span className="block mt-1" style={{ color: theme.accent }}>
              {titleAccent}
            </span>
          </h3>
        </div>

        <div
          className="w-24 h-px mx-auto"
          style={{ background: `linear-gradient(90deg, transparent, ${theme.accent}, transparent)` }}
        />

        <p className="font-mono text-sm tracking-[0.25em] text-white/80">{period}</p>
      </div>

      {/* Bottom Foil Footer */}
      <div className="relative z-10 pl-3 flex items-center justify-between text-[10px] font-mono tracking-[0.2em] uppercase text-white/45">
        <span>Page 01</span>
        <span className="inline-flex items-center gap-1" style={{ color: theme.accent }}>
          Open Book <Icon icon="ph:arrow-right-bold" className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
}

function InsideBackPanel({
  eyebrow,
  heading,
  body,
  rows,
  bullets,
  pageNum,
  institution,
  theme,
}: {
  eyebrow: string;
  heading: string;
  body?: string;
  rows?: { label: string; value: string; highlight?: boolean }[];
  bullets?: { label: string; color: string }[];
  pageNum: number;
  institution: string;
  theme: BookTheme;
}) {
  return (
    <div
      className="w-full h-full rounded-l-xl rounded-r-[3px] relative overflow-hidden flex flex-col justify-between p-6 sm:p-8"
      style={{
        background: "linear-gradient(135deg, #0b0f1b 0%, #0e1424 100%)",
        boxShadow: `inset -12px 0 26px rgba(0,0,0,0.55), inset 0 0 0 1px ${theme.accent}2e`,
      }}
    >
      <div className="space-y-4 my-auto">
        <span
          className="font-mono text-[10px] tracking-[0.26em] uppercase block opacity-85"
          style={{ color: theme.accent }}
        >
          {eyebrow}
        </span>
        <h4 className="heading-display text-2xl sm:text-3xl text-white tracking-wide">
          {heading}
        </h4>
        <div
          className="w-16 h-px"
          style={{ background: `linear-gradient(90deg, ${theme.accent}, transparent)` }}
        />

        {body && (
          <p className="font-mono text-xs sm:text-sm leading-relaxed text-white/70">{body}</p>
        )}

        {rows && (
          <div
            className="rounded-lg border p-4 space-y-2 mt-3"
            style={{
              background: "rgba(8, 10, 15, 0.55)",
              borderColor: `${theme.accent}33`,
            }}
          >
            {rows.map((r) => (
              <div key={r.label} className="flex justify-between gap-3 font-mono text-[11px]">
                <span className="text-white/45 uppercase tracking-wider">{r.label}</span>
                <span
                  className={r.highlight ? "font-semibold" : "text-white/85"}
                  style={r.highlight ? { color: theme.accent } : undefined}
                >
                  {r.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {bullets && (
          <div
            className="rounded-lg border p-4 space-y-2.5 mt-3"
            style={{
              background: "rgba(8, 10, 15, 0.55)",
              borderColor: `${theme.accent}33`,
            }}
          >
            {bullets.map((b) => (
              <div key={b.label} className="flex items-center gap-2.5 font-mono text-xs text-white/80">
                <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: b.color }} />
                <span>{b.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <PageFooter pageNum={pageNum} side="left" institution={institution} accent={theme.accent} />
    </div>
  );
}

/* ── SCHOOL BOOK CONFIGURATION (Preserved 5 Pages) ───────────────────────── */

const SCHOOL_THEME: BookTheme = {
  accent: "#a78bfa",
  secondaryAccent: "#7c3aed",
  glowRgba: "rgba(124, 58, 237, 0.25)",
  borderRgba: "rgba(167, 139, 250, 0.35)",
  badgeBg: "rgba(124, 58, 237, 0.14)",
};

const SCHOOL_BOOK: BookConfig = {
  id: "school",
  ariaLabel: "Sri Vidhya Bharati MHSS Interactive 3D Flipbook",
  chronicleLabel: "School Chronicle",
  institutionShort: "Sri Vidhya Bharati MHSS",
  theme: SCHOOL_THEME,
  sheets: [
    {
      title: "Cover",
      isCover: true,
      front: ({ goToPage }) => (
        <BookCoverFront
          eyebrow="Volume I · Chronicle"
          statusLabel="Completed"
          titleTop="Sri Vidhya Bharati"
          titleAccent="MHSS"
          period="2023–2024"
          icon="ph:graduation-cap-duotone"
          theme={SCHOOL_THEME}
          onOpenClick={() => goToPage(2)}
        />
      ),
      back: (
        <InsideBackPanel
          eyebrow="Preface · Chapter 01"
          heading="Schooling Chronicle"
          body="An editorial look back at the campus, academic milestones, and foundational studies at Sri Vidhya Bharati MHSS during 2023–2024."
          rows={[
            { label: "Institution", value: "SVB MHSS" },
            { label: "Academic Term", value: "2023–2024" },
            { label: "Status", value: "Completed", highlight: true },
          ]}
          pageNum={1}
          institution="Sri Vidhya Bharati MHSS"
          theme={SCHOOL_THEME}
        />
      ),
    },
    {
      title: "Campus Memories",
      front: () => (
        <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#a78bfa]">
                02 · Campus Memories
              </span>
              <Icon icon="ph:buildings-duotone" className="w-4 h-4 text-[#a78bfa]/75" />
            </div>
            <h4 className="heading-display text-2xl sm:text-3xl text-white tracking-wide">
              Where It All Began
            </h4>
          </div>

          <div className="my-4 flex-1 min-h-0 flex flex-col justify-center">
            <div
              className="relative w-full h-48 sm:h-60 rounded-lg overflow-hidden border"
              style={{
                borderColor: "rgba(167, 139, 250, 0.35)",
                boxShadow: "0 10px 30px rgba(0,0,0,0.6), 0 0 20px rgba(124,58,237,0.18)",
              }}
            >
              <img
                src="/school.jpg"
                alt="Sri Vidhya Bharati MHSS Campus"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(8,10,15,0.08) 0%, transparent 45%, rgba(8,10,15,0.65) 100%)",
                }}
              />
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-white/85">
                <span>Sri Vidhya Bharati MHSS</span>
                <span className="text-[#a78bfa]">2023–2024</span>
              </div>
            </div>

            <p className="font-mono text-xs leading-relaxed text-white/65 mt-3">
              Everyday classrooms, collaborative study hours, and shared campus grounds that shaped steady curiosity and focus.
            </p>
          </div>

          <PageFooter pageNum={2} side="right" institution="Sri Vidhya Bharati MHSS" accent="#a78bfa" />
        </div>
      ),
      back: (
        <InsideBackPanel
          eyebrow="Performance Index"
          heading="Consistent Excellence"
          body="Across both Secondary (SSLC) and Higher Secondary (HSC) board examinations, consistent preparation translated into top-tier results."
          bullets={[
            { label: "Top 5% academic consistency across board exams", color: "#a78bfa" },
            { label: "Strong quantitative & computing aptitude", color: "#00f5d4" },
          ]}
          pageNum={2}
          institution="Sri Vidhya Bharati MHSS"
          theme={SCHOOL_THEME}
        />
      ),
    },
    {
      title: "Academic Achievements",
      front: () => {
        const scores = [
          { label: "SSLC Examination", year: "2021–2022", value: "95.8%", pct: 95.8, accent: "#a78bfa" },
          { label: "HSC Examination", year: "2023–2024", value: "95%", pct: 95.0, accent: "#00f5d4" },
        ];
        return (
          <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#a78bfa]">
                  03 · Academic Achievements
                </span>
                <Icon icon="ph:medal-duotone" className="w-4 h-4 text-[#a78bfa]/80" />
              </div>
              <h4 className="heading-display text-2xl sm:text-3xl text-white tracking-wide">
                Board Examination Scores
              </h4>
            </div>

            <div className="my-auto space-y-4 py-2">
              {scores.map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg border p-4 space-y-2.5"
                  style={{
                    background: "rgba(8, 10, 15, 0.65)",
                    borderColor: `${s.accent}35`,
                    boxShadow: `0 0 20px ${s.accent}12`,
                  }}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/50">
                        {s.year}
                      </p>
                      <p className="font-sans text-sm font-bold text-white mt-0.5">{s.label}</p>
                    </div>
                    <span
                      className="heading-display text-3xl sm:text-4xl leading-none"
                      style={{ color: s.accent }}
                    >
                      {s.value}
                    </span>
                  </div>

                  <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${s.pct}%`,
                        background: `linear-gradient(90deg, #7c3aed, ${s.accent})`,
                        boxShadow: `0 0 10px ${s.accent}`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <PageFooter pageNum={3} side="right" institution="Sri Vidhya Bharati MHSS" accent="#a78bfa" />
          </div>
        );
      },
      back: (
        <InsideBackPanel
          eyebrow="Core Disciplines"
          heading="Logic & Computation"
          rows={[
            { label: "Pillar 01", value: "Mathematics", highlight: true },
            { label: "Pillar 02", value: "Computer Science", highlight: true },
          ]}
          pageNum={3}
          institution="Sri Vidhya Bharati MHSS"
          theme={SCHOOL_THEME}
        />
      ),
    },
    {
      title: "Learning Journey",
      front: () => {
        const milestones = [
          {
            title: "Mathematics Foundation",
            desc: "Built analytical precision, quantitative problem-solving, and formal logical reasoning.",
            color: "#a78bfa",
          },
          {
            title: "Computer Science Basics",
            desc: "Explored programming fundamentals, structured logic, and problem decomposition.",
            color: "#0ea5e9",
          },
          {
            title: "School Experiences",
            desc: "Developed steady academic discipline, collaborative teamwork, and curiosity for technology.",
            color: "#00f5d4",
          },
        ];
        return (
          <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#a78bfa]">
                  04 · Learning Journey
                </span>
                <Icon icon="ph:book-open-duotone" className="w-4 h-4 text-[#a78bfa]/80" />
              </div>
              <h4 className="heading-display text-2xl sm:text-3xl text-white tracking-wide">
                Building the Foundation
              </h4>
            </div>

            <div className="my-auto space-y-3 py-2">
              {milestones.map((m) => (
                <div
                  key={m.title}
                  className="rounded-lg border p-3.5 space-y-1"
                  style={{
                    background: "rgba(8, 10, 15, 0.58)",
                    borderColor: "rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: m.color }} />
                    <h5 className="font-sans text-xs sm:text-sm font-bold text-white">{m.title}</h5>
                  </div>
                  <p className="font-mono text-[11px] sm:text-xs leading-relaxed text-white/70 pl-3.5">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>

            <PageFooter pageNum={4} side="right" institution="Sri Vidhya Bharati MHSS" accent="#a78bfa" />
          </div>
        );
      },
      back: (
        <InsideBackPanel
          eyebrow="Next Chapter"
          heading="Onward to Engineering"
          body="With school milestones complete in 2024, the journey continued directly into B.E. Computer Science and Engineering."
          pageNum={4}
          institution="Sri Vidhya Bharati MHSS"
          theme={SCHOOL_THEME}
        />
      ),
    },
    {
      title: "Final Reflection",
      front: ({ closeBook }) => (
        <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#a78bfa]">
                05 · Final Reflection
              </span>
              <Icon icon="ph:sparkle-duotone" className="w-4 h-4 text-[#00f5d4]/80" />
            </div>
            <h4 className="heading-display text-2xl sm:text-3xl text-white tracking-wide">
              Looking Back
            </h4>
          </div>

          <div className="my-auto space-y-5">
            <div
              className="rounded-xl border p-5 relative overflow-hidden"
              style={{
                background: "linear-gradient(155deg, rgba(124,58,237,0.12), rgba(8,10,15,0.85))",
                borderColor: "rgba(167,139,250,0.3)",
              }}
            >
              <p className="font-mono text-xs sm:text-sm leading-relaxed text-white/85 italic">
                &ldquo;My years at Sri Vidhya Bharati MHSS taught me more than formulas and syntax—they instilled the discipline, curiosity, and analytical confidence to keep learning and building solutions that matter.&rdquo;
              </p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  Chapter Complete
                </p>
                <p className="font-sans text-xs font-bold text-[#a78bfa] mt-0.5">
                  Nakulan S V · Class of 2024
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  closeBook();
                }}
                className="px-3.5 py-2 rounded-sm border font-mono text-[10px] uppercase tracking-widest text-[#a78bfa] hover:text-white transition-colors"
                style={{
                  borderColor: "rgba(167,139,250,0.45)",
                  background: "rgba(124,58,237,0.14)",
                }}
              >
                Close Book
              </button>
            </div>
          </div>

          <PageFooter pageNum={5} side="right" institution="Sri Vidhya Bharati MHSS" accent="#a78bfa" />
        </div>
      ),
      back: (
        <div
          className="w-full h-full rounded-l-xl"
          style={{
            background: "linear-gradient(145deg, #0b1020 0%, #090d19 100%)",
            boxShadow: "inset 0 0 0 1px rgba(167,139,250,0.28)",
          }}
        />
      ),
    },
  ],
};

/* ── COLLEGE BOOK CONFIGURATION (6 Pages) ────────────────────────────────── */

const COLLEGE_THEME: BookTheme = {
  accent: "#00f5d4",
  secondaryAccent: "#0ea5e9",
  glowRgba: "rgba(0, 245, 212, 0.24)",
  borderRgba: "rgba(0, 245, 212, 0.38)",
  badgeBg: "rgba(0, 245, 212, 0.12)",
};

const COLLEGE_BOOK: BookConfig = {
  id: "college",
  ariaLabel: "Sri Eshwar College of Engineering Interactive 3D Flipbook",
  chronicleLabel: "College Chronicle",
  institutionShort: "Sri Eshwar College",
  theme: COLLEGE_THEME,
  sheets: [
    {
      title: "Cover",
      isCover: true,
      front: ({ goToPage }) => (
        <BookCoverFront
          eyebrow="Volume II · Chronicle"
          statusLabel="Current Stage"
          titleTop="Sri Eshwar College"
          titleAccent="of Engineering"
          period="2024–2028"
          icon="ph:cpu-duotone"
          theme={COLLEGE_THEME}
          onOpenClick={() => goToPage(2)}
        />
      ),
      back: (
        <InsideBackPanel
          eyebrow="Preface · Chapter 02"
          heading="Engineering Chronicle"
          body="Documenting undergraduate studies in Computer Science & Engineering, hands-on development, and competitive problem-solving at Sri Eshwar College of Engineering."
          rows={[
            { label: "Institution", value: "SECE, Coimbatore" },
            { label: "Academic Term", value: "2024–2028" },
            { label: "Status", value: "Current Stage", highlight: true },
          ]}
          pageNum={1}
          institution="Sri Eshwar College"
          theme={COLLEGE_THEME}
        />
      ),
    },
    {
      title: "Campus Memories",
      front: () => (
        <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#00f5d4]">
                02 · Campus Memories
              </span>
              <Icon icon="ph:buildings-duotone" className="w-4 h-4 text-[#00f5d4]/80" />
            </div>
            <h4 className="heading-display text-2xl sm:text-3xl text-white tracking-wide">
              Sri Eshwar Campus
            </h4>
          </div>

          <div className="my-4 flex-1 min-h-0 flex flex-col justify-center">
            <div
              className="relative w-full h-48 sm:h-56 rounded-lg overflow-hidden border"
              style={{
                borderColor: "rgba(0, 245, 212, 0.35)",
                boxShadow: "0 10px 30px rgba(0,0,0,0.6), 0 0 20px rgba(0,245,212,0.16)",
              }}
            >
              <img
                src="/college.png"
                alt="Sri Eshwar College of Engineering Campus"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(8,10,15,0.08) 0%, transparent 45%, rgba(8,10,15,0.68) 100%)",
                }}
              />
              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-white/85">
                <span>Sri Eshwar College of Engineering</span>
                <span className="text-[#00f5d4]">2024–2028</span>
              </div>
            </div>

            <p className="font-mono text-xs leading-relaxed text-white/70 mt-3">
              An engineering campus where coding passion meets hands-on learning—collaborating on software builds, hackathons, and core computer science foundations.
            </p>
          </div>

          <PageFooter pageNum={2} side="right" institution="Sri Eshwar College" accent="#00f5d4" />
        </div>
      ),
      back: (
        <InsideBackPanel
          eyebrow="Program Profile"
          heading="Degree Overview"
          body="Pursuing a four-year undergraduate engineering degree centered on software systems, algorithmic thinking, and modern web architecture."
          bullets={[
            { label: "Undergraduate Engineering Track (6th Semester)", color: "#00f5d4" },
            { label: "Driven by passion for coding and development", color: "#0ea5e9" },
          ]}
          pageNum={2}
          institution="Sri Eshwar College"
          theme={COLLEGE_THEME}
        />
      ),
    },
    {
      title: "Education",
      front: () => {
        const info = [
          { label: "Degree", value: "B.E.", accent: "#00f5d4" },
          { label: "Department", value: "Computer Science and Engineering", accent: "#0ea5e9" },
          { label: "Duration", value: "2024–2028", accent: "#a78bfa" },
          { label: "Status", value: "Pursuing 6th Semester", accent: "#00f5d4" },
        ];
        return (
          <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#00f5d4]">
                  03 · Education
                </span>
                <Icon icon="ph:student-duotone" className="w-4 h-4 text-[#00f5d4]/80" />
              </div>
              <h4 className="heading-display text-2xl sm:text-3xl text-white tracking-wide">
                Academic Enrollment
              </h4>
            </div>

            <div className="my-auto space-y-2.5 py-2">
              {info.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border p-3.5 flex flex-col gap-0.5"
                  style={{
                    background: "rgba(8, 10, 15, 0.62)",
                    borderColor: `${item.accent}33`,
                  }}
                >
                  <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/45">
                    {item.label}
                  </span>
                  <span
                    className="font-sans text-sm sm:text-base font-bold"
                    style={{ color: item.label === "Status" ? item.accent : "#ffffff" }}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <PageFooter pageNum={3} side="right" institution="Sri Eshwar College" accent="#00f5d4" />
          </div>
        );
      },
      back: (
        <InsideBackPanel
          eyebrow="Focus Areas"
          heading="Technical Pillars"
          rows={[
            { label: "Theory", value: "DSA & Problem Solving", highlight: true },
            { label: "Intelligence", value: "Artificial Intelligence" },
            { label: "Engineering", value: "Full-Stack Development", highlight: true },
          ]}
          pageNum={3}
          institution="Sri Eshwar College"
          theme={COLLEGE_THEME}
        />
      ),
    },
    {
      title: "Learning Journey",
      front: () => {
        const pillars = [
          {
            title: "Data Structures and Algorithms",
            desc: "Strengthening algorithmic efficiency and structured analytical problem-solving.",
            color: "#00f5d4",
          },
          {
            title: "Artificial Intelligence",
            desc: "Exploring intelligent document parsing, RAG pipelines, and applied AI workflows.",
            color: "#0ea5e9",
          },
          {
            title: "Full-Stack Development",
            desc: "Building end-to-end web platforms with React, Next.js, Node.js, and databases.",
            color: "#38bdf8",
          },
          {
            title: "Programming and Problem-Solving",
            desc: "Practicing competitive coding and translating ideas into reliable software.",
            color: "#a78bfa",
          },
        ];
        return (
          <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#00f5d4]">
                  04 · Learning Journey
                </span>
                <Icon icon="ph:code-duotone" className="w-4 h-4 text-[#00f5d4]/80" />
              </div>
              <h4 className="heading-display text-2xl sm:text-3xl text-white tracking-wide">
                Core Technical Focus
              </h4>
            </div>

            <div className="my-auto space-y-2 py-1">
              {pillars.map((p) => (
                <div
                  key={p.title}
                  className="rounded-lg border px-3.5 py-2.5 space-y-0.5"
                  style={{
                    background: "rgba(8, 10, 15, 0.58)",
                    borderColor: "rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: p.color }} />
                    <h5 className="font-sans text-xs font-bold text-white">{p.title}</h5>
                  </div>
                  <p className="font-mono text-[11px] leading-snug text-white/65 pl-3.5">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>

            <PageFooter pageNum={4} side="right" institution="Sri Eshwar College" accent="#00f5d4" />
          </div>
        );
      },
      back: (
        <InsideBackPanel
          eyebrow="Beyond Classrooms"
          heading="Hackathons & Practice"
          body="Applying classroom concepts in 24-hour national and intra-college hackathons alongside hands-on full-stack internship training."
          pageNum={4}
          institution="Sri Eshwar College"
          theme={COLLEGE_THEME}
        />
      ),
    },
    {
      title: "Experiences & Achievements",
      front: () => {
        const items = [
          {
            year: "2026",
            type: "Hackathon",
            title: "K! Hacks 3.0 — Top 25 in India",
            org: "CEG Campus, Chennai",
            color: "#a78bfa",
          },
          {
            year: "2025",
            type: "Hackathon",
            title: "Hack The Horizon",
            org: "VIT Chennai · 24-hour hackathon",
            color: "#0ea5e9",
          },
          {
            year: "2025",
            type: "Internship",
            title: "MERN Stack Intern",
            org: "Sri Eshwar College of Engineering",
            color: "#00f5d4",
          },
          {
            year: "2025",
            type: "Event",
            title: "Zero Day — Intra Hackathon",
            org: "Sri Eshwar College of Engineering",
            color: "#38bdf8",
          },
        ];
        return (
          <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#00f5d4]">
                  05 · Experiences &amp; Achievements
                </span>
                <Icon icon="ph:trophy-duotone" className="w-4 h-4 text-[#00f5d4]/80" />
              </div>
              <h4 className="heading-display text-2xl sm:text-3xl text-white tracking-wide">
                Hackathons &amp; Activities
              </h4>
            </div>

            <div className="my-auto space-y-2 py-1">
              {items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border px-3.5 py-2.5 flex items-center justify-between gap-3"
                  style={{
                    background: "rgba(8, 10, 15, 0.62)",
                    borderColor: `${item.color}30`,
                  }}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="font-mono text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded-sm border"
                        style={{
                          color: item.color,
                          borderColor: `${item.color}40`,
                          background: `${item.color}14`,
                        }}
                      >
                        {item.type}
                      </span>
                      <span className="font-mono text-[10px] text-white/45">{item.year}</span>
                    </div>
                    <h5 className="font-sans text-xs font-bold text-white mt-1 truncate">
                      {item.title}
                    </h5>
                    <p className="font-mono text-[10px] text-white/60 truncate">{item.org}</p>
                  </div>
                </div>
              ))}
            </div>

            <PageFooter pageNum={5} side="right" institution="Sri Eshwar College" accent="#00f5d4" />
          </div>
        );
      },
      back: (
        <InsideBackPanel
          eyebrow="Looking Ahead"
          heading="Continuing the Journey"
          body="Every hackathon, internship, and semester project brings sharper engineering judgment—moving steadily toward real-world impact."
          pageNum={5}
          institution="Sri Eshwar College"
          theme={COLLEGE_THEME}
        />
      ),
    },
    {
      title: "Closing Reflection",
      front: ({ closeBook }) => (
        <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#00f5d4]">
                06 · Closing Reflection
              </span>
              <Icon icon="ph:sparkle-duotone" className="w-4 h-4 text-[#00f5d4]/80" />
            </div>
            <h4 className="heading-display text-2xl sm:text-3xl text-white tracking-wide">
              In Progress
            </h4>
          </div>

          <div className="my-auto space-y-5">
            <div
              className="rounded-xl border p-5 relative overflow-hidden"
              style={{
                background: "linear-gradient(155deg, rgba(0,245,212,0.1), rgba(14,165,233,0.06), rgba(8,10,15,0.88))",
                borderColor: "rgba(0,245,212,0.32)",
              }}
            >
              <p className="font-mono text-xs sm:text-sm leading-relaxed text-white/85 italic">
                &ldquo;My college journey at Sri Eshwar College of Engineering is where theory turns into real software—combining algorithms, AI, full-stack systems, and hackathon teamwork to grow into a versatile engineer.&rdquo;
              </p>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                  Pursuing 6th Semester
                </p>
                <p className="font-sans text-xs font-bold text-[#00f5d4] mt-0.5">
                  Nakulan S V · B.E. CSE (2024–2028)
                </p>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  closeBook();
                }}
                className="px-3.5 py-2 rounded-sm border font-mono text-[10px] uppercase tracking-widest text-[#00f5d4] hover:text-white transition-colors"
                style={{
                  borderColor: "rgba(0,245,212,0.45)",
                  background: "rgba(0,245,212,0.12)",
                }}
              >
                Close Book
              </button>
            </div>
          </div>

          <PageFooter pageNum={6} side="right" institution="Sri Eshwar College" accent="#00f5d4" />
        </div>
      ),
      back: (
        <div
          className="w-full h-full rounded-l-xl"
          style={{
            background: "linear-gradient(145deg, #0b1020 0%, #090d19 100%)",
            boxShadow: "inset 0 0 0 1px rgba(0,245,212,0.28)",
          }}
        />
      ),
    },
  ],
};

/* ── COMPANY BOOK CONFIGURATION (2 Pages: Cover + Coming Soon) ───────────── */

const COMPANY_THEME: BookTheme = {
  accent: "#f72585",
  secondaryAccent: "#3b82f6",
  glowRgba: "rgba(247, 37, 133, 0.28)",
  borderRgba: "rgba(247, 37, 133, 0.38)",
  badgeBg: "rgba(247, 37, 133, 0.14)",
};

function CompanyCoverSkyline() {
  return (
    <div className="mx-auto w-36 h-20 flex items-center justify-center relative">
      <div
        className="absolute inset-0 rounded-full blur-xl opacity-35"
        style={{ background: "radial-gradient(circle, #f72585 0%, #3b82f6 65%, transparent 100%)" }}
      />
      <svg viewBox="0 0 140 80" className="w-full h-full relative z-10" fill="none" aria-hidden="true">
        <line x1="12" y1="70" x2="128" y2="70" stroke="#f72585" strokeOpacity="0.45" strokeWidth="1.2" />
        {/* Left Tower */}
        <rect x="26" y="34" width="22" height="36" fill="#0d1324" stroke="#3b82f6" strokeOpacity="0.7" strokeWidth="1" />
        <line x1="31" y1="42" x2="43" y2="42" stroke="#3b82f6" strokeOpacity="0.5" strokeWidth="1.4" />
        <line x1="31" y1="50" x2="43" y2="50" stroke="#3b82f6" strokeOpacity="0.4" strokeWidth="1.4" />
        {/* Center Spire Tower */}
        <rect x="54" y="18" width="32" height="52" fill="#10162a" stroke="#f72585" strokeOpacity="0.9" strokeWidth="1.2" />
        <polygon points="54,18 86,8 86,18" fill="#131a30" stroke="#f72585" strokeWidth="1.1" />
        <line x1="80" y1="10" x2="80" y2="2" stroke="#3b82f6" strokeWidth="1.2" />
        <circle cx="80" cy="2" r="1.6" fill="#f72585" />
        <line x1="60" y1="28" x2="80" y2="28" stroke="#f72585" strokeOpacity="0.55" strokeWidth="1.5" />
        <line x1="60" y1="38" x2="80" y2="38" stroke="#3b82f6" strokeOpacity="0.5" strokeWidth="1.5" />
        <line x1="60" y1="48" x2="80" y2="48" stroke="#f72585" strokeOpacity="0.45" strokeWidth="1.5" />
        {/* Right Tower */}
        <rect x="92" y="28" width="22" height="42" fill="#0d1324" stroke="#f72585" strokeOpacity="0.65" strokeWidth="1" />
        <line x1="97" y1="37" x2="109" y2="37" stroke="#f72585" strokeOpacity="0.45" strokeWidth="1.4" />
        <line x1="97" y1="46" x2="109" y2="46" stroke="#3b82f6" strokeOpacity="0.45" strokeWidth="1.4" />
      </svg>
    </div>
  );
}

function CompanyComingSoonPage({ closeBook }: { closeBook: () => void }) {
  const shouldReduceMotion = useReducedMotion();
  const uid = useId();
  const frameId = `hg-frame-${uid}`;
  const sandId = `hg-sand-${uid}`;

  const particles = [
    { left: "16%", top: "24%", size: 4, delay: 0, dur: 4.2, color: "#f72585" },
    { left: "80%", top: "20%", size: 3, delay: 0.8, dur: 3.8, color: "#3b82f6" },
    { left: "24%", top: "68%", size: 3, delay: 1.4, dur: 4.6, color: "#3b82f6" },
    { left: "74%", top: "64%", size: 4, delay: 0.4, dur: 4.0, color: "#f72585" },
    { left: "48%", top: "14%", size: 2.5, delay: 1.1, dur: 3.5, color: "#f72585" },
    { left: "62%", top: "76%", size: 2.5, delay: 1.8, dur: 4.4, color: "#a78bfa" },
  ];

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 sm:p-8 relative overflow-hidden">
      {/* Subtle Animated Particles */}
      {!shouldReduceMotion &&
        particles.map((p, idx) => (
          <motion.span
            key={idx}
            aria-hidden="true"
            className="absolute rounded-full pointer-events-none"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              background: p.color,
              boxShadow: `0 0 10px ${p.color}`,
            }}
            animate={{
              y: [0, -14, 0],
              opacity: [0.2, 0.85, 0.2],
              scale: [0.9, 1.25, 0.9],
            }}
            transition={{
              duration: p.dur,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

      {/* Gentle Ambient Center Glow */}
      <div
        className="absolute inset-0 m-auto w-56 h-56 rounded-full blur-3xl pointer-events-none opacity-20"
        style={{ background: "radial-gradient(circle, #f72585 0%, #3b82f6 65%, transparent 100%)" }}
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[#f72585]">
          02 · Upcoming Chapter
        </span>
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/45">
          Future Career
        </span>
      </div>

      {/* Centerpiece: Glowing Hourglass + Message */}
      <div className="relative z-10 my-auto flex flex-col items-center text-center space-y-6">
        <div className="relative w-28 h-32 flex items-center justify-center">
          {/* Pulsing Ring behind Hourglass */}
          {!shouldReduceMotion && (
            <motion.div
              className="absolute inset-2 rounded-full border pointer-events-none"
              style={{ borderColor: "rgba(247, 37, 133, 0.35)" }}
              animate={{ scale: [0.92, 1.15, 0.92], opacity: [0.25, 0.65, 0.25] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            />
          )}

          <svg viewBox="0 0 96 112" className="w-24 h-28 overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id={frameId} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f72585" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
              <linearGradient id={sandId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f72585" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.45" />
              </linearGradient>
            </defs>

            {/* Top & Bottom Caps */}
            <rect x="20" y="10" width="56" height="5" rx="2" fill="#13192a" stroke={`url(#${frameId})`} strokeWidth="1.4" />
            <rect x="20" y="97" width="56" height="5" rx="2" fill="#13192a" stroke={`url(#${frameId})`} strokeWidth="1.4" />

            {/* Side Pillars */}
            <line x1="25" y1="15" x2="25" y2="97" stroke="#3b82f6" strokeOpacity="0.4" strokeWidth="1.2" />
            <line x1="71" y1="15" x2="71" y2="97" stroke="#f72585" strokeOpacity="0.4" strokeWidth="1.2" />

            {/* Hourglass Glass Silhouette */}
            <path
              d="M 30 15 L 66 15 C 66 36, 52 49, 48 56 C 52 63, 66 76, 66 97 L 30 97 C 30 76, 44 63, 48 56 C 44 49, 30 36, 30 15 Z"
              fill="rgba(12, 16, 28, 0.75)"
              stroke={`url(#${frameId})`}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />

            {/* Upper & Lower Glowing Sand */}
            <path d="M 35 28 L 61 28 C 58 39, 51 47, 48 52 C 45 47, 38 39, 35 28 Z" fill={`url(#${sandId})`} opacity="0.7" />
            <path d="M 48 80 C 56 84, 62 90, 62 95 L 34 95 C 34 90, 40 84, 48 80 Z" fill={`url(#${sandId})`} opacity="0.9" />

            {/* Falling Neon Sand Stream */}
            {!shouldReduceMotion ? (
              <motion.line
                x1="48"
                y1="56"
                x2="48"
                y2="84"
                stroke="#f72585"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeDasharray="3 5"
                animate={{ strokeDashoffset: [0, -16] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
              />
            ) : (
              <line x1="48" y1="56" x2="48" y2="82" stroke="#f72585" strokeWidth="1.6" />
            )}
          </svg>
        </div>

        <div className="space-y-3">
          <h4
            className="heading-display text-3xl sm:text-4xl tracking-wider leading-tight"
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, #f72585 55%, #3b82f6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 0 18px rgba(247, 37, 133, 0.28))",
            }}
          >
            SOON TO BE PLACED...
          </h4>
          <div
            className="w-24 h-px mx-auto"
            style={{ background: "linear-gradient(90deg, transparent, #f72585, #3b82f6, transparent)" }}
          />
          <p className="font-mono text-xs text-white/55 tracking-widest uppercase">
            Professional chapter loading
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            closeBook();
          }}
          className="px-4 py-2 rounded-sm border font-mono text-[10px] uppercase tracking-widest text-[#f72585] hover:text-white transition-colors"
          style={{
            borderColor: "rgba(247, 37, 133, 0.45)",
            background: "rgba(247, 37, 133, 0.12)",
          }}
        >
          Close Book
        </button>
      </div>

      <PageFooter pageNum={2} side="right" institution="Future Career Destination" accent="#f72585" />
    </div>
  );
}

const COMPANY_BOOK: BookConfig = {
  id: "company",
  ariaLabel: "Company Workspace Interactive 3D Flipbook",
  chronicleLabel: "Company Workspace",
  institutionShort: "Future Career Destination",
  theme: COMPANY_THEME,
  sheets: [
    {
      title: "Cover",
      isCover: true,
      front: ({ goToPage }) => (
        <BookCoverFront
          eyebrow="Volume III · Destination"
          statusLabel="Coming Soon"
          titleTop="COMPANY"
          titleAccent="WORKSPACE"
          subtitle="INTERNSHIP & PROFESSIONAL EXPERIENCES"
          period="UPCOMING"
          icon="ph:buildings-duotone"
          coverGraphic={<CompanyCoverSkyline />}
          theme={COMPANY_THEME}
          onOpenClick={() => goToPage(2)}
        />
      ),
      back: (
        <InsideBackPanel
          eyebrow="Chapter 03 · Horizon"
          heading="Career Destination"
          rows={[
            { label: "Section", value: "Professional Journey" },
            { label: "Status", value: "Coming Soon", highlight: true },
          ]}
          pageNum={1}
          institution="Future Career Destination"
          theme={COMPANY_THEME}
        />
      ),
    },
    {
      title: "Coming Soon",
      front: ({ closeBook }) => <CompanyComingSoonPage closeBook={closeBook} />,
      back: (
        <div
          className="w-full h-full rounded-l-xl"
          style={{
            background: "linear-gradient(145deg, #0b1020 0%, #090d19 100%)",
            boxShadow: "inset 0 0 0 1px rgba(247,37,133,0.28)",
          }}
        />
      ),
    },
  ],
};

const BOOK_CONFIGS: Record<FlipbookId, BookConfig> = {
  school: SCHOOL_BOOK,
  college: COLLEGE_BOOK,
  company: COMPANY_BOOK,
};

/* ── Main Data-Driven 3D Flipbook Modal Component ────────────────────────── */

interface LandmarkFlipbookProps {
  bookId: FlipbookId | null;
  onClose: () => void;
}

export default function LandmarkFlipbook({ bookId, onClose }: LandmarkFlipbookProps) {
  const shouldReduceMotion = useReducedMotion();
  const isOpen = bookId !== null;
  const book = bookId ? BOOK_CONFIGS[bookId] : null;
  const totalPages = book ? book.sheets.length : 1;

  const [currentPage, setCurrentPage] = useState(1);
  const [isClosing, setIsClosing] = useState(false);
  const [flippingIdx, setFlippingIdx] = useState<number | null>(null);
  const [mobileDir, setMobileDir] = useState<1 | -1>(1);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const flipTimerRef = useRef<number | null>(null);
  const openAutoTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    if (openAutoTimerRef.current) window.clearTimeout(openAutoTimerRef.current);
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
  }, []);

  const goToPage = useCallback(
    (next: number) => {
      if (isClosing || !book) return;
      const clamped = Math.max(1, Math.min(book.sheets.length, next));
      if (clamped === currentPage) return;

      setMobileDir(clamped > currentPage ? 1 : -1);

      const turningLeaf = clamped > currentPage ? currentPage - 1 : clamped - 1;
      setFlippingIdx(turningLeaf);
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = window.setTimeout(() => {
        setFlippingIdx(null);
      }, 760);

      setCurrentPage(clamped);
    },
    [book, currentPage, isClosing]
  );

  const handleClose = useCallback(() => {
    if (isClosing) return;
    if (openAutoTimerRef.current) window.clearTimeout(openAutoTimerRef.current);

    if (currentPage === 1 || shouldReduceMotion) {
      onClose();
      return;
    }

    setIsClosing(true);
    setMobileDir(-1);
    setFlippingIdx(0);
    setCurrentPage(1);

    closeTimerRef.current = window.setTimeout(() => {
      setIsClosing(false);
      setFlippingIdx(null);
      onClose();
    }, 780);
  }, [currentPage, isClosing, onClose, shouldReduceMotion]);

  // Reset to closed cover when opened, then smoothly animate cover open
  useEffect(() => {
    if (!isOpen || !bookId) return;

    setCurrentPage(1);
    setIsClosing(false);
    setFlippingIdx(null);

    if (!shouldReduceMotion) {
      openAutoTimerRef.current = window.setTimeout(() => {
        setFlippingIdx(0);
        setCurrentPage(2);
        flipTimerRef.current = window.setTimeout(() => {
          setFlippingIdx(null);
        }, 760);
      }, 700);
    }

    return () => {
      clearTimers();
    };
  }, [isOpen, bookId, shouldReduceMotion, clearTimers]);

  // Scroll lock, focus management, keyboard arrows & Escape
  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goToPage(currentPage + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPage(currentPage - 1);
      } else if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, currentPage, goToPage, handleClose]);

  const isClosedCover = currentPage === 1;

  return (
    <AnimatePresence>
      {book && (
        <motion.div
          key={`flipbook-${book.id}`}
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={book.ariaLabel}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.3 }}
        >
          {/* Dark Translucent Backdrop */}
          <div
            className="absolute inset-0 bg-[#04060c]/85 backdrop-blur-md"
            onClick={handleClose}
            aria-hidden="true"
          />

          {/* Top Bar Outside the Book (Title + Close Button) */}
          <div className="relative z-20 w-full max-w-4xl flex items-center justify-between mb-3 sm:mb-5">
            <div className="flex items-center gap-2.5">
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  background: book.theme.accent,
                  boxShadow: `0 0 10px ${book.theme.accent}`,
                }}
              />
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-white/70">
                {book.chronicleLabel} · {book.sheets[currentPage - 1]?.title ?? ""}
              </span>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleClose}
              aria-label={`Close ${book.chronicleLabel.toLowerCase()}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border font-mono text-xs uppercase tracking-widest text-white/85 hover:text-white transition-all focus:outline-none focus:ring-2"
              style={{
                borderColor: `${book.theme.accent}80`,
                background: "rgba(15, 19, 28, 0.9)",
                boxShadow: `0 0 20px ${book.theme.glowRgba}`,
              }}
            >
              <span>Close</span>
              <Icon icon="ph:x-bold" className="w-4 h-4" />
            </button>
          </div>

          {/* ── DESKTOP / TABLET 3D HARDCOVER SPREAD (md+) ──────────────────── */}
          <div
            className="hidden md:flex relative z-10 items-center justify-center w-full"
            style={{ perspective: "2400px" }}
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92, y: 16 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                x: isClosedCover ? "-25%" : "0%",
              }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[680px] lg:w-[820px] h-[450px] lg:h-[510px]"
              style={{ transformStyle: "preserve-3d" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Hardcover Back Board (Right Base) */}
              <div
                className="absolute top-0 right-0 w-1/2 h-full rounded-r-xl pointer-events-none"
                style={{
                  background: "linear-gradient(160deg, #090d19 0%, #0d1324 100%)",
                  boxShadow: `0 28px 65px rgba(0,0,0,0.85), 0 0 42px ${book.theme.glowRgba}, inset 0 0 0 1px ${book.theme.accent}45`,
                  transform: "translateZ(-4px)",
                }}
              />

              {/* Stacked Paper Edge Depth on Right Side */}
              <div
                className="absolute top-2 bottom-2 right-[-5px] w-2 rounded-r-sm pointer-events-none transition-opacity duration-500"
                style={{
                  opacity: isClosedCover ? 0.9 : 0.75,
                  background:
                    "repeating-linear-gradient(90deg, #1b2235 0px, #1b2235 1px, #0b101b 1px, #0b101b 2px)",
                  transform: "translateZ(-2px)",
                }}
              />

              {/* Central Spine Shadow Line (visible when open) */}
              <div
                className="absolute top-1 bottom-1 left-1/2 -translate-x-1/2 w-6 pointer-events-none z-40 transition-opacity duration-500"
                style={{
                  opacity: isClosedCover ? 0 : 1,
                  background:
                    "linear-gradient(90deg, transparent, rgba(0,0,0,0.65) 50%, transparent)",
                }}
              />

              {/* Stacked 3D Turning Leaves */}
              {book.sheets.map((sheet, s) => {
                const isFlipped = s < currentPage - 1;
                const zDepth = (totalPages - s) * 2;
                const zIdx =
                  flippingIdx === s
                    ? 50
                    : isFlipped
                      ? s + 1
                      : totalPages - s;

                const pageBg =
                  "linear-gradient(155deg, #0d121f 0%, #121828 55%, #0c101b 100%)";

                return (
                  <div
                    key={s}
                    className="absolute top-0 left-1/2 w-1/2 h-full"
                    style={{
                      transformOrigin: "left center",
                      transformStyle: "preserve-3d",
                      transform: `rotateY(${isFlipped ? -180 : 0}deg) translateZ(${zDepth}px)`,
                      transition: shouldReduceMotion
                        ? "none"
                        : "transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
                      zIndex: zIdx,
                    }}
                  >
                    {/* FRONT FACE (Right Side before flip) */}
                    <div
                      className={`absolute inset-0 ${
                        sheet.isCover ? "rounded-r-xl rounded-l-[3px]" : "rounded-r-lg"
                      }`}
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        background: sheet.isCover ? undefined : pageBg,
                        boxShadow: sheet.isCover
                          ? undefined
                          : `inset 12px 0 24px rgba(0,0,0,0.55), inset 0 0 0 1px ${book.theme.accent}36`,
                      }}
                    >
                      {sheet.front({ goToPage, closeBook: handleClose })}
                    </div>

                    {/* BACK FACE (Left Side after flip) */}
                    <div
                      className="absolute inset-0 rounded-l-lg"
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                        background: pageBg,
                        boxShadow: `inset -12px 0 24px rgba(0,0,0,0.55), inset 0 0 0 1px ${book.theme.accent}33`,
                      }}
                    >
                      {sheet.back}
                    </div>
                  </div>
                );
              })}

              {/* Clickable Left & Right Page-Edge Hit Areas (when open) */}
              {!isClosedCover && (
                <>
                  <button
                    type="button"
                    aria-label="Turn to previous page"
                    onClick={() => goToPage(currentPage - 1)}
                    className="absolute top-0 left-0 w-16 h-full z-[60] cursor-pointer group focus:outline-none"
                    title="Previous page"
                  >
                    <div
                      className="w-full h-full rounded-l-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-start pl-2.5"
                      style={{
                        background: `linear-gradient(90deg, ${book.theme.accent}20, transparent)`,
                      }}
                    >
                      <Icon
                        icon="ph:caret-left-bold"
                        className="w-5 h-5"
                        style={{ color: book.theme.accent }}
                      />
                    </div>
                  </button>

                  {currentPage < totalPages && (
                    <button
                      type="button"
                      aria-label="Turn to next page"
                      onClick={() => goToPage(currentPage + 1)}
                      className="absolute top-0 right-0 w-16 h-full z-[60] cursor-pointer group focus:outline-none"
                      title="Next page"
                    >
                      <div
                        className="w-full h-full rounded-r-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-end pr-2.5"
                        style={{
                          background: `linear-gradient(270deg, ${book.theme.accent}20, transparent)`,
                        }}
                      >
                        <Icon
                          icon="ph:caret-right-bold"
                          className="w-5 h-5"
                          style={{ color: book.theme.accent }}
                        />
                      </div>
                    </button>
                  )}
                </>
              )}
            </motion.div>
          </div>

          {/* ── MOBILE 3D SINGLE-PAGE BOOK (< md) ──────────────────────────── */}
          <div
            className="md:hidden relative z-10 w-full max-w-[360px] h-[470px]"
            style={{ perspective: "1600px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <AnimatePresence mode="wait" custom={mobileDir}>
              <motion.div
                key={`${book.id}-${currentPage}`}
                custom={mobileDir}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        rotateY: mobileDir > 0 ? 55 : -55,
                        scale: 0.96,
                      }
                }
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        rotateY: mobileDir > 0 ? -65 : 65,
                        scale: 0.96,
                      }
                }
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full rounded-xl overflow-hidden relative"
                style={{
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  background: "linear-gradient(155deg, #0d121f 0%, #121828 55%, #0c101b 100%)",
                  boxShadow: `inset 0 0 0 1px ${book.theme.borderRgba}, 0 20px 50px rgba(0,0,0,0.8)`,
                }}
              >
                {book.sheets[currentPage - 1]?.front({
                  goToPage,
                  closeBook: handleClose,
                })}

                {currentPage > 1 && (
                  <button
                    type="button"
                    aria-label="Previous page"
                    onClick={() => goToPage(currentPage - 1)}
                    className="absolute inset-y-0 left-0 w-10 z-30"
                  />
                )}
                {currentPage < totalPages && (
                  <button
                    type="button"
                    aria-label="Next page"
                    onClick={() => goToPage(currentPage + 1)}
                    className="absolute inset-y-0 right-0 w-10 z-30"
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── EXTERNAL NAVIGATION & PAGE INDICATOR BAR ───────────────────── */}
          <div
            className="relative z-20 mt-4 sm:mt-6 flex items-center gap-4 sm:gap-6 px-5 py-2.5 rounded-full border backdrop-blur-md"
            style={{
              background: "rgba(11, 15, 24, 0.88)",
              borderColor: `${book.theme.accent}4d`,
              boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              disabled={currentPage <= 1 || isClosing}
              onClick={() => goToPage(currentPage - 1)}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-white/80 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <Icon icon="ph:arrow-left-bold" className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            <div className="h-4 w-px bg-white/15" />

            <span className="font-mono text-xs tracking-[0.2em] uppercase text-white/85 min-w-[96px] text-center">
              Page{" "}
              <span className="font-bold" style={{ color: book.theme.accent }}>
                {currentPage}
              </span>{" "}
              / {totalPages}
            </span>

            <div className="h-4 w-px bg-white/15" />

            <button
              type="button"
              disabled={currentPage >= totalPages || isClosing}
              onClick={() => goToPage(currentPage + 1)}
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-white/80 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <span>Next</span>
              <Icon icon="ph:arrow-right-bold" className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
