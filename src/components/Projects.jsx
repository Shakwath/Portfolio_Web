import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  FaReact,
  FaNodeJs,
  FaVuejs,
  FaJs,
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

import {
  SiFirebase,
  SiMongodb,
  SiTailwindcss,
  SiExpress,
  SiTypescript,
  SiPrisma,
} from "react-icons/si";
const techIcons = {
  React: <FaReact className="text-secondary" />,
  "Node.js": <FaNodeJs className="text-primary" />,
  "Express.js": <SiExpress className="text-primary" />,
  MongoDB: <SiMongodb className="text-primary" />,
  Firebase: <SiFirebase className="text-accent" />,
  Vue: <FaVuejs className="text-primary-light" />,
  JavaScript: <FaJs className="text-accent" />,
  TypeScript: <SiTypescript className="text-secondary" />,
  Tailwind: <SiTailwindcss className="text-secondary" />,
  Prisma: <SiPrisma className="text-primary-light" />,
};

const projects = [
  {
    title: "CareerForge BD",
    description:
      "An AI-powered career assistant that analyzes CVs, evaluates ATS compatibility, identifies skill gaps, and provides personalized career roadmaps.",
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
    title: "Visa Navigation Site",
    description:
      "A modern visa management platform with authentication, application tracking, and responsive dashboard.",
    tech: ["React", "Node.js", "MongoDB", "Firebase"],
    image: "https://i.ibb.co.com/HT49QZBc/Screenshot-2025-09-12-010123.png",
    link: "https://visa-navigation-client.vercel.app/",
  },
  {
    title: "Gadget Haven",
    description:
      "Tech product showcase with advanced filtering, authentication, and modern shopping experience.",
    tech: ["Vue", "Firebase", "Tailwind"],
    image: "https://i.ibb.co.com/21780Mnk/Screenshot-2025-09-12-011402.png",
    link: "https://lively-sawine-2097e5.netlify.app/",
  },

];

export default function Projects() {
  const [active, setActive] = useState(null);

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-28 text-ink overflow-hidden"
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
            PORTFOLIO
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold leading-tight">
            Featured<span className="text-gradient"> Projects</span>
          </h2>
          <div className="w-24 h-1 rounded-full mx-auto mt-6 bg-gradient-to-r from-primary to-secondary" />
        </motion.div>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              viewport={{ once: true }}
              className="glass-card relative overflow-hidden rounded-3xl group"
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-56 object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-base-bg via-base-bg/20 to-transparent" />
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-4 right-4 px-3 py-1 rounded-full glass-strong text-xs text-secondary eyebrow"
                >
                  Featured
                </motion.div>
              </div>

              {/* CONTENT */}
              <div className="p-6 relative">
                <h3 className="text-2xl font-bold text-ink font-display">
                  {project.title}
                </h3>
                <p className="text-ink-muted text-sm leading-relaxed mt-3">
                  {project.description}
                </p>

                {/* TECH STACK */}
                <div className="flex flex-wrap gap-3 mt-5 text-2xl">
                  {project.tech.map((tech, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.2, rotate: 6 }}
                      className="w-11 h-11 rounded-2xl glass flex items-center justify-center"
                      title={tech}
                    >
                      {techIcons[tech]}
                    </motion.div>
                  ))}
                </div>

                {/* BUTTONS */}
                <div className="flex gap-3 mt-6">
                  <motion.a
                    whileTap={{ scale: 0.95 }}
                    whileHover={{ scale: 1.03 }}
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-primary to-secondary text-base-bg text-sm font-semibold shadow-glow-primary transition"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </motion.a>

                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    whileHover={{ scale: 1.03 }}
                    onClick={() => setActive(active === index ? null : index)}
                    className="px-5 py-2.5 rounded-2xl glass text-sm text-ink hover:border-secondary/30 transition"
                  >
                    {active === index ? "Close" : "Details"}
                  </motion.button>
                </div>

                {/* DETAILS */}
                <AnimatePresence>
                  {active === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <p className="text-sm text-ink-muted leading-relaxed">
                          This project focuses on modern UI/UX, responsive
                          design, authentication, optimized performance,
                          and scalable full-stack architecture.
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* VIEW ALL BUTTON */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            href="https://github.com/Shakwath?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 px-7 py-3.5 rounded-2xl glass text-ink hover:border-primary/40 transition"
          >
            <FaGithub className="text-xl" />
            View All Projects
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
