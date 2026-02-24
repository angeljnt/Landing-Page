import type { UseCaseCard } from "@/types/productPages";

interface UseCasesPanelProps {
  title: string;
  subtitle?: string;
  cases: UseCaseCard[];
  className?: string;
}

/**
 * Standardized use cases panel for audience-specific scenarios
 * Displays in a surface panel with consistent naming: "audience" (not persona/need/scenario)
 */
export function UseCasesPanel({
  title,
  subtitle,
  cases,
  className = "",
}: UseCasesPanelProps) {
  return (
    <section className={`py-12 lg:py-16 bg-background-alt ${className}`}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-8">
          <h2 className="text-foreground mb-3">{title}</h2>
          {subtitle && (
            <p className="text-lead text-muted-foreground">{subtitle}</p>
          )}
        </div>

        <div className="surface-panel p-6 lg:p-8 max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {cases.map((useCase, index) => (
              <article
                key={index}
                className="surface-card p-5"
              >
                {/* Icon */}
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                  <useCase.icon size={20} className="text-primary" aria-hidden="true" />
                </div>

                {/* Audience (standardized naming) */}
                <h3 className="text-base font-semibold text-foreground mb-2">
                  {useCase.audience}
                </h3>

                {/* Optional scenario */}
                {useCase.scenario && (
                  <p className="text-sm text-primary font-medium mb-2">
                    {useCase.scenario}
                  </p>
                )}

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {useCase.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
