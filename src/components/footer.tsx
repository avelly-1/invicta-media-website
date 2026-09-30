import Link from "next/link";

const columns = [
  {
    title: "Navigation",
    links: [
      { href: "/", label: "Home" },
      { href: "/services", label: "Services" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07]">
      <div aria-hidden className="pointer-events-none absolute bottom-[-40%] left-1/2 h-[60vmin] w-[120vmin] -translate-x-1/2 rounded-full bg-[#7c4dff]/15 blur-[140px]" />
      <div className="relative mx-auto max-w-6xl px-6 pt-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5 font-heading text-[15px] font-semibold">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo-mark.svg" alt="" className="h-7 w-7" />
              Invicta Media
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Building powerful tools for e-commerce businesses and agencies. We help brands scale through custom
              software, advertising optimization, and store management.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground/70">{col.title}</h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-white/80 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground/70">Contact</h3>
            <p className="mt-5 text-sm text-muted-foreground">Support</p>
            <a href="mailto:support@invicta-media.co" className="mt-1 inline-block text-sm text-white/80 transition-colors hover:text-white">
              support@invicta-media.co
            </a>
          </div>
        </div>

        <p
          aria-hidden
          className="mt-24 select-none whitespace-nowrap text-center font-heading text-[18.5vw] font-semibold leading-[0.75] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.14)] lg:text-[13.4rem]"
        >
          Invicta
        </p>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] py-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} Invicta Media. All rights reserved.</p>
          <div className="flex items-center gap-5 text-xs text-muted-foreground">
            <Link href="/privacy" className="transition-colors hover:text-foreground">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-foreground">
              Terms
            </Link>
            <a href="mailto:support@invicta-media.co" className="transition-colors hover:text-foreground">
              support@invicta-media.co
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
