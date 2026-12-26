"use client";

import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Icon } from "./Icon";
import { AUDIENCES } from "./landing-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function AudienceSection() {
  const [open, setOpen] = useState<string[]>(["ngos"]);

  return (
    <section
      id="audience"
      className="mc-section border-b border-border bg-card"
    >
      <div className="mx-auto grid container gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Reveal>
            <SectionHeading
              index="05"
              eyebrow="Who it is for"
              title="Built for organizations where every record matters."
              description="A flexible foundation for teams managing members, credit, and collections across one or multiple locations. Select an organization type to see the planned capability areas most relevant to it."
            />
          </Reveal>
          <Reveal delay={80}>
            <a
              href="#contact"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "mt-8 gap-2 px-4 text-xs font-semibold",
              })}
            >
              Discuss your organization
              <ArrowUpRight className="size-4" />
            </a>
          </Reveal>
        </div>

        <Reveal delay={60}>
          <Accordion
            value={open}
            onValueChange={(value) => setOpen(value.map(String))}
            className="border-t border-border"
          >
            {AUDIENCES.map((audience, index) => (
              <AccordionItem
                key={audience.title}
                value={audience.title.toLowerCase().replace(/\s+/g, "-")}
                className="border-b border-border"
              >
                <AccordionTrigger className="group gap-4 py-5 text-left hover:no-underline">
                  <span className="flex items-center gap-4">
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="grid size-9 shrink-0 place-items-center border border-border bg-background text-chart-1">
                      <Icon name={audience.icon} className="size-4" />
                    </span>
                    <span className="font-heading text-[16px] font-bold tracking-tight text-foreground group-hover:text-chart-1">
                      {audience.title}
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-5 pl-[3.25rem]">
                  <p className="text-[13px] leading-relaxed text-muted-foreground">
                    {audience.description}
                  </p>
                  <Separator className="my-3.5 w-10 bg-chart-1/50" />
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-chart-1">
                    Relevant planned modules
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {audience.focus.map((item) => (
                      <Badge
                        key={item}
                        variant="secondary"
                        className="font-normal"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
