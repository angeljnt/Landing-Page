import type { FeatureCard } from "@/types/productPages";

interface FeatureCardsGridProps {
  title: string;
  subtitle?: string;
  features: FeatureCard[];
  columns?: 3 | 4;
  className?: string;
}

/**
 * Standardized feature cards grid for modules, pillars, agents, or capabilities
 * Flexible 3 or 4 column layout with icon, title, optional data point, and description
 */
export function FeatureCardsGrid({
  title,
  subtitle,
  features,
  columns = 3,
  className = "",
}: FeatureCardsGridProps) {
  const gridCols = columns === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2 lg:grid-cols-3";

  return (
    <section className={`py-12 lg:py-16 ${className}`}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <h2 className="text-foreground mb-3">{title}</h2>
          {subtitle && (
            <p className="text-lead text-muted-foreground">{subtitle}</p>
          )}
        </div>

        <div className={`grid ${gridCols} gap-6 max-w-6xl mx-auto`}>
          {features.map((feature, index) => (
            <article
              key={index}
              className="surface-card p-6 hover:shadow-md transition-shadow"
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon size={20} className="text-primary" aria-hidden="true" />
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>

              {/* Optional data point */}
              {feature.dataPoint && (
                <p className="text-sm text-primary font-medium mb-2">
                  {feature.dataPoint}
                </p>
              )}

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
