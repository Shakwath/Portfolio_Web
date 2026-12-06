import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Modern interactive Bento / Spotlight Card
 * - Cursor-tracking radial glow across the card surface & border
 * - Crisp top specular highlight line
 * - Smooth spring hover elevation & scroll entrance
 */
export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(99, 102, 241, 0.16)",
  delay = 0,
  hoverLift = true,
  as = "div",
  ...rest
}) {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={hoverLift ? { y: -5 } : undefined}
      className={`modern-card group overflow-hidden rounded-3xl ${className}`}
      {...rest}
    >
      {/* Top specular shimmer edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-light/50 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Interactive cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, ${spotlightColor}, transparent 45%)`,
        }}
      />

      {/* Card content */}
      <div className="relative z-10 h-full">{children}</div>
    </MotionTag>
  );
}
