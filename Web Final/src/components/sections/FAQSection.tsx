import { useIsMobileOrTablet } from "@/hooks/use-tablet";
import { MobileFAQSection } from "@/components/mobile/MobileFAQSection";
import { DesktopFAQSection } from "@/components/desktop/DesktopFAQSection";

interface FAQSectionProps {
  hideIntro?: boolean;
  className?: string;
}

export function FAQSection({ hideIntro = false, className = "" }: FAQSectionProps) {
  const isMobileOrTablet = useIsMobileOrTablet();

  return (
    <section
      id="faq"
      aria-labelledby={hideIntro ? undefined : "faq-title"}
      aria-label={hideIntro ? "Preguntas frecuentes" : undefined}
      className={`${hideIntro ? "py-8 lg:py-10" : "py-16 lg:py-20"} ${className}`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        {!hideIntro && (
          <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
            <h2 id="faq-title" className="text-foreground mb-4">
              Preguntas frecuentes
            </h2>
            <p className="section-lead text-muted-foreground">
              Respuestas directas sobre cobertura, metodología, actualización y uso responsable de IA.
            </p>
          </div>
        )}

        {/* Panel interno para FAQ */}
        <div className="surface-panel p-4 lg:p-7 max-w-5xl mx-auto">
          {isMobileOrTablet ? (
            <div className="md:max-w-lg md:mx-auto">
              <MobileFAQSection />
            </div>
          ) : (
            <DesktopFAQSection />
          )}
        </div>
      </div>
    </section>
  );
}
