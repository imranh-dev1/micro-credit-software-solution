import { ArrowRight, Check } from "lucide-react";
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

export function WhyChooseSection() {
  return (
    <section
      id="why-us"
      className="mc-section relative border-y border-mc-line bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionHeading
                index="07"
                eyebrow="Why choose this solution"
                title="Practical value, backed by sound engineering."
                description="The goal is not just to digitize paperwork — it is to give microfinance teams a dependable, clear, and scalable way to run daily operations."
              />
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-8 overflow-hidden rounded-2xl border border-mc-line bg-mc-canvas p-5 sm:p-6">
                <p className="mc-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-mc-blue">
                  Engineering foundations
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-mc-slate">
                  Built with technologies the developer uses in production SaaS
                  and marketplace applications.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {PILLARS.map((pillar) => (
                    <span
                      key={pillar}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-mc-line bg-white px-2.5 py-1.5 text-[11.5px] font-medium text-mc-navy"
                    >
                      <Check className="h-3 w-3 text-mc-teal" />
                      {pillar}
                    </span>
                  ))}
                </div>
                <a
                  href="#about-developer"
                  className="group mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-mc-blue hover:text-mc-navy"
                >
                  About the developer
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="overflow-hidden rounded-2xl border border-mc-line bg-mc-canvas/60">
            {BENEFITS.map((benefit, index) => (
              <Reveal key={benefit.number} delay={Math.min(index, 4) * 45}>
                <div className="group flex items-start gap-4 border-b border-mc-line px-5 py-5 transition-colors duration-300 last:border-b-0 hover:bg-white sm:gap-5 sm:px-7 sm:py-6">
                  <span className="mc-mono mt-1 w-7 shrink-0 text-[11px] font-semibold text-mc-blue/70">
                    {benefit.number}
                  </span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-mc-line bg-white text-mc-blue transition-all duration-300 group-hover:border-mc-teal/35 group-hover:bg-mc-teal group-hover:text-white">
                    <Icon name={benefit.icon} className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[15px] font-bold tracking-[-0.02em] text-mc-navy">
                      {benefit.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-mc-slate">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
