import React from "react";
import { motion } from "framer-motion";
import Marquee from "react-fast-marquee";

import { FaCss3Alt } from "react-icons/fa";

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
const RADIUS = 42;
const CIRC = 2 * Math.PI * RADIUS;

function SkillDial({ skill, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.45,
        delay: index * 0.08,
      }}
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
      className="glass-card relative rounded-3xl p-6 flex flex-col items-center text-center overflow-hidden group"
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-primary/10 to-secondary/10" />

      <div className="relative w-28 h-28 mb-5">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full -rotate-90"
        >
          <circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            stroke="rgba(255,255,255,.08)"
            strokeWidth="7"
          />

          <motion.circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            stroke={skill.stroke}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={CIRC}
            initial={{
              strokeDashoffset: CIRC,
            }}
            whileInView={{
              strokeDashoffset:
                CIRC - (CIRC * skill.level) / 100,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1.3,
              ease: "easeOut",
            }}
            style={{
              filter: `drop-shadow(0 0 8px ${skill.glow})`,
            }}
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center text-3xl">
          {skill.icon}
        </div>
      </div>

      <h4 className="font-semibold text-ink">
        {skill.name}
      </h4>

      <p className="text-sm mt-1 text-ink-muted">
        {skill.level}%
      </p>
    </motion.div>
  );
}

export default function Skills() {
  const technicalSkills = [
  {
    name: "HTML",
    level: 98,
    stroke: "#F97316",
    glow: "rgba(249,115,22,.6)",
    icon: <SiHtml5 className="text-orange-500" />,
  },
  {
    name: "JavaScript",
    level: 90,
    stroke: "#EAB308",
    glow: "rgba(234,179,8,.6)",
    icon: <SiJavascript className="text-yellow-400" />,
  },
  {
    name: "React",
    level: 85,
    stroke: "#22D3EE",
    glow: "rgba(34,211,238,.6)",
    icon: <SiReact className="text-cyan-400" />,
  },
  {
    name: "Node.js",
    level: 85,
    stroke: "#10B981",
    glow: "rgba(16,185,129,.6)",
    icon: <SiNodedotjs className="text-green-500" />,
  },
  {
    name: "Express.js",
    level: 80,
    stroke: "#F8FAFC",
    glow: "rgba(248,250,252,.4)",
    icon: <SiExpress className="text-ink" />,
  },
  {
    name: "MongoDB",
    level: 80,
    stroke: "#10B981",
    glow: "rgba(16,185,129,.6)",
    icon: <SiMongodb className="text-green-500" />,
  },
];

  const marqueeSkills = [
    { name: "React", icon: <SiReact /> },
    { name: "Next.js", icon: <SiNextdotjs /> },
    { name: "JavaScript", icon: <SiJavascript /> },
    { name: "TypeScript", icon: <SiTypescript /> },
    { name: "Node.js", icon: <SiNodedotjs /> },
    { name: "Express.js", icon: <SiExpress /> },
    { name: "MongoDB", icon: <SiMongodb /> },
    { name: "Firebase", icon: <SiFirebase /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss /> },
    { name: "Git", icon: <SiGit /> },
    { name: "GitHub", icon: <SiGithub /> },
    { name: "Postman", icon: <SiPostman /> },
    { name: "Docker", icon: <SiDocker /> },
  ];
    return (
    <section
      id="skills"
      className="relative py-24 sm:py-28 overflow-hidden text-ink"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-base-bg/55" />
        <div className="absolute top-10 left-10 w-[320px] h-[320px] rounded-full bg-primary/10 blur-[140px]" />
        <div className="absolute bottom-10 right-10 w-[320px] h-[320px] rounded-full bg-secondary/10 blur-[140px]" />
        <div className="absolute inset-0 bg-grid" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="eyebrow text-secondary text-xs sm:text-sm mb-3">
            MY EXPERTISE
          </p>

          <h2 className="font-display text-4xl md:text-6xl font-bold">
            Technical
            <span className="text-gradient"> Skills</span>
          </h2>

          <div className="w-24 h-1 rounded-full mx-auto mt-6 bg-gradient-to-r from-primary to-secondary" />

          <p className="max-w-2xl mx-auto mt-6 text-ink-muted leading-7">
            I enjoy building modern web applications using the MERN stack
            and continuously expanding my knowledge with new technologies,
            tools, and development best practices.
          </p>
        </motion.div>

        {/* Technical Skills */}
       <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
  {technicalSkills.map((skill, index) => (
    <SkillDial
      key={skill.name}
      skill={skill}
      index={index}
    />
  ))}
</div>

        {/* Tech Stack Marquee Title */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-8 mt-4"
        >
          <h3 className="text-2xl font-display font-bold">
            Tools &
            <span className="text-gradient"> Technologies</span>
          </h3>

          <p className="text-ink-muted mt-3">
            Technologies and tools I use to build modern web applications.
          </p>
        </motion.div>
                {/* Marquee Row 1 */}
        <Marquee
          speed={45}
          gradient={false}
          pauseOnHover
          className="mb-6"
        >
          {marqueeSkills.map((skill, index) => (
            <motion.div
              key={`top-${index}`}
              whileHover={{
                y: -5,
                scale: 1.05,
              }}
              className="mx-3"
            >
              <div className="glass-card rounded-2xl px-6 py-4 flex items-center gap-3 border border-white/10 hover:border-primary/40 transition-all duration-300">
                <span className="text-2xl text-primary">
                  {skill.icon}
                </span>

                <span className="font-medium whitespace-nowrap">
                  {skill.name}
                </span>
              </div>
            </motion.div>
          ))}
        </Marquee>

        {/* Marquee Row 2 */}
        <Marquee
          speed={45}
          direction="right"
          gradient={false}
          pauseOnHover
        >
          {[...marqueeSkills].reverse().map((skill, index) => (
            <motion.div
              key={`bottom-${index}`}
              whileHover={{
                y: -5,
                scale: 1.05,
              }}
              className="mx-3"
            >
              <div className="glass-card rounded-2xl px-6 py-4 flex items-center gap-3 border border-white/10 hover:border-secondary/40 transition-all duration-300">
                <span className="text-2xl text-secondary">
                  {skill.icon}
                </span>

                <span className="font-medium whitespace-nowrap">
                  {skill.name}
                </span>
              </div>
            </motion.div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}