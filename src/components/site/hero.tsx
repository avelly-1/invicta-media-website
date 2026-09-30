"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { heroInput } from "@/components/three/hero-input";
import { ArrowIcon, Magnetic, SplitText, btnGhost, btnPrimary, ease } from "./fx";

const HeroScene = dynamic(() => import("@/components/three/hero-scene"), {
  ssr: false,
  loading: () => null,
});

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const lastX = useRef(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    heroInput.scroll = v;
  });

  return (
    <section
      ref={section}
      className="relative flex min-h-[100svh] items-center overflow-hidden"
      onPointerMove={(e) => {
        heroInput.x = (e.clientX / window.innerWidth) * 2 - 1;
        heroInput.y = (e.clientY / window.innerHeight) * 2 - 1;
        if (heroInput.dragging) {
          heroInput.spin = (e.clientX - lastX.current) * 0.006;
          lastX.current = e.clientX;
        }
      }}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("a, button")) return;
        heroInput.dragging = true;
        lastX.current = e.clientX;
      }}
      onPointerUp={() => (heroInput.dragging = false)}
      onPointerLeave={() => (heroInput.dragging = false)}
    >
      {/* Ambient glow behind the 3D object */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute right-[-10%] top-[10%] h-[70vmin] w-[70vmin] rounded-full bg-[#7c4dff]/25 blur-[140px]" />
        <div className="absolute left-[-15%] bottom-[-20%] h-[60vmin] w-[60vmin] rounded-full bg-[#3b7bff]/15 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.07] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      <HeroScene />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="pointer-events-none relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 pt-[42svh] md:pb-20 md:pt-28"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-4 text-xs text-muted-foreground backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#a47bff] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#a47bff]" />
          </span>
          E-Commerce Agency &amp; Tool Builder
        </motion.div>

        <h1 className="max-w-4xl font-heading text-[clamp(3rem,9vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.045em]">
          <SplitText text="We build tools" delay={0.3} />
          <br />
          <SplitText text="that power" delay={0.45} />{" "}
          <SplitText text="growth." delay={0.6} wordClassName="font-serif font-normal italic tracking-[-0.02em] text-gradient pr-2" />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease }}
          className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          Invicta Media is an agency that builds software tools for e-commerce businesses and agencies. From ROAS
          dashboards to automated product feeds — we build the infrastructure that scales.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05, ease }}
          className="pointer-events-auto mt-10 flex flex-wrap items-center gap-3"
        >
          <Magnetic>
            <Link href="/contact" className={btnPrimary}>
              Start a project
              <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Magnetic>
          <Magnetic>
            <Link href="/services" className={btnGhost}>
              Explore services
            </Link>
          </Magnetic>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="pointer-events-none absolute inset-x-0 bottom-8 z-10 mx-auto flex max-w-6xl items-end justify-between px-6 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground/70"
      >
        <span className="flex items-center gap-3">
          <span className="relative block h-9 w-px overflow-hidden bg-white/10">
            <span className="absolute inset-x-0 top-0 h-3 bg-white/70 animate-[scrollDown_2s_ease-in-out_infinite]" />
          </span>
          Scroll
        </span>
        <span className="hidden md:block">Drag to spin · Move to tilt</span>
      </motion.div>
    </section>
  );
}
