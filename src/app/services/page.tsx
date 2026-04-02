import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { FadeIn } from "@/components/fade-in";
import { AnimatedHero } from "@/components/animated-hero";

const btnPrimary =
  "inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80";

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
      <AnimatedHero>
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <FadeIn>
              <Badge variant="secondary" className="mb-4">
                What We Build
              </Badge>
            </FadeIn>
            <FadeIn delay={100}>
              <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
                Our Services
              </h1>
            </FadeIn>
            <FadeIn delay={200}>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                We&apos;re an agency that builds tools for e-commerce businesses and
                agencies — combining store management expertise with custom software
                development.
              </p>
            </FadeIn>
          </div>
        </div>
      </AnimatedHero>

      <Separator />

      {/* Services detail */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute right-0 top-1/3 h-64 w-64 rounded-full bg-[#a855f7]/5 blur-3xl animate-float-delayed" />
          <div className="absolute left-0 bottom-1/4 h-48 w-48 rounded-full bg-[#6366f1]/5 blur-3xl animate-float" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <div className="space-y-12">
            {services.map((service, i) => (
              <FadeIn key={service.title} delay={i * 100}>
                <Card className="transition-all duration-300 hover:shadow-md">
                  <CardContent className="pt-6">
                    <div className="flex flex-col gap-6 lg:flex-row lg:gap-12">
                      <div className="flex-1">
                        <Badge variant="outline" className="mb-3">
                          {service.badge}
                        </Badge>
                        <h2 className="font-heading text-2xl font-bold">
                          {service.title}
                        </h2>
                        <p className="mt-3 text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                      <div className="lg:w-80 shrink-0">
                        <h3 className="text-sm font-semibold mb-3">Key Capabilities</h3>
                        <ul className="space-y-2">
                          {service.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0 text-[#6366f1]">
                                <path d="M13.3 4.3 6 11.6 2.7 8.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* About */}
      <section className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-xl text-center">
          <FadeIn>
            <p className="text-sm font-medium text-[#a855f7] uppercase tracking-widest">About</p>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight">
              Invicta Media
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We&apos;re an agency that builds tools for e-commerce businesses and agencies.
              Shopify stores, Google Ads, custom dashboards — we connect the dots.
            </p>
          </FadeIn>
        </div>
      </section>

      <Separator />

      {/* CTA */}
      <AnimatedHero>
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-heading text-3xl font-bold tracking-tight">
                Need tools for your e-commerce business?
              </h2>
              <p className="mt-4 text-muted-foreground">
                We help e-commerce businesses and agencies build the software they
                need. Let&apos;s talk about what we can create for you.
              </p>
              <div className="mt-8">
                <a href="/contact" className={btnPrimary}>
                  Contact Us
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </AnimatedHero>
    </>
  );
}
