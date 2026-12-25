import {
  ArrowUpRight,
  Briefcase,
  Code2,
  ExternalLink,
  Globe2,
  Mail,
  MapPin,
} from "lucide-react";
import { CONTACT, DEVELOPER } from "./landing-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const LINKS = [
  { label: "LinkedIn", href: CONTACT.linkedin, icon: Globe2 },
  { label: "GitHub", href: CONTACT.github, icon: Code2 },
  { label: "Portfolio", href: CONTACT.portfolio, icon: ExternalLink },
  { label: "Email", href: `mailto:${CONTACT.email}`, icon: Mail },
];

export function DeveloperSection() {
  return (
    <section id="about-developer" className="mc-section py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[28px] bg-mc-navy px-6 py-12 text-white shadow-[0_40px_90px_-45px_rgba(7,20,39,0.7)] sm:px-10 sm:py-16 lg:px-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="mc-grid-pattern absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
            <div className="absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.16),transparent_68%)]" />
            <div className="absolute -bottom-32 -left-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.18),transparent_68%)]" />
          </div>

          <div className="relative">
            <Reveal>
              <SectionHeading
                index="06"
                eyebrow="About the developer"
                title="Built by an engineer focused on reliable, maintainable software."
                description="Meet the developer behind MicroCredit and the engineering approach shaping this platform."
                inverted
              />
            </Reveal>

            <div className="mt-12 grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              {/* Developer identity */}
              <Reveal>
                <div className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur sm:p-8">
                  <div className="flex items-center gap-4">
                    <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-mc-blue to-mc-teal text-[22px] font-bold tracking-tight text-white shadow-[0_14px_32px_-14px_rgba(45,212,191,0.7)]">
                      IH
                    </div>
                    <div>
                      <h3 className="text-[22px] font-bold tracking-[-0.03em] text-white">
                        {DEVELOPER.name}
                      </h3>
                      <p className="text-[13px] font-medium text-teal-300">
                        {DEVELOPER.role}
                      </p>
                      <p className="mc-mono mt-1 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-white/55">
                        <MapPin className="h-3 w-3" /> {DEVELOPER.location}
                      </p>
                    </div>
                  </div>

                  <p className="text-[13.5px] leading-relaxed text-white/75">
                    {DEVELOPER.summary}
                  </p>

                  <div className="border-t border-white/10 pt-5">
                    <p className="mc-mono mb-3 text-[10px] uppercase tracking-[0.14em] text-white/45">
                      Connect
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      {LINKS.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target={
                            link.href.startsWith("mailto:")
                              ? undefined
                              : "_blank"
                          }
                          rel={
                            link.href.startsWith("mailto:")
                              ? undefined
                              : "noopener noreferrer"
                          }
                          className="group inline-flex items-center justify-between gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2.5 text-[12px] font-medium text-white/85 transition-all hover:border-teal-300/40 hover:bg-white/10 hover:text-white"
                        >
                          <span className="inline-flex items-center gap-2">
                            <link.icon className="h-3.5 w-3.5 text-teal-300" />
                            {link.label}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-300" />
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                    <p className="mc-mono text-[9px] uppercase tracking-[0.14em] text-white/45">
                      Languages
                    </p>
                    <p className="mt-1 text-[12px] text-white/80">
                      {DEVELOPER.languages}
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* Experience, skills, projects */}
              <div className="space-y-8">
                <Reveal delay={60}>
                  <div>
                    <div className="mb-4 flex items-center gap-2.5">
                      <Briefcase className="h-4 w-4 text-teal-300" />
                      <h3 className="mc-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
                        Professional experience
                      </h3>
                    </div>
                    <div className="space-y-4">
                      {DEVELOPER.experience.map((role) => (
                        <article
                          key={role.company}
                          className="rounded-2xl border border-white/10 bg-white/[0.035] p-5"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <h4 className="text-[14.5px] font-bold text-white">
                                {role.role}
                              </h4>
                              <p className="mt-0.5 text-[12.5px] font-medium text-teal-300">
                                {role.company} · {role.location}
                              </p>
                            </div>
                            <span className="mc-mono rounded-lg border border-white/12 px-2.5 py-1 text-[10px] text-white/65">
                              {role.period}
                            </span>
                          </div>
                          <ul className="mt-3.5 space-y-2">
                            {role.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex gap-2 text-[12.5px] leading-relaxed text-white/70"
                              >
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-300" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </article>
                      ))}
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={100}>
                  <div>
                    <div className="mb-4 flex items-center gap-2.5">
                      <Code2 className="h-4 w-4 text-teal-300" />
                      <h3 className="mc-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
                        Technical skills
                      </h3>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {DEVELOPER.skills.map((group) => (
                        <div
                          key={group.label}
                          className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                        >
                          <p className="mc-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-teal-300">
                            {group.label}
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {group.items.map((skill) => (
                              <span
                                key={skill}
                                className="rounded-md border border-white/10 bg-white/[0.05] px-2 py-1 text-[11px] text-white/80"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={140}>
                  <div>
                    <div className="mb-4 flex items-center gap-2.5">
                      <ExternalLink className="h-4 w-4 text-teal-300" />
                      <h3 className="mc-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
                        Selected projects
                      </h3>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {DEVELOPER.projects.map((project) => (
                        <article
                          key={project.name}
                          className="flex flex-col rounded-xl border border-white/10 bg-white/[0.03] p-4"
                        >
                          <h4 className="text-[13px] font-bold leading-snug text-white">
                            {project.name}
                          </h4>
                          <p className="mt-1.5 flex-1 text-[11.5px] leading-relaxed text-white/65">
                            {project.description}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-3 border-t border-white/10 pt-3">
                            <a
                              href={project.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal-300 hover:text-white"
                            >
                              {project.linkLabel}{" "}
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                            <a
                              href={project.secondaryHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/65 hover:text-white"
                            >
                              {project.secondaryLabel}{" "}
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={180}>
                  <div className="rounded-2xl border border-teal-300/20 bg-teal-300/[0.06] p-5">
                    <p className="mc-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-teal-300">
                      Development approach
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed text-white/80">
                      {DEVELOPER.approach}
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
