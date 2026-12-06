import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaFacebook, FaInstagram } from "react-icons/fa";
import { ArrowUp } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    icon: <FaGithub size={17} />,
    link: "https://github.com/Shakwath",
    label: "GitHub",
  },
  {
    icon: <FaLinkedin size={17} />,
    link: "https://www.linkedin.com/in/mohammad-shakawath/",
    label: "LinkedIn",
  },
  {
    icon: <FaFacebook size={17} />,
    link: "https://www.facebook.com/shakwathhossain.mohammad/",
    label: "Facebook",
  },
  {
    icon: <FaInstagram size={17} />,
    link: "https://www.instagram.com/shakawath__/",
    label: "Instagram",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative mt-16 border-t border-white/[0.08] bg-base-surface/40 backdrop-blur-xl">
      {/* Subtle Top Specular Accent */}
      <div className="absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary-light/60 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-white/[0.08]">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary p-[1px]">
                <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-base-bg font-display text-sm font-bold text-ink">
                  MS
                </span>
              </span>
              <span className="font-display text-xl font-bold text-ink">
                Md <span className="text-gradient">Shakwath</span>
              </span>
            </div>
            <p className="text-sm text-ink-muted mt-3 max-w-sm">
              MERN Stack Developer • React Enthusiast • Building clean,
              scalable web experiences.
            </p>
          </div>

          {/* Quick Navigation */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {quickLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-ink-muted hover:text-ink transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-2.5">
            {socialLinks.map((item) => (
              <motion.a
                key={item.label}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-ink-muted hover:text-ink hover:border-primary/45 hover:bg-primary/15 transition-colors"
              >
                {item.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-ink-faint text-center sm:text-left">
            &copy; {year}{" "}
            <span className="font-medium text-ink-muted">Md Shakwath</span>. All
            rights reserved.
          </p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs sm:text-sm font-medium text-ink-muted hover:text-ink hover:border-primary/40 hover:bg-primary/10 transition-all"
          >
            Back to Top
            <ArrowUp size={15} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
