"use client";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import TechIcon from "@/components/TechIcon";

type SkillItem = {
  name: string;
  icon: string;
  color?: string;
};

type InternshipItem = {
  company: string;
  year: string;
  role: string;
  client: string;
  summary: string;
  features: string[];
  skills: Record<string, SkillItem[]>;
  github?: string;
  accentColor: string;
};

const INTERNSHIPS: InternshipItem[] = [
  {
    company: "ZeniSys InfoTech Pvt Ltd",
    year: "2026",
    role: "Software Development Intern",
    client: "Maram Milk",
    summary:
      "Developed a full-stack CRM and ERP platform to streamline milk delivery operations, customer subscriptions, inventory management, delivery person tracking, route intelligence, empty bottle management, payment collection, and business reporting. Features centralized operational monitoring, real-time data synchronization between the web CRM and delivery management app, and interactive geofencing to improve delivery efficiency and administrative control.",
    features: [
      "Milk Delivery Operations",
      "Customer Subscriptions",
      "Inventory Management",
      "Delivery Person Tracking",
      "Route Intelligence",
      "Interactive Geofencing",
      "Empty Bottle Management",
      "Payment Collection & Reporting",
      "Real-Time Web & App Sync",
    ],
    skills: {
      Frontend: [
        { name: "React", icon: "devicon:react" },
        { name: "HTML", icon: "devicon:html5" },
        { name: "TailwindCSS", icon: "devicon:tailwindcss" },
      ],
      Backend: [
        { name: "NodeJS", icon: "devicon:nodejs" },
        { name: "Express.js", icon: "devicon:express", color: "#ffffff" },
        { name: "PostgreSQL", icon: "devicon:postgresql" },
        { name: "RestAPI", icon: "mdi:api", color: "#00f5d4" },
        { name: "Cloudinary", icon: "logos:cloudinary-icon" },
        { name: "Excel", icon: "vscode-icons:file-type-excel" },
      ],
    },
    github: "https://github.com/CodeNeticZ2006/CRM_Maram_Milk",
    accentColor: "#00f5d4",
  },
];

export default function Internships() {
  return (
    <section id="internships" className="py-28 px-6 max-w-5xl mx-auto relative z-10">
      <motion.div
        className="section-divider"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="section-heading text-center">
          Internship <span className="text-gradient-teal accent-serif italic">Experience</span>
        </h2>
      </motion.div>

      <div className="space-y-10 mt-14">
        {INTERNSHIPS.map((intern, index) => (
          <motion.div
            key={intern.company}
            className="card p-7 md:p-9 space-y-6 transition-all duration-300"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: index * 0.12 }}
            whileHover={{
              boxShadow: `0 0 32px 4px ${intern.accentColor}24`,
              borderColor: intern.accentColor,
            }}
          >
            {/* Header Row */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-5" style={{ borderColor: "var(--c-border)" }}>
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 border"
                  style={{
                    background: "rgba(0, 245, 212, 0.08)",
                    borderColor: "rgba(0, 245, 212, 0.25)",
                    color: intern.accentColor,
                  }}
                >
                  <Icon icon="ph:briefcase-duotone" className="w-6 h-6" />
                </div>

                <div>
                  <h3 className="heading-display text-3xl md:text-4xl text-white leading-none">
                    {intern.company}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest" style={{ color: intern.accentColor }}>
                      {intern.role}
                    </span>
                    <span className="text-white/30">&bull;</span>
                    <span className="font-mono text-xs" style={{ color: "var(--c-text)" }}>
                      Client: <strong className="text-white font-semibold">{intern.client}</strong>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 self-start md:self-center">
                <span
                  className="font-mono text-[11px] font-bold px-3 py-1 rounded-full border uppercase tracking-widest"
                  style={{
                    color: "#00f5d4",
                    background: "rgba(0, 245, 212, 0.1)",
                    borderColor: "rgba(0, 245, 212, 0.3)",
                  }}
                >
                  {intern.year}
                </span>
              </div>
            </div>

            {/* Summary */}
            <p className="font-mono text-sm leading-relaxed" style={{ color: "var(--c-text)" }}>
              {intern.summary}
            </p>

            {/* Key Modules / Functionalities */}
            <div className="space-y-2.5">
              <span className="text-[10px] font-mono tracking-widest uppercase block" style={{ color: "var(--c-muted)" }}>
                Key Modules &amp; Functionalities
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {intern.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2.5 px-3 py-2 rounded border font-mono text-xs"
                    style={{
                      background: "var(--c-surface)",
                      borderColor: "var(--c-border)",
                      color: "var(--c-text)",
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: intern.accentColor }} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Acquired */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {Object.entries(intern.skills).map(([category, items]) => (
                <div
                  key={category}
                  className="space-y-2 flex flex-col items-start border-l-2 pl-3.5"
                  style={{ borderLeftColor: `${intern.accentColor}45` }}
                >
                  <span className="text-[10px] font-mono tracking-widest uppercase" style={{ color: "var(--c-muted)" }}>
                    {category}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 rounded-sm border uppercase tracking-wider"
                        style={{
                          color: "var(--c-text)",
                          borderColor: "var(--c-border)",
                          background: "var(--c-surface)",
                        }}
                      >
                        <TechIcon icon={skill.icon} size={14} color={skill.color} className="flex-shrink-0" />
                        <span>{skill.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {intern.github && (
              <div className="flex gap-4 pt-2">
                <a
                  href={intern.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-subtle inline-flex"
                  style={{ borderColor: intern.accentColor, color: intern.accentColor }}
                >
                  GitHub ↗
                </a>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
