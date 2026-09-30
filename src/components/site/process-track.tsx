"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Eyebrow, SplitText } from "./fx";

export type Step = { step: string; title: string; description: string };

function StepCard({ s }: { s: Step }) {
  return (
    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] border border-white/10 bg-[#12111a] p-8 transition-colors duration-500 hover:border-white/20 sm:p-10">
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -right-20 h-72 w-72 rounded-full bg-[#7c4dff]/0 blur-[100px] transition-colors duration-700 group-hover:bg-[#7c4dff]/30" />
      <span className="font-serif text-[7rem] italic leading-none text-gradient opacity-90 sm:text-[9rem]">{s.step}</span>
      <div className="relative mt-10">
        <h3 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">{s.title}</h3>
        <p className="mt-4 leading-relaxed text-muted-foreground">{s.description}</p>
      </div>
    </div>
  );
}

/** Desktop: vertical scroll drives a pinned horizontal track. Mobile: a simple stack. */
export function ProcessTrack({ steps }: { steps: Step[] }) {
  const target = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const x = useTransform(progress, [0, 1], [0, -distance]);
  const bar = useTransform(progress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth + 48));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const heading = (
    <>
      <Eyebrow>How we work</Eyebrow>
      <h2 className="mt-6 max-w-3xl font-heading text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl">
        <SplitText text="From first call" /> <SplitText text="to live in production." delay={0.15} wordClassName="font-serif font-normal italic text-gradient" />
      </h2>
    </>
  );

  return (
    <section id="process" className="relative">
      {/* Mobile / tablet */}
      <div className="px-6 py-28 lg:hidden">
        <div className="mx-auto max-w-6xl">
          {heading}
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {steps.map((s) => (
              <StepCard key={s.step} s={s} />
            ))}
          </div>
        </div>
      </div>

      {/* Desktop pinned horizontal scroll */}
      <div ref={target} className="relative hidden lg:block" style={{ height: `${steps.length * 75 + 60}vh` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="mx-auto w-full max-w-6xl px-6">{heading}</div>
          <motion.div ref={track} style={{ x }} className="mt-14 flex gap-6 pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] pr-6">
            {steps.map((s) => (
              <div key={s.step} className="h-[46vh] min-h-[360px] w-[440px] shrink-0">
                <StepCard s={s} />
              </div>
            ))}
          </motion.div>
          <div className="mx-auto mt-12 w-full max-w-6xl px-6">
            <div className="h-px w-full bg-white/10">
              <motion.div className="h-px bg-gradient-brand" style={{ width: bar }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
