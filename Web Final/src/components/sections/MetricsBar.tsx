import { Scale, FileText, Scroll, RefreshCcw, Users, Star } from "lucide-react";
import { useInView, useCounter } from "@/hooks/use-in-view";
import { CLAIMS_METRICS } from "@/lib/claims";

/* =========================================================
   TRUST STRIP — Unified social proof + platform metrics
   Consolidated section used in the relaunch landing.
   ========================================================= */

const metrics = [
  {
    icon: Scale,
    numericValue: 258000,
    suffix: "+",
    label: CLAIMS_METRICS.sentencias.label,
    description: CLAIMS_METRICS.sentencias.detail,
  },
  {
    icon: FileText,
    numericValue: 6800,
    suffix: "+",
    label: CLAIMS_METRICS.gacetas.label,
    description: CLAIMS_METRICS.gacetas.detail,
  },
  {
    icon: Scroll,
    numericValue: 18000,
    suffix: "+",
    label: CLAIMS_METRICS.actos.label,
    description: CLAIMS_METRICS.actos.detail,
  },
  {
    icon: RefreshCcw,
    numericValue: 0,
    suffix: "",
    staticValue: CLAIMS_METRICS.frecuencia.value,
    label: CLAIMS_METRICS.frecuencia.label,
    description: CLAIMS_METRICS.frecuencia.detail,
  },
];

function AnimatedMetric({ metric, active, index }: { metric: typeof metrics[0]; active: boolean; index: number }) {
  const count = useCounter(metric.numericValue, 1800, active);
  const displayValue = metric.staticValue ?? `${count.toLocaleString("en-US")}${metric.suffix}`;

  return (
    <div
      className="text-center stagger-item"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <div className="flex justify-center mb-3">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <metric.icon size={20} className="text-primary" aria-hidden="true" />
        </div>
      </div>
      <p className="text-3xl lg:text-4xl font-bold text-foreground mb-1 tabular-nums">
        {displayValue}
      </p>
      <p className="text-sm font-semibold text-foreground mb-0.5">
        {metric.label}
      </p>
      <p className="text-xs text-muted-foreground">
        {metric.description}
      </p>
    </div>
  );
}

export function MetricsBar() {
  const { ref, isInView } = useInView(0.3);
  const userCount = useCounter(500, 1200, isInView);
  const rating = useCounter(48, 1000, isInView);

  return (
    <section
      ref={ref}
      aria-label="Métricas y confianza"
      className="py-10 lg:py-16 bg-background-alt"
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Social proof line */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mb-8 lg:mb-10">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users size={15} className="text-primary/70 flex-shrink-0" aria-hidden="true" />
            <span className="text-sm font-medium tabular-nums">
              +{userCount} abogados ya usan Venley
            </span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Star size={15} className="text-primary/70 flex-shrink-0" aria-hidden="true" />
            <span className="text-sm font-medium tabular-nums">
              {(rating / 10).toFixed(1)}/5 satisfacción de usuarios
            </span>
          </div>
        </div>

        {/* Metric cards */}
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 max-w-5xl mx-auto ${isInView ? "stagger-active" : ""}`}>
          {metrics.map((metric, index) => (
            <AnimatedMetric key={index} metric={metric} active={isInView} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
