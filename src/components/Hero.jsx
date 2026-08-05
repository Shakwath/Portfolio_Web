import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaDownload,
} from "react-icons/fa";
import { ArrowRight, ArrowDown } from "lucide-react";

const PROFILE_IMAGE = "https://i.ibb.co.com/gbmLzn75/profile.jpg";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16 text-ink"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-20 bg-grid" />
      <div className="absolute inset-0 -z-20 bg-base-bg/40" />

      <div className="absolute inset-0 -z-20 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[450px] h-[450px] rounded-full bg-primary/15 blur-[150px]" />
        <div className="absolute -bottom-32 -right-32 w-[450px] h-[450px] rounded-full bg-secondary/15 blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center w-full">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          className="order-2 lg:order-1"
        >

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            Turning Ideas Into
            <br />
            <span className="text-gradient">
              Scalable Applications.
            </span>
          </h1>

          <p className="max-w-xl mt-8 text-lg leading-8 text-ink-muted">
            I design and develop responsive web applications using modern
            technologies. Explore my projects and skills to see how I
            transform ideas into reliable, scalable, and user-friendly
            digital solutions.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: .95 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-primary to-secondary text-base-bg font-semibold shadow-lg"
            >
              Explore Projects
              <ArrowRight size={18} />
            </motion.a>

            <motion.a
              href="/Md_Shakwath_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: .95 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl glass border border-white/10 hover:border-primary/30 transition-all"
            >
              <FaDownload />
              Download Resume
            </motion.a>
          </div>
        </motion.div>
                {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="order-1 lg:order-2 flex justify-center"
        >
          <div className="relative">
            {/* Soft Glow */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-80 h-80 rounded-full bg-primary/15 blur-[90px]" />
            </div>

            {/* Decorative Ring */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[340px] h-[340px] rounded-full border border-primary/15"></div>
            </div>

            {/* Floating Image */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative"
            >
              <div className="p-[4px] rounded-full bg-gradient-to-br from-primary via-secondary to-primary shadow-2xl">
                <div className="rounded-full bg-base-bg p-2">
                  <img
                    src={PROFILE_IMAGE}
                    alt="MD Shakwath"
                    className="w-72 h-72 md:w-80 md:h-80 rounded-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down */}
      <motion.a
        href="#about"
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ink-muted hover:text-primary transition-colors"
      >
        <span className="text-[11px] uppercase tracking-[0.3em]">
          Scroll
        </span>

        <div className="w-10 h-10 rounded-full glass flex items-center justify-center border border-white/10">
          <ArrowDown size={18} />
        </div>
      </motion.a>
    </section>
  );
}