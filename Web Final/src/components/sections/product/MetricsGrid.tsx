import type { MetricCard } from "@/types/productPages";

interface MetricsGridProps {
  metrics: MetricCard[];
  title?: string;
  className?: string;
}

/**
 * Standardized metrics grid for displaying data volume and coverage stats
 * Typically 3 columns on desktop, responsive on mobile
 */
export function MetricsGrid({ metrics, title, className = "" }: MetricsGridProps) {
  return (
    <section className={`py-10 lg:py-12 bg-background-alt ${className}`}>
      <div className="container mx-auto px-4 lg:px-8">
        {title && (
          <h2 className="text-center mb-8 text-foreground">
            {title}
          </h2>
        )}

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="surface-card p-6 text-center"
            >
              <p className="text-3xl lg:text-4xl font-bold text-primary mb-2 tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-foreground mb-1">
                {metric.label}
              </p>
              <p className="text-xs text-muted-foreground">
                {metric.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
