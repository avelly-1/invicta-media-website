"use client";

import Link from "next/link";
import { animate, motion, useAnimationFrame, useMotionValue, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowIcon, Magnetic, SplitText, btnGhost, btnPrimary } from "./fx";

/** A ring of labels rotating in CSS 3D space. Drag to fling it. */
function Orbit({ items }: { items: string[] }) {
  const angle = useMotionValue(0);
  const velocity = useRef(0.08);
  const dragging = useRef(false);
  const lastX = useRef(0);
  const radius = 560;

  useAnimationFrame(() => {
    if (!dragging.current) velocity.current += (0.08 - velocity.current) * 0.03;
    angle.set(angle.get() + velocity.current);
  });

  const rotateY = useTransform(angle, (a) => `rotateX(-10deg) rotateY(${a}deg)`);

  return (
    <div
      className="absolute inset-0 flex touch-pan-y items-center justify-center [perspective:1200px]"
      data-cursor="Drag"
      onPointerDown={(e) => {
        dragging.current = true;
        lastX.current = e.clientX;
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!dragging.current) return;
        velocity.current = (e.clientX - lastX.current) * 0.25;
        lastX.current = e.clientX;
      }}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <motion.div className="relative h-0 w-0 [transform-style:preserve-3d]" style={{ transform: rotateY }}>
        {items.map((item, i) => {
          const a = (360 / items.length) * i;
          return (
            <div
              key={item}
              className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm text-white/80 backdrop-blur-sm [backface-visibility:hidden]"
              style={{ transform: `rotateY(${a}deg) translateZ(${radius}px)` }}
            >
              {item}
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

export function OrbitCta({ items }: { items: string[] }) {
  const glow = useRef<HTMLDivElement>(null);

  return (
    <section
      className="relative overflow-hidden px-6 py-40 sm:py-56"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        if (glow.current)
          animate(glow.current, { x: e.clientX - r.left - 300, y: e.clientY - r.top - 300 }, { duration: 1.2, ease: [0.22, 1, 0.36, 1] });
      }}
    >
      <div ref={glow} aria-hidden className="pointer-events-none absolute left-0 top-0 h-[600px] w-[600px] rounded-full bg-[#7c4dff]/20 blur-[120px]" />
      <div className="absolute inset-0 hidden opacity-80 [mask-image:radial-gradient(ellipse_34%_38%_at_50%_50%,transparent_55%,black_100%)] sm:block">
        <Orbit items={items} />
      </div>
      <div className="pointer-events-none relative mx-auto max-w-4xl text-center">
        <h2 className="font-heading text-[clamp(2.75rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
          <SplitText text="Ready to build" />
          <br />
          <SplitText text="something powerful?" delay={0.15} wordClassName="font-serif font-normal italic text-gradient pr-2" />
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-lg text-muted-foreground">
          We help e-commerce businesses and agencies build the software infrastructure they need to scale. Let&apos;s talk
          about your project.
        </p>
        <div className="pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-3">
          <Magnetic>
            <Link href="/contact" className={btnPrimary}>
              Start a project
              <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Magnetic>
          <Magnetic>
            <Link href="/services" className={btnGhost}>
              View services
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
