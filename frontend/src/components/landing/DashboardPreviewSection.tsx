"use client";

import {
  ArrowDownLeft,
  BarChart3,
  Building2,
  LayoutDashboard,
  ListChecks,
  Search,
  Users,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  DEMO_BORROWERS,
  DEMO_BRANCHES,
  DEMO_LOANS,
  DEMO_MONTHLY,
  DEMO_TRANSACTIONS,
} from "./landing-data";
import { Reveal } from "./Reveal";
import { DemoDataBadge, SectionHeading, StatusPill } from "./SectionHeading";

const TABS = [
  { id: "overview", label: "Overview Dashboard", icon: LayoutDashboard },
  { id: "loans", label: "Loan Management", icon: ListChecks },
  { id: "borrowers", label: "Borrower Records", icon: Users },
  { id: "collections", label: "Collection Reports", icon: BarChart3 },
] as const;

type TabId = (typeof TABS)[number]["id"];

const SIDEBAR_ITEMS = [
  { label: "Overview", icon: LayoutDashboard, tab: "overview" as TabId },
  { label: "Loans", icon: Wallet, tab: "loans" as TabId },
  { label: "Borrowers", icon: Users, tab: "borrowers" as TabId },
  { label: "Collections", icon: BarChart3, tab: "collections" as TabId },
];

