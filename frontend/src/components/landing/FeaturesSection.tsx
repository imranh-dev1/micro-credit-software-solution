"use client";

import { Info } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";
import { FEATURE_GROUPS, FEATURES } from "./landing-data";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Filter = "All" | (typeof FEATURE_GROUPS)[number];

export function FeaturesSection() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible =
    filter === "All" ? FEATURES : FEATURES.filter((f) => f.group === filter);

  return (
    <section
      id="features"
      className="mc-section relative overflow-hidden py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-15%] top-[8%] w-105 h-105 rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.08),transparent_70%)]"
      />
      <div className="relative mx-auto container px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              index="02"
              eyebrow="Proposed capabilities"
              title={
                <>
                  Everything your team needs,{" "}
                  <span className="text-mc-blue">
                    in one deliberate system.
                  </span>
                </>
              }
              description="A modular set of capabilities planned for micro-credit operations — from borrower intake and loan servicing to collections, access control, and reporting."
            />
            <div className="mc-mono inline-flex shrink-0 items-center gap-2 rounded-xl border border-mc-line bg-white px-3.5 py-2.5 text-[11px] text-mc-slate shadow-[0_4px_14px_-10px_rgba(11,27,51,0.2)]">
              <Info className="h-3.5 w-3.5 text-mc-blue" />
              14 planned capability areas
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-mc-blue/15 bg-mc-soft/80 px-4 py-3.5 text-[12.5px] leading-relaxed text-mc-slate sm:px-5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-mc-blue" />
            <p>
              <strong className="font-semibold text-mc-navy">
                Development stage:
              </strong>{" "}
              The platform is actively being built. The capabilities listed here
              are proposed modules on the product roadmap rather than completed
              features, and all interface previews on this page are illustrative
              concepts.
            </p>
          </div>
        </Reveal>

        <div
          role="tablist"
          aria-label="Filter capability areas"
          className="mt-8 flex flex-wrap gap-2"
        >
          {(["All", ...FEATURE_GROUPS] as Filter[]).map((group) => (
            <button
              key={group}
              type="button"
              role="tab"
              aria-selected={filter === group}
              onClick={() => setFilter(group)}
              className={cn(
                "mc-mono rounded-full border px-3.5 py-2 text-[11px] font-medium transition-all",
                filter === group
                  ? "border-mc-navy bg-mc-navy text-white shadow-[0_8px_20px_-12px_rgba(11,27,51,0.7)]"
                  : "border-mc-line bg-white text-mc-slate hover:border-mc-blue/35 hover:text-mc-navy",
              )}
            >
              {group === "All" ? "All capabilities" : group}
            </button>
          ))}
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((feature, index) => (
            <Reveal key={feature.title} delay={Math.min(index, 5) * 50}>
              <article className="mc-card-hover group relative flex h-full flex-col rounded-2xl border border-mc-line bg-white p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-mc-soft to-mc-teal/10 text-mc-blue transition-colors duration-300 group-hover:from-mc-blue group-hover:to-mc-teal group-hover:text-white">
                    {/* <Icon name={feature.icon} className="h-5 w-5" /> */}
                  </span>
                  <span className="mc-mono rounded-full border border-mc-line bg-mc-canvas px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.1em] text-mc-muted">
                    Planned
                  </span>
                </div>
                <h3 className="mt-4 text-[15.5px] font-bold tracking-[-0.02em] text-mc-navy">
                  {feature.title}
                </h3>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-mc-slate">
                  {feature.description}
                </p>
                <p className="mc-mono mt-4 border-t border-mc-line/80 pt-3 text-[9.5px] uppercase tracking-[0.12em] text-mc-teal">
                  {feature.group}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
