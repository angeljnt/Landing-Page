import { useId } from "react";
import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type SegmentSwitchItem = {
  key: string;
  label: string;
  summary: string;
  icon: LucideIcon;
  href: string;
};

type SegmentSwitchBarProps = {
  items: SegmentSwitchItem[];
  activeKey: string;
  className?: string;
  title?: string;
  layout?: "horizontal" | "vertical";
  showSummary?: boolean;
  ariaLabel?: string;
};

export function SegmentSwitchBar({
  items,
  activeKey,
  className,
  title = "Selecciona tu perfil",
  layout = "horizontal",
  showSummary = true,
  ariaLabel = "Selector de perfiles de cliente",
}: SegmentSwitchBarProps) {
  const titleId = useId();
  const hintId = useId();

  if (layout === "vertical") {
    return (
      <nav
        aria-label={ariaLabel}
        aria-labelledby={titleId}
        aria-describedby={hintId}
        className={cn(
          "surface-panel border-border/80 bg-card/90 supports-[backdrop-filter]:bg-card/80 backdrop-blur p-3 lg:p-3.5",
          className,
        )}
      >
        <p id={titleId} className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary mb-2.5 px-0.5">
          {title}
        </p>
        <p id={hintId} className="sr-only">
          Al seleccionar un perfil, se abre su página dedicada.
        </p>

        <ul className="grid gap-2">
          {items.map((item) => {
            const isActive = activeKey === item.key;
            return (
              <li key={item.key}>
                <Link
                  to={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded-xl border px-3 py-2.5 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary block",
                    isActive
                      ? "border-primary/50 bg-primary/[0.07] shadow-[inset_0_0_0_1px_hsl(var(--primary)/0.15)]"
                      : "border-border/70 bg-background hover:border-primary/35 hover:bg-primary/[0.02]",
                  )}
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center mt-0.5 shrink-0",
                        isActive ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground",
                      )}
                    >
                      <item.icon size={14} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-foreground leading-snug">{item.label}</span>
                      {showSummary && (
                        <span className="block text-xs text-muted-foreground leading-relaxed mt-0.5">
                          {item.summary}
                        </span>
                      )}
                      {isActive && <span className="sr-only">Perfil actual.</span>}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    );
  }

  return (
    <nav
      aria-label={ariaLabel}
      aria-labelledby={titleId}
      aria-describedby={hintId}
      className={cn(
        "surface-panel border-border/80 bg-card/90 supports-[backdrop-filter]:bg-card/80 backdrop-blur p-3 lg:p-3.5",
        className,
      )}
    >
      <p id={titleId} className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary mb-2.5 px-0.5">
        {title}
      </p>
      <p id={hintId} className="sr-only">
        Al seleccionar un perfil, se abre su página dedicada.
      </p>

      <ul className="hidden md:grid md:grid-cols-2 xl:grid-cols-4 gap-2">
        {items.map((item) => {
          const isActive = activeKey === item.key;
          return (
            <li key={item.key}>
              <Link
                to={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "rounded-xl border px-3 py-2.5 min-h-[92px] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary block",
                  isActive
                    ? "border-primary/50 bg-primary/[0.07] shadow-[inset_0_0_0_1px_hsl(var(--primary)/0.15)]"
                    : "border-border/70 bg-background hover:border-primary/35 hover:bg-primary/[0.02]",
                )}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center",
                      isActive ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground",
                    )}
                  >
                    <item.icon size={14} aria-hidden="true" />
                  </span>
                  {isActive && (
                    <span className="text-[10px] font-semibold uppercase tracking-[0.08em] text-primary">
                      Activo
                    </span>
                  )}
                </div>
                <p className="text-sm font-semibold text-foreground leading-snug mb-1">{item.label}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.summary}</p>
                {isActive && <span className="sr-only">Perfil actual.</span>}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="md:hidden -mx-1 px-1">
        <ul className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {items.map((item) => {
            const isActive = activeKey === item.key;
            return (
              <li key={item.key}>
                <Link
                  to={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "shrink-0 rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors whitespace-nowrap block",
                    isActive
                      ? "border-primary/55 bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <item.icon size={13} aria-hidden="true" />
                    {item.label}
                  </span>
                  {isActive && <span className="sr-only">Perfil actual.</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
