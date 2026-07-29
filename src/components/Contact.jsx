import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Instagram,
  Twitter,
<<<<<<< HEAD
  Send,
=======
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
} from "lucide-react";

export default function Contact() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
<<<<<<< HEAD
=======

>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
    setLoading(true);

    const form = e.target;
    const formData = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/mkgplekj", {
        method: "POST",
        body: formData,
<<<<<<< HEAD
        headers: { Accept: "application/json" },
=======
        headers: {
          Accept: "application/json",
        },
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
      });

      if (res.ok) {
        toast.success("Message sent successfully 🚀");
        form.reset();
      } else {
        toast.error("Failed to send message ❌");
      }
    } catch (error) {
      toast.error("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

<<<<<<< HEAD
  const inputClasses =
    "w-full px-5 py-3.5 rounded-2xl bg-white/5 border border-white/10 outline-none text-ink placeholder:text-ink-muted focus:border-primary/50 focus:bg-white/[0.07] transition";

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-28 text-ink overflow-hidden"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-base-bg/55" />
        <div className="absolute w-[320px] h-[320px] bg-primary/10 blur-[140px] rounded-full top-10 left-10" />
        <div className="absolute w-[320px] h-[320px] bg-secondary/10 blur-[140px] rounded-full bottom-10 right-10" />
        <div className="absolute inset-0 bg-grid" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="eyebrow text-secondary text-xs sm:text-sm mb-3">
            LET'S CONNECT
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-bold">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-24 h-1 rounded-full mx-auto mt-6 bg-gradient-to-r from-primary to-secondary" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* LEFT INFO */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8 space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-primary font-display mb-3">
                Contact Information
              </h3>
              <p className="text-ink-muted">
                Feel free to contact me anytime. I'll reply as soon as
                possible.
              </p>
            </div>

            {/* INFO ITEMS */}
            <div className="space-y-4">
              {[
                { icon: <Mail size={18} />, text: "shakawathhossain0@gmail.com" },
                { icon: <Phone size={18} />, text: "+8801609-503460" },
                { icon: <MapPin size={18} />, text: "Chittagong, Bangladesh" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-2xl glass text-primary">
                    {item.icon}
                  </div>
                  <p className="text-ink-muted">{item.text}</p>
                </div>
              ))}
            </div>

            {/* SOCIAL */}
            <div className="flex gap-4 pt-2">
              {[
                { icon: <Github size={18} />, link: "https://github.com/Shakwath" },
                { icon: <Linkedin size={18} />, link: "#" },
                { icon: <Twitter size={18} />, link: "#" },
                { icon: <Instagram size={18} />, link: "#" },
=======
  return (
    <section
      id="contact"
      className="relative py-24 bg-[#0a0a0f] text-white overflow-hidden"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute w-[320px] h-[320px] bg-cyan-500/10 blur-[140px] rounded-full top-10 left-10" />
        <div className="absolute w-[320px] h-[320px] bg-purple-500/10 blur-[140px] rounded-full bottom-10 right-10" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black">
            Get In{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
              Touch
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14">

          {/* LEFT INFO */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-cyan-300">
              Contact Information
            </h3>

            <p className="text-gray-400">
              Feel free to contact me anytime. I’ll reply as soon as possible.
            </p>

            {/* INFO ITEMS */}
            {[
              { icon: <Mail />, text: "shakawathhossain0@gmail.com" },
              { icon: <Phone />, text: "+8801609-503460" },
              { icon: <MapPin />, text: "Chittagong, Bangladesh" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10">
                  {item.icon}
                </div>
                <p className="text-gray-300">{item.text}</p>
              </div>
            ))}

            {/* SOCIAL */}
            <div className="flex gap-4 pt-4">
              {[
                { icon: <Github />, link: "https://github.com/Shakwath" },
                { icon: <Linkedin />, link: "#" },
                { icon: <Twitter />, link: "#" },
                { icon: <Instagram />, link: "#" },
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.link}
                  target="_blank"
<<<<<<< HEAD
                  rel="noreferrer"
                  className="w-11 h-11 flex items-center justify-center rounded-2xl glass hover:border-primary/40 hover:text-primary transition"
=======
                  className="w-11 h-11 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition"
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
                >
                  {s.icon}
                </a>
              ))}
            </div>
<<<<<<< HEAD
          </motion.div>
=======
          </div>
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2

          {/* FORM */}
          <motion.form
            onSubmit={handleSubmit}
<<<<<<< HEAD
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-8 space-y-5"
          >
            <input
              name="name"
              placeholder="Your Name"
              className={inputClasses}
              required
            />
=======
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-5"
          >

            <input
              name="name"
              placeholder="Your Name"
              className="w-full px-5 py-3 rounded-2xl bg-white/5 border border-white/10 outline-none"
              required
            />

>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
            <input
              name="email"
              type="email"
              placeholder="Your Email"
<<<<<<< HEAD
              className={inputClasses}
              required
            />
=======
              className="w-full px-5 py-3 rounded-2xl bg-white/5 border border-white/10 outline-none"
              required
            />

>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
<<<<<<< HEAD
              className={inputClasses}
              required
            />

            <motion.button
              whileHover={{ scale: loading ? 1 : 1.02 }}
              whileTap={{ scale: loading ? 1 : 0.97 }}
              type="submit"
              disabled={loading}
              className={`w-full py-3.5 rounded-2xl font-semibold flex items-center justify-center gap-2 transition
                ${
                  loading
                    ? "bg-white/5 text-ink-muted cursor-not-allowed"
                    : "bg-gradient-to-r from-primary to-secondary text-base-bg shadow-glow-primary"
                }`}
            >
              {loading ? (
                "Sending..."
              ) : (
                <>
                  <Send size={18} />
                  Send Message
                </>
              )}
            </motion.button>
          </motion.form>
=======
              className="w-full px-5 py-3 rounded-2xl bg-white/5 border border-white/10 outline-none"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-2xl border border-white/10 transition
                ${
                  loading
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-cyan-500/20"
                }`}
            >
              {loading ? "Sending..." : "Send Message ✉️"}
            </button>

          </motion.form>

>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
        </div>
      </div>
    </section>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> 332e5103e546a30a1a7eed3665ed73e5e8a832a2
