import type { Metadata } from "next";
import { AnimatedHero } from "@/components/animated-hero";
import { FadeIn } from "@/components/fade-in";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Invicta Media. We build tools for e-commerce businesses and agencies.",
};

export default function ContactPage() {
  return (
    <>
      <AnimatedHero>
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <div className="mx-auto max-w-2xl">
            <FadeIn>
              <div className="text-center">
                <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
                  Get in Touch
                </h1>
                <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                  Interested in working together? Tell us about your project and
                  we&apos;ll get back to you as soon as possible.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={150}>
              <ContactForm />
            </FadeIn>

            <FadeIn delay={250}>
              <div className="mt-10 text-center text-sm text-muted-foreground">
                <p>
                  Or email us directly at{" "}
                  <a
                    href="mailto:support@invicta-media.co"
                    className="underline text-foreground hover:text-[#6366f1] transition-colors"
                  >
                    support@invicta-media.co
                  </a>
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </AnimatedHero>
    </>
  );
}
