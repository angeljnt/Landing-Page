import { Search, SlidersHorizontal, FileCheck, ExternalLink } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useIsMobileOrTablet } from "@/hooks/use-tablet";
import { MobileHowItWorksCarousel } from "@/components/mobile/MobileHowItWorksCarousel";
import { useInView } from "@/hooks/use-in-view";
import { CLAIMS_METRICS } from "@/lib/claims";

const steps = [
  {
    icon: Search,
    number: "1",
    title: "Busca",
    description: "Empieza por lenguaje natural o término jurídico puntual.",
    windowTitle: "venley.ai — Búsqueda",
  },
  {
    icon: SlidersHorizontal,
    number: "2",
    title: "Ajusta",
    description: "Aplica filtros para reducir ruido y ganar precisión.",
    windowTitle: "venley.ai — Filtros",
  },
  {
    icon: FileCheck,
    number: "3",
    title: "Valida y usa",
    description: "Trabaja con texto completo y referencia verificable.",
    windowTitle: "venley.ai — Sentencia",
  },
];

function MiniWindowChrome({ title }: { title: string }) {
  return (
    <div className="px-3 py-1.5 border-b border-border bg-card flex items-center gap-2 flex-shrink-0">
      <div className="flex gap-1">
        <span className="w-2 h-2 rounded-full bg-red-400/60" />
        <span className="w-2 h-2 rounded-full bg-yellow-400/60" />
        <span className="w-2 h-2 rounded-full bg-green-400/60" />
      </div>
      <span className="text-[9px] text-muted-foreground font-medium truncate">{title}</span>
    </div>
  );
}

function SearchMockup() {
  return (
    <div className="p-3 w-full">
      <div className="bg-background rounded-lg p-3 space-y-2.5">
        <div className="flex items-center gap-2 bg-muted/50 rounded-lg px-2.5 py-1.5">
          <Search size={12} className="text-muted-foreground flex-shrink-0" />
          <span className="text-[11px] text-foreground">tutela judicial efectiva</span>
          <span className="ml-auto text-[9px] text-muted-foreground bg-background rounded px-1.5 py-0.5">Enter</span>
        </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[9px] text-muted-foreground">
            <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded font-medium">{CLAIMS_METRICS.sentencias.value} sentencias</span>
            <span>en 0.3s</span>
          </div>
          {["Sala Constitucional — Exp. 08-0163", "Sala de Casación Civil — Exp. 2024-000124", "Sala Político Admin. — Exp. 2023-0041"].map((item, i) => (
            <div key={i} className="flex items-start gap-2 px-2 py-1 rounded">
              <div className="w-1 h-1 rounded-full bg-primary mt-1.5 flex-shrink-0" />
              <div className="space-y-0.5 flex-1 min-w-0">
                <p className="text-[10px] text-foreground font-medium truncate">{item}</p>
                <div className="h-1.5 bg-border/40 rounded w-4/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FiltersMockup() {
  return (
    <div className="p-3 w-full">
      <div className="bg-background rounded-lg p-3 space-y-2.5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={12} className="text-primary" />
          <span className="text-[10px] font-semibold text-foreground">Filtros avanzados</span>
        </div>
        {[
          { label: "Sala", value: "Constitucional" },
          { label: "Fecha", value: "2023 — 2024" },
        ].map((filter, i) => (
          <div key={i} className="flex items-center justify-between bg-muted/40 rounded-lg px-2.5 py-1.5">
            <span className="text-[9px] text-muted-foreground">{filter.label}</span>
            <span className="text-[9px] text-foreground font-medium bg-background rounded px-2 py-0.5">{filter.value}</span>
          </div>
        ))}
        <div className="flex items-center gap-2 pt-0.5">
          <div className="flex-1 h-6 bg-primary rounded-md flex items-center justify-center">
            <span className="text-[9px] text-primary-foreground font-medium">Aplicar filtros</span>
          </div>
          <div className="text-[9px] text-muted-foreground">2 activos</div>
        </div>
      </div>
    </div>
  );
}

function VerifyMockup() {
  return (
    <div className="p-3 w-full">
      <div className="bg-background rounded-lg p-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold text-foreground">Sentencia N° 708</span>
          <span className="text-[8px] bg-[hsl(var(--success))]/15 text-[hsl(var(--success))] px-1.5 py-0.5 rounded font-medium">Verificada</span>
        </div>
        <div className="space-y-1.5">
          <div className="text-[9px] text-muted-foreground">Sala Constitucional — 10/05/2001</div>
          <div className="space-y-1">
            <div className="h-1.5 bg-border/50 rounded w-full" />
            <div className="h-1.5 bg-border/50 rounded w-full" />
            <div className="h-1.5 bg-border/50 rounded w-3/5" />
          </div>
        </div>
        <div className="flex items-center gap-2 pt-1 border-t border-border">
          <ExternalLink size={10} className="text-primary flex-shrink-0" />
          <span className="text-[9px] text-primary font-medium">Ver fuente oficial del TSJ</span>
        </div>
      </div>
    </div>
  );
}

const mockupComponents = [SearchMockup, FiltersMockup, VerifyMockup];

export function HowItWorks() {
  const isMobile = useIsMobile();
  const isMobileOrTablet = useIsMobileOrTablet();
  const { ref, isInView } = useInView(0.15);

  return (
    <section
      id="como-funciona"
      ref={ref}
      aria-labelledby="como-funciona-title"
      className="py-16 lg:py-24 bg-background-alt border-t border-border"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 id="como-funciona-title" className="text-foreground mb-4">
            {isMobile
              ? "Investiga en 3 pasos claros"
              : "De la consulta al respaldo documental en 3 pasos"
            }
          </h2>
        </div>

        {/* Mobile/Tablet: Carousel with arrows */}
        {isMobileOrTablet ? (
          <div className="md:max-w-2xl md:mx-auto">
            <MobileHowItWorksCarousel />
          </div>
        ) : (
          /* Desktop: Grid */
          <div className={`grid md:grid-cols-3 gap-8 max-w-5xl mx-auto ${isInView ? "stagger-active" : ""}`}>
            {steps.map((step, index) => {
              const MockupComponent = mockupComponents[index];
              return (
                <div
                  key={index}
                  className="flex flex-col items-center text-center stagger-item"
                  style={{ animationDelay: `${index * 180}ms` }}
                >
                  {/* Realistic mockup with window chrome */}
                  <div className="w-full aspect-[4/3] bg-card border border-border rounded-xl mb-6 flex flex-col overflow-hidden shadow-md text-left">
                    <MiniWindowChrome title={step.windowTitle} />
                    <div className="flex-1 overflow-hidden">
                      <MockupComponent />
                    </div>
                  </div>

                  {/* Step info */}
                  <div className="w-10 h-10 rounded-full hero-gradient flex items-center justify-center text-primary-foreground font-bold mb-4">
                    {step.number}
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
