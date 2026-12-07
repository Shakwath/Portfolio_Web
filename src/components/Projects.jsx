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
  SiNextdotjs,
  SiVite,
  SiDaisyui,
  SiFramer,
  SiReactquery,
  SiZod,
  SiPostgresql,
  SiStripe,
  SiVercel,
  SiCloudinary,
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
  FileSpreadsheet,
  Server,
  Monitor,
  Bot,
} from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import SectionHeader from "./SectionHeader";

const techIcons = {
  "React 19": <FaReact className="text-sky-400" />,
  React: <FaReact className="text-sky-400" />,
  "Next.js 16": <SiNextdotjs className="text-slate-100" />,
  "Vite 8": <SiVite className="text-violet-400" />,
  "Tailwind 4": <SiTailwindcss className="text-sky-400" />,
  Tailwind: <SiTailwindcss className="text-sky-400" />,
  "DaisyUI 5": <SiDaisyui className="text-teal-300" />,
  "Framer Motion": <SiFramer className="text-pink-400" />,
  "TanStack Query": <SiReactquery className="text-rose-400" />,
  Zod: <SiZod className="text-blue-400" />,
  "Node.js": <FaNodeJs className="text-emerald-400" />,
  "Express 5": <SiExpress className="text-slate-200" />,
  "Express.js": <SiExpress className="text-slate-200" />,
  TypeScript: <SiTypescript className="text-sky-400" />,
  PostgreSQL: <SiPostgresql className="text-sky-300" />,
  "Prisma 7": <SiPrisma className="text-indigo-300" />,
  MongoDB: <SiMongodb className="text-emerald-400" />,
  Firebase: <SiFirebase className="text-amber-400" />,
  "Gemini & OpenAI": <Bot size={14} className="text-emerald-300" />,
  Stripe: <SiStripe className="text-indigo-400" />,
  Cloudinary: <SiCloudinary className="text-sky-400" />,
  "SheetJS (xlsx)": <FileSpreadsheet size={14} className="text-emerald-400" />,
  Vercel: <SiVercel className="text-slate-100" />,
  Vue: <FaVuejs className="text-emerald-400" />,
  JavaScript: <FaJs className="text-amber-300" />,
};

