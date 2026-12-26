import { ArrowRight, Check, Minus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Icon } from "./Icon";
import { BENEFITS } from "./landing-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const PILLARS = [
  "TypeScript",
  "React & Next.js",
  "Node.js",
  "PostgreSQL",
  "REST APIs",
  "JWT & RBAC",
  "Performance optimization",
  "Modular architecture",
];

const COMPARISON = [
  {
    area: "Record keeping",
    manual: "Paper registers and separate spreadsheets",
    proposed: "Linked borrower, loan, and transaction records",
  },
  {
    area: "Installments & interest",
    manual: "Repeated hand calculations and reconciliation",
    proposed: "Structured schedules and rule-based calculations",
  },
  {
    area: "Reporting & oversight",
    manual: "Totals compiled manually at period end",
    proposed: "Dashboards and summaries designed around daily activity",
  },
];

export function WhyChooseSection() {
  return (
    <section id="why-us" className="mc-section border-y border-border bg-card">
      <div className="mx-auto container px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <SectionHeading
              index="07"
              eyebrow="Why choose this solution"
              title="Practical value, backed by sound engineering."
              description="The goal is not just to digitize paperwork — it is to give microfinance teams a dependable, clear, and scalable way to run daily operations."
            />
            <Card className="bg-background">
              <CardContent className="p-5">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-chart-1">
                  Engineering foundations
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Built with technologies the developer uses in production SaaS
                  and marketplace applications.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {PILLARS.map((pillar) => (
                    <Badge
                      key={pillar}
                      variant="outline"
                      className="font-normal"
                    >
                      {pillar}
                    </Badge>
                  ))}
                </div>
                <a
                  href="#about-developer"
                  className={buttonVariants({
                    variant: "link",
                    size: "sm",
                    className: "mt-3 gap-1.5 px-0 text-xs font-semibold",
                  })}
                >
                  About the developer
                  <ArrowRight className="size-3.5" />
                </a>
              </CardContent>
            </Card>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="mt-12 overflow-x-auto border border-border bg-background">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-border bg-muted/40 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  <th className="px-5 py-3 font-medium">Operation</th>
                  <th className="px-5 py-3 font-medium">Manual workflow</th>
                  <th className="px-5 py-3 font-medium text-chart-1">
                    Proposed platform
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-[12.5px]">
                {COMPARISON.map((row) => (
                  <tr key={row.area}>
                    <td className="px-5 py-4 font-semibold text-foreground">
                      {row.area}
                    </td>
                    <td className="px-5 py-4 text-muted-foreground">
                      <span className="inline-flex items-start gap-2">
                        <Minus className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
                        {row.manual}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-foreground">
                      <span className="inline-flex items-start gap-2">
                        <Check className="mt-0.5 size-3.5 shrink-0 text-chart-1" />
                        {row.proposed}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-x-12 border-t border-border sm:grid-cols-2">
          {BENEFITS.map((benefit, index) => (
            <Reveal key={benefit.number} delay={Math.min(index, 3) * 40}>
              <div className="flex gap-4 border-b border-border py-5">
                <span className="font-mono text-[10px] font-medium text-chart-1">
                  {benefit.number}
                </span>
                <Icon
                  name={benefit.icon}
                  className="size-4 shrink-0 text-chart-1"
                />
                <div>
                  <h3 className="font-heading text-[14.5px] font-bold tracking-tight text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Separator className="mt-10" />
      </div>
    </section>
  );
}
