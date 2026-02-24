import { X, Check } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useIsMobileOrTablet } from "@/hooks/use-tablet";
import { useInView } from "@/hooks/use-in-view";
import { MobileProblemSolution } from "@/components/mobile/MobileProblemSolution";
import { CLAIMS_METRICS } from "@/lib/claims";

const beforeItems = [
  "Portales oficiales lentos o caídos en horas críticas.",
  "Buscar en varios sitios para resolver un solo punto legal.",
  "Validar vigencia y fuente de forma manual.",
  "Perder tiempo en tareas repetitivas de investigación.",
];

const afterItems = [
  `Una sola búsqueda sobre ${CLAIMS_METRICS.sentencias.value} sentencias del TSJ.`,
  "Referencia documental verificable en cada resultado.",
  "Información incorporada apenas se captura, normaliza y audita.",
  "Filtros por sala, fecha, expediente y materia.",
];

export function ProblemSolution() {
  const isMobile = useIsMobile();
  const isMobileOrTablet = useIsMobileOrTablet();
  const { ref, isInView } = useInView(0.15);

  return (
    <section
      id="problema-solucion"
      ref={ref}
      aria-labelledby="problema-solucion-title"
      className="py-16 lg:py-24 bg-background-alt"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 id="problema-solucion-title" className="text-foreground mb-4">
            El 70% del tiempo de investigación legal se pierde en búsquedas ineficientes.
          </h2>
          <p className="section-lead text-muted-foreground">
            {isMobile
              ? "Fuentes dispersas. Verificación manual. Tiempo perdido."
              : "Fuentes dispersas, verificación manual y retrabajo. Venley concentra la investigación en un flujo único."
            }
          </p>
        </div>

        {isMobileOrTablet ? (
          <div className="max-w-md mx-auto md:max-w-lg">
            <MobileProblemSolution />
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Before */}
            <div className={`bg-destructive/5 border border-destructive/20 rounded-2xl p-6 lg:p-8 transition-all duration-500 ${isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
              <h3 className="text-lg font-semibold text-destructive mb-6 flex items-center gap-2">
                <X size={20} aria-hidden="true" />
                Antes
              </h3>
              <ul className={`space-y-4 ${isInView ? "stagger-active" : ""}`}>
                {beforeItems.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 stagger-item"
                    style={{ animationDelay: `${300 + index * 120}ms` }}
                  >
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-destructive/20 flex items-center justify-center mt-0.5">
                      <X size={12} className="text-destructive" />
                    </span>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* After */}
            <div className={`bg-[hsl(var(--success))]/5 border border-[hsl(var(--success))]/20 rounded-2xl p-6 lg:p-8 transition-all duration-500 delay-200 ${isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
              <h3 className="text-lg font-semibold text-[hsl(var(--success))] mb-6 flex items-center gap-2">
                <Check size={20} aria-hidden="true" />
                Con Venley
              </h3>
              <ul className={`space-y-4 ${isInView ? "stagger-active" : ""}`}>
                {afterItems.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 stagger-item"
                    style={{ animationDelay: `${500 + index * 120}ms` }}
                  >
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[hsl(var(--success))]/20 flex items-center justify-center mt-0.5">
                      <Check size={12} className="text-[hsl(var(--success))]" />
                    </span>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
