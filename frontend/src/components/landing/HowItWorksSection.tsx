import { Icon } from "./Icon";
import { HOW_IT_WORKS } from "./landing-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="mc-section relative overflow-hidden py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="mc-dot-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="How it works"
            title="A clear path from setup to daily insight."
            description="The intended workflow is straightforward for branch staff and leadership alike — four connected stages designed around real microfinance operations."
          />
        </Reveal>

        <div className="relative mt-14">
          {/* Connector line */}
          <div
            aria-hidden="true"
            className="absolute left-6 top-6 hidden h-[2px] w-[calc(100%-3rem)] bg-gradient-to-r from-mc-blue/30 via-mc-teal/35 to-mc-teal/10 lg:block"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((item, index) => (
              <Reveal key={item.step} delay={index * 90}>
                <div className="relative h-full rounded-2xl border border-mc-line bg-white p-6 shadow-[0_8px_30px_-24px_rgba(11,27,51,0.3)]">
                  <div className="flex items-center justify-between">
                    <span className="relative z-10 grid h-12 w-12 place-items-center rounded-xl bg-mc-navy text-white shadow-[0_10px_24px_-12px_rgba(11,27,51,0.75)]">
                      <Icon
                        name={item.icon}
                        className="h-5 w-5 text-teal-300"
                      />
                    </span>
                    <span className="mc-mono text-[26px] font-bold leading-none text-mc-line">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[16px] font-bold tracking-[-0.02em] text-mc-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-mc-slate">
                    {item.description}
                  </p>
                  {index < HOW_IT_WORKS.length - 1 && (
                    <span className="mc-mono mt-5 inline-block text-[10px] font-medium uppercase tracking-[0.14em] text-mc-teal">
                      Step {item.step} →
                    </span>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
