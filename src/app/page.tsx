import Link from "next/link";
import Image from "next/image";
import {
  FadeUp,
  ScaleIn,
  SlideIn,
  TiltCard,
  TextReveal,
  Marquee,
  GlowSection,
  AnimatedDivider,
  Counter,
  Magnetic,
  Parallax,
} from "@/components/motion";
import { HeroBackground } from "@/components/hero-background";
import { HorizontalBeam, VerticalBeam, OrbitingDot, AnimatedGrid } from "@/components/animated-beams";
import { Card, CardContent } from "@/components/ui/card";

const btnPrimary =
  "inline-flex h-11 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition-all hover:scale-105 hover:shadow-lg hover:shadow-foreground/10 active:scale-[0.98]";
const btnOutline =
  "inline-flex h-11 items-center justify-center rounded-full border border-border bg-background/50 backdrop-blur-sm px-6 text-sm font-medium transition-all hover:scale-105 hover:bg-background hover:shadow-lg hover:shadow-border/20 active:scale-[0.98]";

const products = [
  {
    title: "Sentinel Dashboard",
    description:
      "Real-time ROAS dashboard for e-commerce. Combines Google Ads campaign performance, Shopify revenue data, and cross-platform metrics into a single view for store owners and agencies.",
    href: "https://sentinel-dashboard-one.vercel.app",
    tags: ["Google Ads API", "Shopify API", "ROAS"],
  },
];

const services = [
  {
    title: "E-Commerce Tooling",
    description:
      "Custom tools that help e-commerce businesses and agencies manage Shopify stores, sync product feeds, and automate operations at scale.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
    ),
    gradient: "from-blue-500/20 to-indigo-500/20",
    iconColor: "text-blue-500",
  },
  {
    title: "ROAS & Ad Intelligence",
    description:
      "Real-time dashboards powered by the Google Ads API that give businesses and agencies insight into campaign performance and budget allocation. Our Google Ads API integration reads campaign metrics, conversion data, and budget allocation from our users' own Google Ads accounts (with their explicit OAuth consent) to power real-time performance dashboards. We do not modify campaigns or access billing information.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
    gradient: "from-violet-500/20 to-purple-500/20",
    iconColor: "text-violet-500",
  },
  {
    title: "API Integrations",
    description:
      "We connect Shopify, Google Ads, and other platforms through custom integrations — automating product management, inventory, and reporting.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
      </svg>
    ),
    gradient: "from-fuchsia-500/20 to-pink-500/20",
    iconColor: "text-fuchsia-500",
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

