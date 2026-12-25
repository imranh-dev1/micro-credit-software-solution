import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  inverted = false,
  className,
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  inverted?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <div
        className={cn(
          "mc-mono inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.18em]",
          inverted ? "text-teal-300" : "text-mc-blue",
        )}
      >
        <span
          className={cn(
            "inline-flex h-6 items-center rounded-md border px-1.5 text-[10px]",
            inverted
              ? "border-white/20 bg-white/5 text-teal-200"
              : "border-mc-blue/20 bg-mc-blue/5 text-mc-blue",
          )}
        >
          {index}
        </span>
        <span className={inverted ? "text-white/60" : "text-mc-muted"}>
          {eyebrow}
        </span>
      </div>
      <h2
        className={cn(
          "mt-5 text-balance text-[2rem] font-bold leading-[1.13] tracking-[-0.035em] sm:text-[2.5rem] lg:text-[2.85rem]",
          inverted ? "text-white" : "text-mc-navy",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-pretty text-[15px] leading-relaxed sm:text-base",
            inverted ? "text-white/70" : "text-mc-slate",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function DemoDataBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "mc-mono inline-flex items-center gap-1.5 rounded-full border border-mc-teal/25 bg-mc-teal/8 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-mc-teal",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-mc-teal" />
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
  const tones: Record<string, string> = {
    Collected: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
    Disbursed: "bg-blue-50 text-blue-700 ring-blue-600/15",
    Active: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
    Completed: "bg-slate-100 text-slate-600 ring-slate-500/15",
    Pending: "bg-amber-50 text-amber-700 ring-amber-600/15",
    Review: "bg-amber-50 text-amber-700 ring-amber-600/15",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ring-inset",
        tones[status] ?? "bg-slate-100 text-slate-600 ring-slate-500/15",
        className,
      )}
    >
      <span className="h-1 w-1 rounded-full bg-current" />
      {status}
    </span>
  );
}
