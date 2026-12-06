import React, { Suspense, lazy, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { startSmoothScroll } from "./scroll";

const SiteBackground = lazy(() => import("./three/SiteBackground"));

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const cleanup = startSmoothScroll();
    return cleanup;
  }, []);

  return (
    <div className="relative min-h-screen font-sans text-ink bg-base-bg selection:bg-primary/30 selection:text-ink">
      {/* Top Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-primary via-secondary to-accent"
      />

      <Suspense fallback={null}>
        <SiteBackground />
      </Suspense>

      <div className="relative z-10">
        <Navbar />

        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Contact />
        </main>

        <Footer />
      </div>

      <ToastContainer
        position="bottom-right"
        autoClose={3500}
        theme="dark"
        toastStyle={{
          background: "#131B2E",
          border: "1px solid rgba(148, 163, 184, 0.18)",
          color: "#F8FAFC",
          borderRadius: "16px",
        }}
      />
    </div>
  );
}
