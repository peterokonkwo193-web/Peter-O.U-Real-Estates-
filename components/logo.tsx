import { cn } from "@/lib/utils";

/**
 * Brand mark: three building columns overlapped by a gold ribbon inside a
 * circular "D" frame, echoing the original Peter O.U Real Estates logo.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-10 w-10", className)}
      aria-hidden="true"
    >
      <circle cx="66" cy="58" r="34" stroke="currentColor" strokeWidth="6" className="text-navy-800 dark:text-white" />
      <rect x="22" y="18" width="9" height="58" rx="1.5" className="fill-navy-900 dark:fill-white" />
      <rect x="36" y="26" width="9" height="50" rx="1.5" className="fill-navy-900 dark:fill-white" />
      <rect x="50" y="14" width="9" height="62" rx="1.5" className="fill-navy-900 dark:fill-white" />
      <path
        d="M18 86c6-10 18-13 28-9 12 4.8 20 4.2 30-3 8-5.6 13-13 15-19-2 12-9 22-19 29-11.6 8-24.8 8.6-36 2-7-4-13-4-18 0z"
        className="fill-gold-500"
      />
      <path
        d="M20 92c8-6 18-6 27-1 13 7 23 5.6 33-1.4 7-5 11.6-11 14-16-1.4 10-7.4 19-16.6 25.4-11 7.6-23.6 8-35 1.6-6-3.4-13.6-4.4-22.4-8.6z"
        className="fill-gold-600/80"
      />
      <rect x="22" y="82" width="9" height="8" rx="1.5" className="fill-navy-900 dark:fill-white" />
    </svg>
  );
}

export function Logo({
  className,
  markClassName,
  variant = "dark",
  tagline = true,
}: {
  className?: string;
  markClassName?: string;
  variant?: "dark" | "light";
  tagline?: boolean;
}) {
  const isLight = variant === "light";
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <LogoMark className={cn("h-11 w-11 shrink-0", isLight && "text-white", markClassName)} />
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.05rem] font-bold tracking-wide",
            isLight ? "text-white" : "text-navy-900"
          )}
        >
          PETER <span className="text-gold-500">O.U</span>
        </span>
        <span
          className={cn(
            "font-display text-[0.68rem] font-semibold tracking-[0.2em]",
            isLight ? "text-white/85" : "text-navy-700"
          )}
        >
          REAL ESTATES
        </span>
        {tagline && (
          <span
            className={cn(
              "mt-0.5 text-[0.62rem] italic tracking-wide",
              isLight ? "text-white/60" : "text-muted-foreground"
            )}
          >
            Support Your Dream
          </span>
        )}
      </div>
    </div>
  );
}
