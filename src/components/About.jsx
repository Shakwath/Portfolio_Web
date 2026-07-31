import React from "react";
import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaGraduationCap,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";
import { SiMongodb, SiExpress } from "react-icons/si";

export default function About() {
  const stats = [
    { label: "Experience", value: "2+ Years" },
    { label: "Projects", value: "15+ Completed" },
    { label: "Tech Stack", value: "MERN Stack" },
  ];

  const education = [
    {
      title: "International Islamic University Chittagong",
      sub: "BSc in CSE (2023 - 2027)",
    },
    {
      title: "Chittagong Govt City College",
      sub: "2020 - 2021",
    },
    {
      title: "Haji Mohammad Mohsin Govt High School",
      sub: "2015 - 2019",
    },
  ];

  const techIcons = [
    { icon: <FaReact />, color: "text-secondary" },
    { icon: <FaNodeJs />, color: "text-primary" },
    { icon: <SiMongodb />, color: "text-primary" },
    { icon: <SiExpress />, color: "text-ink" },
  ];

  return (
    <section
      id="about"
      className="relative py-24 sm:py-28 overflow-hidden text-ink"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-base-bg/55" />
        <div className="absolute top-10 left-10 w-[320px] h-[320px] bg-primary/10 blur-[140px] rounded-full" />
        <div className="absolute bottom-10 right-10 w-[320px] h-[320px] bg-secondary/10 blur-[140px] rounded-full" />
        <div className="absolute inset-0 bg-grid" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* SECTION TITLE */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="eyebrow text-secondary text-xs sm:text-sm mb-3">
            MY JOURNEY
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight">
            Experience &<span className="text-gradient"> Education</span>
          </h2>
          <div className="w-24 h-1 mx-auto mt-6 rounded-full bg-gradient-to-r from-primary to-secondary" />
        </motion.div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
          {stats.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.4, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="glass-card relative overflow-hidden rounded-3xl p-7 text-center"
            >
              <h3 className="relative text-3xl font-bold text-ink font-display">
                {item.value}
              </h3>
              <p className="relative text-ink-muted mt-2 text-sm tracking-wide">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* MAIN GRID */}
        <div className="grid lg:grid-cols-2 gap-10">
          {/* EXPERIENCE CARD */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="glass-card relative overflow-hidden rounded-3xl p-8"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary text-xl">
                <FaBriefcase />
              </div>
              <h3 className="text-2xl font-bold text-primary font-display">
                Experience
              </h3>
            </div>

            <div className="relative border-l border-white/10 pl-6">
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-primary shadow-[0_0_20px_rgba(16,185,129,0.8)]"
              />

              <h4 className="text-xl font-semibold text-ink">
                Full Stack Web Developer
              </h4>
              <p className="text-primary text-sm mt-1">2025 - Present</p>
              <p className="mt-4 text-ink-muted leading-relaxed text-sm">
                Building scalable and responsive full-stack web applications
                using React, Node.js, Express, and MongoDB with modern
                UI/UX and optimized performance.
              </p>

              <div className="flex items-center gap-4 mt-6 text-2xl">
                {techIcons.map((t, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.2, rotate: 8 }}
                    className={`w-12 h-12 rounded-2xl glass flex items-center justify-center ${t.color}`}
                  >
                    {t.icon}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* EDUCATION */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="glass-card relative overflow-hidden rounded-3xl p-8"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-secondary/10 border border-secondary/25 flex items-center justify-center text-secondary text-xl">
                <FaGraduationCap />
              </div>
              <h3 className="text-2xl font-bold text-secondary font-display">
                Education
              </h3>
            </div>

            <div className="space-y-5">
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  viewport={{ once: true }}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-secondary/30"
                >
                  <h4 className="text-lg font-semibold text-ink">
                    {edu.title}
                  </h4>
                  <p className="text-sm text-ink-muted mt-2">{edu.sub}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
