import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import {
  ArrowRight,
  ArrowDown,
  MapPin,
  Code2,
  Mail,
} from "lucide-react";

const PROFILE_IMAGE = "https://i.ibb.co.com/gbmLzn75/profile.jpg";

const quickStats = [
  { value: "MERN", label: "Core Full-Stack" },
  { value: "13+", label: "Modern Tools" },
  { value: "5.00", label: "HSC & SSC GPA" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-28 pb-16 text-ink"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 lg:order-1 lg:col-span-7"
          >
            {/* Availability Status Pill */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-base-surface/80 px-4 py-1.5 text-xs sm:text-sm font-medium text-ink-muted backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success" />
                </span>
                Available for Full-Stack Roles &amp; Freelance
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-extrabold leading-[1.08] tracking-tight text-ink"
            >
              Turning Ideas Into
              <br />
              <span className="text-gradient">Scalable Applications.</span>
            </motion.h1>

            {/* Animated Role Terminal Strip */}
            <motion.div
              variants={itemVariants}
              className="mt-6 inline-flex items-center gap-2.5 rounded-xl border border-primary/25 bg-primary/[0.08] px-4 py-2 font-mono text-xs sm:text-sm text-primary-light"
            >
              <span className="text-secondary font-bold">&gt;_</span>
              <TypeAnimation
                sequence={[
                  "Full Stack MERN Developer",
                  2200,
                  "React & Node.js Engineer",
                  2200,
                  "CSE Student at IIUC",
                  2200,
                  "Modern UI & API Architect",
                  2200,
                ]}
                speed={52}
                repeat={Infinity}
                wrapper="span"
                className="font-medium text-ink"
              />
            </motion.div>

            {/* Bio Summary */}
            <motion.p
              variants={itemVariants}
              className="max-w-xl mt-6 text-base sm:text-lg leading-relaxed text-ink-muted"
            >
              I&apos;m <strong className="text-ink font-semibold">Md Shakwath</strong>,
              a Computer Science student and Full Stack Developer crafting fast,
              responsive, and user-centered web applications with clean architecture.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4 mt-8"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="btn-shimmer inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-primary via-primary to-secondary text-white font-semibold shadow-glow-primary transition-all"
              >
                Explore Projects
                <ArrowRight size={18} />
              </motion.a>

              <motion.a
                href="/Md_Shakwath_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl modern-card text-ink font-medium hover:border-primary/40"
              >
                <FaDownload className="text-primary-light text-sm" />
                Download Resume
              </motion.a>
            </motion.div>

            {/* Social Strip & Quick Stats */}
            <motion.div
              variants={itemVariants}
              className="mt-10 pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-6 max-w-xl"
            >
              <div className="grid grid-cols-3 gap-5">
                {quickStats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-xl sm:text-2xl font-bold text-ink">
                      {stat.value}
                    </p>
                    <p className="text-xs text-ink-muted mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                {[
                  {
                    icon: <FaGithub size={18} />,
                    href: "https://github.com/Shakwath",
                    label: "GitHub",
                  },
                  {
                    icon: <FaLinkedin size={18} />,
                    href: "https://www.linkedin.com/in/mohammad-shakawath/",
                    label: "LinkedIn",
                  },
                  {
                    icon: <Mail size={18} />,
                    href: "mailto:shakawathhossain0@gmail.com",
                    label: "Email",
                  },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.label === "Email" ? undefined : "_blank"}
                    rel="noreferrer"
                    aria-label={social.label}
                    whileHover={{ y: -3, scale: 1.06 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-ink-muted hover:text-ink hover:border-primary/45 hover:bg-primary/10 transition-colors"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT PROFILE SHOWCASE CARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[380px]">
              {/* Ambient Glow */}
              <div className="absolute -inset-6 rounded-full bg-gradient-to-tr from-primary/25 via-secondary/20 to-accent/20 blur-3xl opacity-75 animate-glow-pulse" />

              {/* Main Modern Profile Card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative modern-card rounded-[28px] p-4 border border-white/[0.14]"
              >
                {/* Top Card Header Bar */}
                <div className="flex items-center justify-between px-2 pb-3.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono text-[11px] text-ink-muted">
                    shakwath.dev
                  </span>
                </div>

                {/* Portrait Frame */}
                <div className="relative rounded-2xl overflow-hidden bg-base-surface aspect-[4/4.2] group">
                  <img
                    src={PROFILE_IMAGE}
                    alt="Md Shakwath"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-base-bg/90 via-base-bg/15 to-transparent" />

                  {/* Overlaid Identity Footer inside Portrait */}
                  <div className="absolute bottom-3 left-3 right-3 rounded-xl glass-strong px-3.5 py-2.5 flex items-center justify-between">
                    <div>
                      <p className="font-display text-sm font-bold text-ink">
                        Md Shakwath
                      </p>
                      <p className="text-[11px] text-ink-muted flex items-center gap-1 mt-0.5">
                        <MapPin size={11} className="text-secondary" />
                        Chittagong, Bangladesh
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-primary/20 border border-primary/35 font-mono text-[11px] font-medium text-primary-light">
                      CSE &apos;27
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Floating Micro-Badge Top-Left */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-2.5 absolute -left-8 top-14 rounded-2xl glass-strong px-4 py-2.5 shadow-card border border-white/15"
              >
                <div className="w-8 h-8 rounded-xl bg-primary/20 flex items-center justify-center text-primary-light">
                  <Code2 size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-ink">Full Stack</p>
                  <p className="text-[11px] text-ink-muted">React • Node</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 7, 0] }}
        transition={{
          opacity: { delay: 0.8, duration: 0.5 },
          y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-ink-faint hover:text-primary-light transition-colors"
      >
        <span className="eyebrow text-[10px] uppercase">Scroll</span>
        <span className="w-8 h-8 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center">
          <ArrowDown size={15} />
        </span>
      </motion.a>
    </section>
  );
}
