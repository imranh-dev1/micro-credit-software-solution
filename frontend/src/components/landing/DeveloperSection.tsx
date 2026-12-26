"use client";

import {
  ArrowUpRight,
  Briefcase,
  Code2,
  ExternalLink,
  Mail,
  MapPin,
} from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CONTACT, DEVELOPER } from "./landing-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const LINKS = [
  { label: "Email", href: `mailto:${CONTACT.email}` },
  { label: "LinkedIn", href: CONTACT.linkedin },
  { label: "GitHub", href: CONTACT.github },
  { label: "Portfolio", href: CONTACT.portfolio },
];

export function DeveloperSection() {
  const [tab, setTab] = useState("experience");

  return (
    <section id="about-developer" className="mc-section bg-background">
      <div className="mx-auto container px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            index="06"
            eyebrow="About the developer"
            title="Built by an engineer focused on reliable, maintainable software."
            description="Meet the developer behind MicroCredit and the engineering approach shaping this platform."
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <Reveal>
            <div className="border-l-2 border-chart-1 pl-6">
              <div className="flex items-center gap-4">
                <Avatar size="lg" className="size-14 border border-border">
                  <AvatarFallback className="font-heading text-lg font-bold">
                    IH
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-heading text-[21px] font-bold tracking-tight text-foreground">
                    {DEVELOPER.name}
                  </h3>
                  <p className="text-xs font-medium text-chart-1">
                    {DEVELOPER.role}
                  </p>
                  <p className="font-mono mt-1 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                    <MapPin className="size-3" />
                    {DEVELOPER.location}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-[13.5px] leading-[1.85] text-muted-foreground">
                {DEVELOPER.summary}
              </p>

              <Separator className="my-6" />

              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Languages
              </p>
              <p className="mt-1.5 text-xs text-foreground">
                {DEVELOPER.languages}
              </p>

              <p className="font-mono mt-6 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Connect directly
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className={buttonVariants({
                      variant: "outline",
                      size: "sm",
                      className: "gap-1.5 text-[11px] font-medium",
                    })}
                  >
                    {link.label}
                    {link.href.startsWith("mailto:") ? (
                      <Mail className="size-3" />
                    ) : (
                      <ArrowUpRight className="size-3" />
                    )}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <Tabs value={tab} onValueChange={(value) => setTab(String(value))}>
              <TabsList className="w-full justify-start gap-0 border-b border-border bg-transparent">
                <TabsTrigger
                  value="experience"
                  className="gap-1.5 rounded-none border-b-2 border-b-transparent data-[active]:border-chart-1 data-[active]:bg-transparent"
                >
                  <Briefcase className="size-3.5" />
                  Experience
                </TabsTrigger>
                <TabsTrigger
                  value="stack"
                  className="gap-1.5 rounded-none border-b-2 border-b-transparent data-[active]:border-chart-1 data-[active]:bg-transparent"
                >
                  <Code2 className="size-3.5" />
                  Technical stack
                </TabsTrigger>
                <TabsTrigger
                  value="projects"
                  className="gap-1.5 rounded-none border-b-2 border-b-transparent data-[active]:border-chart-1 data-[active]:bg-transparent"
                >
                  <ExternalLink className="size-3.5" />
                  Selected projects
                </TabsTrigger>
              </TabsList>

              <TabsContent value="experience" className="mt-6 space-y-4">
                {DEVELOPER.experience.map((role) => (
                  <Card key={role.company} className="bg-card">
                    <CardHeader className="border-b border-border pb-3">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <CardTitle className="font-heading text-[15px] font-bold">
                            {role.role}
                          </CardTitle>
                          <p className="mt-1 text-xs font-medium text-chart-1">
                            {role.company} · {role.location}
                          </p>
                        </div>
                        <Badge
                          variant="outline"
                          className="font-mono text-[10px]"
                        >
                          {role.period}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {role.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex gap-2.5 text-[12.5px] leading-relaxed text-muted-foreground"
                          >
                            <span className="mt-2 size-1 shrink-0 bg-chart-1" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="stack" className="mt-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  {DEVELOPER.skills.map((group) => (
                    <Card key={group.label} className="bg-card">
                      <CardHeader className="pb-2">
                        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-chart-1">
                          {group.label}
                        </p>
                      </CardHeader>
                      <CardContent className="flex flex-wrap gap-1.5">
                        {group.items.map((skill) => (
                          <Badge
                            key={skill}
                            variant="secondary"
                            className="font-normal"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="projects" className="mt-6 space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  {DEVELOPER.projects.map((project) => (
                    <Card key={project.name} className="bg-card">
                      <CardHeader className="pb-2">
                        <CardTitle className="font-heading text-[14px] font-bold leading-snug">
                          {project.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="flex flex-1 flex-col justify-between gap-4">
                        <p className="text-[12px] leading-relaxed text-muted-foreground">
                          {project.description}
                        </p>
                        <div className="flex flex-wrap gap-3 border-t border-border pt-3">
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-chart-1 hover:underline"
                          >
                            {project.linkLabel}
                            <ArrowUpRight className="size-3" />
                          </a>
                          <a
                            href={project.secondaryHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground hover:text-foreground"
                          >
                            {project.secondaryLabel}
                            <ArrowUpRight className="size-3" />
                          </a>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Card className="border border-chart-1/40 bg-accent/40">
                  <CardContent className="p-5">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-chart-1">
                      Development approach
                    </p>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-foreground/85">
                      {DEVELOPER.approach}
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
