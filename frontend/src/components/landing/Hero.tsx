import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { HeroDashboard } from "./HeroDashboard";
import { CONTACT } from "./landing-data";

export function Hero() {
  return (
    <section
      id="home"
      className="mc-section relative overflow-hidden pb-20 pt-12 sm:pb-28 sm:pt-16 lg:pb-32 lg:pt-20"
    >
      {/* Layered background atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="mc-grid-pattern absolute inset-0 mask-[linear-gradient(to_bottom,black_15%,transparent_85%)]" />
        <div className="mc-glow-one absolute -top-40 right-[-10%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.13),transparent_68%)] blur-2xl" />
        <div className="mc-glow-two absolute bottom-[-20%] left-[-12%] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(13,148,136,0.12),transparent_68%)] blur-2xl" />
      </div>

      <div className="relative mx-auto grid container max-h-screen items-center gap-14 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10 xl:gap-16">
        <div className="max-w-150">
          <div
            className="mc-hero-enter inline-flex items-center gap-2 rounded-full border border-mc-blue/15 bg-white/80 px-3 py-1.5 shadow-[0_4px_16px_-10px_rgba(11,27,51,0.2)] backdrop-blur"
            style={{ animationDelay: "40ms" }}
          >
            <span className="relative flex h-2 w-2 text-mc-teal">
              <span className="mc-ring-pulse absolute inline-flex h-full w-full rounded-full bg-mc-teal/40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mc-teal" />
            </span>
            <span className="mc-mono text-[10px] font-medium uppercase tracking-[0.15em] text-mc-slate">
              Microfinance Operations Platform · In Development
            </span>
          </div>

          <h1
            className="mc-hero-enter mt-7 text-balance text-[2.65rem] font-bold leading-[1.06] tracking-[-0.045em] text-mc-navy sm:text-[3.6rem] lg:text-[4rem]"
            style={{ animationDelay: "120ms" }}
          >
            Simplify Microfinance.{" "}
            <span className="bg-gradient-to-r from-mc-blue via-[#0f766e] to-mc-teal bg-clip-text text-transparent">
              Empower Financial Growth.
            </span>
          </h1>

          <p
            className="mc-hero-enter mt-6 max-w-[540px] text-pretty text-[16px] leading-[1.7] text-mc-slate sm:text-[17px]"
            style={{ animationDelay: "220ms" }}
          >
            Manage loans, borrowers, collections, installments, and financial
            operations from one centralized platform designed to make
            microfinance management smarter, faster, and more transparent.
          </p>

          <div
            className="mc-hero-enter mt-8 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "320ms" }}
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-xl bg-mc-navy px-6 py-3.5 text-[14px] font-semibold text-white shadow-[0_16px_34px_-14px_rgba(11,27,51,0.7)] transition-all hover:-translate-y-0.5 hover:bg-mc-blue hover:shadow-[0_18px_36px_-14px_rgba(29,78,216,0.5)]"
            >
              Request a Demo
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#features"
              className="group inline-flex items-center gap-2 rounded-xl border border-mc-line bg-white px-6 py-3.5 text-[14px] font-semibold text-mc-navy shadow-[0_4px_14px_-10px_rgba(11,27,51,0.2)] transition-all hover:-translate-y-0.5 hover:border-mc-navy/25 hover:bg-mc-soft"
            >
              Explore Features
              <ArrowRight className="h-4 w-4 text-mc-blue transition-transform group-hover:translate-x-1" />
            </a>
          </div>

          <div
            className="mc-hero-enter mt-9 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-mc-line pt-6 text-[12px] text-mc-slate"
            style={{ animationDelay: "420ms" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-mc-teal" /> Centralized
              workflows
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-mc-teal" /> Role-based
              access design
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Code2 className="h-3.5 w-3.5 text-mc-teal" /> Built by{" "}
              {CONTACT.name}
            </span>
          </div>
        </div>

        <div
          className="mc-hero-enter pb-8 lg:pb-0"
          style={{ animationDelay: "260ms" }}
        >
          <HeroDashboard />
          <p className="mc-mono mt-6 flex items-center justify-center gap-2 text-center text-[10px] uppercase tracking-[0.14em] text-mc-muted lg:justify-end">
            <Sparkles className="h-3 w-3 text-mc-teal" />
            Marketing preview · Interface concept, not a live application screen
          </p>
        </div>
      </div>
    </section>
  );
}
