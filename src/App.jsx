<<<<<<< HEAD
import React, { Suspense, lazy, useEffect } from "react";
=======
import React, { useEffect } from "react";
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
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

<<<<<<< HEAD
const SiteBackground = lazy(() => import("./three/SiteBackground"));

=======
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
export default function App() {
  useEffect(() => {
    startSmoothScroll();
  }, []);

<<<<<<< HEAD
  // return (
  //   // <div className="relative font-sans text-ink bg-base-bg">
  //   //   <Suspense fallback={null}>
  //   //     <SiteBackground />
  //   //   </Suspense>

  //   //   <ToastContainer
  //   //     position="top-right"
  //   //     autoClose={3000}
  //   //     theme="dark"
  //   //     toastClassName="!bg-[#0A0F24] !text-white !rounded-2xl !border !border-white/10"
  //   //   />

  //   //   <Navbar />

  //   //   <main>
  //   //     <Hero />
  //   //     <About />
  //   //     <Projects />
  //   //     <Skills />
  //   //     <Contact />
  //   //   </main>

  //   //   <Footer />
  //   // </div>
    
  // );
  return (
  <div className="relative font-sans text-ink bg-base-bg">
    <Suspense fallback={null}>
      <SiteBackground />
    </Suspense>

    <div className="relative z-10">
      
=======
  return (
    <div className="font-sans text-gray-900 bg-white">

      {/* Toast Container MUST be inside return */}
      <ToastContainer position="top-right" autoClose={3000} />

>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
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
<<<<<<< HEAD
  </div>
);
}
=======
  );
}
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
