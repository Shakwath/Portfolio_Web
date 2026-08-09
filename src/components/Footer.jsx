import { FaGithub, FaLinkedin, FaFacebook, FaInstagram, FaHeart } from "react-icons/fa";
import { HiArrowUp } from "react-icons/hi";

const Footer = () => {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative mt-24 border-t border-white/10 bg-transparent">
      {/* Glow Line */}
      <div className="absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col items-center gap-6">

        {/* Logo / Name */}
        <div className="text-center">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Md Shakwath
          </h2>

          <p className="text-sm text-slate-400 mt-2">
            MERN Stack Developer • React Enthusiast • Problem Solver
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-5">
          {[
            {
              icon: <FaGithub />,
              link: "https://github.com/Shakwath",
            },
            {
              icon: <FaLinkedin />,
              link: "https://www.linkedin.com/in/mohammad-shakawath/",
            },
            {
              icon: <FaFacebook />,
              link: "https://www.facebook.com/shakwathhossain.mohammad/",
            },
            {
              icon: <FaInstagram />,
              link: "https://www.instagram.com/shakawath__/",
            },
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:text-white hover:border-emerald-400 hover:bg-emerald-500/10 hover:-translate-y-1 transition-all duration-300"
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Bottom */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between border-t border-white/10 pt-6 gap-4">

         <p className="text-sm text-gray-400 text-center md:text-left">
          © {year} <span className="font-semibold text-white">Md Shakwath</span>.
          All Rights Reserved.
        </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-slate-300 hover:border-cyan-400 hover:text-white hover:bg-cyan-500/10 transition-all duration-300"
          >
            <HiArrowUp />
            Back to Top
          </button>

        </div>
      </div>
    </footer>
  );
};

export default Footer;