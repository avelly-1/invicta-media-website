"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useRef } from "react";

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/** Infinite row that speeds up, reverses and skews with scroll velocity. */
function Row({ items, baseVelocity }: { items: string[]; baseVelocity: number }) {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
  const skew = useTransform(velocity, [-2000, 2000], [8, -8]);
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    let move = direction.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) direction.current = -1;
    else if (f > 0) direction.current = 1;
    move += direction.current * move * f;
    base.set(base.get() + move);
  });

  const doubled = [...items, ...items];
  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div className="flex shrink-0 gap-10 pr-10" style={{ x, skewX: skew }}>
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-10 font-heading text-5xl font-semibold tracking-tight sm:text-7xl">
            <span className={i % 3 === 1 ? "font-serif font-normal italic text-gradient" : "text-white/90"}>{item}</span>
            <svg width="28" height="28" viewBox="0 0 24 24" className="shrink-0 text-white/20" fill="currentColor">
              <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
            </svg>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function VelocityMarquee({ rows }: { rows: string[][] }) {
  return (
    <section aria-label="Technologies" className="relative overflow-hidden border-y border-white/[0.06] py-14">
      <div className="space-y-6 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        {rows.map((items, i) => (
          <Row key={i} items={items} baseVelocity={i % 2 === 0 ? -2.2 : 2.2} />
        ))}
      </div>
    </section>
  );
}
