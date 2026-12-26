import { cn } from "cn";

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
      <span className="grid size-9 shrink-0 place-items-center border border-primary-foreground/20 bg-primary text-primary-foreground">
        <svg
          viewBox="0 0 32 32"
          className="size-5"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 23V9.5L13 15.5V9.5L20 15.5V9"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22 8.5L26 12.5L22 16.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="6" y="24" width="20" height="2.2" fill="currentColor" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-heading text-[16px] font-bold tracking-[-0.02em]",
              inverted ? "text-primary-foreground" : "text-foreground",
            )}
          >
            MicroCredit
          </span>
          {!inverted && (
            <span className="font-mono mt-1 text-[9px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Software Solution
            </span>
          )}
        </span>
      )}
    </span>
  );
}