const projects = [
  {
    id: "01",
    title: "CareerForge BD",
    category: "AI • Full Stack",
    tagline: "AI Career Assistant, ATS Analyzer & Roadmap Platform",
    domain: "careerforgebd-app.web.app",
    featured: true,
    accent: "rgba(99, 102, 241, 0.22)",
    description:
      "An AI-powered career assistant that parses CVs (PDF/DOCX), evaluates ATS compatibility, detects skill gaps, recommends smart jobs, and generates personalized career roadmaps.",
    highlights: [
      "Multi-LLM AI engine (OpenAI, Gemini & Groq) with PDF/DOCX CV parsing & Stripe billing",
      "React 19, Vite 8, Tailwind 4, DaisyUI 5, TanStack Query, RHF + Zod & Recharts analytics",
      "TypeScript Express 5 REST API with PostgreSQL, Prisma 7, Firebase Auth & Cloudinary",
    ],
    stackLayers: {
      frontend:
        "React 19, Vite 8, Tailwind CSS 4, DaisyUI 5, Framer Motion, Swiper, TanStack Query, Axios, React Hook Form, Zod, Recharts, Firebase Auth & Hosting",
      backend:
        "Node.js, Express 5, TypeScript, PostgreSQL, Prisma 7, OpenAI, Google Gemini AI, Groq SDK, Stripe, Firebase Admin, Cloudinary, Multer, PDF-Parse, Node-Cron, Swagger UI",
    },
    tech: [
      "React 19",
      "Vite 8",
      "Tailwind 4",
      "DaisyUI 5",
      "TanStack Query",
      "Framer Motion",
      "TypeScript",
      "Express 5",
      "PostgreSQL",
      "Prisma 7",
      "Gemini & OpenAI",
      "Stripe",
      "Firebase",
      "Zod",
    ],
    image: "/projects/careerforge-bd.png",
    link: "https://careerforgebd-app.web.app/",
    repo: "https://github.com/MasadRayan/CareerForge_BD_Server",
    repoLabel: "Backend Repo",
  },
  {
    id: "02",
    title: "Siddiq Halima Foundation",
    category: "Next.js • Archive",
    tagline: "সিদ্দিক হালিমা ফাউন্ডেশন — Digital Archive & Charity Portal",
    domain: "sh-foundation.vercel.app",
    featured: true,
    accent: "rgba(16, 185, 129, 0.2)",
    description:
      "Official web platform and transparent digital archive for Siddiq Halima Foundation (Purba Elahabad, Chandanaish, Chittagong) managing beneficiary smart cards, Ramadan & Khatm-e-Quran archives, and audited finance ledgers.",
    highlights: [
      "Next.js 16 App Router, React 19, TypeScript & Tailwind CSS 4 with Turbopack",
      "200+ digital beneficiary smart-card directory across 7 wards with live search & filtering",
      "Role-based Admin Panel, transparent income-expense ledger & live Excel (SheetJS) import",
    ],
    stackLayers: {
      frontend:
        "Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 (Turbopack), Lucide React, Responsive Bangla Typography",
      backend:
        "Next.js Route Handlers, Persistent JSON DB & PostgreSQL/Supabase Schema, SheetJS (xlsx) Live Spreadsheet Importer, Role-Based Admin & Backup API",
    },
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind 4",
      "SheetJS (xlsx)",
      "PostgreSQL",
      "Vercel",
    ],
    image: "/projects/sh-foundation.png",
    link: "https://sh-foundation.vercel.app/",
    repo: "https://github.com/Shakwath/SH-Foundation",
    repoLabel: "GitHub Repo",
  },
  {
    id: "03",
    title: "Visa Navigation Site",
    category: "MERN Platform",
    tagline: "Visa Management & Application Tracking Portal",
    domain: "visa-navigation-client.vercel.app",
    featured: false,
    accent: "rgba(56, 189, 248, 0.2)",
    description:
      "A modern visa management platform with secure authentication, real-time application tracking, and a responsive management dashboard.",
    highlights: [
      "Role-aware authentication & protected user dashboard",
      "End-to-end visa listing, filtering & application tracking",
      "Responsive React interface backed by Node.js, Express & MongoDB",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Firebase", "Tailwind"],
    image: "/projects/visa-navigation.png",
    link: "https://visa-navigation-client.vercel.app/",
    repo: "https://github.com/Shakwath",
    repoLabel: "GitHub Profile",
  },
  {
    id: "04",
    title: "Gadget Haven",
    category: "E-Commerce UI",
    tagline: "Modern Tech Accessories & E-Commerce Showcase",
    domain: "lively-sawine-2097e5.netlify.app",
    featured: false,
    accent: "rgba(167, 139, 250, 0.2)",
    description:
      "Tech product showcase featuring multi-category filtering, user authentication, interactive cart & wishlist flows, and a sleek modern shopping experience.",
    highlights: [
      "Dynamic product filtering, sorting & wishlist management",
      "Smooth reactive UI paired with Tailwind CSS styling",
      "Firebase-powered user sessions & fast static deployment",
    ],
    tech: ["Vue", "Firebase", "Tailwind"],
    image: "/projects/gadget-haven.png",
    link: "https://lively-sawine-2097e5.netlify.app/",
    repo: "https://github.com/Shakwath",
    repoLabel: "GitHub Profile",
  },
];

