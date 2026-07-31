import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
} from "react-icons/si";

const RADIUS = 42;
const CIRC = 2 * Math.PI * RADIUS;

function SkillDial({ skill, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="glass-card relative rounded-3xl p-6 flex flex-col items-center text-center overflow-hidden group"
    >
      {/* Hover glow sweep */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-primary/10 to-secondary/10" />

      <div className="relative w-28 h-28 mb-4">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle
            cx="50"
            cy="50"
            r={RADIUS}
            fill="none"
            stroke="rgba(248,250,252,0.08)"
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
            initial={{ strokeDashoffset: CIRC }}
            whileInView={{ strokeDashoffset: CIRC - (CIRC * skill.level) / 100 }}
            transition={{ duration: 1.4, ease: "easeOut", delay: index * 0.1 }}
            viewport={{ once: true }}
            style={{ filter: `drop-shadow(0 0 6px ${skill.glow})` }}
          />
        </svg>

        <motion.div
          animate={hovered ? { scale: 1.15, rotate: 8 } : { scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="absolute inset-0 flex items-center justify-center text-3xl"
        >
          {skill.icon}
        </motion.div>
      </div>

      <h4 className="font-semibold text-ink">{skill.name}</h4>
      <span className="text-sm text-ink-muted mt-1 font-mono">{skill.level}%</span>
    </motion.div>
  );
}

export default function Skills() {
  const technicalSkills = [
    { name: "HTML", level: 98, stroke: "#F59E0B", glow: "rgba(245,158,11,0.6)", icon: <SiHtml5 className="text-accent" /> },
    { name: "JavaScript", level: 90, stroke: "#F59E0B", glow: "rgba(245,158,11,0.6)", icon: <SiJavascript className="text-accent" /> },
    { name: "React", level: 85, stroke: "#22D3EE", glow: "rgba(34,211,238,0.6)", icon: <SiReact className="text-secondary" /> },
    { name: "Node.js", level: 85, stroke: "#10B981", glow: "rgba(16,185,129,0.6)", icon: <SiNodedotjs className="text-primary" /> },
    { name: "Express.js", level: 80, stroke: "#F8FAFC", glow: "rgba(248,250,252,0.4)", icon: <SiExpress className="text-ink" /> },
    { name: "MongoDB", level: 80, stroke: "#10B981", glow: "rgba(16,185,129,0.6)", icon: <SiMongodb className="text-primary" /> },
  ];

  const professionalSkills = [
    { title: "Teamwork", desc: "Collaborating effectively with teams.", icon: "👥" },
    { title: "Communication", desc: "Clear articulation and listening skills.", icon: "💬" },
    { title: "Time Management", desc: "Efficiently prioritizing tasks.", icon: "⏰" },
    { title: "Problem Solving", desc: "Analyzing and solving issues creatively.", icon: "🧠" },
  ];

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-28 overflow-hidden text-ink"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-base-bg/55" />
        <div className="absolute top-10 left-10 w-[320px] h-[320px] bg-primary/10 blur-[140px] rounded-full" />
        <div className="absolute bottom-10 right-10 w-[320px] h-[320px] bg-secondary/10 blur-[140px] rounded-full" />
        <div className="absolute inset-0 bg-grid" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="eyebrow text-secondary text-xs sm:text-sm mb-3">
            EXPERTISE
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight">
            My<span className="text-gradient"> Skills</span>
          </h2>
          <div className="w-24 h-1 rounded-full mx-auto mt-6 bg-gradient-to-r from-primary to-secondary" />
        </motion.div>

        {/* TECHNICAL SKILLS — animated dials */}
        <div className="mb-14">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xl font-bold text-primary font-display mb-6"
          >
            Technical Skills
          </motion.h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {technicalSkills.map((skill, i) => (
              <SkillDial key={skill.name} skill={skill} index={i} />
            ))}
          </div>
        </div>

        {/* PROFESSIONAL SKILLS — animated flip cards */}
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xl font-bold text-secondary font-display mb-6"
          >
            Professional Skills
          </motion.h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {professionalSkills.map((skill, index) => (
              <FlipCard key={index} skill={skill} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FlipCard({ skill, index }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      onHoverStart={() => setFlipped(true)}
      onHoverEnd={() => setFlipped(false)}
      className="relative h-44 [perspective:1000px] cursor-pointer"
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="relative w-full h-full [transform-style:preserve-3d]"
      >
        {/* FRONT */}
        <div className="absolute inset-0 glass-card rounded-3xl p-6 flex flex-col items-center justify-center [backface-visibility:hidden]">
          <span className="text-4xl mb-3">{skill.icon}</span>
          <h4 className="text-lg font-semibold text-ink">{skill.title}</h4>
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 rounded-3xl p-6 flex items-center justify-center text-center bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/10 [backface-visibility:hidden]"
          style={{ transform: "rotateY(180deg)" }}
        >
          <p className="text-sm text-ink leading-relaxed">{skill.desc}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
