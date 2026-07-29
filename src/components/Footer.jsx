import React from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";
import { ArrowUp, Mail, MapPin } from "lucide-react";



const socials = [
  { icon: <FaGithub />, link: "https://github.com/Shakwath", label: "GitHub" },
  { icon: <FaTwitter />, link: "https://x.com", label: "Twitter" },
  { icon: <FaLinkedin />, link: "https://linkedin.com", label: "LinkedIn" },
  { icon: <FaInstagram />, link: "https://instagram.com", label: "Instagram" },
];

export default function Footer() {
  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden text-ink">
      {/* Animated gradient hairline on top */}
      <div className="relative h-px w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <motion.div
          className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-primary via-secondary to-accent"
          animate={{ x: ["-100%", "300%"] }}
          transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
        />
      </div>

      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-base-bg/70" />
        <div className="absolute w-[280px] h-[280px] bg-primary/10 blur-[120px] rounded-full top-0 left-10" />
        <div className="absolute w-[280px] h-[280px] bg-secondary/10 blur-[120px] rounded-full bottom-0 right-10" />
        <div className="absolute inset-0 bg-grid opacity-60" />
      </div>

      {/* CTA STRIP */}
      <div className="max-w-7xl mx-auto px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6 mb-16"
        >
          <div className="text-center md:text-left">
            <h3 className="font-display text-2xl sm:text-3xl font-bold">
              Got an idea? Let's <span className="text-gradient">build it</span>.
            </h3>
            <p className="text-ink-muted mt-2">
              Open to freelance work and full-time opportunities.
            </p>
          </div>

          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#contact");
            }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="shrink-0 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-primary to-secondary text-base-bg font-semibold shadow-glow-primary flex items-center gap-2"
          >
            <Mail size={18} />
            Say Hello
          </motion.a>
        </motion.div>
      </div>

      {/* MAIN GRID */}
      <div className="max-w-7xl mx-auto px-6 pb-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* BRAND */}
        <div>
          <span className="font-display text-xl font-bold text-ink">
            Md <span className="text-gradient">Shakwath</span>
          </span>
          <p className="text-ink-muted text-sm mt-3 leading-relaxed max-w-xs">
            Frontend developer crafting fast, modern, and immersive web
            experiences with React, Tailwind and Three.js.
          </p>
          <div className="flex items-center gap-2 text-ink-muted text-sm mt-4">
            <MapPin size={15} className="text-primary" />
            Chittagong, Bangladesh
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
         
        </div>

        {/* SERVICES / STACK */}
        <div>
          
        </div>

        {/* SOCIAL */}
        <div>
          <h4 className="eyebrow text-xs text-secondary mb-5">CONNECT</h4>
          <div className="flex flex-wrap gap-3">
            {socials.map((item, i) => (
              <motion.a
                key={i}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                whileHover={{ scale: 1.1, y: -3 }}
                className="w-11 h-11 flex items-center justify-center rounded-2xl glass text-ink hover:text-primary hover:border-primary/40 transition"
              >
                {item.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-ink-muted text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Md Shakwath. All rights reserved.
          </p>

          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Back to top"
            className="w-11 h-11 flex items-center justify-center rounded-2xl glass text-primary hover:border-primary/40 transition"
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
