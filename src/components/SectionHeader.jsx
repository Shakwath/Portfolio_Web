import React from "react";
import { motion } from "framer-motion";

export default function SectionHeader({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
}) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`${isCenter ? "text-center mx-auto max-w-3xl" : "text-left max-w-2xl"} mb-14 md:mb-16`}
    >
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 mb-5 ${
          isCenter ? "mx-auto" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-secondary shadow-[0_0_8px_#38BDF8]" />
        <span className="eyebrow text-[11px] font-semibold uppercase text-primary-light">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink leading-[1.15]">
        {title}{" "}
        {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>

      {description && (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-ink-muted">
          {description}
        </p>
      )}
    </motion.div>
  );
}
