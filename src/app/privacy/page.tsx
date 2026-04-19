import type { Metadata } from "next";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Invicta Media — how we collect, use, and protect your data.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <h1 className="font-heading text-4xl font-bold tracking-tight">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Last updated: April 2, 2026
      </p>

      <Separator className="my-8" />

      <div className="prose-sm space-y-8 text-muted-foreground leading-relaxed">
        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            1. Introduction
          </h2>
          <p className="mt-2">
            Invicta Media (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;)
            operates the website invicta-media.co. This Privacy Policy explains
            how we collect, use, disclose, and safeguard your information when
            you visit our website or interact with our services.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            2. Information We Collect
          </h2>
          <p className="mt-2">We may collect the following types of information:</p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>
              <strong>Personal Information:</strong> Name, email address, and
              other contact details you provide when reaching out to us.
            </li>
            <li>
              <strong>Usage Data:</strong> Information about how you access and
              use our website, including your IP address, browser type, pages
              visited, and time spent on pages.
            </li>
            <li>
              <strong>Cookies and Tracking Technologies:</strong> We use cookies
              and similar technologies to enhance your experience on our website.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            3. How We Use Your Information
          </h2>
          <p className="mt-2">We use the information we collect to:</p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>Operate and maintain our website.</li>
            <li>Respond to your inquiries and provide customer support.</li>
            <li>
              Analyze usage patterns to improve our website and services.
            </li>
            <li>
              Manage and optimize our e-commerce operations, including Shopify
              stores and Google Ads campaigns.
            </li>
            <li>
              Generate internal reports and dashboards using the Google Ads API
              and Shopify API for our own business purposes.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            4. Google Ads API &amp; Shopify API Usage
          </h2>
          <p className="mt-2">
            Invicta Media uses the Google Ads API and Shopify API exclusively
            for internal business purposes. Specifically:
          </p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>
              We access Google Ads data to build internal dashboards for
              monitoring Return on Ad Spend (ROAS) and campaign performance
              across our managed stores.
            </li>
            <li>
              We use the Shopify API to manage product catalogs, inventory, and
              order data for the stores we operate.
            </li>
            <li>
              Data obtained through these APIs is used solely for our internal
              operations and is not sold, shared, or disclosed to third parties.
            </li>
            <li>
              We comply with the{" "}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-foreground hover:text-primary"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            5. Data Sharing and Disclosure
          </h2>
          <p className="mt-2">
            We do not sell, rent, or trade your personal information. We may
            share information only in the following circumstances:
          </p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>
              <strong>Service Providers:</strong> We may share data with trusted
              third-party service providers who assist us in operating our
              website and business (e.g., hosting providers, analytics tools).
              These providers are contractually obligated to protect your data.
            </li>
            <li>
              <strong>Legal Requirements:</strong> We may disclose information if
              required to do so by law or in response to valid legal requests.
            </li>
            <li>
              <strong>Business Transfers:</strong> In the event of a merger,
              acquisition, or sale of assets, your information may be
              transferred as part of that transaction.
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            6. Data Security
          </h2>
          <p className="mt-2">
            We implement appropriate technical and organizational measures to
            protect your personal information against unauthorized access,
            alteration, disclosure, or destruction. However, no method of
            transmission over the Internet or electronic storage is 100% secure.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            7. Data Retention
          </h2>
          <p className="mt-2">
            We retain your personal information only for as long as necessary to
            fulfill the purposes outlined in this Privacy Policy, unless a
            longer retention period is required or permitted by law.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            8. Your Rights
          </h2>
          <p className="mt-2">
            Depending on your location, you may have certain rights regarding
            your personal data, including:
          </p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>The right to access your personal data.</li>
            <li>The right to request correction of inaccurate data.</li>
            <li>The right to request deletion of your data.</li>
            <li>The right to object to or restrict processing of your data.</li>
            <li>The right to data portability.</li>
          </ul>
          <p className="mt-2">
            To exercise any of these rights, please contact us at{" "}
            <a
              href="mailto:support@invicta-media.co"
              className="underline text-foreground hover:text-primary"
            >
              support@invicta-media.co
            </a>
            .
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            9. Cookies
          </h2>
          <p className="mt-2">
            Our website may use cookies to enhance your browsing experience.
            Cookies are small text files stored on your device. You can control
            cookie settings through your browser preferences. Disabling cookies
            may affect the functionality of our website.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            10. Third-Party Links
          </h2>
          <p className="mt-2">
            Our website may contain links to third-party websites. We are not
            responsible for the privacy practices or content of these external
            sites. We encourage you to review the privacy policies of any
            third-party sites you visit.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            11. Changes to This Privacy Policy
          </h2>
          <p className="mt-2">
            We may update this Privacy Policy from time to time. Any changes
            will be posted on this page with an updated revision date. We
            encourage you to review this policy periodically.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-foreground">
            12. Contact Us
          </h2>
          <p className="mt-2">
            For questions about this privacy policy or how we handle data,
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
