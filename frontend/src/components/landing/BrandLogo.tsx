import { cn } from "@/lib/utils";

export function BrandLogo({
  inverted = false,
  compact = false,
  className,
}: {
  inverted?: boolean;
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-mc-navy shadow-[0_6px_18px_-6px_rgba(11,27,51,0.5)]">
        <svg
          viewBox="0 0 32 32"
          className="h-5 w-5"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 23V9.5L13 15.5V9.5L20 15.5V9"
            stroke="#fff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22 8.5L26 12.5L22 16.5"
            stroke="#2DD4BF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="6" y="24" width="20" height="2.2" rx="1.1" fill="#2DD4BF" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "text-[17px] font-bold tracking-[-0.03em]",
              inverted ? "text-white" : "text-mc-navy",
            )}
          >
            Micro
            <span className={inverted ? "text-teal-300" : "text-mc-teal"}>
              Credit
            </span>
          </span>
          {!inverted && (
            <span className="mc-mono mt-1 text-[9px] font-medium uppercase tracking-[0.18em] text-mc-muted">
              Software Solution
            </span>
          )}
        </span>
      )}
    </span>
  );
}
