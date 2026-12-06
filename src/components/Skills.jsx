import React from "react";
import { motion } from "framer-motion";
import Marquee from "react-fast-marquee";
import {
  SiHtml5,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiGit,
  SiGithub,
  SiPostman,
  SiDocker,
} from "react-icons/si";
import SpotlightCard from "./SpotlightCard";
import SectionHeader from "./SectionHeader";

const RADIUS = 38;
const CIRC = 2 * Math.PI * RADIUS;

const technicalSkills = [
  {
    name: "HTML5 & CSS3",
    category: "Frontend",
    tier: "Expert",
    level: 98,
    stroke: "#818CF8",
    glow: "rgba(129, 140, 248, 0.55)",
    icon: <SiHtml5 className="text-orange-400" />,
  },
  {
    name: "JavaScript",
    category: "Language",
    tier: "Expert",
    level: 90,
    stroke: "#FBBF24",
    glow: "rgba(251, 191, 36, 0.5)",
    icon: <SiJavascript className="text-amber-300" />,
  },
  {
    name: "React",
    category: "Frontend",
    tier: "Advanced",
    level: 85,
    stroke: "#38BDF8",
    glow: "rgba(56, 189, 248, 0.55)",
    icon: <SiReact className="text-sky-400" />,
  },
  {
    name: "Node.js",
    category: "Backend",
    tier: "Advanced",
    level: 85,
    stroke: "#34D399",
    glow: "rgba(52, 211, 153, 0.5)",
    icon: <SiNodedotjs className="text-emerald-400" />,
  },
  {
    name: "Express.js",
    category: "Backend",
    tier: "Proficient",
    level: 80,
    stroke: "#A78BFA",
    glow: "rgba(167, 139, 250, 0.5)",
    icon: <SiExpress className="text-slate-100" />,
  },
  {
    name: "MongoDB",
    category: "Database",
    tier: "Proficient",
    level: 80,
    stroke: "#6366F1",
    glow: "rgba(99, 102, 241, 0.55)",
    icon: <SiMongodb className="text-emerald-400" />,
  },
];

const marqueeSkills = [
  { name: "React", icon: <SiReact className="text-sky-400" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-slate-100" /> },
  { name: "JavaScript", icon: <SiJavascript className="text-amber-300" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-sky-400" /> },
  { name: "Node.js", icon: <SiNodedotjs className="text-emerald-400" /> },
  { name: "Express.js", icon: <SiExpress className="text-slate-200" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-emerald-400" /> },
  { name: "Firebase", icon: <SiFirebase className="text-amber-400" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400" /> },
  { name: "Git", icon: <SiGit className="text-orange-400" /> },
  { name: "GitHub", icon: <SiGithub className="text-slate-100" /> },
  { name: "Postman", icon: <SiPostman className="text-orange-400" /> },
  { name: "Docker", icon: <SiDocker className="text-sky-400" /> },
];

function SkillDialCard({ skill, index }) {
  return (
    <SpotlightCard
      delay={index * 0.06}
      spotlightColor="rgba(99, 102, 241, 0.16)"
      className="p-5 sm:p-6 flex flex-col items-center text-center"
    >
      <span className="font-mono text-[10px] uppercase tracking-widest text-ink-faint mb-3">
        {skill.category}
      </span>

      <div className="relative w-24 h-24 sm:w-28 sm:h-28 mb-4">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            stroke="rgba(148, 163, 184, 0.12)"
            strokeWidth="6.5"
          />
          <motion.circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            stroke={skill.stroke}
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeDasharray={CIRC}
            initial={{ strokeDashoffset: CIRC }}
            whileInView={{
              strokeDashoffset: CIRC - (CIRC * skill.level) / 100,
            }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.25, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
            style={{
              filter: `drop-shadow(0 0 8px ${skill.glow})`,
            }}
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center text-2xl sm:text-3xl transition-transform duration-300 group-hover:scale-110">
          {skill.icon}
        </div>
      </div>

      <h4 className="font-display font-bold text-sm sm:text-base text-ink">
        {skill.name}
      </h4>

      <div className="mt-2 inline-flex items-center gap-2">
        <span className="font-mono text-xs font-semibold text-primary-light">
          {skill.level}%
        </span>
        <span className="text-white/20">•</span>
        <span className="text-xs text-ink-muted">{skill.tier}</span>
      </div>
    </SpotlightCard>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative py-24 sm:py-28 overflow-hidden text-ink"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeader
          eyebrow="My Expertise"
          title="Technical"
          highlight="Skills"
          description="I build modern web applications with the MERN stack while continuously leveling up in TypeScript, architecture, and developer tooling."
        />

        {/* Core Proficiency Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {technicalSkills.map((skill, index) => (
            <SkillDialCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>

        {/* Tools & Ecosystem Marquee Showcase Card */}
        <SpotlightCard
          className="mt-10 p-6 sm:p-9"
          spotlightColor="rgba(56, 189, 248, 0.14)"
          delay={0.18}
          hoverLift={false}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="eyebrow text-[11px] uppercase text-secondary font-semibold mb-2">
                Ecosystem
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                Tools &amp; <span className="text-gradient">Technologies</span>
              </h3>
            </div>
            <p className="text-sm text-ink-muted max-w-md">
              Frameworks, databases, and workflow tools I rely on to ship clean,
              production-ready applications.
            </p>
          </div>

          <div className="marquee-fade space-y-4">
            {/* Row 1 */}
            <Marquee speed={38} gradient={false} pauseOnHover>
              {marqueeSkills.map((skill, index) => (
                <div key={`top-${index}`} className="mx-2.5">
                  <div className="rounded-2xl bg-white/[0.04] border border-white/[0.09] hover:border-primary/45 hover:bg-primary/10 px-5 py-3.5 flex items-center gap-3 transition-all duration-300">
                    <span className="text-xl">{skill.icon}</span>
                    <span className="text-sm font-medium text-ink whitespace-nowrap">
                      {skill.name}
                    </span>
                  </div>
                </div>
              ))}
            </Marquee>

            {/* Row 2 */}
            <Marquee speed={38} direction="right" gradient={false} pauseOnHover>
              {[...marqueeSkills].reverse().map((skill, index) => (
                <div key={`bottom-${index}`} className="mx-2.5">
                  <div className="rounded-2xl bg-white/[0.04] border border-white/[0.09] hover:border-secondary/45 hover:bg-secondary/10 px-5 py-3.5 flex items-center gap-3 transition-all duration-300">
                    <span className="text-xl">{skill.icon}</span>
                    <span className="text-sm font-medium text-ink whitespace-nowrap">
                      {skill.name}
                    </span>
                  </div>
                </div>
              ))}
            </Marquee>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
