import type { Metadata } from "next";
import { Eyebrow, Reveal, SplitText } from "@/components/site/fx";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Invicta Media. We build tools for e-commerce businesses and agencies.",
};

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden px-6 pb-28 pt-44 sm:pb-40 sm:pt-52">
      <div aria-hidden className="pointer-events-none absolute right-[-10%] top-[10%] h-[60vmin] w-[60vmin] rounded-full bg-[#7c4dff]/25 blur-[140px]" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 left-[-15%] h-[50vmin] w-[50vmin] rounded-full bg-[#3b7bff]/15 blur-[140px]" />

      <div className="relative mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <Reveal>
            <Eyebrow>Contact</Eyebrow>
          </Reveal>
          <h1 className="mt-8 font-heading text-[clamp(3rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
            <SplitText text="Get in" /> <SplitText text="touch" delay={0.1} wordClassName="font-serif font-normal italic text-gradient pr-2" />
          </h1>
          <Reveal delay={0.25}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
              Interested in working together? Tell us about your project and we&apos;ll get back to you as soon as possible.
            </p>
            <div className="mt-12 border-t border-white/[0.08] pt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground/70">Or email us directly</p>
              <a
                href="mailto:support@invicta-media.co"
                className="mt-3 inline-block font-heading text-2xl font-medium tracking-tight transition-colors hover:text-[#a47bff] sm:text-3xl"
              >
                support@invicta-media.co
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
