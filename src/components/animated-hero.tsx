"use client";

import { useEffect, useRef } from "react";

export function AnimatedHero({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      container.style.setProperty("--mouse-x", `${x}%`);
      container.style.setProperty("--mouse-y", `${y}%`);
    };

    container.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => container.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="relative overflow-hidden" style={{ "--mouse-x": "50%", "--mouse-y": "50%" } as React.CSSProperties}>
      {/* Animated gradient orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#6366f1]/10 blur-3xl animate-float" />
        <div className="absolute -right-32 top-16 h-80 w-80 rounded-full bg-[#a855f7]/10 blur-3xl animate-float-delayed" />
        <div className="absolute -bottom-16 left-1/3 h-72 w-72 rounded-full bg-[#ec4899]/8 blur-3xl animate-float-slow" />
        {/* Mouse-following glow */}
        <div
          className="absolute h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#818cf8]/5 blur-3xl transition-all duration-700 ease-out"
          style={{ left: "var(--mouse-x)", top: "var(--mouse-y)" }}
        />
      </div>

      {/* Grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative">{children}</div>
    </div>
  );
}
