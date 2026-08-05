import React from "react";
import { motion } from "framer-motion";
import {
  FaUserTie,
  FaGraduationCap,
  FaReact,
  FaNodeJs,
  FaCheckCircle,
} from "react-icons/fa";
import { SiMongodb, SiExpress, SiJavascript, SiTailwindcss } from "react-icons/si";

export default function About() {
  const education = [
    {
      title: "International Islamic University Chittagong",
      degree: "B.Sc. in Computer Science & Engineering",
      year: "2023 - Present",
    },
    {
      title: "Chittagong Govt. City College",
      degree: "Higher Secondary Certificate (HSC)",
      year: "2019 - 2020",
    },
    {
      title: "Haji Mohammad Mohsin Govt. High School",
      degree: "Secondary School Certificate (SSC)",
      year: "2015 - 2018",
    },
  ];


  const learning = [
    "Next.js",
    "TypeScript",
    "REST API Design",
    "System Design",
    "Docker",
    "Cloud Deployment",
  ];

  return (
    <section
      id="about"
      className="relative py-24 overflow-hidden text-ink"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-base-bg/60" />
        <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-primary/10 blur-[140px]" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-secondary/10 blur-[140px]" />
        <div className="absolute inset-0 bg-grid" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="uppercase tracking-[0.4em] text-xs text-secondary font-semibold">
            ABOUT
          </span>

          <h2 className="mt-4 text-4xl md:text-6xl font-bold font-display">
            Building
            <span className="text-gradient"> Digital Experiences</span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-ink-muted leading-8">
            Passionate Computer Science student dedicated to creating
            modern, scalable and user-friendly web applications with
            clean code, thoughtful design and continuous learning.
          </p>

          <div className="w-24 h-1 rounded-full bg-gradient-to-r from-primary to-secondary mx-auto mt-8"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
                    {/* ABOUT CARD */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8 lg:p-10 border border-white/10"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/20 flex items-center justify-center">
                <FaUserTie className="text-2xl text-primary" />
              </div>

              <div>
                <h3 className="text-2xl font-bold font-display text-ink">
                  About Me
                </h3>
                <p className="text-sm text-ink-muted">
                  Full Stack Developer • CSE Student
                </p>
              </div>
            </div>

            {/* Quote */}
            <div className="mb-8 rounded-2xl border border-primary/15 bg-primary/5 p-5">
              <p className="italic leading-7 text-ink-muted">
                “Building scalable web applications with clean code,
                creative thinking, and continuous learning.”
              </p>
            </div>

            {/* Who I Am */}
            <div>
              <h4 className="text-xl font-semibold text-ink mb-4">
                Who I Am
              </h4>

              <p className="text-ink-muted leading-8">
                I'm a Computer Science & Engineering student and Full Stack
                Web Developer passionate about building modern, responsive,
                and scalable web applications. I enjoy solving real-world
                problems through technology and continuously improving my
                skills in software development, system design, and modern
                web technologies.
              </p>
            </div>

            <hr className="border-white/10 my-8" />

            {/* Currently Learning */}
            <div>
              <h4 className="text-xl font-semibold text-ink mb-5">
                Currently Learning
              </h4>

              <div className="grid grid-cols-2 gap-3">
                {learning.map((item, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-base-200/40 px-4 py-3 transition-all duration-300 hover:border-secondary/30"
                  >
                    <FaCheckCircle className="text-primary text-sm" />

                    <span className="text-sm text-ink">
                      {item}
                    </span>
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
            className="glass-card rounded-3xl p-8 lg:p-10 border border-white/10"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-secondary/20 to-primary/20 border border-secondary/20 flex items-center justify-center">
                <FaGraduationCap className="text-2xl text-secondary" />
              </div>

              <div>
                <h3 className="text-2xl font-bold font-display text-ink">
                  Education
                </h3>
                <p className="text-sm text-ink-muted">
                  Academic Background
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl border border-white/10 bg-base-200/40 backdrop-blur-md p-6 hover:border-primary/30 hover:shadow-xl transition-all"
                >
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div>
                      <h4 className="text-lg font-semibold text-ink">
                        {item.title}
                      </h4>

                      <p className="text-ink-muted mt-2">
                        {item.degree}
                      </p>
                    </div>

                    <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium whitespace-nowrap">
                      {item.year}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-secondary/10 bg-secondary/5 p-5">
              <h4 className="font-semibold text-ink mb-2">
                Academic Goal
              </h4>

              <p className="text-sm leading-7 text-ink-muted">
                My academic journey has built a strong foundation in computer
                science, algorithms, software engineering, and modern web
                development. I continue to learn new technologies and apply
                them by building practical, real-world projects.
              </p>
            </div>
          </motion.div>
                  </div>
      </div>
    </section>
  );
}