import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  cta,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  cta?: { label: string; href: string };
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center sm:text-center",
        className
      )}
    >
      <div className={cn(align === "center" && "max-w-2xl")}>
        {eyebrow && (
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
            {eyebrow}
          </span>
        )}
        <h2 className="font-display text-2xl font-bold text-balance text-navy-950 sm:text-3xl lg:text-4xl">
          {title}
        </h2>
        {description && <p className="mt-3 text-muted-foreground">{description}</p>}
      </div>
      {cta && (
        <Link
          href={cta.href}
          className="group flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy-900 transition-colors hover:text-gold-600"
        >
          {cta.label}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
