import { ArrowRight, ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { HeroDashboard } from "./HeroDashboard";
import { CONTACT } from "./landing-data";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section
      id="home"
      className="mc-section border-b border-border bg-background"
    >
      <div className="mx-auto grid container items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14 lg:py-28">
        <div className="max-w-xl">
          <Badge
            variant="outline"
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
          >
            Microfinance Operations · Concept in development
          </Badge>

          <h1 className="mt-7 text-balance font-heading text-[2.5rem] font-bold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-[3.3rem] lg:text-[3.6rem]">
            Simplify Microfinance.{" "}
            <span className="text-chart-1">Empower Financial Growth.</span>
          </h1>

          <p className="mt-6 text-pretty text-[15px] leading-[1.8] text-muted-foreground sm:text-base">
            A centralized software concept for managing borrowers, loans,
            installments, collections, and branch reporting — designed to
            replace scattered registers with a clear, dependable workflow.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className={buttonVariants({
                size: "lg",
                className: "gap-2 px-5 text-xs font-semibold",
              })}
            >
              Request a Demo
              <ArrowUpRight className="size-4" />
            </a>
            <a
              href="#features"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "gap-2 px-5 text-xs font-semibold",
              })}
            >
              Explore Capabilities
              <ArrowRight className="size-4" />
            </a>
          </div>

          <Separator className="mt-10" />

          <div className="mt-5 grid gap-2.5 text-xs text-muted-foreground sm:grid-cols-2">
            <span className="flex items-center gap-2">
              <Check className="size-3.5 shrink-0 text-chart-1" />
              Centralized borrower &amp; loan records
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="size-3.5 shrink-0 text-chart-1" />
              Role-based access architecture
            </span>
            <span className="flex items-center gap-2">
              <Check className="size-3.5 shrink-0 text-chart-1" />
              Planned multi-branch reporting
            </span>
            <span className="flex items-center gap-2">
              <Check className="size-3.5 shrink-0 text-chart-1" />
              Built by {CONTACT.name}
            </span>
          </div>
        </div>

        <Reveal delay={80}>
          <HeroDashboard />
        </Reveal>
      </div>
    </section>
  );
}
