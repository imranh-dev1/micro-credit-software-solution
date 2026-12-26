"use client";

import { Info } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Icon } from "./Icon";
import { FEATURE_GROUPS, FEATURES } from "./landing-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Filter = "All" | (typeof FEATURE_GROUPS)[number];

export function FeaturesSection() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible =
    filter === "All" ? FEATURES : FEATURES.filter((f) => f.group === filter);
  const [lead, ...rest] = visible;

  return (
    <section
      id="features"
      className="mc-section border-b border-border bg-background"
    >
      <div className="mx-auto container px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              index="02"
              eyebrow="Proposed capabilities"
              title={
                <>
                  A structured system for{" "}
                  <span className="text-chart-1">every credit workflow.</span>
                </>
              }
              description="Fourteen planned capability areas covering borrower intake, loan servicing, collections, savings, access control, and reporting — organized around how microfinance teams actually work."
            />
            <Badge
              variant="outline"
              className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em]"
            >
              14 planned modules
            </Badge>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <Card className="mt-8 border border-chart-1/40 bg-accent/40">
            <CardContent className="flex items-start gap-3 p-4 text-xs leading-relaxed text-muted-foreground sm:p-5">
              <Info className="mt-0.5 size-4 shrink-0 text-chart-1" />
              <p>
                <strong className="font-semibold text-foreground">
                  Development stage:
                </strong>{" "}
                All capabilities below are proposed modules on the product
                roadmap, not completed features. Interface previews on this page
                are illustrative concepts.
              </p>
            </CardContent>
          </Card>
        </Reveal>

        <Tabs
          value={filter}
          onValueChange={(value) => setFilter(value as Filter)}
          className="mt-9"
        >
          <TabsList className="w-full justify-start gap-1 overflow-x-auto border-b border-border bg-transparent">
            {(["All", ...FEATURE_GROUPS] as Filter[]).map((group) => (
              <TabsTrigger
                key={group}
                value={group}
                className="rounded-none border-b-2 border-b-transparent data-[active]:border-chart-1 data-[active]:bg-transparent"
              >
                {group === "All" ? "All capabilities" : group}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value={filter} className="mt-7">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {lead && (
                <Card key={lead.title} className="bg-card sm:col-span-2">
                  <CardHeader className="border-b border-border pb-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[11px] text-chart-1">
                          01
                        </span>
                        <Icon
                          name={lead.icon}
                          className="size-4 text-chart-1"
                        />
                        <CardTitle className="font-heading text-[16px] font-bold tracking-tight">
                          {lead.title}
                        </CardTitle>
                      </div>
                      <Badge
                        variant="secondary"
                        className="font-mono text-[9px] uppercase tracking-[0.1em]"
                      >
                        Planned
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="flex flex-col justify-between gap-4 pt-4 sm:flex-row sm:items-end">
                    <CardDescription className="max-w-xl text-[13px] leading-relaxed">
                      {lead.description}
                    </CardDescription>
                    <span className="font-mono shrink-0 text-[10px] uppercase tracking-[0.12em] text-chart-1">
                      {lead.group}
                    </span>
                  </CardContent>
                </Card>
              )}

              {rest.map((feature, index) => (
                <Card
                  key={feature.title}
                  className="bg-card transition-colors hover:ring-chart-1/50"
                >
                  <CardContent className="flex h-full flex-col p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[10px] text-muted-foreground">
                          {String(index + 2).padStart(2, "0")}
                        </span>
                        <Icon
                          name={feature.icon}
                          className="size-4 text-chart-1"
                        />
                      </div>
                      <Badge
                        variant="outline"
                        className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground"
                      >
                        Planned
                      </Badge>
                    </div>
                    <h3 className="mt-4 font-heading text-[15px] font-bold tracking-tight text-foreground">
                      {feature.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                    <Separator className="mt-4 mb-3 w-8 bg-chart-1/40" />
                    <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-chart-1">
                      {feature.group}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
