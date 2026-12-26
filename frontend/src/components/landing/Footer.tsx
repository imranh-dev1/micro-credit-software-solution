import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { BrandLogo } from "./BrandLogo";
import { CONTACT, NAV_LINKS } from "./landing-data";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto container px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_1fr]">
          <div>
            <a
              href="#home"
              aria-label="MicroCredit — back to top"
              className="inline-block"
            >
              <BrandLogo />
            </a>
            <p className="mt-5 max-w-sm text-xs leading-relaxed text-muted-foreground">
              A centralized micro-credit management software concept designed to
              help NGOs, microfinance institutions, cooperative societies,
              micro-credit organizations, and financial service providers
              organize borrowers, loans, installments, and collections with
              greater clarity.
            </p>
            <p className="font-mono mt-4 text-[10px] uppercase tracking-[0.12em] text-chart-1">
              In active development · Illustrative previews
            </p>
          </div>

          <div>
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
              Quick navigation
            </h2>
            <nav
              aria-label="Footer navigation"
              className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs font-medium text-muted-foreground transition-colors hover:text-chart-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
              Contact
            </h2>
            <div className="mt-4 space-y-2.5 text-xs">
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-chart-1"
              >
                <Mail className="size-3.5 text-chart-1" />
                {CONTACT.email}
              </a>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-muted-foreground transition-colors hover:text-chart-1"
              >
                <MessageCircle className="size-3.5 text-chart-1" />
                {CONTACT.phone}
              </a>
              <p className="flex items-center gap-2.5 text-muted-foreground">
                <MapPin className="size-3.5 text-chart-1" />
                {CONTACT.location}
              </p>
              <div className="flex flex-wrap gap-4 pt-1">
                {[
                  { label: "LinkedIn", href: CONTACT.linkedin },
                  { label: "GitHub", href: CONTACT.github },
                  { label: "Portfolio", href: CONTACT.portfolio },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-chart-1"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Separator className="mt-12" />
        <div className="mt-6 flex flex-col gap-3 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {CONTACT.name}. All rights reserved.</p>
          <p>
            Designed &amp; developed by{" "}
            <a
              href="#about-developer"
              className="font-semibold text-foreground transition-colors hover:text-chart-1"
            >
              {CONTACT.name}
            </a>{" "}
            · Software Engineer
          </p>
        </div>
      </div>
    </footer>
  );
}
