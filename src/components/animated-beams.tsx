"use client";

import { motion } from "framer-motion";

// Horizontal beam that travels across
export function HorizontalBeam({
  className = "",
  duration = 4,
  delay = 0,
  color = "from-transparent via-[#6366f1]/40 to-transparent",
}: {
  className?: string;
  duration?: number;
  delay?: number;
  color?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 h-px bg-border/30" />
      <motion.div
        className={`absolute top-0 h-px w-1/3 bg-gradient-to-r ${color}`}
        initial={{ left: "-33%" }}
        animate={{ left: "133%" }}
        transition={{
          duration,
          delay,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
}

// Vertical beam
export function VerticalBeam({
  className = "",
  duration = 5,
  delay = 0,
  color = "from-transparent via-[#a855f7]/40 to-transparent",
}: {
  className?: string;
  duration?: number;
  delay?: number;
  color?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 w-px bg-border/30" />
      <motion.div
        className={`absolute left-0 w-px h-1/4 bg-gradient-to-b ${color}`}
        initial={{ top: "-25%" }}
        animate={{ top: "125%" }}
        transition={{
          duration,
          delay,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
}

// Orbiting dot around a container
export function OrbitingDot({
  className = "",
  duration = 8,
  radius = 120,
  size = 6,
  color = "#6366f1",
  delay = 0,
}: {
  className?: string;
  duration?: number;
  radius?: number;
  size?: number;
  color?: string;
  delay?: number;
}) {
  return (
    <div className={`absolute ${className}`}>
      <motion.div
        className="absolute"
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          background: color,
          boxShadow: `0 0 ${size * 3}px ${color}, 0 0 ${size * 6}px ${color}40`,
        }}
        animate={{
          x: [radius, 0, -radius, 0, radius],
          y: [0, -radius, 0, radius, 0],
        }}
        transition={{
          duration,
          delay,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
}

// Animated grid with pulsing intersections
export function AnimatedGrid({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Static grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Pulsing intersection dots */}
      {Array.from({ length: 12 }).map((_, i) => {
        const col = (i % 4) + 1;
        const row = Math.floor(i / 4) + 1;
        return (
          <motion.div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-[#6366f1]"
            style={{
              left: `${col * 20}%`,
              top: `${row * 25}%`,
            }}
            animate={{
              opacity: [0.1, 0.6, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3,
              delay: i * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
}

// Flowing connection line between two points
export function FlowingLine({
  className = "",
  pathD,
  duration = 3,
  delay = 0,
}: {
  className?: string;
  pathD: string;
  duration?: number;
  delay?: number;
}) {
  return (
    <svg className={`absolute ${className}`} fill="none" viewBox="0 0 400 200">
      {/* Base path */}
      <path d={pathD} stroke="currentColor" strokeWidth="1" opacity="0.05" />
      {/* Animated path */}
      <motion.path
        d={pathD}
        stroke="url(#beam-gradient)"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, pathOffset: 0 }}
        animate={{ pathLength: 0.3, pathOffset: [0, 1] }}
        transition={{
          pathOffset: { duration, delay, repeat: Infinity, ease: "linear" },
          pathLength: { duration: 0.5 },
        }}
      />
      <defs>
        <linearGradient id="beam-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
          <stop offset="50%" stopColor="#a855f7" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
