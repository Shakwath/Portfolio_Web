import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
<<<<<<< HEAD
import { ArrowDown } from "lucide-react";

const PROFILE_IMAGE = "https://i.ibb.co.com/gbmLzn75/profile.jpg";
=======
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2

export default function Hero() {
  return (
    <section
      id="home"
<<<<<<< HEAD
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
=======
      className="relative min-h-screen flex items-center justify-center overflow-hidden
      bg-[#0a0a0f] text-white pt-16"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-72 h-72 bg-blue-500/20 rounded-full blur-3xl top-10 left-10 animate-pulse"></div>
        <div className="absolute w-72 h-72 bg-purple-500/20 rounded-full blur-3xl bottom-10 right-10 animate-pulse"></div>
        <div className="absolute w-72 h-72 bg-pink-500/20 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-20 grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Small Intro */}
         <motion.p
        className="text-white/80 text-lg mb-3 tracking-widest uppercase 
        bg-white/10 backdrop-blur-md inline-block px-4 py-2 rounded-lg shadow-md"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Welcome to My Portfolio
      </motion.p>
          {/* Main Heading */}
         <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-5 text-white">
          Hi, I'm{" "}
          <span className="text-gray-300">
            MD Shakwath
          </span>
        </h1>
          {/* Dynamic Typing */}
          <div className="text-2xl sm:text-3xl font-semibold mb-6 text-gray-300">
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
            <TypeAnimation
              sequence={[
                "Frontend Developer",
                2000,
<<<<<<< HEAD
                "MERN Stack Engineer",
                2000,
                "Creative Coder",
=======
            
                "Creative Coder ",
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </div>

<<<<<<< HEAD
          <p className="text-ink-muted text-lg max-w-xl mb-9 leading-relaxed">
            I build modern, fast, and user-friendly web experiences using
            React, Tailwind CSS, Three.js and the MERN stack — blending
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
              href="/resume.pdf"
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
=======
          {/* Description */}
          <p className="text-gray-400 text-lg max-w-xl mb-8 leading-relaxed">
            I create modern, fast, and user-friendly websites using React,
            Tailwind CSS, Firebase, and the latest technologies. Passionate
            about design + development.
          </p>

          {/* Buttons */}
          
          <div className="flex flex-wrap gap-4 mb-8">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="px-7 py-3 rounded-xl 
            bg-white/10 backdrop-blur-md border border-white/20 
            text-white font-semibold shadow-lg 
            hover:border-white transition"
          >
            View Projects
          </motion.a>

          <motion.a
            href="/resume.pdf"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="px-7 py-3 rounded-xl 
            bg-white/10 backdrop-blur-md border border-white/20 
            text-white font-semibold shadow-lg 
            hover:border-white transition 
            flex items-center gap-2"
          >
            <FaDownload />
            Resume
          </motion.a>
</div>

          {/* Social Links */}
          <div className="flex gap-5 text-2xl">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gray-400 transition"
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
<<<<<<< HEAD
              className="w-11 h-11 flex items-center justify-center rounded-2xl glass text-ink text-xl hover:text-secondary hover:border-secondary/40 transition"
=======
              className="hover:text-blue-600 transition"
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
            >
              <FaLinkedin />
            </a>
          </div>
        </motion.div>

<<<<<<< HEAD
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
=======
        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2 }}
          className="flex justify-center"
        >
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="relative"
          >
            {/* Glow Ring */}
            <div className="absolute -inset-5 rounded-full bg-blue-500/30 blur-3xl opacity-50 animate-pulse"></div>

            {/* Profile */}
            <img
              src="https://i.ibb.co.com/gbmLzn75/profile.jpg"
              alt="Profile"
              className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full object-cover border-4 border-white/20 shadow-2xl"
            />

            
           <div className="absolute bottom-5 -left-10 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-xl border border-white/30 shadow-lg font-semibold flex items-center gap-2">
  
            {/* Active Dot */}
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            Available for Work
          </div>
            
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
