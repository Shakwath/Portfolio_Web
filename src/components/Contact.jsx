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
  Send,
} from "lucide-react";

export default function Contact() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const formData = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/mkgplekj", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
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

  const inputClasses =
    "w-full px-5 py-3.5 rounded-2xl bg-white/5 border border-white/10 outline-none text-ink placeholder:text-ink-muted focus:border-primary/50 focus:bg-white/[0.07] transition";

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-20 lg:py-28 text-ink overflow-hidden"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-base-bg/55" />
        <div className="absolute w-[320px] h-[320px] bg-primary/10 blur-[140px] rounded-full top-10 left-10" />
        <div className="absolute w-[320px] h-[320px] bg-secondary/10 blur-[140px] rounded-full bottom-10 right-10" />
        <div className="absolute inset-0 bg-grid" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">                Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-24 h-1 rounded-full mx-auto mt-6 bg-gradient-to-r from-primary to-secondary" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
          {/* LEFT INFO */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
           className="glass-card rounded-3xl p-5 sm:p-6 lg:p-8 space-y-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-primary font-display mb-3">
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
                <div key={i} className="flex items-start sm:items-center gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center rounded-xl sm:rounded-2xl glass text-primary">                    {item.icon}
                  </div>
                 <p className="text-sm sm:text-base text-ink-muted break-all">{item.text}</p>
                </div>
              ))}
            </div>

            {/* SOCIAL */}
            <div className="flex flex-wrap gap-3 pt-2">
              {[
                { icon: <Github size={18} />, link: "https://github.com/Shakwath" },
                { icon: <Linkedin size={18} />, link: "#" },
                { icon: <Twitter size={18} />, link: "#" },
                { icon: <Instagram size={18} />, link: "#" },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.link}
                  target="_blank"
                  rel="noreferrer"
                  className="w-11 h-11 flex items-center justify-center rounded-2xl glass">
                </a>
              ))}
            </div>
          </motion.div>

          {/* FORM */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
           className="glass-card rounded-3xl p-5 sm:p-6 lg:p-8 space-y-5"
          >
            <input
              name="name"
              placeholder="Your Name"
              className={inputClasses}
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Your Email"
              className={inputClasses}
              required
            />
            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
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
        </div>
      </div>
    </section>
  );
}
