"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Workstation from "./Workstation";
import HologramDisplay from "./HologramDisplay";
import ProjectionBeam from "./ProjectionBeam";
import { CategoryId, SKILL_CATEGORIES } from "./techSkillsData";

export default function TechSkillsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);
  const [canUse3D, setCanUse3D] = useState(false);
  const lastFolderRef = useRef<CategoryId | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 768px)");
    setCanUse3D(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCanUse3D(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const activeCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === selectedCategory) ?? null;
  const totalSkills = SKILL_CATEGORIES.reduce(
    (sum, cat) => sum + cat.skills.length,
    0
  );

  const handleSelectCategory = useCallback((id: CategoryId) => {
    lastFolderRef.current = id;
    setSelectedCategory((prev) => (prev === id ? null : id));
  }, []);

  const handleClose = useCallback(() => {
    const returnFocusTo = lastFolderRef.current;
    setSelectedCategory(null);
    if (returnFocusTo) {
      const btn = document.querySelector<HTMLButtonElement>(
        `[data-folder-id="${returnFocusTo}"]`
      );
      btn?.focus({ preventScroll: true });
    }
  }, []);

  // Support Escape key to dismiss active holographic projection
  useEffect(() => {
    if (!selectedCategory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCategory, handleClose]);

  const isProjecting = selectedCategory !== null;

  return (
    <section
      id="skills"
      className="py-24 md:py-28 px-4 sm:px-6 max-w-6xl mx-auto relative z-10 overflow-x-clip"
    >
      {/* Preserved Section Heading */}
      <motion.div
        className="section-divider mb-6"
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="section-heading text-center">
          Tech <span className="text-gradient-teal accent-serif">Skills</span>
        </h2>
      </motion.div>

      <p className="text-center font-mono text-xs tracking-[0.2em] uppercase text-white/45 mb-10">
        {selectedCategory
          ? `Projecting ${selectedCategory} holographic modules`
          : "Click a folder inside the monitor to project its technologies"}
      </p>

      {/* Responsive Side-by-Side Stage (Desktop/Tablet) & Vertical Stage (Mobile) */}
      <div
        ref={stageRef}
        className={`relative flex flex-col md:flex-row items-center ${
          isProjecting
            ? "md:items-center md:justify-between gap-2 md:gap-0"
            : "justify-center"
        }`}
      >
        {/* Dynamic Category-Coloured Volumetric Projection Beam from Selected Folder */}
        <ProjectionBeam
          stageRef={stageRef}
          category={activeCategory}
          shouldReduceMotion={shouldReduceMotion}
        />
        {/* LEFT (when projecting) / CENTERED (initial): Persistent Physical Workstation */}
        <motion.div
          layout={!shouldReduceMotion}
          transition={{
            duration: isProjecting ? 0.48 : 0.18,
            ease: isProjecting ? [0.16, 1, 0.3, 1] : "easeOut",
          }}
          className={`w-full ${
            isProjecting
              ? "md:w-[41%] lg:w-[42%] flex-shrink-0"
              : "max-w-[780px]"
          }`}
        >
          <Workstation
            categories={SKILL_CATEGORIES}
            selectedCategory={selectedCategory}
            onSelectCategory={handleSelectCategory}
            shouldReduceMotion={shouldReduceMotion}
            canUse3D={canUse3D}
          />
        </motion.div>

        {/* RIGHT (Desktop/Tablet) / BELOW (Mobile): 3D Holographic Projection */}
        <HologramDisplay
          category={activeCategory}
          onClose={handleClose}
          shouldReduceMotion={shouldReduceMotion}
        />
      </div>

      {/* Preserved Footer Count */}
      <motion.p
        className="mt-10 text-center font-sans text-xs tracking-widest uppercase"
        style={{ color: "var(--c-muted)" }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.25 }}
      >
        <span className="heading-display text-2xl text-gradient-teal">
          {totalSkills}
        </span>{" "}
        skills · {SKILL_CATEGORIES.length} categories
      </motion.p>
    </section>
  );
}
