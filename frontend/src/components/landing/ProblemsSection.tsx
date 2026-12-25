import { Icon } from "./Icon";
import { PROBLEMS } from "./landing-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function ProblemsSection() {
  return (
    <section
      id="problems"
      className="mc-section relative border-y border-mc-line bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              index="01"
              eyebrow="The challenge"
              title={
                <>
                  Microfinance teams do more than lend.{" "}
                  <span className="text-mc-muted">
                    They keep every record straight.
                  </span>
                </>
              }
              description="When borrower data, installments, and collections live in separate files, daily operations become slow and error-prone. Here is what a centralized platform is designed to change."
            />
            <div className="mc-mono hidden shrink-0 items-center gap-2 rounded-xl border border-mc-line bg-mc-canvas px-4 py-2.5 text-[11px] font-medium text-mc-slate lg:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-mc-teal" />8 common
              operational bottlenecks
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {PROBLEMS.map((problem, index) => (
            <Reveal key={problem.number} delay={(index % 4) * 70}>
              <article className="mc-card-hover group relative h-full overflow-hidden rounded-2xl border border-mc-line bg-mc-canvas/60 p-5 sm:p-6">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-mc-blue to-mc-teal opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-mc-line bg-white text-mc-blue shadow-[0_4px_12px_-8px_rgba(11,27,51,0.2)] transition-colors duration-300 group-hover:border-mc-blue/30 group-hover:bg-mc-blue group-hover:text-white">
                    <Icon name={problem.icon} className="h-5 w-5" />
                  </span>
                  <span className="mc-mono text-[11px] font-medium text-mc-muted/70">
                    {problem.number}
                  </span>
                </div>
                <h3 className="mt-5 text-[16px] font-bold tracking-[-0.02em] text-mc-navy">
                  {problem.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-mc-slate">
                  {problem.challenge}
                </p>
                <div className="mt-4 border-t border-mc-line pt-3.5">
                  <p className="mc-mono mb-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-mc-teal">
                    How the software helps
                  </p>
                  <p className="text-[12.5px] leading-relaxed text-mc-slate">
                    {problem.approach}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
