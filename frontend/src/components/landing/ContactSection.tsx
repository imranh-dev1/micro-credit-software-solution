"use client";

import {
  ArrowUpRight,
  Code2,
  Github,
  Info,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { CONTACT } from "./landing-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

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
    icon: Linkedin,
  },
  {
    label: "GitHub",
    value: "github.com/imranh-dev1",
    href: CONTACT.github,
    icon: Github,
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
    <section
      id="contact"
      className="mc-section relative overflow-hidden py-20 sm:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="mc-grid-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_at_50%_20%,black,transparent_70%)]" />
        <div className="mc-glow-one absolute bottom-[-25%] right-[-10%] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(13,148,136,0.12),transparent_68%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Conversion copy + direct channels */}
          <div>
            <Reveal>
              <SectionHeading
                index="08"
                eyebrow="Get in touch"
                title="Ready to Simplify Your Microfinance Operations?"
                description="Let's discuss how a centralized micro-credit management solution can improve your organization's daily operations."
              />
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-8 rounded-2xl border border-mc-line bg-white p-5 shadow-[0_12px_36px_-28px_rgba(11,27,51,0.35)] sm:p-6">
                <p className="mc-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-mc-blue">
                  Direct contact channels
                </p>
                <div className="mt-4 divide-y divide-mc-line/80">
                  {CHANNELS.map((channel) => (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target={
                        channel.href.startsWith("mailto:")
                          ? undefined
                          : "_blank"
                      }
                      rel={
                        channel.href.startsWith("mailto:")
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="group flex items-center justify-between gap-4 py-3.5 transition-colors hover:text-mc-blue"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-mc-soft text-mc-blue transition-colors group-hover:bg-mc-blue group-hover:text-white">
                          <channel.icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[10px] font-medium uppercase tracking-[0.08em] text-mc-muted">
                            {channel.label}
                          </span>
                          <span className="block truncate text-[13px] font-semibold text-mc-navy group-hover:text-mc-blue">
                            {channel.value}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-mc-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-mc-blue" />
                    </a>
                  ))}
                </div>
                <p className="mt-4 flex items-center gap-2 border-t border-mc-line pt-4 text-[11.5px] text-mc-muted">
                  <Phone className="h-3.5 w-3.5 text-mc-teal" />
                  Based in {CONTACT.location} · Open to product demos & business
                  inquiries
                </p>
              </div>
            </Reveal>
          </div>

          {/* Demo request form UI */}
          <Reveal delay={100}>
            <div className="rounded-[24px] border border-mc-line bg-white p-6 shadow-[0_32px_80px_-44px_rgba(11,27,51,0.35)] sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-[19px] font-bold tracking-[-0.03em] text-mc-navy">
                    Request a Demo
                  </h3>
                  <p className="mt-1 text-[13px] text-mc-slate">
                    Tell me a little about your organization and what you would
                    like to see.
                  </p>
                </div>
                <span className="mc-mono rounded-full border border-mc-line bg-mc-canvas px-2.5 py-1 text-[9.5px] uppercase tracking-[0.12em] text-mc-muted">
                  Form preview
                </span>
              </div>

              <form
                onSubmit={handleSubmit}
                className="mt-6 space-y-4"
                noValidate={false}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="demo-name"
                      className="mb-1.5 block text-[12.5px] font-semibold text-mc-navy"
                    >
                      Name <span className="text-mc-blue">*</span>
                    </label>
                    <input
                      id="demo-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-mc-line bg-mc-canvas/50 px-3.5 py-3 text-[13.5px] text-mc-navy outline-none transition-all placeholder:text-mc-muted/70 focus:border-mc-blue focus:bg-white focus:ring-3 focus:ring-mc-blue/12"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="demo-organization"
                      className="mb-1.5 block text-[12.5px] font-semibold text-mc-navy"
                    >
                      Organization Name <span className="text-mc-blue">*</span>
                    </label>
                    <input
                      id="demo-organization"
                      name="organization"
                      type="text"
                      required
                      autoComplete="organization"
                      placeholder="NGO, MFI, or cooperative"
                      className="w-full rounded-xl border border-mc-line bg-mc-canvas/50 px-3.5 py-3 text-[13.5px] text-mc-navy outline-none transition-all placeholder:text-mc-muted/70 focus:border-mc-blue focus:bg-white focus:ring-3 focus:ring-mc-blue/12"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="demo-email"
                      className="mb-1.5 block text-[12.5px] font-semibold text-mc-navy"
                    >
                      Email Address <span className="text-mc-blue">*</span>
                    </label>
                    <input
                      id="demo-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@organization.org"
                      className="w-full rounded-xl border border-mc-line bg-mc-canvas/50 px-3.5 py-3 text-[13.5px] text-mc-navy outline-none transition-all placeholder:text-mc-muted/70 focus:border-mc-blue focus:bg-white focus:ring-3 focus:ring-mc-blue/12"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="demo-phone"
                      className="mb-1.5 block text-[12.5px] font-semibold text-mc-navy"
                    >
                      Phone Number
                    </label>
                    <input
                      id="demo-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+880 …"
                      className="w-full rounded-xl border border-mc-line bg-mc-canvas/50 px-3.5 py-3 text-[13.5px] text-mc-navy outline-none transition-all placeholder:text-mc-muted/70 focus:border-mc-blue focus:bg-white focus:ring-3 focus:ring-mc-blue/12"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="demo-message"
                    className="mb-1.5 block text-[12.5px] font-semibold text-mc-navy"
                  >
                    Message <span className="text-mc-blue">*</span>
                  </label>
                  <textarea
                    id="demo-message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Share what you would like to discuss or see in a demo…"
                    className="w-full resize-y rounded-xl border border-mc-line bg-mc-canvas/50 px-3.5 py-3 text-[13.5px] text-mc-navy outline-none transition-all placeholder:text-mc-muted/70 focus:border-mc-blue focus:bg-white focus:ring-3 focus:ring-mc-blue/12"
                  />
                </div>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-mc-navy px-6 py-3.5 text-[14px] font-semibold text-white shadow-[0_16px_34px_-14px_rgba(11,27,51,0.7)] transition-all hover:bg-mc-blue hover:shadow-[0_18px_36px_-14px_rgba(29,78,216,0.5)]"
                >
                  Request a Demo
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <div
                  aria-live="polite"
                  className="flex items-start gap-2.5 rounded-xl border border-mc-blue/20 bg-mc-soft px-3.5 py-3 text-[12px] leading-relaxed text-mc-slate"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-mc-blue" />
                  <p>
                    {notice ? (
                      <>
                        <strong className="font-semibold text-mc-navy">
                          Not submitted yet.
                        </strong>{" "}
                        This homepage form is a UI preview and requires backend
                        integration before it can send requests. Please reach
                        out directly via{" "}
                        <a
                          href={`mailto:${CONTACT.email}`}
                          className="font-semibold text-mc-blue underline underline-offset-2"
                        >
                          {CONTACT.email}
                        </a>{" "}
                        or{" "}
                        <a
                          href={CONTACT.whatsapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-mc-blue underline underline-offset-2"
                        >
                          WhatsApp
                        </a>
                        .
                      </>
                    ) : (
                      <>
                        <strong className="font-semibold text-mc-navy">
                          Form UI preview:
                        </strong>{" "}
                        Submission requires backend integration. Until then,
                        please use the direct contact channels shown here.
                      </>
                    )}
                  </p>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
