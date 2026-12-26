import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Icon } from "./Icon";
import { HOW_IT_WORKS } from "./landing-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="mc-section bg-background">
      <div className="mx-auto container px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <SectionHeading
              index="04"
              eyebrow="How it works"
              title="A clear path from setup to daily insight."
              description="The intended workflow is straightforward for branch staff and leadership alike — four connected stages designed around real microfinance operations."
            />
            <div className="hidden justify-end lg:flex">
              <Badge
                variant="outline"
                className="font-mono text-[10px] uppercase tracking-[0.12em]"
              >
                4 connected stages · Proposed workflow
              </Badge>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-0 border-t border-border lg:grid-cols-4">
          {HOW_IT_WORKS.map((item, index) => (
            <Reveal key={item.step} delay={index * 60}>
              <div className="relative flex gap-5 border-b border-border py-7 pr-6 lg:min-h-[290px] lg:flex-col lg:gap-0 lg:border-r lg:border-b-0 lg:py-8 lg:pr-8 lg:last:border-r-0">
                <div className="flex shrink-0 flex-col items-center">
                  <div className="flex size-10 items-center justify-center border border-chart-1/40 bg-accent text-chart-1">
                    <Icon name={item.icon} className="size-4" />
                  </div>
                  {index < HOW_IT_WORKS.length - 1 && (
                    <>
                      <Separator
                        orientation="vertical"
                        className="mt-3 min-h-10 flex-1 bg-border lg:hidden"
                      />
                      <ArrowRight className="mt-4 hidden size-3.5 text-chart-1 lg:block" />
                    </>
                  )}
                </div>

                <div className="min-w-0 pb-2 lg:mt-7 lg:pl-0">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-chart-1">
                    Stage {item.step}
                  </p>
                  <h3 className="mt-3 font-heading text-[16px] font-bold leading-snug tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
