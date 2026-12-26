"use client";

import {
  ArrowUpRight,
  Code2,
  Info,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { type FormEvent, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT } from "./landing-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function LinkedInGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.45c0-1.3-.02-2.97-1.81-2.97-1.81 0-2.09 1.42-2.09 2.88V21h-4V9Z" />
    </svg>
  );
}

function GitHubGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-1.96c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.19a11.05 11.05 0 0 1 5.79 0c2.21-1.5 3.18-1.19 3.18-1.19.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

const CHANNELS = [
  {
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    icon: Mail,
  },
  {
    label: "WhatsApp / Phone",
    value: CONTACT.phone,
    href: CONTACT.whatsapp,
    icon: MessageCircle,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/imranh-dev1",
    href: CONTACT.linkedin,
    icon: LinkedInGlyph,
  },
  {
    label: "GitHub",
    value: "github.com/imranh-dev1",
    href: CONTACT.github,
    icon: GitHubGlyph,
  },
  {
    label: "Portfolio",
    value: "imranh-dev-portfolio.vercel.app",
    href: CONTACT.portfolio,
    icon: Code2,
  },
];

export function ContactSection() {
  const [notice, setNotice] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice(true);
  };

  return (
    <section id="contact" className="mc-section bg-background">
      <div className="mx-auto grid container gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <Reveal>
            <SectionHeading
              index="08"
              eyebrow="Get in touch"
              title="Ready to Simplify Your Microfinance Operations?"
              description="Let's discuss how a centralized micro-credit management solution could support your organization's daily workflows."
            />
          </Reveal>

          <Reveal delay={70}>
            <div className="mt-9">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-chart-1">
                Direct contact channels
              </p>
              <div className="mt-3 divide-y divide-border border-y border-border">
                {CHANNELS.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={
                      channel.href.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel={
                      channel.href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className="group flex items-center justify-between gap-4 py-3.5 transition-colors hover:text-chart-1"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="grid size-8 shrink-0 place-items-center border border-border bg-card text-chart-1">
                        <channel.icon className="size-3.5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[9.5px] uppercase tracking-[0.1em] text-muted-foreground">
                          {channel.label}
                        </span>
                        <span className="block truncate text-xs font-semibold text-foreground">
                          {channel.value}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-chart-1" />
                  </a>
                ))}
              </div>
              <p className="mt-4 flex items-center gap-2 text-[11.5px] text-muted-foreground">
                <Phone className="size-3.5 text-chart-1" />
                Based in {CONTACT.location} · Open to product demos &amp;
                business inquiries
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={90}>
          <Card className="bg-card">
            <CardHeader className="border-b border-border pb-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <CardTitle className="font-heading text-[19px] font-bold tracking-tight">
                    Request a Demo
                  </CardTitle>
                  <CardDescription className="mt-1 text-xs">
                    Tell me a little about your organization and what you would
                    like to see.
                  </CardDescription>
                </div>
                <Badge
                  variant="outline"
                  className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted-foreground"
                >
                  Form preview
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-5">
              <form onSubmit={handleSubmit} className="space-y-4">
                <FieldGroup className="gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field>
                      <FieldLabel
                        htmlFor="demo-name"
                        className="text-[11.5px] font-semibold"
                      >
                        Name <span className="text-chart-1">*</span>
                      </FieldLabel>
                      <Input
                        id="demo-name"
                        name="name"
                        required
                        autoComplete="name"
                        placeholder="Your full name"
                        className="h-9"
                      />
                    </Field>
                    <Field>
                      <FieldLabel
                        htmlFor="demo-organization"
                        className="text-[11.5px] font-semibold"
                      >
                        Organization Name{" "}
                        <span className="text-chart-1">*</span>
                      </FieldLabel>
                      <Input
                        id="demo-organization"
                        name="organization"
                        required
                        autoComplete="organization"
                        placeholder="NGO, MFI, or cooperative"
                        className="h-9"
                      />
                    </Field>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field>
                      <FieldLabel
                        htmlFor="demo-email"
                        className="text-[11.5px] font-semibold"
                      >
                        Email Address <span className="text-chart-1">*</span>
                      </FieldLabel>
                      <Input
                        id="demo-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="you@organization.org"
                        className="h-9"
                      />
                    </Field>
                    <Field>
                      <FieldLabel
                        htmlFor="demo-phone"
                        className="text-[11.5px] font-semibold"
                      >
                        Phone Number
                      </FieldLabel>
                      <Input
                        id="demo-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+880 …"
                        className="h-9"
                      />
                    </Field>
                  </div>

                  <Field>
                    <FieldLabel
                      htmlFor="demo-message"
                      className="text-[11.5px] font-semibold"
                    >
                      Message <span className="text-chart-1">*</span>
                    </FieldLabel>
                    <Textarea
                      id="demo-message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Share what you would like to discuss or see in a demo…"
                    />
                  </Field>
                </FieldGroup>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full gap-2 text-xs font-semibold"
                >
                  Request a Demo
                  <ArrowUpRight className="size-4" />
                </Button>

                <div
                  aria-live="polite"
                  className="flex items-start gap-2.5 border border-chart-1/30 bg-accent/40 p-3.5 text-[11.5px] leading-relaxed text-muted-foreground"
                >
                  <Info className="mt-0.5 size-4 shrink-0 text-chart-1" />
                  <p>
                    {notice ? (
                      <>
                        <strong className="font-semibold text-foreground">
                          Not submitted yet.
                        </strong>{" "}
                        This homepage form is a UI preview and requires backend
                        integration before it can send requests. Please reach
                        out directly via{" "}
                        <a
                          href={`mailto:${CONTACT.email}`}
                          className="font-semibold text-chart-1 underline underline-offset-2"
                        >
                          {CONTACT.email}
                        </a>{" "}
                        or{" "}
                        <a
                          href={CONTACT.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-chart-1 underline underline-offset-2"
                        >
                          WhatsApp
                        </a>
                        .
                      </>
                    ) : (
                      <>
                        <strong className="font-semibold text-foreground">
                          Form UI preview:
                        </strong>{" "}
                        Submission requires backend integration. Until then,
                        please use the direct contact channels shown here.
                      </>
                    )}
                  </p>
                </div>
              </form>
              <Separator className="mt-5" />
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
