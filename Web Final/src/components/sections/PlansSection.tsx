import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useIsMobileOrTablet } from "@/hooks/use-tablet";
import { MobilePlansSection } from "@/components/mobile/MobilePlansSection";

type BillingPeriod = "mensual" | "anual";

const proPrices: Record<BillingPeriod, { price: string; period: string; note?: string }> = {
  mensual: { price: "$7,99", period: "/mes", note: "No incluye impuestos." },
  anual: { price: "$57,99", period: "/año", note: "No incluye impuestos." },
};

const freePlan = {
  name: "Gratuito",
  price: "Gratuito",
  period: "",
  features: [
    "Búsqueda ilimitada de sentencias, gacetas y actos",
    "Búsqueda avanzada básica (texto libre)",
    "3 colecciones con notas",
    "Versión web",
  ],
  cta: "Empieza gratis",
  href: "https://app.venley.ai/",
};

const proPlan = {
  name: "Plan Pro",
  features: [
    "Base de datos completa",
    "Búsqueda avanzada (filtros por magistrado, fecha, sala)",
    "Colecciones ilimitadas",
    "Asistente de IA ilimitado con fuentes verificables",
    "Historial de búsquedas ilimitado",
    "Versión web + aplicación móvil (iPhone y Android)",
  ],
  cta: "Ver acceso Pro",
  href: "https://app.venley.ai/",
};

export function PlansSection() {
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("mensual");
  const isMobileOrTablet = useIsMobileOrTablet();

  return (
    <section
      id="planes"
      aria-labelledby="planes-title"
      className="py-16 lg:py-24 bg-background"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <h2 id="planes-title" className={`text-foreground mb-3 text-center ${isMobileOrTablet ? 'sr-only' : ''}`}>Precio claro y sin sorpresas</h2>
        <p className={`section-lead text-muted-foreground text-center mb-8 max-w-xl mx-auto ${isMobileOrTablet ? 'sr-only' : ''}`}>
          Empieza gratis y escala cuando tu flujo lo necesite.
        </p>
        <p className={`text-xs text-muted-foreground/90 text-center mb-8 ${isMobileOrTablet ? 'sr-only' : ''}`}>
          El precio no incluye impuestos.
        </p>

        {/* Panel interno para planes */}
        <div className="surface-panel p-4 lg:p-8 max-w-5xl mx-auto">
          {/* Mobile/Tablet: Toggle-based plans */}
          {isMobileOrTablet ? (
            <div className="md:max-w-lg md:mx-auto">
              <MobilePlansSection />
            </div>
          ) : (
            /* Desktop: Original layout */
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <h3 className="card-title text-foreground mb-2">
                  Planes
                </h3>
                <p className="text-muted-foreground">
                  Para práctica individual, equipos legales y academia.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Free Plan */}
                <div className="surface-panel p-6 hover:shadow-md transition-shadow flex flex-col h-full">
                  <h4 className="card-title text-foreground mb-2">{freePlan.name}</h4>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-3xl font-bold text-foreground">{freePlan.price}</span>
                  </div>

                  <ul className="space-y-3 mb-6 flex-1" aria-label="Características del plan gratuito">
                    {freePlan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-2 text-muted-foreground">
                        <Check size={16} className="text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button variant="outline" size="lg" className="w-full mt-auto" asChild>
                    <a href={freePlan.href} target="_blank" rel="noopener noreferrer">{freePlan.cta}</a>
                  </Button>
                </div>

                {/* Pro Plan */}
                <div className="rounded-2xl border-2 border-primary bg-card p-6 hover:shadow-md transition-shadow flex flex-col h-full relative">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="card-title text-foreground">{proPlan.name}</h4>

                    {/* Billing Toggle - small switch aligned right */}
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-medium transition-colors ${billingPeriod === "mensual" ? "text-foreground" : "text-muted-foreground"}`}>
                        Mensual
                      </span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={billingPeriod === "anual"}
                        aria-label="Cambiar entre facturación mensual y anual"
                        onClick={() => setBillingPeriod(billingPeriod === "mensual" ? "anual" : "mensual")}
                        className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                          billingPeriod === "anual" ? "bg-primary" : "bg-secondary"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-card shadow ring-0 transition duration-200 ease-in-out ${
                            billingPeriod === "anual" ? "translate-x-4" : "translate-x-0"
                          }`}
                        />
                      </button>
                      <span className={`text-xs font-medium transition-colors ${billingPeriod === "anual" ? "text-foreground" : "text-muted-foreground"}`}>
                        Anual
                      </span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-foreground">{proPrices[billingPeriod].price}</span>
                      <span className="text-muted-foreground">{proPrices[billingPeriod].period}</span>
                    </div>
                    {proPrices[billingPeriod].note && (
                      <span className="text-xs text-primary font-medium">{proPrices[billingPeriod].note}</span>
                    )}
                  </div>

                  <ul className="space-y-3 mb-6 flex-1" aria-label="Características del plan Pro">
                    {proPlan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-2 text-muted-foreground">
                        <Check size={16} className="text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button variant="hero" size="lg" className="w-full mt-auto" asChild>
                    <a href={proPlan.href} target="_blank" rel="noopener noreferrer">{proPlan.cta}</a>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
