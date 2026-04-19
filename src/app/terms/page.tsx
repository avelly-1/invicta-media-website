import type { Metadata } from "next";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for Invicta Media — the rules and guidelines governing the use of our website and services.",
};

export default function TermsOfServicePage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <h1 className="font-heading text-4xl font-bold tracking-tight">
        Terms of Service
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Last updated: April 2, 2026
      </p>

      <Separator className="my-8" />

      <div className="prose-sm space-y-8 text-muted-foreground leading-relaxed">
        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            1. Acceptance of Terms
          </h2>
          <p className="mt-2">
            By accessing and using the Invicta Media website
            (invicta-media.co), you accept and agree to be bound by these Terms
            of Service. If you do not agree to these terms, please do not use
            our website.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            2. Description of Services
          </h2>
          <p className="mt-2">
            Invicta Media is an e-commerce agency and SaaS company that:
          </p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>
              Manages and operates multiple Shopify webshops.
            </li>
            <li>
              Runs and optimizes Google Ads campaigns for our managed stores.
            </li>
            <li>
              Builds and maintains internal software tools that integrate with
              the Google Ads API and Shopify API for ROAS monitoring, product
              management, and automated reporting.
            </li>
          </ul>
          <p className="mt-2">
            Our internal tools and API integrations are used exclusively for our
            own business operations and are not offered as a service to third
            parties.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            3. Use of Website
          </h2>
          <p className="mt-2">You agree to use our website only for lawful purposes and in a manner that does not:</p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>Infringe the rights of any third party.</li>
            <li>
              Restrict or inhibit anyone else&apos;s use and enjoyment of the
              website.
            </li>
            <li>
              Interfere with or disrupt the website or servers connected to it.
            </li>
            <li>
              Attempt to gain unauthorized access to any part of the website.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            4. Intellectual Property
          </h2>
          <p className="mt-2">
            All content on this website, including text, graphics, logos, and
            software, is the property of Invicta Media or its content suppliers
            and is protected by applicable intellectual property laws. You may
            not reproduce, distribute, modify, or create derivative works from
            any content on this website without our prior written consent.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            5. Disclaimer of Warranties
          </h2>
          <p className="mt-2">
            This website is provided on an &quot;as is&quot; and &quot;as
            available&quot; basis. Invicta Media makes no representations or
            warranties of any kind, express or implied, regarding the operation
            of the website or the information, content, or materials included on
            it. To the fullest extent permitted by applicable law, we disclaim
            all warranties, express or implied.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            6. Limitation of Liability
          </h2>
          <p className="mt-2">
            To the maximum extent permitted by law, Invicta Media shall not be
            liable for any damages arising from the use or inability to use this
            website or its content. This includes, but is not limited to,
            direct, indirect, incidental, punitive, and consequential damages.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            7. Third-Party Links
          </h2>
          <p className="mt-2">
            Our website may contain links to third-party websites. These links
            are provided for convenience only. Invicta Media does not endorse or
            assume responsibility for the content or practices of any
            third-party websites. You access third-party sites at your own risk.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            8. Privacy
          </h2>
          <p className="mt-2">
            Your use of this website is also governed by our{" "}
            <a
              href="/privacy"
              className="underline text-foreground hover:text-primary"
            >
              Privacy Policy
            </a>
            . Please review it to understand how we collect, use, and protect
            your information.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            9. Modifications to Terms
          </h2>
          <p className="mt-2">
            We reserve the right to modify these Terms of Service at any time.
            Changes will be effective immediately upon posting to this page. Your
            continued use of the website after any changes constitutes acceptance
            of the new terms.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            10. Governing Law
          </h2>
          <p className="mt-2">
            These Terms of Service shall be governed by and construed in
            accordance with the laws of the Netherlands. Any disputes arising
            from these terms shall be subject to the exclusive jurisdiction of
            the courts of the Netherlands.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            11. Contact
          </h2>
          <p className="mt-2">
            If you have any questions about these Terms of Service, please
            contact us at{" "}
            <a
              href="mailto:support@invicta-media.co"
              className="underline text-foreground hover:text-primary"
            >
              support@invicta-media.co
            </a>
            .
          </p>
          <p className="mt-2">
            <strong className="text-foreground">Invicta Media</strong>
            <br />
            Support:{" "}
            <a
              href="mailto:support@invicta-media.co"
              className="underline text-foreground hover:text-primary"
            >
              support@invicta-media.co
            </a>
            <br />
            General:{" "}
            <a
              href="mailto:info@invicta-media.co"
              className="underline text-foreground hover:text-primary"
            >
              info@invicta-media.co
            </a>
            <br />
            Website:{" "}
            <a
              href="https://invicta-media.co"
              className="underline text-foreground hover:text-primary"
            >
              invicta-media.co
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
