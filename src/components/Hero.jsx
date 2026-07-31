import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { ArrowDown } from "lucide-react";

const PROFILE_IMAGE = "https://i.ibb.co.com/gbmLzn75/profile.jpg";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden text-ink pt-24 pb-16"
    >
      {/* Ambient glow + grid backdrop (three.js globe sits behind this, fixed) */}
      <div className="absolute inset-0 -z-20 bg-grid" />
      <div className="absolute inset-0 -z-20 bg-base-bg/35" />
      <div className="absolute inset-0 -z-20">
        <div className="absolute w-[420px] h-[420px] bg-primary/15 rounded-full blur-[140px] top-0 left-0 animate-glow-pulse" />
        <div className="absolute w-[420px] h-[420px] bg-secondary/15 rounded-full blur-[140px] bottom-0 right-0 animate-glow-pulse" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-base-bg" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 grid lg:grid-cols-2 gap-16 items-center w-full">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <motion.p
            className="eyebrow text-secondary text-xs sm:text-sm mb-5 inline-flex items-center gap-2 glass px-4 py-2 rounded-full"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            WELCOME TO MY PORTFOLIO
          </motion.p>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6">
            Hi, I'm{" "}
            <span className="text-gradient">MD Shakwath</span>
          </h1>

          <div className="text-xl sm:text-2xl font-medium mb-6 text-ink-muted font-display h-9">
            <TypeAnimation
              sequence={[
                "Frontend Developer",
                2000,
                "MERN Stack Engineer",
                2000,
                "Creative Coder",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="text-ink-muted text-lg max-w-xl mb-9 leading-relaxed">
            I build modern, fast, and user-friendly web experiences using
            React, Tailwind CSS, Three.js and the MERN stack blending
            clean engineering with expressive interface design.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-primary to-secondary text-base-bg font-semibold shadow-glow-primary transition"
            >
              View Projects
            </motion.a>

            <motion.a
            href="/public/Md_Shakwath_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="px-7 py-3.5 rounded-2xl glass text-ink font-semibold flex items-center gap-2 hover:border-primary/40 transition"
          >
            <FaDownload />
            Resume
          </motion.a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Shakwath"
              target="_blank"
              rel="noreferrer"
              className="w-11 h-11 flex items-center justify-center rounded-2xl glass text-ink text-xl hover:text-primary hover:border-primary/40 transition"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="w-11 h-11 flex items-center justify-center rounded-2xl glass text-ink text-xl hover:text-secondary hover:border-secondary/40 transition"
            >
              <FaLinkedin />
            </a>
          </div>
        </motion.div>

        {/* RIGHT: PROFILE PICTURE */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="relative flex justify-center items-center h-[420px] sm:h-[520px]"
        >
          {/* Rotating dashed ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
            className="absolute w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] rounded-full border border-dashed border-secondary/30"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
            className="absolute w-[340px] h-[340px] sm:w-[430px] sm:h-[430px] rounded-full border border-dashed border-primary/20"
          />

          {/* Glow behind picture */}
          <div className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-primary/25 blur-[100px]" />

          <motion.div
            animate={{ y: [0, -18, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="relative"
          >
            {/* Gradient ring frame */}
            <div className="p-[3px] rounded-full bg-gradient-to-br from-primary via-secondary to-accent shadow-glow-primary">
              <div className="rounded-full p-2 bg-base-bg">
                <img
                  src={PROFILE_IMAGE}
                  alt="Md Shakwath — profile"
                  className="w-64 h-64 sm:w-80 sm:h-80 rounded-full object-cover"
                />
              </div>
            </div>

            {/* Floating status chip */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -bottom-2 -left-6 sm:-left-10 glass-strong text-ink px-4 py-2.5 rounded-2xl shadow-glass font-medium flex items-center gap-2 text-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
              </span>
              Available for Work
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5 }}
              className="absolute -top-4 -right-4 sm:-right-8 glass px-3 py-2 rounded-xl text-xs text-secondary eyebrow"
            >
              React 
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-ink-muted hover:text-primary transition"
        aria-label="Scroll to About"
      >
        <ArrowDown size={22} />
      </motion.a>
    </section>
  );
}
