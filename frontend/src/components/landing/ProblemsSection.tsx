import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { PROBLEMS } from "./landing-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function ProblemsSection() {
  return (
    <section
      id="problems"
      className="mc-section border-b border-border bg-card"
    >
      <div className="mx-auto grid container gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <SectionHeading
              index="01"
              eyebrow="The operational challenge"
              title="Every manual step creates a place for records to drift."
              description="Microfinance teams balance field collections, borrower histories, and reporting at the same time. When those records live in separate files, small gaps turn into daily friction."
            />
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-8 space-y-4">
              <p className="text-xs leading-relaxed text-muted-foreground">
                Each row below pairs a common operational bottleneck with the
                corresponding design response in the proposed platform.
              </p>
              <Badge
                variant="outline"
                className="font-mono text-[10px] uppercase tracking-[0.12em]"
              >
                8 challenges · 8 planned responses
              </Badge>
              <div>
                <a
                  href="#features"
                  className={buttonVariants({
                    variant: "link",
                    size: "sm",
                    className: "gap-1.5 px-0 text-xs font-semibold",
                  })}
                >
                  See proposed capabilities
                  <ArrowRight className="size-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="border-t border-border">
          {PROBLEMS.map((problem, index) => (
            <Reveal key={problem.number} delay={Math.min(index, 4) * 40}>
              <article className="grid gap-3 border-b border-border py-6 sm:grid-cols-[3rem_1fr] sm:gap-5 sm:py-7">
                <span className="font-mono text-xs font-medium text-chart-1">
                  {problem.number}
                </span>
                <div>
                  <h3 className="font-heading text-[17px] font-bold tracking-tight text-foreground">
                    {problem.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                    {problem.challenge}
                  </p>
                  <Separator className="my-3.5 w-10 bg-chart-1/50" />
                  <div className="border-l-2 border-chart-1/40 pl-3.5">
                    <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-chart-1">
                      Proposed response
                    </p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-foreground/85">
                      {problem.approach}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