function BrowserMockup({
  image,
  title,
  domain,
  link,
  heightClass = "h-56 sm:h-64",
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-base-bg/95 shadow-card">
      {/* Browser Chrome */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.08] bg-base-surface/95">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="px-3 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] font-mono text-[11px] text-ink-muted truncate max-w-[260px]">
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
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base-bg/60 via-transparent to-transparent opacity-50 group-hover:opacity-25 transition-opacity duration-500" />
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
          description="A curated selection of full-stack applications, AI platforms, and digital archives built with modern frameworks, clean architecture, and responsive design."
        />

        {/* ======================================================
            LARGE SCREEN (lg+): INTERACTIVE STUDIO SPLIT SHOWCASE
        ====================================================== */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-7 items-stretch">
          {/* LEFT RAIL: INTERACTIVE PROJECT SELECTOR */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="space-y-3.5">
              {projects.map((project, idx) => {
                const isSelected = selectedIndex === idx;
                return (
                  <motion.button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className={`relative w-full text-left rounded-3xl p-4 xl:p-5 border transition-all duration-300 overflow-hidden ${
                      isSelected
                        ? "bg-base-card/95 border-primary/50 shadow-[0_18px_45px_-20px_rgba(99,102,241,0.45)]"
                        : "bg-base-surface/50 border-white/[0.08] hover:border-white/20 hover:bg-base-card/60"
                    }`}
                  >
                    {/* Animated Active Left Accent Indicator */}
                    {isSelected && (
                      <motion.span
                        layoutId="activeProjectAccent"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 30,
                        }}
                        className="absolute left-0 top-4 bottom-4 w-1 rounded-r-full bg-gradient-to-b from-primary via-secondary to-accent"
                      />
                    )}

                    <div className="flex items-start gap-3.5 pl-2">
                      {/* Mini Preview Thumbnail */}
                      <div className="w-16 h-12 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-base-bg mt-0.5">
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`font-mono text-[11px] font-bold ${
                                isSelected
                                  ? "text-primary-light"
                                  : "text-ink-faint"
                              }`}
                            >
                              {project.id}
                            </span>
                            <h3
                              className={`font-display text-base xl:text-lg font-bold truncate transition-colors ${
                                isSelected ? "text-ink" : "text-ink/80"
                              }`}
                            >
                              {project.title}
                            </h3>
                          </div>
                          <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-ink-muted shrink-0">
                            {project.category}
                          </span>
                        </div>

                        <p className="text-xs text-ink-muted mt-1 line-clamp-1">
                          {project.tagline}
                        </p>

                        {/* Compact Tech Icons */}
                        <div className="flex items-center gap-1.5 mt-2.5">
                          {project.tech.slice(0, 5).map((t) => (
                            <span
                              key={t}
                              title={t}
                              className="w-6 h-6 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-xs"
                            >
                              {techIcons[t]}
                            </span>
                          ))}
                          {project.tech.length > 5 && (
                            <span className="font-mono text-[10px] text-ink-faint pl-1">
                              +{project.tech.length - 5}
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
                      heightClass="h-[290px] xl:h-[320px]"
                    />

                    {/* Details Area */}
                    <div className="mt-6">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="inline-flex items-center gap-2 mb-1.5">
                            {activeProject.featured && (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/15 border border-primary/30 text-primary-light text-[11px] font-medium">
                                <Sparkles size={11} />
                                Featured
                              </span>
                            )}
                            <span className="font-mono text-xs text-secondary">
                              {activeProject.tagline}
                            </span>
                          </div>
                          <h3 className="font-display text-2xl xl:text-3xl font-bold text-ink">
                            {activeProject.title}
                          </h3>
                        </div>

                        <motion.a
                          whileHover={{ scale: 1.04, y: -2 }}
                          whileTap={{ scale: 0.97 }}
                          href={activeProject.link}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold shadow-glow-primary shrink-0"
                        >
                          Live Demo
                          <ArrowUpRight size={16} />
                        </motion.a>
                      </div>

                      <p className="text-ink-muted text-sm leading-relaxed mt-3">
                        {activeProject.description}
                      </p>

                      {/* Architecture Breakdown (for full-stack detailed repos) */}
                      {activeProject.stackLayers ? (
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 mt-4">
                          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-3.5">
                            <div className="flex items-center gap-2 text-xs font-semibold text-primary-light mb-1.5">
                              <Monitor size={14} />
                              Frontend Architecture
                            </div>
                            <p className="text-xs leading-relaxed text-ink-muted">
                              {activeProject.stackLayers.frontend}
                            </p>
                          </div>
                          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-3.5">
                            <div className="flex items-center gap-2 text-xs font-semibold text-secondary mb-1.5">
                              <Server size={14} />
                              Backend &amp; Infrastructure
                            </div>
                            <p className="text-xs leading-relaxed text-ink-muted">
                              {activeProject.stackLayers.backend}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 xl:grid-cols-3 gap-3 mt-4">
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
                      )}
                    </div>
                  </div>

                  {/* Tech Stack Footer */}
                  <div className="mt-5 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.tech.slice(0, 9).map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/[0.04] border border-white/[0.09] text-[11px] font-medium text-ink/90"
                        >
                          <span className="text-xs">{techIcons[tech]}</span>
                          {tech}
                        </span>
                      ))}
                      {activeProject.tech.length > 9 && (
                        <span className="inline-flex items-center px-2.5 py-1 rounded-xl bg-primary/10 border border-primary/25 font-mono text-[11px] text-primary-light">
                          +{activeProject.tech.length - 9} more
                        </span>
                      )}
                    </div>

                    <a
                      href={activeProject.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors shrink-0"
                    >
                      <FaGithub size={15} />
                      {activeProject.repoLabel}
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          </div>
        </div>

        {/* ======================================================
            MOBILE & TABLET (<lg): CLEAN 2x2 STACKED CARDS
        ====================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
          {projects.map((project, idx) => {
            const isOpen = mobileExpanded === idx;
            return (
              <SpotlightCard
                key={project.id}
                className="p-5 sm:p-6 flex flex-col justify-between"
                spotlightColor={project.accent}
                delay={0.07 * idx}
              >
                <div>
                  <BrowserMockup
                    image={project.image}
                    title={project.title}
                    domain={project.domain}
                    link={project.link}
                    heightClass="h-52 sm:h-56"
                  />

                  <div className="mt-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-bold text-ink">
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

                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {project.tech.slice(0, 8).map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/[0.04] border border-white/[0.09] text-xs font-medium text-ink/90"
                        >
                          <span className="text-sm">{techIcons[tech]}</span>
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 8 && (
                        <span className="px-2.5 py-1 rounded-xl bg-primary/10 border border-primary/25 font-mono text-xs text-primary-light">
                          +{project.tech.length - 8}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/[0.08]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-light text-white text-sm font-semibold shadow-glow-primary transition-colors"
                    >
                      Live Demo
                      <ArrowUpRight size={15} />
                    </a>

                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm font-medium text-ink hover:border-primary/40 transition-colors"
                    >
                      <FaGithub size={15} />
                      Repo
                    </a>

                    <button
                      type="button"
                      onClick={() => setMobileExpanded(isOpen ? null : idx)}
                      className="inline-flex items-center gap-1 px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-sm font-medium text-ink hover:border-secondary/40 transition-colors"
                    >
                      {isOpen ? "Less" : "Stack"}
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
                        <div className="mt-4 rounded-2xl border border-white/10 bg-base-bg/70 p-4 space-y-3">
                          {project.stackLayers && (
                            <div className="space-y-2 pb-2 border-b border-white/10 text-xs">
                              <p className="text-ink-muted">
                                <strong className="text-primary-light">Frontend:</strong>{" "}
                                {project.stackLayers.frontend}
                              </p>
                              <p className="text-ink-muted">
                                <strong className="text-secondary">Backend:</strong>{" "}
                                {project.stackLayers.backend}
                              </p>
                            </div>
                          )}
                          <ul className="space-y-2">
                            {project.highlights.map((point) => (
                              <li
                                key={point}
                                className="flex items-start gap-2 text-xs text-ink-muted"
                              >
                                <CheckCircle2
                                  size={14}
                                  className="text-secondary shrink-0 mt-0.5"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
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
