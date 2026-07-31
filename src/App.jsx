import React, { Suspense, lazy, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Skills from "./components/Skills";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { startSmoothScroll } from "./scroll";

const SiteBackground = lazy(() => import("./three/SiteBackground"));

export default function App() {
  useEffect(() => {
    startSmoothScroll();
  }, []);

  return (
  <div className="relative font-sans text-ink bg-base-bg">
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
  </div>
);
}
