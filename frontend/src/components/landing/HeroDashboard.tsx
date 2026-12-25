import {
  ArrowDownLeft,
  ArrowUpRight,
  BarChart3,
  Building2,
  LayoutDashboard,
  Users,
  Wallet,
} from "lucide-react";
import { AnimatedNumber } from "./Reveal";
import { DEMO_METRICS, DEMO_MONTHLY, DEMO_TRANSACTIONS } from "./landing-data";
import { DemoDataBadge, StatusPill } from "./SectionHeading";

const SIDEBAR = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Borrowers", icon: Users, active: false },
  { label: "Loans", icon: Wallet, active: false },
  { label: "Collections", icon: ArrowDownLeft, active: false },
  { label: "Reports", icon: BarChart3, active: false },
];

const KPI_ICONS = [Wallet, Users, ArrowDownLeft, BarChart3];

export function HeroDashboard() {
  return (
    <div className="relative mx-auto w-full max-w-[660px] lg:max-w-none">
      {/* Ambient frame glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[36px] bg-gradient-to-br from-mc-blue/15 via-transparent to-mc-teal/20 blur-2xl"
      />

      <div className="relative overflow-hidden rounded-[22px] border border-white/90 bg-white shadow-[0_36px_90px_-36px_rgba(11,27,51,0.34),0_4px_20px_-8px_rgba(11,27,51,0.08)]">
        {/* Window chrome */}
        <div className="flex h-11 items-center justify-between border-b border-mc-line bg-[#fbfcfe] px-4">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#fca5a5]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#fcd34d]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#6ee7b7]" />
          </div>
          <div className="mc-mono hidden items-center gap-2 rounded-md border border-mc-line bg-white px-3 py-1 text-[10px] text-mc-muted sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-mc-teal" />
            Interface concept · Overview
          </div>
          <DemoDataBadge className="scale-90 origin-right sm:scale-100" />
        </div>

        <div className="flex min-h-[470px]">
          {/* Mini sidebar */}
          <aside className="hidden w-[152px] shrink-0 flex-col justify-between border-r border-mc-line bg-mc-navy p-3.5 md:flex">
            <div>
              <div className="mb-5 flex items-center gap-2 px-1.5 pt-1">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/10 text-teal-300">
                  <BarChart3 className="h-3.5 w-3.5" />
                </span>
                <span className="text-[12px] font-semibold tracking-tight text-white">
                  MicroCredit
                </span>
              </div>
              <p className="mc-mono px-2 pb-2 text-[9px] uppercase tracking-[0.15em] text-white/35">
                Workspace
              </p>
              <div className="space-y-1">
                {SIDEBAR.map((item) => (
                  <div
                    key={item.label}
                    className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[11px] font-medium ${
                      item.active ? "bg-white/12 text-white" : "text-white/55"
                    }`}
                  >
                    <item.icon className="h-3.5 w-3.5" />
                    {item.label}
                    {item.active && (
                      <span className="ml-auto h-1.5 w-1.5 rounded-full bg-teal-300" />
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
              <div className="flex items-center gap-2 text-[10px] font-medium text-white/85">
                <Building2 className="h-3.5 w-3.5 text-teal-300" />
                Dhaka Central
              </div>
              <p className="mc-mono mt-1 text-[9px] text-white/40">
                Branch view · Sample
              </p>
            </div>
          </aside>

          {/* Main canvas */}
          <div className="min-w-0 flex-1 bg-[#f8fafc] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-[15px] font-bold tracking-tight text-mc-navy">
                  Overview Dashboard
                </h3>
                <p className="mt-0.5 text-[11px] text-mc-muted">
                  Portfolio snapshot · Sample figures in BDT
                </p>
              </div>
              <span className="mc-mono rounded-lg border border-mc-line bg-white px-2.5 py-1 text-[10px] text-mc-slate">
                Jan – Jun 2026
              </span>
            </div>

            {/* KPI strip */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
              {DEMO_METRICS.map((metric, i) => {
                const Icon = KPI_ICONS[i];
                return (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-mc-line/90 bg-white p-3 shadow-[0_2px_8px_-6px_rgba(11,27,51,0.12)]"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="mc-mono text-[9px] font-medium uppercase tracking-[0.08em] text-mc-muted">
                        {metric.label}
                      </span>
                      <Icon className="h-3.5 w-3.5 shrink-0 text-mc-blue/70" />
                    </div>
                    <div className="mt-2 truncate text-[16px] font-bold tracking-[-0.03em] text-mc-navy sm:text-[18px]">
                      <AnimatedNumber
                        value={metric.value}
                        prefix={metric.prefix}
                      />
                    </div>
                    <div className="mt-1 flex items-center gap-1 text-[10px] font-semibold">
                      <span
                        className={
                          metric.tone === "amber"
                            ? "text-amber-600"
                            : "text-emerald-600"
                        }
                      >
                        {metric.trend}
                      </span>
                      <span className="font-normal text-mc-muted">
                        vs. prior period
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Chart + transactions */}
            <div className="mt-3.5 grid gap-3.5 xl:grid-cols-[1.12fr_1fr]">
              <div className="rounded-xl border border-mc-line/90 bg-white p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[12px] font-bold text-mc-navy">
                      Loan Collection Overview
                    </p>
                    <p className="text-[10px] text-mc-muted">
                      Disbursed vs. collected (sample)
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-[9px] font-medium text-mc-slate">
                    <span className="flex items-center gap-1">
                      <i className="h-2 w-2 rounded-sm bg-mc-blue/35" />
                      Disbursed
                    </span>
                    <span className="flex items-center gap-1">
                      <i className="h-2 w-2 rounded-sm bg-mc-teal" />
                      Collected
                    </span>
                  </div>
                </div>

                <div className="relative mt-4 flex h-[128px] items-end justify-between gap-2 border-b border-mc-line px-1">
                  {[25, 50, 75, 100].map((line) => (
                    <span
                      key={line}
                      aria-hidden="true"
                      style={{ bottom: `${line}%` }}
                      className="pointer-events-none absolute inset-x-0 border-t border-dashed border-mc-line/80"
                    />
                  ))}
                  {DEMO_MONTHLY.map((item, i) => (
                    <div
                      key={item.month}
                      className="relative z-10 flex h-full flex-1 items-end justify-center gap-1"
                    >
                      <span
                        className="mc-chart-bar w-2.5 rounded-t-[3px] bg-mc-blue/35 sm:w-3.5"
                        style={{
                          height: `${item.disbursed}%`,
                          animationDelay: `${i * 80}ms`,
                        }}
                      />
                      <span
                        className="mc-chart-bar w-2.5 rounded-t-[3px] bg-gradient-to-t from-mc-teal to-teal-400 sm:w-3.5"
                        style={{
                          height: `${item.collected}%`,
                          animationDelay: `${i * 80 + 90}ms`,
                        }}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-1.5 flex justify-between px-1">
                  {DEMO_MONTHLY.map((item) => (
                    <span
                      key={item.month}
                      className="mc-mono flex-1 text-center text-[9px] text-mc-muted"
                    >
                      {item.month}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-mc-line/90 bg-white p-3.5">
                <div className="flex items-center justify-between">
                  <p className="text-[12px] font-bold text-mc-navy">
                    Recent Transactions
                  </p>
                  <span className="mc-mono text-[9px] text-mc-muted">
                    Latest 4
                  </span>
                </div>
                <div className="mt-2.5 divide-y divide-mc-line/70">
                  {DEMO_TRANSACTIONS.map((txn) => (
                    <div
                      key={txn.id}
                      className="flex items-center justify-between gap-2 py-2"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-semibold text-mc-navy">
                          {txn.member}
                        </p>
                        <p className="truncate text-[9.5px] text-mc-muted">
                          {txn.type} · {txn.id}
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-1">
                        <span className="mc-mono text-[11px] font-semibold text-mc-navy">
                          {txn.amount}
                        </span>
                        <StatusPill status={txn.status} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating accent card */}
      <div className="mc-float absolute -bottom-6 -left-3 hidden items-center gap-3 rounded-2xl border border-mc-line bg-white/95 px-4 py-3 shadow-[0_20px_45px_-22px_rgba(11,27,51,0.35)] backdrop-blur sm:flex xl:-left-8">
        <div className="relative grid h-10 w-10 place-items-center rounded-full bg-mc-teal/10 text-mc-teal">
          <span className="mc-mono text-[11px] font-bold">78%</span>
        </div>
        <div>
          <p className="text-[11px] font-bold text-mc-navy">
            Collection progress
          </p>
          <p className="text-[10px] text-mc-muted">Illustrative monthly view</p>
        </div>
        <ArrowUpRight className="h-3.5 w-3.5 text-mc-teal" />
      </div>
    </div>
  );
}
