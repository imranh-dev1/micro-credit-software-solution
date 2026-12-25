import { ArrowUpRight } from "lucide-react";
import { Icon } from "./Icon";
import { AUDIENCES } from "./landing-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function AudienceSection() {
  return (
    <section
      id="audience"
      className="mc-section relative border-y border-mc-line bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              index="05"
              eyebrow="Who it is for"
              title="Built for organizations where every record matters."
              description="A flexible foundation for teams managing members, credit, and collections across one or multiple locations."
            />
            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-mc-blue hover:text-mc-navy"
            >
              Discuss your organization
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {AUDIENCES.map((audience, index) => (
            <Reveal key={audience.title} delay={index * 60}>
              <article className="mc-card-hover group flex h-full flex-col rounded-2xl border border-mc-line bg-mc-canvas/50 p-5">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-mc-line bg-white text-mc-teal transition-colors duration-300 group-hover:border-mc-teal/40 group-hover:bg-mc-teal group-hover:text-white">
                  <Icon name={audience.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-[15px] font-bold leading-snug tracking-[-0.02em] text-mc-navy">
                  {audience.title}
                </h3>
                <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-mc-slate">
                  {audience.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
