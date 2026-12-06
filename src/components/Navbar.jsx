import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Home,
  User,
  FolderKanban,
  Code2,
  Mail,
  ArrowUpRight,
} from "lucide-react";

const navItems = [
  { name: "home", label: "Home", icon: Home },
  { name: "about", label: "About", icon: User },
  { name: "projects", label: "Projects", icon: FolderKanban },
  { name: "skills", label: "Skills", icon: Code2 },
  { name: "contact", label: "Contact", icon: Mail },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + window.innerHeight * 0.35;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].name);
        if (el && el.offsetTop <= scrollPosition) {
          setActive(navItems[i].name);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 w-full z-50 px-4 pt-4"
    >
      <div
        className={`max-w-6xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? "glass-strong shadow-glass border-white/[0.12]"
            : "glass border-white/[0.08]"
        }`}
      >
        <div className="h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => scrollTo("home")}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary p-[1px] shadow-glow-primary transition-transform duration-300 group-hover:scale-105">
              <span className="flex h-full w-full items-center justify-center rounded-[11px] bg-base-bg font-display text-sm font-bold text-ink">
                MS
              </span>
            </span>
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-ink">
              Md <span className="text-gradient">Shakwath</span>
            </span>
          </button>

          {/* Desktop Floating Pill Nav */}
          <nav className="hidden md:flex items-center gap-1 rounded-xl bg-white/[0.03] p-1 border border-white/[0.06]">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => scrollTo(item.name)}
                  className={`relative px-3.5 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors duration-200 ${
                    isActive
                      ? "text-ink"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-lg bg-primary/20 border border-primary/40 shadow-[0_0_20px_-4px_rgba(99,102,241,0.55)]"
                    />
                  )}
                  <Icon size={15} className="relative z-10" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo("contact")}
              className="hidden md:inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#312E81] via-[#3730A3] to-[#1D4ED8] hover:from-[#3730A3] hover:to-[#2563EB] border border-indigo-400/30 px-4 py-2 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(49,46,129,0.75)] transition-all"
            >
              Let&apos;s Talk
              <span className="w-5 h-5 rounded-md bg-white/95 text-[#1E1B4B] flex items-center justify-center">
                <ArrowUpRight size={13} strokeWidth={2.5} />
              </span>
            </motion.button>

            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden p-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-ink hover:border-primary/40 transition-colors"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden border-t border-white/10"
            >
              <div className="p-4 space-y-1.5">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = active === item.name;
                  return (
                    <button
                      key={item.name}
                      onClick={() => scrollTo(item.name)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? "bg-primary/15 text-ink border border-primary/35"
                          : "text-ink-muted hover:text-ink hover:bg-white/[0.04]"
                      }`}
                    >
                      <Icon size={16} className={isActive ? "text-primary-light" : ""} />
                      {item.label}
                    </button>
                  );
                })}
                <button
                  onClick={() => scrollTo("contact")}
                  className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#312E81] via-[#3730A3] to-[#1D4ED8] border border-indigo-400/30 text-white text-sm font-semibold"
                >
                  Let&apos;s Talk
                  <span className="w-5 h-5 rounded-md bg-white/95 text-[#1E1B4B] flex items-center justify-center">
                    <ArrowUpRight size={13} strokeWidth={2.5} />
                  </span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
