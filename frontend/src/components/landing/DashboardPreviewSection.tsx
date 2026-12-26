"use client";

import { cn } from "cn";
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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

const SIDEBAR = [
  { label: "Overview", icon: LayoutDashboard, tab: "overview" as TabId },
  { label: "Loans", icon: Wallet, tab: "loans" as TabId },
  { label: "Borrowers", icon: Users, tab: "borrowers" as TabId },
  { label: "Collections", icon: BarChart3, tab: "collections" as TabId },
];

function Frame({
  activeTab,
  onSelect,
  children,
}: {
  activeTab: TabId;
  onSelect: (tab: TabId) => void;
  children: React.ReactNode;
}) {
  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-medium">
          <Building2 className="size-3.5 text-chart-1" />
          <span>MicroCredit</span>
          <span className="text-muted-foreground">/</span>
          <span className="text-muted-foreground">
            {TABS.find((t) => t.id === activeTab)?.label}
          </span>
        </div>
        <DemoDataBadge />
      </div>

      <div className="flex min-h-[440px]">
        <aside className="hidden w-[164px] shrink-0 flex-col justify-between border-r border-border bg-muted/25 p-3 md:flex">
          <div>
            <p className="font-mono px-2 pb-2 text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
              Navigation
            </p>
            <div className="space-y-0.5">
              {SIDEBAR.map((item) => (
                <Button
                  key={item.label}
                  variant="ghost"
                  size="sm"
                  onClick={() => onSelect(item.tab)}
                  className={cn(
                    "h-8 w-full justify-start gap-2 px-2 text-[11px] font-medium",
                    activeTab === item.tab
                      ? "border-l-2 border-chart-1 bg-accent text-accent-foreground"
                      : "border-l-2 border-transparent text-muted-foreground",
                  )}
                >
                  <item.icon className="size-3.5" />
                  {item.label}
                </Button>
              ))}
            </div>
          </div>
          <div className="border border-border bg-card p-2.5">
            <p className="text-[11px] font-medium text-foreground">
              Multi-branch view
            </p>
            <p className="font-mono mt-1 text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
              Role-scoped concept
            </p>
          </div>
        </aside>

        <div className="min-w-0 flex-1 bg-background p-4 sm:p-5">
          {children}
        </div>
      </div>
    </Card>
  );
}

function PanelHeading({
  title,
  subtitle,
  aside,
}: {
  title: string;
  subtitle: string;
  aside?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-2 border-b border-border pb-4">
      <div>
        <h3 className="font-heading text-[15px] font-bold tracking-tight text-foreground">
          {title}
        </h3>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{subtitle}</p>
      </div>
      {aside}
    </div>
  );
}

