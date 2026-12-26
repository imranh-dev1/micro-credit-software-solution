import { cn } from "cn";
import { Separator } from "@/components/ui/separator";

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-4xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <div className="font-mono inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-chart-1">
        <span className="inline-flex h-6 items-center border border-chart-1/40 px-1.5 text-[10px] text-chart-1">
          {index}
        </span>
        <span className="text-muted-foreground">{eyebrow}</span>
      </div>
      <h2 className="mt-5 text-balance font-heading text-[1.85rem] font-bold leading-[1.15] tracking-[-0.025em] text-foreground sm:text-[2.35rem] lg:text-[2.65rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          {description}
        </p>
      )}
      <Separator
        className={cn(
          "mt-6 w-12 bg-chart-1/60",
          align === "center" && "mx-auto",
        )}
      />
    </div>
  );
}

export function DemoDataBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-mono inline-flex items-center gap-1.5 border border-chart-1/40 bg-chart-1/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-chart-1",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-chart-1" />
      Illustrative demo data
    </span>
  );
}

export function StatusPill({
  status,
  className,
}: {
  status: string;
  className?: string;
}) {
  const positive =
    status === "Collected" || status === "Active" || status === "Completed";
  const muted = status === "Disbursed";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-2 py-0.5 text-[10px] font-medium",
        positive
          ? "border-border bg-muted text-foreground"
          : muted
            ? "border-chart-1/40 bg-chart-1/10 text-chart-1"
            : "border-border bg-accent text-accent-foreground",
        className,
      )}
    >
      <span className="size-1 rounded-full bg-current" />
      {status}
    </span>
  );
}
