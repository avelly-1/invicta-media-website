"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Check for touch device — skip custom cursor
    if ("ontouchstart" in window) return;

    let mouseX = -100;
    let mouseY = -100;
    let animationId: number;

    const trail: { x: number; y: number; age: number }[] = [];
    const maxTrailLength = 35;

    const resize = () => {
      canvas.width = window.innerWidth * window.devicePixelRatio;
      canvas.height = window.innerHeight * window.devicePixelRatio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    const handleMouse = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Add current position to trail
      trail.push({ x: mouseX, y: mouseY, age: 0 });
      if (trail.length > maxTrailLength) trail.shift();

      // Age all points
      trail.forEach((p) => p.age++);

      // Draw trail
      for (let i = 1; i < trail.length; i++) {
        const p = trail[i];
        const prev = trail[i - 1];
        const progress = i / trail.length;
        const alpha = progress * 0.6;
        const size = progress * 20 + 4;

        // Gradient colors: blue -> purple -> pink (logo colors)
        const r = Math.round(99 + (236 - 99) * progress);   // #6366f1 -> #ec4899
        const g = Math.round(102 + (72 - 102) * progress);
        const b = Math.round(241 + (153 - 241) * progress);

        // Glow circle
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size);
        gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha})`);
        gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Connecting line
        if (i > 0) {
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(p.x, p.y);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.3})`;
          ctx.lineWidth = progress * 3;
          ctx.stroke();
        }
      }

      // Main cursor dot
      if (trail.length > 0) {
        const last = trail[trail.length - 1];
        const gradient = ctx.createRadialGradient(last.x, last.y, 0, last.x, last.y, 30);
        gradient.addColorStop(0, "rgba(168, 85, 247, 0.4)");
        gradient.addColorStop(0.4, "rgba(99, 102, 241, 0.15)");
        gradient.addColorStop(1, "rgba(236, 72, 153, 0)");
        ctx.beginPath();
        ctx.arc(last.x, last.y, 30, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Bright core
        ctx.beginPath();
        ctx.arc(last.x, last.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        ctx.fill();
      }

      animationId = requestAnimationFrame(animate);
    };

    // Hide default cursor
    document.body.style.cursor = "none";
    document.querySelectorAll("a, button, [role='button'], input, textarea, select, label").forEach((el) => {
      (el as HTMLElement).style.cursor = "none";
    });

    // MutationObserver to hide cursor on dynamically added elements
    const observer = new MutationObserver(() => {
      document.querySelectorAll("a, button, [role='button'], input, textarea, select, label").forEach((el) => {
        (el as HTMLElement).style.cursor = "none";
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    resize();
    animate();
    window.addEventListener("mousemove", handleMouse, { passive: true });
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("mousemove", handleMouse);
      window.removeEventListener("resize", resize);
      observer.disconnect();
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9999]"
      aria-hidden="true"
    />
  );
}