function OverviewPanel() {
  const points = [
    [0, 132],
    [80, 116],
    [160, 104],
    [240, 88],
    [320, 72],
    [400, 48],
    [480, 32],
  ];
  const line = points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`)
    .join(" ");
  const area = `${line} L480 160 L0 160 Z`;

  return (
    <div className="space-y-4">
      <PanelHeading
        title="Portfolio Overview"
        subtitle="Concept layout · Illustrative sample data"
        aside={
          <Badge variant="secondary" className="font-mono text-[10px]">
            BDT · Sample
          </Badge>
        }
      />
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {[
          { label: "Loan Disbursed", value: "৳2,485,000", delta: "+12.4%" },
          { label: "Active Borrowers", value: "1,248", delta: "+8.1%" },
          { label: "Total Collections", value: "৳1,936,400", delta: "+15.2%" },
          { label: "Outstanding Loans", value: "৳548,600", delta: "-4.3%" },
        ].map((item) => (
          <Card key={item.label} size="sm" className="bg-card">
            <CardContent className="p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.06em] text-muted-foreground">
                {item.label}
              </p>
              <p className="mt-2 font-heading text-[16px] font-bold tracking-tight text-foreground">
                {item.value}
              </p>
              <p className="font-mono mt-1 text-[10px] text-chart-1">
                {item.delta}{" "}
                <span className="text-muted-foreground">period change</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-3 xl:grid-cols-[1.2fr_1fr]">
        <Card className="bg-card">
          <CardHeader className="pb-0">
            <CardTitle className="text-[12px]">Collection Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <svg
              viewBox="0 0 480 165"
              className="h-[140px] w-full"
              role="img"
              aria-label="Illustrative upward collection trend chart"
            >
              <defs>
                <linearGradient id="mc-trend-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="var(--chart-2)"
                    stopOpacity="0.22"
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--chart-2)"
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>
              {[32, 72, 112, 152].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="480"
                  y2={y}
                  className="stroke-border"
                  strokeDasharray="4 4"
                />
              ))}
              <path d={area} fill="url(#mc-trend-fill)" />
              <path
                d={line}
                fill="none"
                className="mc-chart-line stroke-chart-2"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {points.map(([x, y]) => (
                <circle
                  key={`${x}-${y}`}
                  cx={x}
                  cy={y}
                  r="3.5"
                  className="fill-card stroke-chart-2"
                  strokeWidth="2"
                />
              ))}
            </svg>
            <div className="font-mono flex justify-between text-[9px] text-muted-foreground">
              {DEMO_MONTHLY.map((m) => (
                <span key={m.month}>{m.month}</span>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader className="pb-0">
            <CardTitle className="text-[12px]">Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-border pt-2">
            {DEMO_TRANSACTIONS.slice(0, 3).map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between gap-2 py-2.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-semibold text-foreground">
                    {t.member}
                  </p>
                  <p className="truncate text-[9.5px] text-muted-foreground">
                    {t.type} · {t.branch}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-mono text-[11px] font-medium text-foreground">
                    {t.amount}
                  </p>
                  <StatusPill status={t.status} className="mt-1" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function LoansPanel() {
  return (
    <div className="space-y-4">
      <PanelHeading
        title="Loan Management"
        subtitle="Concept layout · Illustrative sample data"
        aside={
          <Badge variant="outline" className="font-mono text-[10px]">
            4 sample records
          </Badge>
        }
      />
      <div className="grid grid-cols-3 gap-2.5">
        {[
          { label: "Active Loans", value: "864" },
          { label: "Pending Review", value: "23" },
          { label: "Completed", value: "312" },
        ].map((item) => (
          <Card key={item.label} size="sm" className="bg-card">
            <CardContent className="p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.06em] text-muted-foreground">
                {item.label}
              </p>
              <p className="mt-1.5 font-heading text-[19px] font-bold text-foreground">
                {item.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="overflow-x-auto border border-border bg-card">
        <table className="w-full min-w-[580px] text-left">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
              <th className="font-mono px-3.5 py-2.5 font-medium">Loan ID</th>
              <th className="font-mono px-3.5 py-2.5 font-medium">Borrower</th>
              <th className="font-mono px-3.5 py-2.5 font-medium">Amount</th>
              <th className="font-mono px-3.5 py-2.5 font-medium">Term</th>
              <th className="font-mono px-3.5 py-2.5 font-medium">Repayment</th>
              <th className="font-mono px-3.5 py-2.5 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-[11.5px]">
            {DEMO_LOANS.map((loan) => (
              <tr key={loan.id}>
                <td className="font-mono px-3.5 py-3 font-medium text-chart-1">
                  {loan.id}
                </td>
                <td className="px-3.5 py-3 font-medium text-foreground">
                  {loan.member}
                </td>
                <td className="font-mono px-3.5 py-3 text-foreground">
                  {loan.amount}
                </td>
                <td className="px-3.5 py-3 text-muted-foreground">
                  {loan.term}
                </td>
                <td className="px-3.5 py-3">
                  <div className="flex items-center gap-2">
                    <Progress value={loan.progress} className="w-16" />
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {loan.progress}%
                    </span>
                  </div>
                </td>
                <td className="px-3.5 py-3">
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
      <PanelHeading
        title="Borrower Records"
        subtitle="Concept layout · Illustrative sample data"
        aside={
          <span className="font-mono text-[10px] text-muted-foreground">
            1,248 sample records
          </span>
        }
      />
      <div className="relative max-w-xs">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
        <Input
          readOnly
          aria-label="Sample search field"
          placeholder="Search member ID or branch…"
          className="h-8 pl-8 text-[11px]"
        />
      </div>
      <div className="overflow-x-auto border border-border bg-card">
        <table className="w-full min-w-[520px] text-left">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
              <th className="font-mono px-3.5 py-2.5 font-medium">Member ID</th>
              <th className="font-mono px-3.5 py-2.5 font-medium">Branch</th>
              <th className="font-mono px-3.5 py-2.5 font-medium">Loans</th>
              <th className="font-mono px-3.5 py-2.5 font-medium">
                Outstanding
              </th>
              <th className="font-mono px-3.5 py-2.5 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-[11.5px]">
            {DEMO_BORROWERS.map((b) => (
              <tr key={b.id}>
                <td className="font-mono px-3.5 py-3 font-medium text-chart-1">
                  {b.id}
                </td>
                <td className="px-3.5 py-3 text-muted-foreground">
                  {b.branch}
                </td>
                <td className="font-mono px-3.5 py-3 text-foreground">
                  {b.loans}
                </td>
                <td className="font-mono px-3.5 py-3 font-medium text-foreground">
                  {b.outstanding}
                </td>
                <td className="px-3.5 py-3">
                  <StatusPill status={b.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-muted-foreground">
        Designed to link contact details, guardian information, and loan history
        in one member view.
      </p>
    </div>
  );
}

function CollectionsPanel() {
  return (
    <div className="space-y-4">
      <PanelHeading
        title="Collection Reports"
        subtitle="Concept layout · Illustrative sample data"
        aside={<ArrowDownLeft className="size-4 text-chart-1" />}
      />
      <div className="grid gap-3 lg:grid-cols-[1.15fr_1fr]">
        <Card className="bg-card">
          <CardHeader className="pb-0">
            <CardTitle className="text-[12px]">
              Monthly Collection Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative mt-4 flex h-[142px] items-end justify-between gap-3 border-b border-border px-1">
              {[25, 50, 75, 100].map((line) => (
                <span
                  key={line}
                  aria-hidden="true"
                  style={{ bottom: `${line}%` }}
                  className="pointer-events-none absolute inset-x-0 border-t border-dashed border-border"
                />
              ))}
              {DEMO_MONTHLY.map((item, i) => (
                <div
                  key={item.month}
                  className="relative z-10 flex h-full flex-1 items-end justify-center gap-1"
                >
                  <span
                    className="mc-chart-bar w-3 bg-chart-1 sm:w-4"
                    style={{
                      height: `${item.disbursed}%`,
                      animationDelay: `${i * 60}ms`,
                    }}
                  />
                  <span
                    className="mc-chart-bar w-3 bg-chart-2 sm:w-4"
                    style={{
                      height: `${item.collected}%`,
                      animationDelay: `${i * 60 + 70}ms`,
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="font-mono mt-1.5 flex justify-between px-1 text-[9px] text-muted-foreground">
              {DEMO_MONTHLY.map((item) => (
                <span key={item.month} className="flex-1 text-center">
                  {item.month}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader className="pb-0">
            <CardTitle className="text-[12px]">Collection by Branch</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            {DEMO_BRANCHES.map((branch) => (
              <div key={branch.name}>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-medium text-foreground">
                    {branch.name}
                  </span>
                  <span className="font-mono text-muted-foreground">
                    {branch.collected}
                  </span>
                </div>
                <Progress value={branch.target} className="mt-1.5" />
                <p className="font-mono mt-1 text-[9px] text-muted-foreground">
                  {branch.target}% of sample target
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <Separator />
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="font-semibold text-foreground">
          Planned reporting output
        </span>
        <span className="text-muted-foreground">
          Daily collection totals · Branch comparison · Outstanding exposure
        </span>
      </div>
    </div>
  );
}

export function DashboardPreviewSection() {
  const [active, setActive] = useState<TabId>("overview");

  return (
    <section
      id="solutions"
      className="mc-section border-b border-border bg-card"
    >
      <div className="mx-auto container px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Interface preview"
            title="Designed for clarity from the first glance."
            description="Explore how the core screens could look in daily use. These marketing previews illustrate intended workflows and are not functional application screens."
            align="center"
          />
        </Reveal>

        <Reveal delay={60}>
          <Tabs
            value={active}
            onValueChange={(value) => setActive(value as TabId)}
            className="mt-9"
          >
            <TabsList className="mx-auto flex h-auto w-full max-w-3xl justify-start overflow-x-auto border border-border bg-background p-1 sm:justify-center">
              {TABS.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="gap-2 px-3 py-2 text-[11.5px] font-medium data-[active]:border data-[active]:border-border data-[active]:bg-accent data-[active]:text-accent-foreground"
                >
                  <tab.icon className="size-3.5" />
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {TABS.map((tab) => (
              <TabsContent key={tab.id} value={tab.id} className="mt-6">
                <Frame activeTab={active} onSelect={setActive}>
                  {tab.id === "overview" && <OverviewPanel />}
                  {tab.id === "loans" && <LoansPanel />}
                  {tab.id === "borrowers" && <BorrowersPanel />}
                  {tab.id === "collections" && <CollectionsPanel />}
                </Frame>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>

        <p className="font-mono mt-5 text-center text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
          All figures, identifiers, and transaction rows shown above are
          illustrative demo data
        </p>
      </div>
    </section>
  );
}