function Frame({
  activeTab,
  title,
  subtitle,
  children,
}: {
  activeTab: TabId;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-[22px] border border-mc-line bg-white shadow-[0_30px_80px_-40px_rgba(11,27,51,0.32)]">
      <div className="flex items-center justify-between gap-3 border-b border-mc-line bg-[#fbfcfe] px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#fca5a5]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#fcd34d]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#6ee7b7]" />
        </div>
        <span className="mc-mono hidden text-[10px] text-mc-muted sm:block">
          MicroCredit · Interface concept
        </span>
        <DemoDataBadge className="scale-90 origin-right sm:scale-100" />
      </div>

      <div className="flex min-h-[430px]">
        <aside className="hidden w-[170px] shrink-0 flex-col justify-between border-r border-mc-line bg-mc-navy p-4 md:flex">
          <div>
            <div className="mb-6 flex items-center gap-2.5 px-1">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/10 text-teal-300">
                <BarChart3 className="h-4 w-4" />
              </span>
              <span className="text-[13px] font-semibold text-white">
                MicroCredit
              </span>
            </div>
            <p className="mc-mono px-2 pb-2 text-[9px] uppercase tracking-[0.15em] text-white/35">
              Navigation
            </p>
            <div className="space-y-1">
              {SIDEBAR_ITEMS.map((item) => (
                <div
                  key={item.label}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[11.5px] font-medium",
                    activeTab === item.tab
                      ? "bg-white/12 text-white"
                      : "text-white/55",
                  )}
                >
                  <item.icon className="h-3.5 w-3.5" />
                  {item.label}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="flex items-center gap-2 text-[10.5px] font-medium text-white/85">
              <Building2 className="h-3.5 w-3.5 text-teal-300" />
              Multi-branch ready
            </div>
            <p className="mc-mono mt-1 text-[9px] text-white/40">
              Role-scoped concept
            </p>
          </div>
        </aside>

        <div className="min-w-0 flex-1 bg-[#f8fafc] p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-mc-line pb-4">
            <div>
              <h3 className="text-[15px] font-bold tracking-tight text-mc-navy">
                {title}
              </h3>
              <p className="mt-0.5 text-[11px] text-mc-muted">{subtitle}</p>
            </div>
            <span className="mc-mono rounded-lg border border-mc-line bg-white px-3 py-1.5 text-[10px] text-mc-slate">
              Sample view · BDT
            </span>
          </div>
          <div className="mt-5">{children}</div>
        </div>
      </div>
    </div>
  );
}

function OverviewPanel() {
  const chartPoints = [
    [0, 138],
    [80, 122],
    [160, 112],
    [240, 92],
    [320, 78],
    [400, 54],
    [480, 36],
  ];
  const line = chartPoints
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`)
    .join(" ");
  const area = `${line} L480 160 L0 160 Z`;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          {
            label: "Loan Disbursed",
            value: "৳2,485,000",
            delta: "+12.4%",
            positive: true,
          },
          {
            label: "Active Borrowers",
            value: "1,248",
            delta: "+8.1%",
            positive: true,
          },
          {
            label: "Total Collections",
            value: "৳1,936,400",
            delta: "+15.2%",
            positive: true,
          },
          {
            label: "Outstanding Loans",
            value: "৳548,600",
            delta: "-4.3%",
            positive: false,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-mc-line bg-white p-3.5"
          >
            <p className="mc-mono text-[9px] uppercase tracking-[0.09em] text-mc-muted">
              {item.label}
            </p>
            <p className="mt-2 text-[17px] font-bold tracking-[-0.03em] text-mc-navy">
              {item.value}
            </p>
            <p
              className={cn(
                "mt-1 text-[10px] font-semibold",
                item.positive ? "text-emerald-600" : "text-amber-600",
              )}
            >
              {item.delta}{" "}
              <span className="font-normal text-mc-muted">period change</span>
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.25fr_1fr]">
        <div className="rounded-xl border border-mc-line bg-white p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[12.5px] font-bold text-mc-navy">
                Collection Trend
              </p>
              <p className="text-[10px] text-mc-muted">
                Monthly collected amount · illustrative
              </p>
            </div>
            <span className="mc-mono text-[10px] font-semibold text-mc-teal">
              78% of target
            </span>
          </div>
          <svg
            viewBox="0 0 480 165"
            className="mt-4 h-[150px] w-full"
            role="img"
            aria-label="Illustrative upward collection trend chart"
          >
            <defs>
              <linearGradient id="mcAreaFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0d9488" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#0d9488" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[32, 72, 112, 152].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="480"
                y2={y}
                stroke="#e2e8f0"
                strokeDasharray="4 4"
              />
            ))}
            <path d={area} fill="url(#mcAreaFill)" />
            <path
              d={line}
              fill="none"
              stroke="#0d9488"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mc-chart-line"
            />
            {chartPoints.map(([x, y], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="4"
                fill="#fff"
                stroke="#0d9488"
                strokeWidth="2.5"
              />
            ))}
          </svg>
          <div className="mc-mono flex justify-between text-[9px] text-mc-muted">
            {DEMO_MONTHLY.map((m) => (
              <span key={m.month}>{m.month}</span>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-mc-line bg-white p-4">
          <p className="text-[12.5px] font-bold text-mc-navy">
            Recent Transactions
          </p>
          <div className="mt-2 divide-y divide-mc-line/70">
            {DEMO_TRANSACTIONS.slice(0, 3).map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between gap-2 py-2.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-semibold text-mc-navy">
                    {t.member}
                  </p>
                  <p className="truncate text-[9.5px] text-mc-muted">
                    {t.type} · {t.branch}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="mc-mono text-[11px] font-semibold text-mc-navy">
                    {t.amount}
                  </p>
                  <StatusPill status={t.status} className="mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LoansPanel() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Active Loans", value: "864", tone: "text-mc-navy" },
          { label: "Pending Review", value: "23", tone: "text-amber-600" },
          { label: "Completed", value: "312", tone: "text-mc-teal" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-mc-line bg-white p-3.5"
          >
            <p className="mc-mono text-[9px] uppercase tracking-[0.09em] text-mc-muted">
              {item.label}
            </p>
            <p
              className={cn(
                "mt-1.5 text-[20px] font-bold tracking-[-0.03em]",
                item.tone,
              )}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto rounded-xl border border-mc-line bg-white">
        <table className="w-full min-w-[560px] text-left">
          <thead>
            <tr className="border-b border-mc-line bg-mc-canvas/70 text-[10px] uppercase tracking-[0.08em] text-mc-muted">
              <th className="mc-mono px-4 py-3 font-medium">Loan ID</th>
              <th className="mc-mono px-4 py-3 font-medium">Borrower</th>
              <th className="mc-mono px-4 py-3 font-medium">Amount</th>
              <th className="mc-mono px-4 py-3 font-medium">Term</th>
              <th className="mc-mono px-4 py-3 font-medium">Repayment</th>
              <th className="mc-mono px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-mc-line/70">
            {DEMO_LOANS.map((loan) => (
              <tr key={loan.id} className="text-[11.5px]">
                <td className="mc-mono px-4 py-3 font-medium text-mc-blue">
                  {loan.id}
                </td>
                <td className="px-4 py-3 font-medium text-mc-navy">
                  {loan.member}
                </td>
                <td className="mc-mono px-4 py-3 text-mc-navy">
                  {loan.amount}
                </td>
                <td className="px-4 py-3 text-mc-slate">{loan.term}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-16 overflow-hidden rounded-full bg-mc-line">
                      <div
                        className="h-full rounded-full bg-mc-teal"
                        style={{ width: `${loan.progress}%` }}
                      />
                    </div>
                    <span className="mc-mono text-[10px] text-mc-slate">
                      {loan.progress}%
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <StatusPill status={loan.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function BorrowersPanel() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 rounded-lg border border-mc-line bg-white px-3 py-2 text-[11px] text-mc-muted">
          <Search className="h-3.5 w-3.5" />
          Search member ID or branch…
        </div>
        <span className="mc-mono text-[10px] text-mc-muted">
          1,248 sample records
        </span>
      </div>
      <div className="overflow-x-auto rounded-xl border border-mc-line bg-white">
        <table className="w-full min-w-[560px] text-left">
          <thead>
            <tr className="border-b border-mc-line bg-mc-canvas/70 text-[10px] uppercase tracking-[0.08em] text-mc-muted">
              <th className="mc-mono px-4 py-3 font-medium">Member ID</th>
              <th className="mc-mono px-4 py-3 font-medium">Branch</th>
              <th className="mc-mono px-4 py-3 font-medium">Loans</th>
              <th className="mc-mono px-4 py-3 font-medium">Outstanding</th>
              <th className="mc-mono px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-mc-line/70">
            {DEMO_BORROWERS.map((borrower) => (
              <tr key={borrower.id} className="text-[11.5px]">
                <td className="mc-mono px-4 py-3 font-medium text-mc-blue">
                  {borrower.id}
                </td>
                <td className="px-4 py-3 text-mc-slate">{borrower.branch}</td>
                <td className="mc-mono px-4 py-3 text-mc-navy">
                  {borrower.loans}
                </td>
                <td className="mc-mono px-4 py-3 font-semibold text-mc-navy">
                  {borrower.outstanding}
                </td>
                <td className="px-4 py-3">
                  <StatusPill status={borrower.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[10.5px] text-mc-muted">
        Profiles are designed to link contact details, guardian information, and
        loan history in one view.
      </p>
    </div>
  );
}

function CollectionsPanel() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
        <div className="rounded-xl border border-mc-line bg-white p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[12.5px] font-bold text-mc-navy">
                Monthly Collection Overview
              </p>
              <p className="text-[10px] text-mc-muted">
                Disbursed vs. collected · illustrative
              </p>
            </div>
            <ArrowDownLeft className="h-4 w-4 text-mc-teal" />
          </div>
          <div className="relative mt-5 flex h-[150px] items-end justify-between gap-3 border-b border-mc-line px-1">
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
                className="relative z-10 flex h-full flex-1 items-end justify-center gap-1.5"
              >
                <span
                  className="mc-chart-bar w-3 rounded-t bg-mc-blue/30 sm:w-4"
                  style={{
                    height: `${item.disbursed}%`,
                    animationDelay: `${i * 70}ms`,
                  }}
                />
                <span
                  className="mc-chart-bar w-3 rounded-t bg-mc-teal sm:w-4"
                  style={{
                    height: `${item.collected}%`,
                    animationDelay: `${i * 70 + 80}ms`,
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

        <div className="rounded-xl border border-mc-line bg-white p-4">
          <p className="text-[12.5px] font-bold text-mc-navy">
            Collection by Branch
          </p>
          <div className="mt-3 space-y-4">
            {DEMO_BRANCHES.map((branch) => (
              <div key={branch.name}>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-mc-navy">
                    {branch.name}
                  </span>
                  <span className="mc-mono text-mc-slate">
                    {branch.collected}
                  </span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-mc-line">
                  <div
                    className="mc-chart-bar-x h-full rounded-full bg-gradient-to-r from-mc-blue to-mc-teal"
                    style={{ width: `${branch.target}%` }}
                  />
                </div>
                <p className="mc-mono mt-1 text-[9px] text-mc-muted">
                  {branch.target}% of sample target
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-mc-teal/20 bg-mc-teal/6 px-4 py-3 text-[11.5px]">
        <span className="font-semibold text-mc-navy">
          Planned reporting output
        </span>
        <span className="text-mc-slate">
          Daily collection totals · Branch comparison · Outstanding exposure
        </span>
      </div>
    </div>
  );
}

export function DashboardPreviewSection() {
  const [active, setActive] = useState<TabId>("overview");
  const current = TABS.find((tab) => tab.id === active) ?? TABS[0];

  return (
    <section
      id="solutions"
      className="mc-section relative border-y border-mc-line bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Interface preview"
            title="Designed for clarity from the first glance."
            description="Explore how the core screens could look in daily use. These marketing previews illustrate the intended workflows and are not functional application screens."
            align="center"
          />
        </Reveal>

        <Reveal delay={100}>
          <div
            role="tablist"
            aria-label="Dashboard preview screens"
            className="mx-auto mt-9 flex max-w-3xl flex-wrap justify-center gap-2 rounded-2xl border border-mc-line bg-mc-canvas p-1.5"
          >
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={active === tab.id}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActive(tab.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-[12px] font-semibold transition-all sm:px-4",
                  active === tab.id
                    ? "bg-white text-mc-navy shadow-[0_4px_14px_-8px_rgba(11,27,51,0.3)] ring-1 ring-mc-line"
                    : "text-mc-slate hover:text-mc-navy",
                )}
              >
                <tab.icon
                  className={cn(
                    "h-4 w-4",
                    active === tab.id ? "text-mc-blue" : "text-mc-muted",
                  )}
                />
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div
            role="tabpanel"
            id={`panel-${active}`}
            aria-labelledby={`tab-${active}`}
            className="mt-7"
          >
            <Frame
              activeTab={active}
              title={current.label}
              subtitle="Concept layout · Illustrative sample data"
            >
              {active === "overview" && <OverviewPanel />}
              {active === "loans" && <LoansPanel />}
              {active === "borrowers" && <BorrowersPanel />}
              {active === "collections" && <CollectionsPanel />}
            </Frame>
          </div>
        </Reveal>

        <p className="mc-mono mt-5 text-center text-[10px] uppercase tracking-[0.14em] text-mc-muted">
          All figures, identifiers, and transaction rows shown above are
          illustrative demo data
        </p>
      </div>
    </section>
  );
}
