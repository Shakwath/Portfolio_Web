import React from "react";
import { motion } from "framer-motion";
import {
  UserRound,
  GraduationCap,
  Sparkles,
  Layers,
  Cpu,
  Globe,
  Compass,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import SectionHeader from "./SectionHeader";

const education = [
  {
    title: "International Islamic University Chittagong",
    degree: "B.Sc. in Computer Science & Engineering",
    year: "2023 – Present",
    current: true,
    badge: "Ongoing",
  },
  {
    title: "Govt. City College, Chittagong",
    degree: "Higher Secondary Certificate (HSC)",
    year: "2019 – 2020",
    badge: "GPA 5.00",
  },
  {
    title: "Govt. Hajee Mohammad Mohsin School",
    degree: "Secondary School Certificate (SSC)",
    year: "2014 – 2018",
    badge: "GPA 5.00",
  },
];

const learning = [
  { name: "Next.js", category: "Framework" },
  { name: "TypeScript", category: "Language" },
  { name: "REST API Design", category: "Backend" },
  { name: "System Design", category: "Architecture" },
  { name: "Docker", category: "DevOps" },
  { name: "Cloud Deployment", category: "Infrastructure" },
];

const corePillars = [
  {
    icon: Layers,
    title: "Clean Architecture",
    desc: "Modular, maintainable React & Node.js codebases.",
  },
  {
    icon: Globe,
    title: "Responsive UI/UX",
    desc: "Smooth interfaces crafted for every screen size.",
  },
  {
    icon: Cpu,
    title: "Scalable APIs",
    desc: "Reliable backend workflows with MongoDB & Express.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-28 overflow-hidden text-ink"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeader
          eyebrow="About Me"
          title="Building Modern"
          highlight="Digital Experiences"
          description="Passionate Computer Science student dedicated to creating scalable, responsive, and user-friendly web applications with clean code and thoughtful design."
        />

        {/* BENTO GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* CARD 1: WHO I AM (7 COLS) */}
          <SpotlightCard
            className="lg:col-span-7 p-7 sm:p-9"
            spotlightColor="rgba(99, 102, 241, 0.16)"
            delay={0.05}
          >
            <div className="flex items-center justify-between gap-4 mb-7">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary-light">
                  <UserRound size={22} />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-ink">
                    Who I Am
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted">
                    Full Stack Developer • CSE Undergrad
                  </p>
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 font-mono text-xs text-ink-muted">
                <Sparkles size={12} className="text-secondary" />
                MERN Specialist
              </span>
            </div>

            {/* Highlighted Quote */}
            <blockquote className="mb-6 rounded-2xl border-l-2 border-primary bg-primary/[0.06] px-5 py-4 text-sm sm:text-base italic leading-relaxed text-ink/90">
              &ldquo;Building scalable web applications with clean code, creative
              thinking, and continuous learning.&rdquo;
            </blockquote>

            <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
              I&apos;m a Computer Science &amp; Engineering student and Full Stack
              Web Developer passionate about turning complex ideas into polished,
              high-performing digital products. I love solving real-world
              problems through software engineering, modern frontend craft, and
              thoughtful system design.
            </p>

            {/* 3 Focus Pillars */}
            <div className="grid sm:grid-cols-3 gap-3.5 mt-8 pt-6 border-t border-white/[0.08]">
              {corePillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-4 transition-colors hover:border-primary/35"
                  >
                    <Icon size={18} className="text-secondary mb-2.5" />
                    <h4 className="text-sm font-semibold text-ink">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>

          {/* CARD 2: CURRENTLY LEARNING (5 COLS) */}
          <SpotlightCard
            className="lg:col-span-5 p-7 sm:p-9"
            spotlightColor="rgba(56, 189, 248, 0.16)"
            delay={0.12}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-secondary/15 border border-secondary/30 flex items-center justify-center text-secondary">
                <Compass size={22} />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-ink">
                  Currently Learning
                </h3>
                <p className="text-xs sm:text-sm text-ink-muted">
                  Active Growth Roadmap
                </p>
              </div>
            </div>

            <p className="text-sm text-ink-muted leading-relaxed mb-6">
              Expanding my engineering toolkit beyond core MERN into production
              architecture, type safety, and cloud-native delivery.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {learning.map((item, idx) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: 0.15 + idx * 0.05 }}
                  whileHover={{ y: -3, x: 2 }}
                  className="rounded-2xl bg-white/[0.03] border border-white/[0.08] px-4 py-3.5 flex items-start gap-3 hover:border-secondary/40 hover:bg-secondary/[0.06] transition-all"
                >
                  <CheckCircle2
                    size={16}
                    className="text-primary-light mt-0.5 shrink-0"
                  />
                  <div>
                    <p className="text-sm font-semibold text-ink leading-tight">
                      {item.name}
                    </p>
                    <p className="text-[11px] font-mono text-ink-faint mt-1">
                      {item.category}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </SpotlightCard>

          {/* CARD 3: EDUCATION TIMELINE (8 COLS) */}
          <SpotlightCard
            className="lg:col-span-8 p-7 sm:p-9"
            spotlightColor="rgba(99, 102, 241, 0.14)"
            delay={0.16}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-accent/15 border border-accent/30 flex items-center justify-center text-accent">
                <GraduationCap size={22} />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-ink">
                  Academic Journey
                </h3>
                <p className="text-xs sm:text-sm text-ink-muted">
                  Education &amp; Foundation
                </p>
              </div>
            </div>

            <div className="relative pl-6 sm:pl-7 space-y-5 before:content-[''] before:absolute before:left-[9px] before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-primary before:via-secondary/60 before:to-white/10">
              {education.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.1 + index * 0.08 }}
                  className="relative rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 hover:border-primary/35 hover:bg-white/[0.05] transition-all"
                >
                  {/* Timeline Node */}
                  <span
                    className={`absolute -left-[25px] sm:-left-[29px] top-6 w-3.5 h-3.5 rounded-full border-2 border-base-bg ${
                      item.current
                        ? "bg-primary shadow-[0_0_12px_rgba(99,102,241,0.9)]"
                        : "bg-secondary/80"
                    }`}
                  />

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-ink">
                        {item.title}
                      </h4>
                      <p className="text-sm text-ink-muted mt-1">
                        {item.degree}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0 mt-1 sm:mt-0">
                      <span className="px-2.5 py-1 rounded-lg bg-primary/15 border border-primary/25 font-mono text-[11px] font-medium text-primary-light">
                        {item.badge}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 font-mono text-[11px] text-ink-muted">
                        {item.year}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </SpotlightCard>

          {/* CARD 4: ACADEMIC GOAL & FOCUS (4 COLS) */}
          <SpotlightCard
            className="lg:col-span-4 p-7 sm:p-9 flex flex-col justify-between"
            spotlightColor="rgba(167, 139, 250, 0.18)"
            delay={0.22}
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary-light mb-6">
                <BookOpen size={22} />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold font-display text-ink mb-3">
                Academic Goal
              </h3>

              <p className="text-sm leading-relaxed text-ink-muted">
                My academic journey has built a strong foundation in computer
                science, algorithms, software engineering, and modern web
                development. I continuously bridge theory with practice by
                shipping real-world full-stack applications.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.08]">
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint mb-3">
                Core CS Focus
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Data Structures",
                  "Algorithms",
                  "Software Engineering",
                  "Full-Stack Systems",
                  "Problem Solving",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.09] text-xs font-medium text-ink/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