const processSteps = [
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

export default function Home() {
  return (
    <>
      {/* ═══════════════════════════════════════════
          HERO
          ═══════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <HeroBackground />

        {/* Animated beams on hero edges */}
        <HorizontalBeam className="absolute top-0 left-0 right-0" duration={5} />
        <HorizontalBeam className="absolute bottom-0 left-0 right-0" duration={6} delay={2} color="from-transparent via-[#ec4899]/30 to-transparent" />
        <VerticalBeam className="absolute top-0 bottom-0 left-0 h-full" duration={6} delay={1} />
        <VerticalBeam className="absolute top-0 bottom-0 right-0 h-full" duration={7} delay={3} color="from-transparent via-[#ec4899]/30 to-transparent" />

        <div className="relative mx-auto max-w-6xl px-6 py-32 text-center">
          <FadeUp delay={0.2}>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border/50 bg-muted/50 backdrop-blur-sm px-4 py-1.5 text-sm text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6366f1] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#6366f1]" />
              </span>
              E-Commerce Agency &amp; Tool Builder
            </div>
          </FadeUp>

          <h1 className="font-heading text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl">
            <TextReveal text="We build tools" delay={0.3} />
            <br />
            <TextReveal text="that power" delay={0.5} />
            <span className="inline-block overflow-hidden ml-[0.25em]">
              <FadeUp delay={0.7} className="inline-block">
                <span className="bg-gradient-to-r from-[#6366f1] via-[#a855f7] to-[#ec4899] bg-clip-text text-transparent">
                  growth
                </span>
              </FadeUp>
            </span>
          </h1>

          <FadeUp delay={0.9}>
            <p className="mx-auto mt-8 max-w-2xl text-lg text-muted-foreground leading-relaxed sm:text-xl">
              Invicta Media is an agency that builds software tools for e-commerce
              businesses and agencies. From ROAS dashboards to automated product feeds —
              we build the infrastructure that scales.
            </p>
          </FadeUp>

          <FadeUp delay={1.1}>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Magnetic>
                <Link href="/services" className={btnPrimary}>
                  Explore Services
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="ml-2">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </Link>
              </Magnetic>
              <Magnetic>
                <a href="mailto:support@invicta-media.co" className={btnOutline}>
                  Get in Touch
                </a>
              </Magnetic>
            </div>
          </FadeUp>

          <FadeUp delay={1.5}>
            <div className="mt-20 flex flex-col items-center gap-2">
              <span className="text-xs text-muted-foreground/50 uppercase tracking-widest">Scroll</span>
              <div className="h-12 w-px bg-gradient-to-b from-muted-foreground/30 to-transparent relative overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-4 w-full bg-foreground/40 animate-[scrollDown_2s_ease-in-out_infinite]" />
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          TECH MARQUEE
          ═══════════════════════════════════════════ */}
      <section className="relative border-y border-border/50 bg-muted/20 py-6">
        <HorizontalBeam className="absolute top-0 left-0 right-0" duration={8} delay={0.5} color="from-transparent via-[#a855f7]/20 to-transparent" />
        <Marquee speed={25}>
          {techStack.map((tech) => (
            <span
              key={tech}
              className="flex items-center gap-2 text-sm text-muted-foreground/60 font-medium whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#6366f1]/40" />
              {tech}
            </span>
          ))}
        </Marquee>
      </section>

      {/* ═══════════════════════════════════════════
          STATS
          ═══════════════════════════════════════════ */}
      <GlowSection className="py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-2 gap-12 lg:grid-cols-4">
            {[
              { value: 15, suffix: "+", label: "Tools Built", sublabel: "Custom SaaS products" },
              { value: 50, suffix: "M+", label: "API Calls / Month", sublabel: "Processed reliably" },
              { value: 99, suffix: "%", label: "Uptime", sublabel: "Across all platforms" },
              { value: 8, suffix: "+", label: "Integrations", sublabel: "Shopify, Google Ads, etc." },
            ].map((stat, i) => (
              <FadeUp key={stat.label} delay={i * 0.1}>
                <div className="text-center">
                  <p className="font-heading text-4xl font-bold sm:text-5xl">
                    <Counter target={stat.value} suffix={stat.suffix} className="bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent" />
                  </p>
                  <p className="mt-2 text-sm font-medium">{stat.label}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{stat.sublabel}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </GlowSection>

      <AnimatedDivider className="mx-auto max-w-6xl" />

      {/* ═══════════════════════════════════════════
          SERVICES — 3D tilt cards with beams
          ═══════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <AnimatedGrid />

        {/* Orbiting dots decoration */}
        <OrbitingDot className="left-[10%] top-[20%]" radius={80} duration={10} color="#6366f1" size={4} />
        <OrbitingDot className="right-[15%] top-[30%]" radius={60} duration={12} delay={2} color="#a855f7" size={3} />
        <OrbitingDot className="left-[20%] bottom-[20%]" radius={50} duration={9} delay={4} color="#ec4899" size={3} />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <FadeUp>
              <p className="text-sm font-medium text-[#6366f1] uppercase tracking-widest">Services</p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                What We Build
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="mt-4 text-muted-foreground text-lg">
                Powerful tools and integrations that help e-commerce businesses
                and agencies operate more efficiently and scale faster.
              </p>
            </FadeUp>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <FadeUp key={service.title} delay={0.1 + i * 0.15}>
                <TiltCard>
                  <Card className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-500 hover:border-[#6366f1]/20 hover:shadow-2xl hover:shadow-[#6366f1]/5">
                    {/* Moving beam on top edge */}
                    <HorizontalBeam className="absolute top-0 left-0 right-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" duration={2} />

                    <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />

                    <CardContent className="relative pt-8 pb-8">
                      <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${service.gradient} ${service.iconColor} transition-transform duration-500 group-hover:scale-110`}>
                        {service.icon}
                      </div>
                      <h3 className="font-heading text-xl font-semibold">{service.title}</h3>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                      <div className="mt-6 flex items-center text-sm font-medium text-[#6366f1] opacity-0 transition-all duration-300 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0">
                        Learn more
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="ml-1 transition-transform group-hover:translate-x-1">
                          <path d="M3 8h10M9 4l4 4-4 4" />
                        </svg>
                      </div>
                    </CardContent>
                  </Card>
                </TiltCard>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <AnimatedDivider className="mx-auto max-w-6xl" />

      {/* ═══════════════════════════════════════════
          PRODUCTS — Tools we ship
          ═══════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <FadeUp>
              <p className="text-sm font-medium text-[#ec4899] uppercase tracking-widest">Products</p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Tools we are busy building
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="mt-4 text-muted-foreground text-lg">
                Software products we&apos;ve built and operate for e-commerce teams.
              </p>
            </FadeUp>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, i) => (
              <FadeUp key={product.title} delay={0.1 + i * 0.15}>
                <TiltCard>
                  <Card className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-500 hover:border-[#ec4899]/20 hover:shadow-2xl hover:shadow-[#ec4899]/5">
                    <CardContent className="relative pt-8 pb-8">
                      <h3 className="font-heading text-xl font-semibold">{product.title}</h3>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{product.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {product.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-border/50 bg-muted/40 px-2.5 py-0.5 text-xs text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <a
                        href={product.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center text-sm font-medium text-[#ec4899] transition-all hover:translate-x-0.5"
                      >
                        Open tool
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="ml-1">
                          <path d="M3 8h10M9 4l4 4-4 4" />
                        </svg>
                      </a>
                    </CardContent>
                  </Card>
                </TiltCard>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <AnimatedDivider className="mx-auto max-w-6xl" />

      {/* ═══════════════════════════════════════════
          ABOUT US
          ═══════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        {/* Background beams */}
        <VerticalBeam className="absolute top-0 bottom-0 left-[20%] h-full" duration={8} delay={0} />
        <VerticalBeam className="absolute top-0 bottom-0 right-[20%] h-full" duration={9} delay={3} color="from-transparent via-[#ec4899]/20 to-transparent" />

        <Parallax speed={0.2} className="absolute left-0 top-1/3 -z-10">
          <div className="h-[400px] w-[400px] rounded-full bg-[#6366f1]/5 blur-[120px]" />
        </Parallax>
        <Parallax speed={-0.2} className="absolute right-0 bottom-1/4 -z-10">
          <div className="h-[350px] w-[350px] rounded-full bg-[#ec4899]/5 blur-[120px]" />
        </Parallax>

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center">
            {/* Left — Text content */}
            <div>
              <FadeUp>
                <p className="text-sm font-medium text-[#a855f7] uppercase tracking-widest">About Us</p>
              </FadeUp>
              <FadeUp delay={0.1}>
                <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                  Built by operators,{" "}
                  <span className="bg-gradient-to-r from-[#6366f1] to-[#a855f7] bg-clip-text text-transparent">
                    for operators
                  </span>
                </h2>
              </FadeUp>
              <FadeUp delay={0.2}>
                <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
                  Invicta Media isn&apos;t just another agency. We&apos;re a team of builders who
                  run our own e-commerce stores and know firsthand what tools are missing
                  in the market. That&apos;s why we build them.
                </p>
              </FadeUp>
              <FadeUp delay={0.3}>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  We combine deep e-commerce experience with software engineering to create
                  tools that actually solve real problems — from ROAS monitoring dashboards
                  that connect directly to the Google Ads API, to automated product feed
                  systems that keep Shopify and advertising channels perfectly in sync.
                </p>
              </FadeUp>
              <FadeUp delay={0.4}>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Whether you&apos;re an e-commerce brand looking to scale or an agency that
                  needs better tooling — we build the software infrastructure that makes
                  it happen.
                </p>
              </FadeUp>
              <FadeUp delay={0.5}>
                <div className="mt-8">
                  <Magnetic>
                    <Link href="/services" className={btnPrimary}>
                      See What We Build
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="ml-2">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </Link>
                  </Magnetic>
                </div>
              </FadeUp>
            </div>

            {/* Right — Visual element */}
            <SlideIn direction="right" delay={0.3}>
              <div className="relative">
                {/* Card stack visual */}
                <div className="relative mx-auto max-w-sm">
                  {/* Background cards */}
                  <div className="absolute -right-4 -top-4 h-full w-full rounded-3xl border border-border/30 bg-card/20 backdrop-blur-sm rotate-3" />
                  <div className="absolute -right-2 -top-2 h-full w-full rounded-3xl border border-border/40 bg-card/30 backdrop-blur-sm rotate-1.5" />

                  {/* Main card */}
                  <div className="relative rounded-3xl border border-border/50 bg-card/60 backdrop-blur-md p-8 shadow-2xl">
                    <div className="flex items-center gap-4 mb-6">
                      <Image src="/logo.png" alt="Invicta Media" width={48} height={48} className="h-12 w-12" />
                      <div>
                        <h3 className="font-heading font-bold text-lg">Invicta Media</h3>
                        <p className="text-sm text-muted-foreground">E-Commerce Agency</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {[
                        { label: "Shopify Stores", value: "Active", color: "bg-green-500" },
                        { label: "Google Ads API", value: "Connected", color: "bg-blue-500" },
                        { label: "Custom Dashboards", value: "Live", color: "bg-violet-500" },
                        { label: "Product Feeds", value: "Synced", color: "bg-pink-500" },
                      ].map((item, i) => (
                        <ScaleIn key={item.label} delay={0.5 + i * 0.1}>
                          <div className="flex items-center justify-between rounded-xl border border-border/30 bg-background/50 px-4 py-3">
                            <span className="text-sm">{item.label}</span>
                            <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                              <span className={`h-2 w-2 rounded-full ${item.color} animate-pulse`} />
                              {item.value}
                            </span>
                          </div>
                        </ScaleIn>
                      ))}
                    </div>

                    {/* Orbiting dot on the card */}
                    <OrbitingDot className="left-1/2 top-1/2" radius={140} duration={15} color="#a855f7" size={4} delay={1} />
                  </div>
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      <AnimatedDivider className="mx-auto max-w-6xl" />

      {/* ═══════════════════════════════════════════
          PROCESS — Timeline with beams
          ═══════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <Parallax speed={0.3} className="absolute right-0 top-1/4 -z-10">
          <div className="h-[400px] w-[400px] rounded-full bg-[#6366f1]/5 blur-[120px]" />
        </Parallax>

        {/* Decorative beams */}
        <HorizontalBeam className="absolute top-[30%] left-0 right-0" duration={7} delay={1} color="from-transparent via-[#6366f1]/15 to-transparent" />
        <HorizontalBeam className="absolute top-[70%] left-0 right-0" duration={8} delay={4} color="from-transparent via-[#a855f7]/15 to-transparent" />

        <div className="relative mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <FadeUp>
              <p className="text-sm font-medium text-[#a855f7] uppercase tracking-widest">Process</p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                How We Work
              </h2>
            </FadeUp>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            {processSteps.map((step, i) => (
              <SlideIn key={step.step} delay={i * 0.15} direction={i % 2 === 0 ? "left" : "right"}>
                <div className="group relative flex gap-6 rounded-2xl border border-border/50 bg-card/30 p-6 backdrop-blur-sm transition-all duration-500 hover:bg-card/60 hover:border-[#a855f7]/20 hover:shadow-xl hover:shadow-[#a855f7]/5">
                  {/* Beam on hover */}
                  <HorizontalBeam className="absolute top-0 left-0 right-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" duration={2} color="from-transparent via-[#a855f7]/40 to-transparent" />

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6366f1] to-[#a855f7] text-white text-lg font-bold transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </SlideIn>
            ))}
          </div>
        </div>
      </section>

      <AnimatedDivider className="mx-auto max-w-6xl" />

      {/* ═══════════════════════════════════════════
          CTA
          ═══════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-[#6366f1]/5 via-transparent to-[#ec4899]/5" />
          <Parallax speed={-0.2} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="h-[600px] w-[600px] rounded-full bg-[#a855f7]/8 blur-[150px]" />
          </Parallax>
        </div>

        {/* Corner beams */}
        <HorizontalBeam className="absolute top-0 left-0 right-0" duration={6} color="from-transparent via-[#6366f1]/20 to-transparent" />
        <HorizontalBeam className="absolute bottom-0 left-0 right-0" duration={7} delay={3} color="from-transparent via-[#ec4899]/20 to-transparent" />
        <VerticalBeam className="absolute top-0 bottom-0 left-[10%] h-full" duration={8} delay={1} color="from-transparent via-[#6366f1]/10 to-transparent" />
        <VerticalBeam className="absolute top-0 bottom-0 right-[10%] h-full" duration={9} delay={5} color="from-transparent via-[#ec4899]/10 to-transparent" />

        <OrbitingDot className="left-[5%] top-[30%]" radius={40} duration={6} color="#6366f1" size={3} />
        <OrbitingDot className="right-[8%] bottom-[25%]" radius={50} duration={8} delay={2} color="#ec4899" size={3} />

        <div className="relative mx-auto max-w-6xl px-6">
          <FadeUp>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Ready to build something{" "}
                <span className="bg-gradient-to-r from-[#6366f1] via-[#a855f7] to-[#ec4899] bg-clip-text text-transparent">
                  powerful
                </span>
                ?
              </h2>
              <p className="mt-6 text-muted-foreground text-lg">
                We help e-commerce businesses and agencies build the software
                infrastructure they need to scale. Let&apos;s talk about your project.
              </p>
              <div className="mt-10 flex items-center justify-center gap-4">
                <Magnetic>
                  <Link href="/contact" className={btnPrimary}>
                    Start a Project
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="ml-2">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </Link>
                </Magnetic>
                <Magnetic>
                  <Link href="/services" className={btnOutline}>
                    View Services
                  </Link>
                </Magnetic>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
