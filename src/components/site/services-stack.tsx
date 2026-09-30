"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { Eyebrow, Reveal, SplitText } from "./fx";

export type StackService = {
  title: string;
  description: string;
  points: string[];
  icon: ReactNode;
  glow: string;
};

function StackCard({
  service,
  index,
  total,
  progress,
}: {
  service: StackService;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Once the next card starts sliding over, this one sinks back in 3D space
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - index) * 0.05]);
  const rotateX = useTransform(progress, [start, 1], [0, index === total - 1 ? 0 : 8]);
  const brightness = useTransform(progress, [start, 1], [1, index === total - 1 ? 1 : 0.35]);
  const filter = useTransform(brightness, (b) => `brightness(${b})`);

  return (
    <div
      className="sticky top-0 flex h-screen items-center justify-center [perspective:1400px]"
      style={{ paddingTop: index * 28 }}
    >
      <motion.article
        style={{ scale, rotateX, filter }}
        className="relative flex w-full origin-top flex-col justify-center overflow-hidden rounded-[2rem] lg:min-h-[30rem] border border-white/10 bg-[#12111a] p-8 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] sm:p-12"
      >
        <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-[110px]" style={{ background: service.glow }} />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.06),transparent_40%)]" />

        <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <div className="flex items-center justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-white">
                {service.icon}
              </div>
              <span className="font-mono text-sm text-muted-foreground">
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-10 font-heading text-3xl font-semibold tracking-tight sm:text-5xl">{service.title}</h3>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">{service.description}</p>
          </div>
          <ul className="self-end space-y-px overflow-hidden rounded-2xl border border-white/[0.08]">
            {service.points.map((point) => (
              <li key={point} className="flex items-center gap-3 bg-white/[0.025] px-5 py-4 text-sm">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-brand" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </motion.article>
    </div>
  );
}

export function ServicesStack({ services }: { services: StackService[] }) {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: container, offset: ["start start", "end end"] });

  return (
    <section id="services" className="relative px-6 pt-28 sm:pt-40">
      <div className="mx-auto max-w-6xl">
        <Eyebrow>What we build</Eyebrow>
        <h2 className="mt-6 max-w-3xl font-heading text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl">
          <SplitText text="Software that runs" />{" "}
          <SplitText text="the store behind the store." delay={0.2} wordClassName="font-serif font-normal italic text-gradient" />
        </h2>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Powerful tools and integrations that help e-commerce businesses and agencies operate more efficiently and
            scale faster.
          </p>
        </Reveal>

        <div ref={container} className="relative mt-4">
          {services.map((service, i) => (
            <StackCard key={service.title} service={service} index={i} total={services.length} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
