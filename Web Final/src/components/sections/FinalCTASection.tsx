import { Button } from "@/components/ui/button";
import { ArrowRight, Users } from "lucide-react";
import { useInView, useCounter } from "@/hooks/use-in-view";

export function FinalCTASection() {
  const { ref, isInView } = useInView(0.3);
  const userCount = useCounter(500, 1500, isInView);

  return (
    <section
      ref={ref}
      aria-label="Llamada a la acción final"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, hsl(204 58% 10%) 0%, hsl(208 80% 18%) 50%, hsl(204 58% 10%) 100%)",
      }}
    >
      {/* Animated gradient overlay */}
      <div
        className="absolute inset-0 opacity-40 animate-gradient-shift pointer-events-none"
        aria-hidden="true"
        style={{
          background: "linear-gradient(135deg, hsl(208 100% 50% / 0.15) 0%, transparent 40%, hsl(208 100% 50% / 0.1) 70%, transparent 100%)",
          backgroundSize: "200% 200%",
        }}
      />

      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-1/3 -right-1/4 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-1/3 -left-1/4 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          {/* Social proof stat */}
          <div className={`inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/10 rounded-full mb-6 transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
            <Users size={14} className="text-primary" aria-hidden="true" />
            <span className="text-sm font-medium text-white/90 tabular-nums">
              +{userCount} abogados ya usan Venley
            </span>
          </div>

          <h2 className="text-primary-foreground mb-4">
            Menos búsqueda manual. Más decisiones con respaldo.
          </h2>
          <p className="section-lead text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Prueba Venley y valida en minutos lo que antes tomaba horas entre portales.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
            <Button variant="hero" size="xl" className="min-h-[56px] text-base" asChild>
              <a
                href="https://app.venley.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="gap-2 no-underline"
              >
                Empieza gratis
                <ArrowRight size={20} aria-hidden="true" />
              </a>
            </Button>
          </div>

          <p className="text-sm text-primary-foreground/60">
            Registro rápido. El precio no incluye impuestos.
          </p>
        </div>
      </div>
    </section>
  );
}
