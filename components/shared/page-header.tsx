import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Crumb {
  label: string;
  href?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs,
  className,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <section className={cn("navy-gradient bg-noise relative overflow-hidden py-20 text-white", className)}>
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-royal-500/10 blur-3xl" />
      <div className={cn("container-fluid relative", align === "center" && "text-center")}>
        {breadcrumbs && (
          <nav className={cn("mb-5 flex items-center gap-1.5 text-xs text-white/50", align === "center" && "justify-center")}>
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3 w-3" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-gold-300 transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white/80">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && (
          <span className="inline-block rounded-full border border-gold-400/40 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-300">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-balance sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {description && (
          <p className={cn("mt-4 max-w-2xl text-base text-white/70", align === "center" && "mx-auto")}>
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
