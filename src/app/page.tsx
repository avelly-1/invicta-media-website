import { Hero } from "@/components/site/hero";
import { VelocityMarquee } from "@/components/site/velocity-marquee";
import { ServicesStack, type StackService } from "@/components/site/services-stack";
import { ProductShowcase } from "@/components/site/product-showcase";
import { ProcessTrack, type Step } from "@/components/site/process-track";
import { OrbitCta } from "@/components/site/orbit-cta";
import { Eyebrow, Reveal, ScrollText, Tilt } from "@/components/site/fx";
import { Counter } from "@/components/motion";

const services: StackService[] = [
  {
    title: "E-Commerce Tooling",
    description:
      "Custom tools that help e-commerce businesses and agencies manage Shopify stores, sync product feeds, and automate operations at scale.",
    points: ["Shopify store management", "Product feed sync", "Operations automation", "Multi-store tooling"],
    glow: "rgba(59,123,255,0.45)",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
  },
  {
    title: "ROAS & Ad Intelligence",
    description:
      "Real-time dashboards powered by the Google Ads API that give businesses and agencies insight into campaign performance and budget allocation. Our Google Ads API integration reads campaign metrics, conversion data, and budget allocation from our users' own Google Ads accounts (with their explicit OAuth consent) to power real-time performance dashboards. We do not modify campaigns or access billing information.",
    points: ["Read-only Google Ads access", "Explicit OAuth consent", "Campaign & conversion metrics", "Budget allocation insight"],
    glow: "rgba(124,77,255,0.5)",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
  },
  {
    title: "API Integrations",
    description:
      "We connect Shopify, Google Ads, and other platforms through custom integrations — automating product management, inventory, and reporting.",
    points: ["Shopify ↔ Google Ads", "Inventory automation", "Automated reporting", "Webhooks & GraphQL"],
    glow: "rgba(244,114,246,0.45)",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
      </svg>
    ),
  },
];

const techStack = [
  "Shopify API",
  "Google Ads API",
  "Next.js",
  "React",
  "Node.js",
  "TypeScript",
  "Vercel",
  "PostgreSQL",
  "Tailwind CSS",
  "REST APIs",
  "GraphQL",
  "Webhooks",
];

const processSteps: Step[] = [
  {
    step: "01",
    title: "Discovery & Scoping",
    description: "We analyze your current e-commerce stack, identify bottlenecks, and define what tools will deliver the highest ROI.",
  },
  {
    step: "02",
    title: "Architecture & Design",
    description: "We design the technical architecture, API integrations, and user interfaces — building for scale from day one.",
  },
  {
    step: "03",
    title: "Development & Integration",
    description: "We build, integrate with your existing platforms (Shopify, Google Ads, etc.), and iterate based on real-world usage.",
  },
  {
    step: "04",
    title: "Launch & Optimization",
    description: "We deploy, monitor performance, and continuously optimize. Our tools are built to grow with your business.",
  },
];

const stats = [
  { value: 15, suffix: "+", label: "Tools Built", sublabel: "Custom SaaS products" },
  { value: 50, suffix: "M+", label: "API Calls / Month", sublabel: "Processed reliably" },
  { value: 99, suffix: "%", label: "Uptime", sublabel: "Across all platforms" },
  { value: 8, suffix: "+", label: "Integrations", sublabel: "Shopify, Google Ads, etc." },
];

const statusRows = [
  { label: "Shopify Stores", value: "Active", color: "bg-emerald-400" },
  { label: "Google Ads API", value: "Connected", color: "bg-[#3b7bff]" },
  { label: "Custom Dashboards", value: "Live", color: "bg-[#a47bff]" },
  { label: "Product Feeds", value: "Synced", color: "bg-[#f472f6]" },
];

export default function Home() {
  return (
    <>
      <Hero />

      <VelocityMarquee rows={[techStack.slice(0, 6), techStack.slice(6)]} />

      {/* ── About ───────────────────────────── */}
      <section id="about" className="relative px-6 py-28 sm:py-40">
        <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div>
            <Eyebrow>About us</Eyebrow>
            <ScrollText
              className="mt-8 font-heading text-3xl font-medium leading-[1.2] tracking-[-0.025em] sm:text-[2.6rem]"
              text="Invicta Media isn't just another agency. We're a team of builders who run our own e-commerce stores and know firsthand what tools are missing in the market. That's why we build them."
            />
            <Reveal>
              <p className="mt-10 max-w-xl leading-relaxed text-muted-foreground">
                We combine deep e-commerce experience with software engineering to create tools that actually solve real
                problems — from ROAS monitoring dashboards that connect directly to the Google Ads API, to automated
                product feed systems that keep Shopify and advertising channels perfectly in sync.
              </p>
              <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
                Whether you&apos;re an e-commerce brand looking to scale or an agency that needs better tooling — we build
                the software infrastructure that makes it happen.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <Tilt max={12} className="mx-auto max-w-sm">
              <div className="relative rounded-[2rem] border border-white/10 bg-[#12111a]/90 p-7 shadow-[0_50px_120px_-40px_rgba(124,77,255,0.6)] backdrop-blur-xl">
                <div aria-hidden className="absolute -inset-px -z-10 rounded-[2rem] bg-gradient-brand opacity-30 blur-2xl" />
                <div className="flex items-center gap-4 [transform:translateZ(40px)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/logo-mark.svg" alt="" className="h-12 w-12" />
                  <div>
                    <p className="font-heading text-lg font-semibold">Invicta Media</p>
                    <p className="text-sm text-muted-foreground">E-Commerce Agency</p>
                  </div>
                </div>
                <div className="mt-7 space-y-2.5 [transform:translateZ(24px)]">
                  {statusRows.map((row) => (
                    <div key={row.label} className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3">
                      <span className="text-sm">{row.label}</span>
                      <span className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className={`h-2 w-2 animate-pulse rounded-full ${row.color}`} />
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Tilt>
          </Reveal>
        </div>
      </section>

      {/* ── Stats ───────────────────────────── */}
      <section className="px-6">
        <div className="mx-auto grid max-w-6xl grid-cols-2 overflow-hidden rounded-[2rem] border border-white/[0.08] lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08} className="border-white/[0.08] p-8 even:border-l lg:border-l lg:first:border-l-0 [&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0 sm:p-10">
              <p className="font-heading text-5xl font-semibold tracking-tight sm:text-6xl">
                <Counter target={stat.value} suffix={stat.suffix} className="text-gradient" />
              </p>
              <p className="mt-4 text-sm font-medium">{stat.label}</p>
              <p className="mt-1 text-xs text-muted-foreground">{stat.sublabel}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <ServicesStack services={services} />

      <ProductShowcase href="https://sentinel-dashboard-one.vercel.app" />

      <ProcessTrack steps={processSteps} />

      <OrbitCta items={techStack} />
    </>
  );
}
