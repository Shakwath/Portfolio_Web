import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  ArrowUpRight,
  Loader2,
} from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";
import SpotlightCard from "./SpotlightCard";
import SectionHeader from "./SectionHeader";

const EMAIL_ADDRESS = "shakawathhossain0@gmail.com";

const socials = [
  {
    name: "GitHub",
    handle: "@Shakwath",
    icon: <FaGithub size={18} />,
    link: "https://github.com/Shakwath",
  },
  {
    name: "LinkedIn",
    handle: "Mohammad Shakawath",
    icon: <FaLinkedin size={18} />,
    link: "https://www.linkedin.com/in/mohammad-shakawath/",
  },
  {
    name: "Facebook",
    handle: "Shakwath Hossain",
    icon: <FaFacebook size={18} />,
    link: "https://www.facebook.com/shakwathhossain.mohammad/",
  },
  {
    name: "Instagram",
    handle: "@shakawath__",
    icon: <FaInstagram size={18} />,
    link: "https://www.instagram.com/shakawath__/",
  },
];

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.info(EMAIL_ADDRESS);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const formData = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/mkgplekj", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (res.ok) {
        toast.success("Message sent successfully!");
        form.reset();
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClasses =
    "w-full px-4 py-3.5 rounded-2xl bg-base-bg/75 border border-white/10 outline-none text-sm sm:text-base text-ink placeholder:text-ink-faint focus:border-primary/60 focus:ring-2 focus:ring-primary/25 transition-all";

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-28 overflow-hidden text-ink"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeader
          eyebrow="Let's Connect"
          title="Get In"
          highlight="Touch"
          description="Have a project in mind, a collaboration idea, or an opportunity to discuss? Send me a message and I'll get back to you promptly."
        />

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          {/* LEFT: CONTACT INFO BENTO CARD */}
          <SpotlightCard
            className="lg:col-span-5 p-7 sm:p-8 flex flex-col justify-between"
            spotlightColor="rgba(99, 102, 241, 0.16)"
            delay={0.05}
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-success/25 bg-success/10 px-3.5 py-1 text-xs font-medium text-success-light mb-6">
                <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
                Usually responds within 24 hours
              </div>

              <h3 className="font-display text-2xl font-bold text-ink">
                Contact Information
              </h3>
              <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                Reach out directly via email or phone, or connect with me across
                social platforms.
              </p>

              {/* Direct Contact Tiles */}
              <div className="mt-7 space-y-3.5">
                {/* Email with Copy */}
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4 flex items-center justify-between gap-3 hover:border-primary/35 transition-colors">
                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    className="flex items-center gap-3.5 min-w-0"
                  >
                    <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary-light shrink-0">
                      <Mail size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-ink-faint">
                        Email
                      </p>
                      <p className="text-sm font-medium text-ink truncate">
                        {EMAIL_ADDRESS}
                      </p>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="p-2 rounded-xl bg-white/[0.05] border border-white/10 text-ink-muted hover:text-ink hover:border-primary/40 transition-colors shrink-0"
                  >
                    {copied ? (
                      <Check size={15} className="text-success-light" />
                    ) : (
                      <Copy size={15} />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <a
                  href="tel:+8801609503460"
                  className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4 flex items-center gap-3.5 hover:border-secondary/35 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-secondary/15 border border-secondary/25 flex items-center justify-center text-secondary shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-ink-faint">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-ink">
                      +880 1609-503460
                    </p>
                  </div>
                </a>

                {/* Location */}
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-4 flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-accent/15 border border-accent/25 flex items-center justify-center text-accent shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-ink-faint">
                      Location
                    </p>
                    <p className="text-sm font-medium text-ink">
                      Chittagong, Bangladesh
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Cards Grid */}
            <div className="mt-8 pt-6 border-t border-white/[0.08]">
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint mb-3.5">
                Social Profiles
              </p>
              <div className="grid grid-cols-2 gap-3">
                {socials.map((item) => (
                  <a
                    key={item.name}
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="group/social rounded-2xl bg-white/[0.03] border border-white/[0.08] px-3.5 py-3 flex items-center justify-between gap-2 hover:border-primary/40 hover:bg-primary/10 transition-all"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-ink-muted group-hover/social:text-primary-light transition-colors shrink-0">
                        {item.icon}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-ink truncate">
                        {item.name}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="text-ink-faint group-hover/social:text-ink transition-transform group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5 shrink-0"
                    />
                  </a>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* RIGHT: MODERN CONTACT FORM CARD */}
          <SpotlightCard
            className="lg:col-span-7 p-7 sm:p-9"
            spotlightColor="rgba(56, 189, 248, 0.16)"
            delay={0.12}
            hoverLift={false}
          >
            <div className="mb-7">
              <h3 className="font-display text-2xl font-bold text-ink">
                Send a Message
              </h3>
              <p className="text-sm text-ink-muted mt-1.5">
                Fill out the form below and it will land straight in my inbox.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-ink-muted mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    placeholder="Enter your name"
                    className={inputClasses}
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-ink-muted mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    className={inputClasses}
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-ink-muted mb-2"
                >
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  placeholder="Enter your message..."
                  className={`${inputClasses} resize-none`}
                  required
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: loading ? 1 : 1.015, y: loading ? 0 : -1 }}
                whileTap={{ scale: loading ? 1 : 0.985 }}
                disabled={loading}
                className={`btn-shimmer w-full py-4 rounded-2xl font-semibold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all ${
                  loading
                    ? "bg-white/10 text-ink-muted cursor-not-allowed"
                    : "bg-gradient-to-r from-primary via-primary to-secondary text-white shadow-glow-primary"
                }`}
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send size={17} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
