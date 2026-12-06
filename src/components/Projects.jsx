import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaVuejs,
  FaJs,
  FaGithub,
} from "react-icons/fa";
import {
  SiFirebase,
  SiMongodb,
  SiTailwindcss,
  SiExpress,
  SiTypescript,
  SiPrisma,
} from "react-icons/si";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  FolderGit2,
  Layers,
} from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import SectionHeader from "./SectionHeader";

const techIcons = {
  React: <FaReact className="text-sky-400" />,
  "Node.js": <FaNodeJs className="text-emerald-400" />,
  "Express.js": <SiExpress className="text-slate-200" />,
  MongoDB: <SiMongodb className="text-emerald-400" />,
  Firebase: <SiFirebase className="text-amber-400" />,
  Vue: <FaVuejs className="text-emerald-400" />,
  JavaScript: <FaJs className="text-amber-300" />,
  TypeScript: <SiTypescript className="text-sky-400" />,
  Tailwind: <SiTailwindcss className="text-sky-400" />,
  Prisma: <SiPrisma className="text-indigo-300" />,
};

const projects = [
  {
    id: "01",
    title: "CareerForge BD",
    category: "AI • Full Stack",
    tagline: "AI Career Assistant & ATS Platform",
    domain: "careerforgebd-app.web.app",
    featured: true,
    accent: "rgba(99, 102, 241, 0.2)",
    description:
      "An AI-powered career assistant that analyzes CVs, evaluates ATS compatibility, identifies skill gaps, and provides personalized career roadmaps.",
    highlights: [
      "Automated CV parsing & ATS compatibility scoring",
      "Skill-gap detection with tailored learning roadmaps",
      "Full-stack MERN + Firebase authentication architecture",
    ],
    tech: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
      "Tailwind",
    ],
    image: "https://i.ibb.co.com/5WwrPjYn/Mockup-Views-1x-PNG-20260809-747.png",
    link: "https://careerforgebd-app.web.app/",
  },
  {
    id: "02",
    title: "Visa Navigation Site",
    category: "Web Platform",
    tagline: "Visa Management & Tracking Portal",
    domain: "visa-navigation-client.vercel.app",
    featured: false,
    accent: "rgba(56, 189, 248, 0.2)",
    description:
      "A modern visa management platform with secure authentication, real-time application tracking, and a responsive management dashboard.",
    highlights: [
      "Role-aware authentication & protected user dashboard",
      "End-to-end visa listing, filtering & application tracking",
      "Responsive React interface backed by Node.js & MongoDB",
    ],
    tech: ["React", "Node.js", "MongoDB", "Firebase"],
    image: "https://i.ibb.co.com/HT49QZBc/Screenshot-2025-09-12-010123.png",
    link: "https://visa-navigation-client.vercel.app/",
  },
  {
    id: "03",
    title: "Gadget Haven",
    category: "E-Commerce UI",
    tagline: "Modern Tech E-Commerce Showcase",
    domain: "lively-sawine-2097e5.netlify.app",
    featured: false,
    accent: "rgba(167, 139, 250, 0.2)",
    description:
      "Tech product showcase featuring multi-category filtering, user authentication, interactive cart flows, and a sleek modern shopping experience.",
    highlights: [
      "Dynamic product filtering, sorting & wishlist management",
      "Smooth Vue reactivity paired with Tailwind CSS styling",
      "Firebase-powered user sessions & fast static deployment",
    ],
    tech: ["Vue", "Firebase", "Tailwind"],
    image: "https://i.ibb.co.com/21780Mnk/Screenshot-2025-09-12-011402.png",
    link: "https://lively-sawine-2097e5.netlify.app/",
  },
];

