import { cn } from "cn";
import {
  ArrowDownLeft,
  BarChart3,
  Building2,
  Info,
  LayoutDashboard,
  ListChecks,
  Users,
  Wallet,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { DEMO_METRICS, DEMO_MONTHLY, DEMO_TRANSACTIONS } from "./landing-data";
import { AnimatedNumber } from "./Reveal";
import { DemoDataBadge, StatusPill } from "./SectionHeading";

const NAV = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Borrowers", icon: Users, active: false },
  { label: "Loans", icon: Wallet, active: false },
  { label: "Installments", icon: ListChecks, active: false },
  { label: "Collections", icon: ArrowDownLeft, active: false },
  { label: "Reports", icon: BarChart3, active: false },
];

export function HeroDashboard() {
  return (
    <Card className="overflow-hidden">
      {/* Application title bar */}
      <div className="flex items-center justify-between gap-3 border-b border-border bg-muted/40 px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-medium text-foreground">
          <Building2 className="size-3.5 text-chart-1" />
          <span>MicroCredit</span>
          <span className="text-muted-foreground">/</span>
          <span className="text-muted-foreground">Overview</span>
        </div>
        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className="hidden font-mono text-[10px] text-muted-foreground sm:inline-flex"
          >
            Jan – Jun 2026
          </Badge>
          <DemoDataBadge />
        </div>
      </div>

      <div className="flex min-h-[480px]">
        {/* Sidebar */}
        <aside className="hidden w-[164px] shrink-0 flex-col justify-between border-r border-border bg-muted/25 p-3 md:flex">
          <div>
            <p className="font-mono px-2 pb-2 text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
              Workspace
            </p>
            <div className="space-y-0.5">
              {NAV.map((item) => (
                <div
                  key={item.label}
                  className={cn(
                    "flex items-center gap-2 px-2 py-2 text-[11px] font-medium",
                    item.active
                      ? "border-l-2 border-chart-1 bg-accent text-accent-foreground"
                      : "border-l-2 border-transparent text-muted-foreground",
                  )}
                >
                  <item.icon className="size-3.5" />
                  {item.label}
                </div>
              ))}
            </div>
          </div>
          <div className="border border-border bg-card p-2.5">
            <p className="text-[11px] font-medium text-foreground">
              Dhaka Central
            </p>
            <p className="font-mono mt-1 text-[9px] uppercase tracking-[0.1em] text-muted-foreground">
              Sample branch view
            </p>
          </div>
        </aside>

        {/* Main workspace */}
        <div className="min-w-0 flex-1 bg-background p-4 sm:p-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-heading text-[15px] font-bold tracking-tight text-foreground">
                Portfolio Overview
              </h2>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                Disbursement, collections, and outstanding exposure
              </p>
            </div>
            <Badge variant="secondary" className="font-mono text-[10px]">
              BDT · Sample
            </Badge>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {DEMO_METRICS.map((metric, i) => {
              const Icon = [Wallet, Users, ArrowDownLeft, BarChart3][i];
              return (
                <Card key={metric.label} size="sm" className="bg-card">
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-[9px] uppercase tracking-[0.06em] text-muted-foreground">
                        {metric.label}
                      </span>
                      <Icon className="size-3.5 shrink-0 text-chart-1" />
                    </div>
                    <div className="mt-2 truncate font-heading text-[16px] font-bold tracking-tight text-foreground">
                      <AnimatedNumber
                        value={metric.value}
                        prefix={metric.prefix}
                      />
                    </div>
                    <p className="font-mono mt-1 text-[10px] text-muted-foreground">
                      <span className="text-chart-1">{metric.trend}</span> vs.
                      prior
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-3 grid gap-3 xl:grid-cols-[1.15fr_1fr]">
            <Card className="bg-card">
              <CardHeader className="px-3.5 pt-3.5 pb-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <CardTitle className="text-[12px]">
                      Disbursed vs. Collected
                    </CardTitle>
                    <CardDescription className="text-[10px]">
                      Monthly comparison · illustrative
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2.5 pt-0.5 font-mono text-[9px] text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <i className="size-2 bg-chart-1" />
                      Disbursed
                    </span>
                    <span className="flex items-center gap-1">
                      <i className="size-2 bg-chart-2" />
                      Collected
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="px-3.5 pb-3.5">
                <div className="relative mt-3 flex h-[112px] items-end justify-between gap-2 border-b border-border px-1">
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
                        className="mc-chart-bar w-2.5 bg-chart-1 sm:w-3.5"
                        style={{
                          height: `${item.disbursed}%`,
                          animationDelay: `${i * 70}ms`,
                        }}
                      />
                      <span
                        className="mc-chart-bar w-2.5 bg-chart-2 sm:w-3.5"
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
                      className="font-mono flex-1 text-center text-[9px] text-muted-foreground"
                    >
                      {item.month}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardHeader className="px-3.5 pt-3.5 pb-0">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-[12px]">
                    Recent Transactions
                  </CardTitle>
                  <span className="font-mono text-[9px] text-muted-foreground">
                    LATEST 4
                  </span>
                </div>
              </CardHeader>
              <CardContent className="px-3.5 pb-3.5">
                <div className="mt-2 divide-y divide-border">
                  {DEMO_TRANSACTIONS.map((txn) => (
                    <div
                      key={txn.id}
                      className="flex items-center justify-between gap-2 py-2"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-semibold text-foreground">
                          {txn.member}
                        </p>
                        <p className="truncate text-[9.5px] text-muted-foreground">
                          {txn.type} · {txn.id}
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-1">
                        <span className="font-mono text-[11px] font-medium text-foreground">
                          {txn.amount}
                        </span>
                        <StatusPill status={txn.status} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Separator className="mt-3" />
          <p className="font-mono mt-2.5 flex items-center gap-1.5 text-[9.5px] uppercase tracking-[0.12em] text-muted-foreground">
            <Info className="size-3 text-chart-1" />
            Interface concept · Not a live application screen
          </p>
        </div>
      </div>
    </Card>
  );
}
