"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import ClosedInternshipFile from "./InternshipFiles/ClosedInternshipFile";
import OpenInternshipDocument from "./InternshipFiles/OpenInternshipDocument";
import { INTERNSHIPS } from "./InternshipFiles/internshipsData";

export default function Internships() {
  const shouldReduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(null);
  const [openingId, setOpeningId] = useState<string | null>(null);
  const openTimerRef = useRef<number | null>(null);
  const lastOpenedIdRef = useRef<string | null>(null);

  const activeRecord = INTERNSHIPS.find((r) => r.id === openId) ?? null;

  const handleOpenFile = useCallback(
    (id: string) => {
      if (openingId || openId === id) return;
      lastOpenedIdRef.current = id;

      if (shouldReduceMotion) {
        setOpenId(id);
        return;
      }

      // Brief file cover hinge-open before the emerged document expands
      setOpeningId(id);
      if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
      openTimerRef.current = window.setTimeout(() => {
        setOpeningId(null);
        setOpenId(id);
      }, 220);
    },
    [openingId, openId, shouldReduceMotion]
  );

  const handleCloseDocument = useCallback(() => {
    const returnTo = lastOpenedIdRef.current;
    setOpenId(null);
    if (returnTo) {
      window.setTimeout(() => {
        const btn = document.querySelector<HTMLButtonElement>(
          `[data-file-id="${returnTo}"]`
        );
        btn?.focus({ preventScroll: true });
      }, 280);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!openId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleCloseDocument();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openId, handleCloseDocument]);

  const gridColsClass =
    INTERNSHIPS.length === 1
      ? "max-w-lg mx-auto"
      : INTERNSHIPS.length === 2
        ? "grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
        : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto";

  return (
    <section
      id="internships"
      className="py-24 md:py-28 px-4 sm:px-6 max-w-5xl mx-auto relative z-10 overflow-x-clip"
    >
      {/* Section Heading */}
      <motion.div
        className="section-divider mb-6"
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-heading text-center">
          Internship{" "}
          <span className="text-gradient-teal accent-serif italic">
            Experience
          </span>
        </h2>
      </motion.div>

      <p className="text-center font-mono text-xs tracking-[0.2em] uppercase text-white/45 mb-12">
        {activeRecord
          ? "Inspect project modules and stack · Press Esc or Close Document to return"
          : "Select an internship file to open its full record"}
      </p>

      <AnimatePresence mode="wait">
        {!activeRecord ? (
          <motion.div
            key="closed-files-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.18 }}
            className={gridColsClass}
          >
            {INTERNSHIPS.map((record) => (
              <ClosedInternshipFile
                key={record.id}
                record={record}
                isOpening={openingId === record.id}
                onOpen={handleOpenFile}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </motion.div>
        ) : (
          <OpenInternshipDocument
            key={`doc-${activeRecord.id}`}
            record={activeRecord}
            onClose={handleCloseDocument}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