function BrowserMockup({ image, title, domain, link, heightClass = "h-56 sm:h-64" }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-base-bg/95 shadow-card">
      {/* Browser Chrome */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.08] bg-base-surface/95">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="px-3 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] font-mono text-[11px] text-ink-muted truncate max-w-[240px]">
          {domain}
        </span>
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${title}`}
          className="text-ink-faint hover:text-primary-light transition-colors"
        >
          <ArrowUpRight size={15} />
        </a>
      </div>

      {/* Preview Image */}
      <div className={`relative overflow-hidden ${heightClass}`}>
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base-bg/75 via-transparent to-transparent opacity-60 group-hover:opacity-35 transition-opacity duration-500" />
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [mobileExpanded, setMobileExpanded] = useState(null);

  const activeProject = projects[selectedIndex];

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-28 text-ink overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured"
          highlight="Projects"
          description="A curated selection of full-stack applications and web experiences built with modern frameworks, clean architecture, and responsive design."
        />

        {/* ======================================================
            LARGE SCREEN (lg+): INTERACTIVE STUDIO SPLIT SHOWCASE
        ====================================================== */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-7 items-stretch">
          {/* LEFT RAIL: INTERACTIVE PROJECT SELECTOR */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              {projects.map((project, idx) => {
                const isSelected = selectedIndex === idx;
                return (
                  <motion.button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className={`relative w-full text-left rounded-3xl p-5 border transition-all duration-300 overflow-hidden ${
                      isSelected
                        ? "bg-base-card/95 border-primary/50 shadow-[0_18px_45px_-20px_rgba(99,102,241,0.45)]"
                        : "bg-base-surface/50 border-white/[0.08] hover:border-white/20 hover:bg-base-card/60"
                    }`}
                  >
                    {/* Animated Active Left Accent Indicator */}
                    {isSelected && (
                      <motion.span
                        layoutId="activeProjectAccent"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute left-0 top-4 bottom-4 w-1 rounded-r-full bg-gradient-to-b from-primary via-secondary to-accent"
                      />
                    )}

                    <div className="flex items-start gap-4 pl-2">
                      {/* Number Badge */}
                      <span
                        className={`font-mono text-xs font-bold px-2.5 py-1.5 rounded-xl border shrink-0 transition-colors ${
                          isSelected
                            ? "bg-primary/20 border-primary/40 text-primary-light"
                            : "bg-white/[0.04] border-white/10 text-ink-faint"
                        }`}
                      >
                        {project.id}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3
                            className={`font-display text-lg font-bold truncate transition-colors ${
                              isSelected ? "text-ink" : "text-ink/80"
                            }`}
                          >
                            {project.title}
                          </h3>
                          <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-ink-muted shrink-0">
                            {project.category}
                          </span>
                        </div>

                        <p className="text-xs text-ink-muted mt-1 line-clamp-2 leading-relaxed">
                          {project.tagline} — {project.description}
                        </p>

                        {/* Compact Tech Dots */}
                        <div className="flex items-center gap-2 mt-3.5">
                          {project.tech.slice(0, 4).map((t) => (
                            <span
                              key={t}
                              title={t}
                              className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-sm"
                            >
                              {techIcons[t]}
                            </span>
                          ))}
                          {project.tech.length > 4 && (
                            <span className="font-mono text-[11px] text-ink-faint pl-1">
                              +{project.tech.length - 4}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Bottom Stepper Controls */}
            <div className="rounded-2xl modern-card px-5 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Layers size={16} className="text-primary-light" />
                <span className="font-mono text-xs text-ink-muted">
                  Viewing{" "}
                  <strong className="text-ink">{activeProject.id}</strong> / 0
                  {projects.length}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-ink-muted hover:text-ink hover:border-primary/45 hover:bg-primary/15 transition-all"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-ink-muted hover:text-ink hover:border-primary/45 hover:bg-primary/15 transition-all"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT STAGE: ACTIVE CINEMA SHOWCASE CARD */}
          <div className="lg:col-span-7">
            <SpotlightCard
              className="h-full p-7 flex flex-col justify-between"
              spotlightColor={activeProject.accent}
              hoverLift={false}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 14, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.99 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col h-full justify-between"
                >
                  <div>
                    {/* Stage Browser Preview */}
                    <BrowserMockup
                      image={activeProject.image}
                      title={activeProject.title}
                      domain={activeProject.domain}
                      link={activeProject.link}
                      heightClass="h-[310px] xl:h-[340px]"
                    />

                    {/* Details Area */}
                    <div className="mt-6">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <div className="inline-flex items-center gap-2 mb-2">
                            {activeProject.featured && (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/15 border border-primary/30 text-primary-light text-[11px] font-medium">
                                <Sparkles size={11} />
                                Flagship
                              </span>
                            )}
                            <span className="font-mono text-xs text-secondary">
                              {activeProject.tagline}
                            </span>
                          </div>
                          <h3 className="font-display text-3xl font-bold text-ink">
                            {activeProject.title}
                          </h3>
                        </div>

                        <motion.a
                          whileHover={{ scale: 1.04, y: -2 }}
                          whileTap={{ scale: 0.97 }}
                          href={activeProject.link}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold shadow-glow-primary shrink-0"
                        >
                          Live Demo
                          <ArrowUpRight size={16} />
                        </motion.a>
                      </div>

                      <p className="text-ink-muted text-sm xl:text-base leading-relaxed mt-3.5">
                        {activeProject.description}
                      </p>

                      {/* Key Highlights Grid */}
                      <div className="grid grid-cols-1 xl:grid-cols-3 gap-3 mt-5">
                        {activeProject.highlights.map((point) => (
                          <div
                            key={point}
                            className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-3.5 flex items-start gap-2.5"
                          >
                            <CheckCircle2
                              size={15}
                              className="text-primary-light shrink-0 mt-0.5"
                            />
                            <span className="text-xs leading-relaxed text-ink/90">
                              {point}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Tech Stack Footer */}
                  <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tech.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.09] text-xs font-medium text-ink/90"
                        >
                          <span className="text-sm">{techIcons[tech]}</span>
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a
                      href="https://github.com/Shakwath"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors"
                    >
                      <FaGithub size={15} />
                      GitHub Profile
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          </div>
        </div>

        {/* ======================================================
            MOBILE & TABLET (<lg): CLEAN STACKED CARDS
        ====================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
          {projects.map((project, idx) => {
            const isOpen = mobileExpanded === idx;
            return (
              <SpotlightCard
                key={project.id}
                className={`p-5 sm:p-6 flex flex-col justify-between ${
                  idx === 0 ? "md:col-span-2" : ""
                }`}
                spotlightColor={project.accent}
                delay={0.08 * idx}
              >
                <div>
                  <BrowserMockup
                    image={project.image}
                    title={project.title}
                    domain={project.domain}
                    link={project.link}
                    heightClass={idx === 0 ? "h-56 sm:h-72" : "h-52 sm:h-56"}
                  />

                  <div className="mt-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">
                          {project.title}
                        </h3>
                        <p className="font-mono text-xs text-secondary mt-0.5">
                          {project.tagline}
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 font-mono text-[11px] text-ink-muted shrink-0">
                        {project.id}
                      </span>
                    </div>

                    <p className="text-ink-muted text-sm leading-relaxed mt-3">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.09] text-xs font-medium text-ink/90"
                        >
                          <span className="text-sm">{techIcons[tech]}</span>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/[0.08]">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-light text-white text-sm font-semibold shadow-glow-primary transition-colors"
                    >
                      Live Demo
                      <ArrowUpRight size={15} />
                    </a>

                    <button
                      type="button"
                      onClick={() => setMobileExpanded(isOpen ? null : idx)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm font-medium text-ink hover:border-secondary/40 transition-colors"
                    >
                      {isOpen ? "Hide Highlights" : "Key Highlights"}
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <ul className="mt-4 rounded-2xl border border-white/10 bg-base-bg/70 p-4 space-y-2.5">
                          {project.highlights.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-muted"
                            >
                              <CheckCircle2
                                size={15}
                                className="text-secondary shrink-0 mt-0.5"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* GITHUB CTA BANNER CARD */}
        <SpotlightCard
          className="mt-10 p-6 sm:p-8"
          spotlightColor="rgba(99, 102, 241, 0.14)"
          delay={0.2}
          hoverLift={false}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary-light shrink-0">
                <FolderGit2 size={22} />
              </div>
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-ink">
                  Want to explore more code &amp; experiments?
                </h3>
                <p className="text-sm text-ink-muted mt-0.5">
                  Check out all my open-source repositories and side projects on GitHub.
                </p>
              </div>
            </div>

            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="https://github.com/Shakwath?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-white/[0.06] border border-white/15 hover:border-primary/50 hover:bg-primary/15 text-sm font-semibold text-ink transition-all shrink-0"
            >
              <FaGithub size={18} />
              View All Repositories
              <ArrowUpRight size={16} />
            </motion.a>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
