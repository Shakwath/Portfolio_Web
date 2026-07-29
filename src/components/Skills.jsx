<<<<<<< HEAD
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
=======
import React from "react";
import { motion } from "framer-motion";
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2

import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
} from "react-icons/si";

<<<<<<< HEAD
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
=======
export default function Skills() {
  const technicalSkills = [
    {
      name: "HTML",
      level: 98,
      color: "from-orange-500 to-orange-300",
      icon: <SiHtml5 className="text-orange-500" />,
    },
    {
      name: "JavaScript",
      level: 90,
      color: "from-yellow-400 to-yellow-200",
      icon: <SiJavascript className="text-yellow-400" />,
    },
    {
      name: "React",
      level: 85,
      color: "from-cyan-400 to-sky-300",
      icon: <SiReact className="text-sky-400" />,
    },
    {
      name: "Node.js",
      level: 85,
      color: "from-green-500 to-green-300",
      icon: <SiNodedotjs className="text-green-500" />,
    },
    {
      name: "Express.js",
      level: 80,
      color: "from-gray-300 to-gray-100",
      icon: <SiExpress className="text-gray-300" />,
    },
    {
      name: "MongoDB",
      level: 80,
      color: "from-green-400 to-emerald-300",
      icon: <SiMongodb className="text-green-400" />,
    },
  ];

  const professionalSkills = [
    {
      title: "Teamwork",
      desc: "Collaborating effectively with teams.",
      icon: "👥",
    },
    {
      title: "Communication",
      desc: "Clear articulation and listening skills.",
      icon: "💬",
    },
    {
      title: "Time Management",
      desc: "Efficiently prioritizing tasks.",
      icon: "⏰",
    },
    {
      title: "Problem Solving",
      desc: "Analyzing and solving issues creatively.",
      icon: "🧠",
    },
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
  ];

  return (
    <section
      id="skills"
<<<<<<< HEAD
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
=======
      className="relative py-24 overflow-hidden bg-[#0a0a0f] text-white"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-10 left-10 w-[320px] h-[320px] bg-cyan-500/10 blur-[140px] rounded-full" />

        <div className="absolute bottom-10 right-10 w-[320px] h-[320px] bg-purple-500/10 blur-[140px] rounded-full" />

        {/* Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
<<<<<<< HEAD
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
=======
          <p className="text-cyan-400 uppercase tracking-[6px] text-sm mb-3">
            Expertise
          </p>

          <h2 className="text-4xl md:text-6xl font-black leading-tight">
            My
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              {" "}
              Skills
            </span>
          </h2>

          <div className="w-28 h-1 rounded-full mx-auto mt-6 bg-gradient-to-r from-cyan-400 to-purple-500" />
        </motion.div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* TECHNICAL SKILLS */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="
            rounded-[32px]
            border border-white/10
            bg-white/5 backdrop-blur-2xl
            p-8
            "
          >
            <h3 className="text-2xl font-bold mb-10 text-cyan-300">
              Technical Skills
            </h3>

            <div className="space-y-8">
              {technicalSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: index * 0.12,
                  }}
                  viewport={{ once: true }}
                  className="group"
                >
                  {/* TOP */}
                  <div className="flex items-center gap-4 mb-3">
                    <motion.div
                      whileHover={{
                        rotate: 10,
                        scale: 1.15,
                      }}
                      className="
                      w-12 h-12 rounded-2xl
                      bg-white/5 border border-white/10
                      flex items-center justify-center
                      text-2xl backdrop-blur-xl
                      "
                    >
                      {skill.icon}
                    </motion.div>

                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <h4 className="font-medium text-white">
                          {skill.name}
                        </h4>

                        <span className="text-sm text-gray-400">
                          {skill.level}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* PROGRESS BAR */}
                  <div className="relative w-full h-3 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{
                        width: `${skill.level}%`,
                      }}
                      transition={{
                        duration: 1.4,
                        ease: "easeOut",
                      }}
                      viewport={{ once: true }}
                      className={`h-3 rounded-full bg-gradient-to-r ${skill.color} relative`}
                    >
                      {/* Glow */}
                      <div className="absolute inset-0 blur-md opacity-70 bg-white/40" />
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* PROFESSIONAL SKILLS */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="
            rounded-[32px]
            border border-white/10
            bg-white/5 backdrop-blur-2xl
            p-8
            "
          >
            <h3 className="text-2xl font-bold mb-10 text-purple-300">
              Professional Skills
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {professionalSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: index * 0.12,
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.03,
                  }}
                  viewport={{ once: true }}
                  className="
                  relative overflow-hidden
                  rounded-3xl
                  border border-white/10
                  bg-white/5 backdrop-blur-xl
                  p-6
                  group
                  "
                >
                  {/* Hover Glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-cyan-500/10 to-purple-500/10" />

                  {/* ICON */}
                  <motion.div
                    whileHover={{
                      rotate: 10,
                      scale: 1.1,
                    }}
                    className="
                    relative w-16 h-16 rounded-2xl
                    bg-white/10 border border-white/10
                    flex items-center justify-center
                    text-3xl mb-5
                    "
                  >
                    {skill.icon}
                  </motion.div>

                  {/* TITLE */}
                  <h4 className="relative text-lg font-semibold text-white">
                    {skill.title}
                  </h4>

                  {/* DESC */}
                  <p className="relative text-gray-400 text-sm mt-3 leading-relaxed">
                    {skill.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
        </div>
      </div>
    </section>
  );
<<<<<<< HEAD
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
=======
}
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
