"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { ArrowIcon, Eyebrow, Reveal, SplitText } from "./fx";

// Illustrative sample series for the mockup (not live client data)
const roas = [2.1, 2.4, 2.2, 2.9, 3.1, 2.8, 3.4, 3.9, 3.6, 4.2, 4.0, 4.6, 4.4, 5.1];
const spend = [40, 44, 42, 50, 52, 49, 55, 60, 58, 63, 61, 66, 64, 70];
const days = roas.map((_, i) => `Day ${i + 1}`);

function Chart() {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640;
  const H = 220;
  const max = 6;

  const pts = useMemo(
    () => roas.map((v, i) => [(i / (roas.length - 1)) * W, H - (v / max) * H] as const),
    [],
  );
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${W} ${H} L0 ${H} Z`;

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-48 w-full overflow-visible sm:h-56"
        preserveAspectRatio="none"
        onPointerMove={(e) => {
          const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
          const i = Math.round(((e.clientX - r.left) / r.width) * (roas.length - 1));
          setHover(Math.max(0, Math.min(roas.length - 1, i)));
        }}
        onPointerLeave={() => setHover(null)}
        data-cursor="Inspect"
      >
        <defs>
          <linearGradient id="roas-line" x1="0" x2="1">
            <stop offset="0" stopColor="#3b7bff" />
            <stop offset="0.5" stopColor="#a47bff" />
            <stop offset="1" stopColor="#f472f6" />
          </linearGradient>
          <linearGradient id="roas-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#7c4dff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#7c4dff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="white" strokeOpacity="0.06" vectorEffect="non-scaling-stroke" />
        ))}
        {spend.map((s, i) => (
          <rect
            key={i}
            x={(i / (spend.length - 1)) * W - 9}
            y={H - s * 1.4}
            width="18"
            height={s * 1.4}
            rx="3"
            fill="white"
            fillOpacity={hover === i ? 0.14 : 0.05}
          />
        ))}
        <path d={area} fill="url(#roas-area)" />
        <motion.path
          d={line}
          fill="none"
          stroke="url(#roas-line)"
          strokeWidth="2.5"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeInOut", delay: 0.3 }}
        />
        {hover !== null && (
          <>
            <line x1={pts[hover][0]} x2={pts[hover][0]} y1="0" y2={H} stroke="white" strokeOpacity="0.2" vectorEffect="non-scaling-stroke" />
            <circle cx={pts[hover][0]} cy={pts[hover][1]} r="5" fill="#fff" stroke="#a47bff" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          </>
        )}
      </svg>
      {hover !== null && (
        <div
          className="pointer-events-none absolute -top-2 z-10 -translate-x-1/2 -translate-y-full rounded-xl border border-white/10 bg-[#0c0b12]/95 px-3 py-2 text-xs shadow-xl backdrop-blur"
          style={{ left: `${(hover / (roas.length - 1)) * 100}%` }}
        >
          <p className="text-muted-foreground">{days[hover]}</p>
          <p className="mt-0.5 font-medium">
            ROAS <span className="text-gradient">{roas[hover].toFixed(1)}×</span> · Spend €{spend[hover] * 10}
          </p>
        </div>
      )}
    </div>
  );
}

function Dashboard() {
  const kpis = [
    { label: "Blended ROAS", value: "4.6×", delta: "+18%" },
    { label: "Revenue", value: "€48.2k", delta: "+11%" },
    { label: "Ad spend", value: "€10.5k", delta: "−4%" },
    { label: "Orders", value: "1,284", delta: "+9%" },
  ];
  return (
    <div className="overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#0e0d15] shadow-[0_60px_160px_-40px_rgba(124,77,255,0.45)]">
      <div className="flex items-center gap-2 border-b border-white/[0.07] px-5 py-3.5">
        <span className="h-3 w-3 rounded-full bg-white/10" />
        <span className="h-3 w-3 rounded-full bg-white/10" />
        <span className="h-3 w-3 rounded-full bg-white/10" />
        <span className="ml-4 truncate rounded-md bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-muted-foreground">
          sentinel · ROAS overview
        </span>
        <span className="ml-auto flex items-center gap-2 text-[11px] text-muted-foreground">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Live
        </span>
      </div>
      <div className="grid gap-4 p-4 sm:p-6">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{k.label}</p>
              <p className="mt-2 font-heading text-2xl font-semibold tracking-tight">{k.value}</p>
              <p className={`mt-1 text-xs ${k.delta.startsWith("−") ? "text-rose-300" : "text-emerald-300"}`}>{k.delta} vs last period</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 sm:p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">ROAS vs. spend</p>
              <p className="text-xs text-muted-foreground">Google Ads × Shopify revenue</p>
            </div>
            <div className="hidden gap-1 rounded-full bg-white/[0.04] p-1 text-[11px] sm:flex">
              {["7d", "14d", "30d"].map((r, i) => (
                <span key={r} className={`rounded-full px-3 py-1 ${i === 1 ? "bg-white/10 text-foreground" : "text-muted-foreground"}`}>
                  {r}
                </span>
              ))}
            </div>
          </div>
          <Chart />
        </div>
      </div>
    </div>
  );
}

export function ProductShowcase({ href }: { href: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const rotateX = useTransform(smooth, [0, 1], [38, 0]);
  const scale = useTransform(smooth, [0, 1], [0.82, 1]);
  const y = useTransform(smooth, [0, 1], [120, 0]);

  return (
    <section ref={ref} id="products" className="relative overflow-hidden px-6 py-28 sm:py-40">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[60vmin] w-[90vmin] -translate-x-1/2 rounded-full bg-[#7c4dff]/20 blur-[160px]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow>Tools we are busy building</Eyebrow>
            <h2 className="mt-6 max-w-2xl font-heading text-4xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl">
              <SplitText text="Sentinel" wordClassName="font-serif font-normal italic text-gradient" />{" "}
              <SplitText text="Dashboard" delay={0.1} />
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground">
                Real-time ROAS dashboard for e-commerce. Combines Google Ads campaign performance, Shopify revenue data,
                and cross-platform metrics into a single view for store owners and agencies.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.25} className="flex flex-col items-start gap-4 md:items-end">
            <div className="flex flex-wrap gap-2">
              {["Google Ads API", "Shopify API", "ROAS"].map((t) => (
                <span key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground">
                  {t}
                </span>
              ))}
            </div>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-medium"
              data-cursor="Open"
            >
              Open tool
              <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>

        <div className="mt-16 [perspective:1600px]">
          <motion.div style={{ rotateX, scale, y, transformOrigin: "50% 0%" }}>
            <Dashboard />
          </motion.div>
          <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground/60">
            Interface preview · sample data
          </p>
        </div>
      </div>
    </section>
  );
}
