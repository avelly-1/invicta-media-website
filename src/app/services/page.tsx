import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon, Eyebrow, Magnetic, Reveal, SplitText, Tilt, btnPrimary } from "@/components/site/fx";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Invicta Media builds tools for e-commerce businesses and agencies — Shopify store management, Google Ads optimization, and custom SaaS tooling.",
};

const services = [
  {
    title: "E-Commerce Store Management",
    badge: "Core Service",
    description:
      "We manage and optimize Shopify webshops for e-commerce businesses. From store setup and theme development to product catalog management and conversion optimization — we handle the full operational lifecycle so businesses can focus on growth.",
    features: [
      "Store setup and configuration",
      "Custom theme development",
      "Product catalog management",
      "Conversion rate optimization",
      "Inventory and order workflows",
    ],
  },
  {
    title: "Google Ads & ROAS Tools",
    badge: "Core Service",
    description:
      "We build tools that connect to the Google Ads API to give e-commerce businesses and agencies real-time insight into campaign performance, ROAS, and budget allocation. Our dashboards and automations help optimize ad spend across multiple stores.",
    features: [
      "Google Shopping & Search campaigns",
      "Real-time ROAS monitoring via Google Ads API",
      "Automated bid management tools",
      "Performance Max campaigns",
      "Budget allocation dashboards",
    ],
  },
  {
    title: "Custom SaaS & Integrations",
    badge: "Technology",
    description:
      "We build software tools that integrate with the Shopify API and Google Ads API to automate e-commerce operations. These tools are designed for businesses and agencies that need to manage multiple stores, sync product data, and generate unified performance reports.",
    features: [
      "Custom ROAS monitoring dashboards",
      "Product feed synchronization (Shopify ↔ Google Ads)",
      "Automated performance reporting",
      "Inventory management automation",
      "Multi-store management interfaces",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-20 pt-44 sm:pb-28 sm:pt-52">
        <div aria-hidden className="pointer-events-none absolute right-[-10%] top-0 h-[60vmin] w-[60vmin] rounded-full bg-[#7c4dff]/25 blur-[140px]" />
        <div aria-hidden className="pointer-events-none absolute left-[-10%] top-1/2 h-[50vmin] w-[50vmin] rounded-full bg-[#3b7bff]/15 blur-[140px]" />
        <div className="relative mx-auto max-w-6xl">
          <Reveal>
            <Eyebrow>What we build</Eyebrow>
          </Reveal>
          <h1 className="mt-8 max-w-4xl font-heading text-[clamp(3rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
            <SplitText text="Our" /> <SplitText text="services" delay={0.1} wordClassName="font-serif font-normal italic text-gradient pr-2" />
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              We&apos;re an agency that builds tools for e-commerce businesses and agencies — combining store management
              expertise with custom software development.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services detail */}
      <section className="relative px-6 pb-28 sm:pb-40">
        <div className="mx-auto max-w-6xl space-y-6">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={0.05}>
              <Tilt max={4}>
                <article className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#12111a] p-8 sm:p-12">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full blur-[110px]"
                    style={{ background: ["rgba(59,123,255,0.35)", "rgba(124,77,255,0.4)", "rgba(244,114,246,0.35)"][i % 3] }}
                  />
                  <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
                    <div>
                      <div className="flex items-center gap-4">
                        <span className="font-serif text-5xl italic leading-none text-gradient">{String(i + 1).padStart(2, "0")}</span>
                        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                          {service.badge}
                        </span>
                      </div>
                      <h2 className="mt-8 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">{service.title}</h2>
                      <p className="mt-5 leading-relaxed text-muted-foreground">{service.description}</p>
                    </div>
                    <div>
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground/70">Key capabilities</h3>
                      <ul className="mt-5 space-y-px overflow-hidden rounded-2xl border border-white/[0.08]">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3 bg-white/[0.025] px-5 py-3.5 text-sm">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0 text-[#a47bff]">
                              <path d="M13.3 4.3 6 11.6 2.7 8.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="border-y border-white/[0.07] px-6 py-28 sm:py-36">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Eyebrow>About</Eyebrow>
            <p className="mt-8 font-heading text-3xl font-medium leading-[1.2] tracking-[-0.025em] sm:text-4xl">
              We&apos;re an agency that builds tools for e-commerce businesses and agencies. Shopify stores, Google Ads, custom
              dashboards — <span className="font-serif italic text-gradient">we connect the dots.</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden px-6 py-32 sm:py-44">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[50vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7c4dff]/20 blur-[140px]" />
        <div className="relative mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-4xl font-semibold leading-[1] tracking-[-0.04em] sm:text-6xl">
            <SplitText text="Need tools for your" />{" "}
            <SplitText text="e-commerce business?" delay={0.15} wordClassName="font-serif font-normal italic text-gradient pr-1" />
          </h2>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
              We help e-commerce businesses and agencies build the software they need. Let&apos;s talk about what we can create
              for you.
            </p>
            <div className="mt-10">
              <Magnetic>
                <Link href="/contact" className={btnPrimary}>
                  Contact Us
                  <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
