import { ArrowRight } from "lucide-react";
import type { WorkflowStep } from "@/types/productPages";

interface WorkflowPanelProps {
  title: string;
  subtitle?: string;
  steps: WorkflowStep[];
  className?: string;
}

/**
 * Standardized workflow panel for displaying process steps
 * Shows sequential steps with icons, descriptions, and optional outcomes
 */
export function WorkflowPanel({
  title,
  subtitle,
  steps,
  className = "",
}: WorkflowPanelProps) {
  return (
    <section className={`py-12 lg:py-16 ${className}`}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <h2 className="text-foreground mb-3">{title}</h2>
          {subtitle && (
            <p className="text-lead text-muted-foreground">{subtitle}</p>
          )}
        </div>

        <div className="surface-panel p-6 lg:p-8 max-w-5xl mx-auto">
          <div className="space-y-6">
            {steps.map((step, index) => (
              <div key={index}>
                <article className="surface-card p-5 flex items-start gap-4">
                  {/* Step number badge */}
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <step.icon size={20} className="text-primary" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                        Paso {index + 1}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                      {step.description}
                    </p>
                    {step.outcome && (
                      <div className="flex items-start gap-2 mt-3 pt-3 border-t border-border-subtle">
                        <ArrowRight
                          size={16}
                          className="text-primary flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="text-sm text-foreground font-medium">
                          {step.outcome}
                        </p>
                      </div>
                    )}
                  </div>
                </article>

                {/* Connector arrow between steps (except last) */}
                {index < steps.length - 1 && (
                  <div className="flex justify-center py-3" aria-hidden="true">
                    <div className="w-px h-6 bg-border" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
