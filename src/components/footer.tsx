import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2.5 font-heading text-sm font-semibold">
              <Image
                src="/logo.png"
                alt="Invicta Media"
                width={24}
                height={24}
                className="h-6 w-6"
              />
              Invicta Media
            </Link>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Building powerful tools for e-commerce businesses and agencies. We help brands scale through custom software, advertising optimization, and store management.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold">Navigation</h3>
            <ul className="mt-2 space-y-1">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold">Legal</h3>
            <ul className="mt-2 space-y-1">
              <li>
                <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6">
          <h3 className="font-heading text-sm font-semibold">Contact</h3>
          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
            <li>
              General:{" "}
              <a href="mailto:info@invicta-media.co" className="hover:text-foreground transition-colors">
                info@invicta-media.co
              </a>
            </li>
            <li>
              Support:{" "}
              <a href="mailto:support@invicta-media.co" className="hover:text-foreground transition-colors">
                support@invicta-media.co
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Invicta Media. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              Terms
            </Link>
            <a href="mailto:support@invicta-media.co" className="hover:text-foreground transition-colors">
              support@invicta-media.co
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
